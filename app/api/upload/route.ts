import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import fs from "node:fs/promises";
import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/utils/rateLimit";
import { isSameOrigin } from "@/lib/utils/request";
import {
  ensureProcessingDirs,
  isAllowedVideoFilename,
  isAllowedVideoMime,
  MAX_UPLOAD_BYTES,
  safePathInside,
  SOURCE_DIR,
} from "@/lib/video/processor";
import { registerInspectedVideoSource } from "@/lib/video/sources";
import { isWorkerEnabled, workerFetch } from "@/lib/video/workerClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Cross-site uploads are not allowed." }, { status: 403 });
  }

  const rl = await rateLimit(clientKey(req.headers, "upload"), 15, 60);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many uploads. Please wait ${rl.retryAfterSec}s and try again.` },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  if (isWorkerEnabled()) {
    try {
      const formData = await req.formData();
      const file = formData.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "Select a video file to upload." }, { status: 400 });
      }
      const upstreamForm = new FormData();
      upstreamForm.append("file", file, file.name);
      const res = await workerFetch("/worker/upload", {
        method: "POST",
        body: upstreamForm,
        timeoutMs: 60_000,
      });
      const text = await res.text();
      return new NextResponse(text, {
        status: res.status,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Could not forward upload to processing service." },
        { status: 502 }
      );
    }
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart upload payload." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Select a video file to upload." }, { status: 400 });
  }

  const ext = isAllowedVideoFilename(file.name);
  if (!ext) {
    return NextResponse.json(
      { error: "Unsupported file extension. Allowed formats: MP4, MOV, WebM, MKV, and M4V." },
      { status: 400 }
    );
  }

  if (!isAllowedVideoMime(file.type)) {
    return NextResponse.json(
      { error: "Unsupported file type. Upload a valid MP4, MOV, WebM, or MKV video." },
      { status: 400 }
    );
  }

  if (file.size === 0) {
    return NextResponse.json({ error: "The selected file is empty." }, { status: 400 });
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: `File exceeds the ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB maximum size limit.` },
      { status: 413 }
    );
  }

  await ensureProcessingDirs();
  const id = randomUUID();
  const destPath = safePathInside(SOURCE_DIR, `${id}${ext}`);
  const writer = createWriteStream(destPath);
  const reader = file.stream().getReader();
  let written = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      written += value.byteLength;
      if (written > MAX_UPLOAD_BYTES) {
        await reader.cancel().catch(() => undefined);
        throw new Error(`File exceeds the ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB limit.`);
      }
      const buf = Buffer.from(value);
      if (!writer.write(buf)) {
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
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save uploaded video." },
      { status: 400 }
    );
  }

  try {
    const { analysis } = await registerInspectedVideoSource({
      id,
      filePath: destPath,
      originalFilename: file.name,
      sourceKind: "upload",
      canonicalUrl: `upload://${id}`,
    });
    return NextResponse.json(analysis, { status: 200, headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    await fs.unlink(destPath).catch(() => undefined);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not inspect uploaded video." },
      { status: 400 }
    );
  }
}
