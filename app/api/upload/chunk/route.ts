import { createWriteStream } from "node:fs";
import fs from "node:fs/promises";
import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/utils/rateLimit";
import { isSameOrigin } from "@/lib/utils/request";
import {
  CHUNK_DIR,
  ensureProcessingDirs,
  isAllowedVideoFilename,
  isAllowedVideoMime,
  isValidUuid,
  MAX_UPLOAD_BYTES,
  safePathInside,
  SOURCE_DIR,
} from "@/lib/video/processor";
import { registerInspectedVideoSource } from "@/lib/video/sources";
import { isWorkerEnabled, workerFetch } from "@/lib/video/workerClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_CHUNK_BYTES = 3.5 * 1024 * 1024; // keeps every request well below Vercel's 4.5 MB payload cap

export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Cross-site uploads are not allowed." }, { status: 403 });
  }

  const rl = await rateLimit(clientKey(req.headers, "upload-chunk"), 120, 60);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many upload requests. Please wait ${rl.retryAfterSec}s.` },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const url = new URL(req.url);
  const uploadId = url.searchParams.get("uploadId") || "";
  const chunkIndex = Number(url.searchParams.get("chunkIndex"));
  const totalChunks = Number(url.searchParams.get("totalChunks"));
  const filename = url.searchParams.get("filename") || "";
  const mimeType = url.searchParams.get("mimeType") || "";

  if (!isValidUuid(uploadId)) {
    return NextResponse.json({ error: "Invalid upload session identifier." }, { status: 400 });
  }
  if (!Number.isInteger(chunkIndex) || chunkIndex < 0 || !Number.isInteger(totalChunks) || totalChunks < 1 || totalChunks > 120 || chunkIndex >= totalChunks) {
    return NextResponse.json({ error: "Invalid chunk index parameters." }, { status: 400 });
  }

  const ext = isAllowedVideoFilename(filename);
  if (!ext || !isAllowedVideoMime(mimeType)) {
    return NextResponse.json(
      { error: "Unsupported video file format. Allowed: MP4, MOV, WebM, MKV, M4V." },
      { status: 400 }
    );
  }

  const chunkBuf = Buffer.from(await req.arrayBuffer());
  if (chunkBuf.length === 0 || chunkBuf.length > MAX_CHUNK_BYTES) {
    return NextResponse.json({ error: "Invalid upload chunk size." }, { status: 400 });
  }

  if (isWorkerEnabled()) {
    try {
      const qs = new URLSearchParams({
        uploadId,
        chunkIndex: String(chunkIndex),
        totalChunks: String(totalChunks),
        filename,
        mimeType,
      });
      const res = await workerFetch(`/worker/upload/chunk?${qs.toString()}`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: chunkBuf,
        timeoutMs: 60_000,
      });
      const text = await res.text();
      return new NextResponse(text, {
        status: res.status,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Could not forward upload chunk to worker." },
        { status: 502 }
      );
    }
  }

  await ensureProcessingDirs();
  const sessionDir = safePathInside(CHUNK_DIR, uploadId);
  await fs.mkdir(sessionDir, { recursive: true });

  const partPath = safePathInside(sessionDir, `${String(chunkIndex).padStart(5, "0")}.part`);
  await fs.writeFile(partPath, chunkBuf);

  if (chunkIndex < totalChunks - 1) {
    return NextResponse.json({ ok: true, completed: false, receivedChunk: chunkIndex }, { headers: { "Cache-Control": "no-store" } });
  }

  // Final chunk arrived — assemble parts sequentially and verify total size
  const destPath = safePathInside(SOURCE_DIR, `${uploadId}${ext}`);
  try {
    let totalBytes = 0;
    const writer = createWriteStream(destPath);
    try {
      for (let i = 0; i < totalChunks; i++) {
        const partFile = safePathInside(sessionDir, `${String(i).padStart(5, "0")}.part`);
        const data = await fs.readFile(partFile);
        totalBytes += data.length;
        if (totalBytes > MAX_UPLOAD_BYTES) {
          throw new Error(`Uploaded file exceeds the ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB limit.`);
        }
        if (!writer.write(data)) {
          await new Promise<void>((resolve) => writer.once("drain", resolve));
        }
      }
      await new Promise<void>((resolve, reject) => {
        writer.end(() => resolve());
        writer.on("error", reject);
      });
    } catch (err) {
      writer.destroy();
      await fs.unlink(destPath).catch(() => undefined);
      throw err;
    } finally {
      await fs.rm(sessionDir, { recursive: true, force: true }).catch(() => undefined);
    }

    const { analysis } = await registerInspectedVideoSource({
      id: uploadId,
      filePath: destPath,
      originalFilename: filename,
      sourceKind: "upload",
      canonicalUrl: `upload://${uploadId}`,
    });

    return NextResponse.json({ ok: true, completed: true, analysis }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    await fs.rm(sessionDir, { recursive: true, force: true }).catch(() => undefined);
    await fs.unlink(destPath).catch(() => undefined);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not assemble uploaded video." },
      { status: 400 }
    );
  }
}
