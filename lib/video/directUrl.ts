import "server-only";
import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { BROWSER_UA, fetchPublicWithRedirects } from "@/lib/utils/http";
import type { AnalysisResult } from "@/types/media";
import {
  ALLOWED_VIDEO_EXTENSIONS,
  ensureProcessingDirs,
  hasValidVideoSignature,
  MAX_UPLOAD_BYTES,
  safePathInside,
  SOURCE_DIR,
} from "./processor";
import { registerInspectedVideoSource } from "./sources";

function inferExtension(url: URL, contentType: string): string | null {
  const pathExt = path.extname(url.pathname).toLowerCase();
  if (ALLOWED_VIDEO_EXTENSIONS.has(pathExt)) return pathExt;
  const ct = contentType.split(";")[0]?.trim().toLowerCase();
  if (ct === "video/mp4") return ".mp4";
  if (ct === "video/quicktime") return ".mov";
  if (ct === "video/webm") return ".webm";
  if (ct === "video/x-matroska") return ".mkv";
  if (ct === "video/x-m4v") return ".m4v";
  return null;
}

export async function analyzeDirectVideoUrl(url: URL, signal: AbortSignal): Promise<AnalysisResult> {
  await ensureProcessingDirs();
  const id = randomUUID();
  let tempPath = "";

  try {
    const { response: res, finalUrl } = await fetchPublicWithRedirects(url.toString(), {
      headers: {
        "User-Agent": BROWSER_UA,
        Accept: "video/*,application/octet-stream;q=0.5,*/*;q=0.1",
      },
      signal: AbortSignal.any([signal, AbortSignal.timeout(45_000)]),
    });

    if (!res.ok || !res.body) {
      await res.body?.cancel().catch(() => undefined);
      return {
        status: "unavailable",
        platform: null,
        sourceKind: "direct_url",
        message: `The source URL returned HTTP ${res.status}. Verify the video URL is publicly accessible.`,
        actions: [],
        downloadSupport: "not_offered",
      };
    }

    const rawType = (res.headers.get("content-type") || "").split(";")[0]?.trim().toLowerCase();
    const ext = inferExtension(new URL(finalUrl), rawType);
    const isVideoMime = rawType.startsWith("video/");
    const isOctetVideo = rawType === "application/octet-stream" && ext !== null;

    if (!isVideoMime && !isOctetVideo) {
      await res.body.cancel().catch(() => undefined);
      return {
        status: "invalid_url",
        platform: null,
        message:
          "This URL did not return a direct video stream. Paste a supported platform link (TikTok, Instagram, Facebook, Dailymotion, Reddit, Pinterest, Threads), a direct .mp4/.mov/.webm video link, or upload a video file.",
        actions: [],
        downloadSupport: "not_offered",
      };
    }

    const declaredLength = Number(res.headers.get("content-length") ?? 0);
    if (declaredLength > MAX_UPLOAD_BYTES) {
      await res.body.cancel().catch(() => undefined);
      return {
        status: "invalid_url",
        platform: null,
        message: `The remote video exceeds the ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB processing limit.`,
        actions: [],
        downloadSupport: "not_offered",
      };
    }

    const safeExt = ext || ".mp4";
    tempPath = safePathInside(SOURCE_DIR, `${id}${safeExt}`);
    const writer = createWriteStream(tempPath);
    const reader = res.body.getReader();

    let received = 0;
    let headerChecked = false;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        received += value.byteLength;
        if (received > MAX_UPLOAD_BYTES) {
          await reader.cancel().catch(() => undefined);
          throw new Error(`Remote video exceeds the ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB limit.`);
        }
        const chunk = Buffer.from(value);
        if (!headerChecked && received >= 12) {
          headerChecked = true;
          if (!hasValidVideoSignature(chunk)) {
            await reader.cancel().catch(() => undefined);
            throw new Error("The URL did not serve a recognized MP4, MOV, WebM, or MKV video container.");
          }
        }
        if (!writer.write(chunk)) {
          await new Promise<void>((resolve) => writer.once("drain", resolve));
        }
      }
      await new Promise<void>((resolve, reject) => {
        writer.end(() => resolve());
        writer.on("error", reject);
      });
    } catch (err) {
      writer.destroy();
      await fs.unlink(tempPath).catch(() => undefined);
      throw err;
    }

    const rawName = decodeURIComponent(path.basename(new URL(finalUrl).pathname) || `video${safeExt}`);
    const originalFilename = rawName.includes(".") ? rawName : `video${safeExt}`;

    const { analysis } = await registerInspectedVideoSource({
      id,
      filePath: tempPath,
      originalFilename,
      sourceKind: "direct_url",
      canonicalUrl: finalUrl,
    });

    return analysis;
  } catch (err) {
    if (tempPath) await fs.unlink(tempPath).catch(() => undefined);
    const msg = err instanceof Error ? err.message : "Could not inspect the direct video URL.";
    return {
      status: "invalid_url",
      platform: null,
      message: msg,
      actions: [],
      downloadSupport: "not_offered",
    };
  }
}
