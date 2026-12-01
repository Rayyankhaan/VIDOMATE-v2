import "server-only";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { registerDownload, sanitizeFilename } from "@/lib/download/tokens";
import type { AnalysisResult, MediaFormat } from "@/types/media";
import {
  buildResolutionOptions,
  ensureProcessingDirs,
  extractVideoThumbnail,
  isValidUuid,
  probeVideoFile,
  pruneOrphanTempFiles,
  safePathInside,
  SOURCE_DIR,
  TEMP_TTL_MS,
  verifyFileVideoSignature,
  type VideoProbeInfo,
} from "./processor";

export interface VideoSourceRecord {
  id: string;
  sourceKind: "upload" | "direct_url";
  title: string;
  originalFilename: string;
  canonicalUrl: string;
  filePath: string;
  thumbPath?: string;
  probe: VideoProbeInfo;
  createdAt: number;
  expiresAt: number;
}

const MAX_SOURCES = 200;

declare global {
  // eslint-disable-next-line no-var
  var __vidomateSources: Map<string, VideoSourceRecord> | undefined;
}

function getSourceStore(): Map<string, VideoSourceRecord> {
  if (!globalThis.__vidomateSources) {
    globalThis.__vidomateSources = new Map<string, VideoSourceRecord>();
  }
  return globalThis.__vidomateSources;
}

async function unlinkSourceFiles(rec: VideoSourceRecord): Promise<void> {
  await fs.unlink(rec.filePath).catch(() => undefined);
  if (rec.thumbPath) {
    await fs.unlink(rec.thumbPath).catch(() => undefined);
  }
}

export async function cleanupExpiredSources(): Promise<void> {
  const store = getSourceStore();
  const now = Date.now();
  for (const [id, rec] of store) {
    if (rec.expiresAt <= now || store.size > MAX_SOURCES) {
      store.delete(id);
      await unlinkSourceFiles(rec);
      if (store.size <= Math.floor(MAX_SOURCES * 0.8) && rec.expiresAt > now) break;
    }
  }
  await pruneOrphanTempFiles();
}

export function getVideoSource(id: string): VideoSourceRecord | null {
  if (!isValidUuid(id)) return null;
  const store = getSourceStore();
  const rec = store.get(id);
  if (!rec) return null;
  if (rec.expiresAt <= Date.now()) {
    store.delete(id);
    void unlinkSourceFiles(rec);
    return null;
  }
  return rec;
}

export async function registerInspectedVideoSource(params: {
  id?: string;
  filePath: string;
  originalFilename: string;
  sourceKind: "upload" | "direct_url";
  canonicalUrl: string;
  title?: string;
}): Promise<{ record: VideoSourceRecord; analysis: AnalysisResult }> {
  await ensureProcessingDirs();
  void cleanupExpiredSources();

  const id = params.id && isValidUuid(params.id) ? params.id : randomUUID();
  const safeInput = safePathInside(SOURCE_DIR, path.basename(params.filePath));

  const sigValid = await verifyFileVideoSignature(safeInput);
  if (!sigValid) {
    await fs.unlink(safeInput).catch(() => undefined);
    throw new Error("Unsupported or corrupted video file header. Upload an MP4, MOV, WebM, or MKV video.");
  }

  let probe: VideoProbeInfo;
  try {
    probe = await probeVideoFile(safeInput);
  } catch (err) {
    await fs.unlink(safeInput).catch(() => undefined);
    throw err;
  }

  const thumbCandidate = safePathInside(SOURCE_DIR, `${id}-thumb.jpg`);
  const thumbOk = await extractVideoThumbnail(safeInput, thumbCandidate, probe.durationSeconds);

  const cleanTitle =
    params.title?.trim() ||
    path
      .basename(params.originalFilename, path.extname(params.originalFilename))
      .replace(/[-_]+/g, " ")
      .trim() ||
    "Video File";

  const now = Date.now();
  const record: VideoSourceRecord = {
    id,
    sourceKind: params.sourceKind,
    title: cleanTitle,
    originalFilename: params.originalFilename,
    canonicalUrl: params.canonicalUrl,
    filePath: safeInput,
    thumbPath: thumbOk ? thumbCandidate : undefined,
    probe,
    createdAt: now,
    expiresAt: now + TEMP_TTL_MS,
  };

  getSourceStore().set(id, record);

  const resolutionOptions = buildResolutionOptions(probe.width, probe.height);
  const expiresAtIso = new Date(record.expiresAt).toISOString();
  const formats: MediaFormat[] = resolutionOptions.map((opt) => ({
    id: opt.id,
    label: opt.label,
    container: "mp4",
    quality: opt.quality,
    width: opt.width,
    height: opt.height,
    hasAudio: probe.hasAudio,
    expiresAt: expiresAtIso,
    href: registerDownload({
      kind: "transcode",
      url: `source://${id}`,
      sourceId: id,
      targetHeight: opt.targetHeight,
      filename: sanitizeFilename(cleanTitle, opt.quality, "mp4"),
      contentType: "video/mp4",
    }),
  }));

  if (probe.hasAudio) {
    formats.push({
      id: "audio-m4a",
      label: "Audio Only (AAC)",
      container: "m4a",
      quality: "192k",
      hasAudio: true,
      expiresAt: expiresAtIso,
      href: registerDownload({
        kind: "audio",
        url: `source://${id}`,
        sourceId: id,
        filename: sanitizeFilename(cleanTitle, "audio", "m4a"),
        contentType: "audio/mp4",
      }),
    });
  }

  const analysis: AnalysisResult = {
    status: "ok",
    platform: null,
    platformName: params.sourceKind === "upload" ? "Uploaded Video" : "Direct Video URL",
    sourceKind: params.sourceKind,
    expiresAt: expiresAtIso,
    downloadSupport: "available",
    media: {
      title: cleanTitle,
      creator: params.sourceKind === "upload" ? "Uploaded video" : "Direct video URL",
      thumbnailUrl: thumbOk ? `/api/sources/${id}/thumbnail` : undefined,
      previewUrl: `/api/sources/${id}/preview`,
      durationSeconds: probe.durationSeconds,
      width: probe.width,
      height: probe.height,
      resolution: `${probe.width}×${probe.height}`,
      videoCodec: probe.videoCodec,
      audioCodec: probe.audioCodec,
      hasAudio: probe.hasAudio,
      fileSizeBytes: probe.sizeBytes,
      sourceKind: params.sourceKind,
      mediaType: "video",
      canonicalUrl: params.canonicalUrl,
      formats,
    },
    actions:
      params.sourceKind === "direct_url"
        ? [
            {
              id: "open-original",
              kind: "open_original",
              label: "Open source URL",
              description: "View the original direct video URL.",
              href: params.canonicalUrl,
            },
          ]
        : [],
    notices: [
      `Inspected via FFprobe (${probe.width}×${probe.height}, ${probe.videoCodec.toUpperCase()}${probe.hasAudio ? ` + ${(probe.audioCodec || "audio").toUpperCase()}` : ", silent"}). Temporary files expire automatically after 15 minutes.`,
    ],
  };

  return { record, analysis };
}
