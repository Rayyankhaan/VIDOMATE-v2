import "server-only";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";

export const JOB_BASE_DIR = path.resolve(process.env.VIDOMATE_TMP_DIR || "/tmp/vidomate-jobs");
export const SOURCE_DIR = path.join(JOB_BASE_DIR, "sources");
export const OUTPUT_DIR = path.join(JOB_BASE_DIR, "outputs");
export const CHUNK_DIR = path.join(JOB_BASE_DIR, "chunks");

export const TEMP_TTL_MS = 15 * 60 * 1000;
const ENV_MAX_MB = Number(process.env.MAX_UPLOAD_MB || 100);
export const MAX_UPLOAD_BYTES = Math.min(Math.max(Number.isFinite(ENV_MAX_MB) ? ENV_MAX_MB : 100, 10), 250) * 1024 * 1024;
export const MAX_OUTPUT_BYTES = 250 * 1024 * 1024;
export const MAX_VIDEO_DURATION_SEC = Math.max(Number(process.env.MAX_VIDEO_DURATION_SEC || 1800) || 1800, 60);

export const ALLOWED_VIDEO_EXTENSIONS = new Set([".mp4", ".mov", ".webm", ".mkv", ".m4v"]);
export const ALLOWED_VIDEO_MIMES = new Set([
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "video/x-matroska",
  "video/x-m4v",
  "application/octet-stream",
]);

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface VideoProbeInfo {
  width: number;
  height: number;
  durationSeconds?: number;
  videoCodec: string;
  audioCodec?: string;
  hasAudio: boolean;
  sizeBytes: number;
}

export function isValidUuid(id: string): boolean {
  return UUID_RE.test(id);
}

export function safePathInside(baseDir: string, ...parts: string[]): string {
  const base = path.resolve(baseDir);
  const resolved = path.resolve(base, ...parts);
  if (resolved !== base && !resolved.startsWith(base + path.sep)) {
    throw new Error("Path escapes working directory.");
  }
  return resolved;
}

export async function ensureProcessingDirs(): Promise<void> {
  await Promise.all([
    fs.mkdir(SOURCE_DIR, { recursive: true }),
    fs.mkdir(OUTPUT_DIR, { recursive: true }),
    fs.mkdir(CHUNK_DIR, { recursive: true }),
  ]);
}

export function isAllowedVideoFilename(filename: string): string | null {
  const ext = path.extname(filename.trim()).toLowerCase();
  return ALLOWED_VIDEO_EXTENSIONS.has(ext) ? ext : null;
}

export function isAllowedVideoMime(mime?: string | null): boolean {
  if (!mime) return true;
  const clean = mime.split(";")[0]?.trim().toLowerCase();
  if (!clean) return true;
  return ALLOWED_VIDEO_MIMES.has(clean);
}

/**
 * Inspect leading magic bytes so plain text, HTML, scripts, or renamed images are rejected
 * immediately before running ffprobe/ffmpeg.
 */
export function hasValidVideoSignature(buf: Buffer): boolean {
  if (buf.length < 12) return false;
  // ISO BMFF (MP4 / MOV / M4V): size(4) + box type ("ftyp", "moov", "mdat", "wide", "free", "skip")
  const boxType = buf.subarray(4, 8).toString("ascii");
  if (["ftyp", "moov", "mdat", "wide", "free", "skip"].includes(boxType)) return true;
  // EBML (WebM / MKV)
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) return true;
  // AVI (RIFF....AVI )
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "AVI ") return true;
  // FLV
  if (buf.subarray(0, 3).toString("ascii") === "FLV") return true;
  // MPEG-TS sync byte
  if (buf[0] === 0x47) return true;
  return false;
}

export async function verifyFileVideoSignature(filePath: string): Promise<boolean> {
  const handle = await fs.open(filePath, "r");
  try {
    const buf = Buffer.alloc(32);
    const { bytesRead } = await handle.read(buf, 0, 32, 0);
    return hasValidVideoSignature(buf.subarray(0, bytesRead));
  } finally {
    await handle.close();
  }
}

interface FfprobeJson {
  streams?: {
    codec_type?: string;
    codec_name?: string;
    width?: number;
    height?: number;
    duration?: string;
    disposition?: { attached_pic?: number };
  }[];
  format?: {
    duration?: string;
    size?: string;
  };
}

export async function probeVideoFile(filePath: string): Promise<VideoProbeInfo> {
  const stat = await fs.stat(filePath);
  if (stat.size === 0) throw new Error("Video file is empty.");
  if (stat.size > MAX_UPLOAD_BYTES) {
    throw new Error(`Video exceeds the ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB limit.`);
  }

  const rawJson = await new Promise<string>((resolve, reject) => {
    const proc = spawn(
      "ffprobe",
      ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", filePath],
      { shell: false, stdio: ["ignore", "pipe", "pipe"] }
    );

    const chunks: Buffer[] = [];
    const errChunks: Buffer[] = [];
    const timer = setTimeout(() => {
      proc.kill("SIGKILL");
      reject(new Error("Video inspection timed out."));
    }, 15_000);

    proc.stdout.on("data", (c: Buffer) => chunks.push(c));
    proc.stderr.on("data", (c: Buffer) => errChunks.push(c));
    proc.on("error", (err) => {
      clearTimeout(timer);
      reject(new Error(`Could not start ffprobe: ${err.message}`));
    });
    proc.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        const msg = Buffer.concat(errChunks).toString("utf8").trim();
        reject(new Error(msg || "Uploaded file is not a valid readable video."));
        return;
      }
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
  });

  let parsed: FfprobeJson;
  try {
    parsed = JSON.parse(rawJson) as FfprobeJson;
  } catch {
    throw new Error("Could not parse video stream metadata.");
  }

  const streams = parsed.streams ?? [];
  const video = streams.find((s) => s.codec_type === "video" && s.disposition?.attached_pic !== 1);
  if (!video || !video.width || !video.height || video.width < 16 || video.height < 16) {
    throw new Error("No valid video stream was found in this file.");
  }
  if (video.width > 7680 || video.height > 4320) {
    throw new Error("Video dimensions exceed the 8K maximum supported size.");
  }

  const audio = streams.find((s) => s.codec_type === "audio");
  const rawDuration = Number(parsed.format?.duration ?? video.duration);
  const durationSeconds = Number.isFinite(rawDuration) && rawDuration > 0 ? Math.round(rawDuration * 10) / 10 : undefined;

  if (durationSeconds && durationSeconds > MAX_VIDEO_DURATION_SEC) {
    throw new Error(`Video duration exceeds the ${Math.round(MAX_VIDEO_DURATION_SEC / 60)}-minute maximum limit.`);
  }

  return {
    width: video.width,
    height: video.height,
    durationSeconds,
    videoCodec: video.codec_name || "unknown",
    audioCodec: audio?.codec_name,
    hasAudio: Boolean(audio),
    sizeBytes: stat.size,
  };
}

function runFfmpegThumbnail(inputPath: string, thumbPath: string, seekSeconds: number): Promise<boolean> {
  return new Promise((resolve) => {
    const args = [
      "-y",
      "-loglevel",
      "error",
      ...(seekSeconds > 0 ? ["-ss", seekSeconds.toFixed(2)] : []),
      "-i",
      inputPath,
      "-frames:v",
      "1",
      "-vf",
      "scale='min(640,iw)':-2",
      "-q:v",
      "4",
      thumbPath,
    ];
    const proc = spawn("ffmpeg", args, { shell: false, stdio: ["ignore", "ignore", "ignore"] });
    const timer = setTimeout(() => {
      proc.kill("SIGKILL");
      resolve(false);
    }, 10_000);
    proc.on("error", () => {
      clearTimeout(timer);
      resolve(false);
    });
    proc.on("close", async (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        resolve(false);
        return;
      }
      try {
        const stat = await fs.stat(thumbPath);
        resolve(stat.size > 0);
      } catch {
        resolve(false);
      }
    });
  });
}

export async function extractVideoThumbnail(
  inputPath: string,
  thumbPath: string,
  durationSeconds?: number
): Promise<boolean> {
  const seek = durationSeconds && durationSeconds > 1.5 ? Math.min(1.2, durationSeconds * 0.25) : 0;
  const ok = await runFfmpegThumbnail(inputPath, thumbPath, seek);
  if (ok) return true;
  if (seek > 0) return runFfmpegThumbnail(inputPath, thumbPath, 0);
  return false;
}

export interface ResolutionOption {
  id: string;
  label: string;
  quality: string;
  targetHeight: number; // 0 = native/original resolution
  width: number;
  height: number;
}

const PRESET_HEIGHTS = [1080, 720, 480, 360] as const;

export function computeScaledDimensions(srcW: number, srcH: number, targetShortSide: number): { width: number; height: number } {
  const even = (n: number) => Math.max(2, Math.floor(n / 2) * 2);
  if (targetShortSide <= 0) {
    return { width: even(srcW), height: even(srcH) };
  }
  if (srcW >= srcH) {
    const h = Math.min(targetShortSide, srcH);
    const w = Math.round((srcW * h) / srcH);
    return { width: even(w), height: even(h) };
  }
  const w = Math.min(targetShortSide, srcW);
  const h = Math.round((srcH * w) / srcW);
  return { width: even(w), height: even(h) };
}

/**
 * Returns real, non-upscaled MP4 resolution presets based on true source dimensions.
 */
export function buildResolutionOptions(width: number, height: number): ResolutionOption[] {
  const shortSide = Math.min(width, height);
  const presets = PRESET_HEIGHTS.filter((p) => shortSide >= p);
  const options: ResolutionOption[] = presets.map((p) => {
    const dims = computeScaledDimensions(width, height, p);
    const badge = p === 1080 ? "1080p Full HD" : p === 720 ? "720p HD" : p === 480 ? "480p SD" : "360p";
    return {
      id: `mp4-${p}p`,
      label: `${badge} MP4`,
      quality: `${p}p`,
      targetHeight: p,
      width: dims.width,
      height: dims.height,
    };
  });

  // Add Original resolution when source doesn't match a preset (e.g. 540p, 240p, 4K) so user always has native quality.
  const exactPreset = presets.includes(shortSide as (typeof PRESET_HEIGHTS)[number]);
  if (!exactPreset || options.length === 0) {
    const dims = computeScaledDimensions(width, height, 0);
    options.unshift({
      id: "mp4-original",
      label: `Original (${dims.width}×${dims.height}) MP4`,
      quality: `${shortSide}p`,
      targetHeight: 0,
      width: dims.width,
      height: dims.height,
    });
  }

  return options;
}

export async function pruneOrphanTempFiles(maxAgeMs = TEMP_TTL_MS): Promise<void> {
  const now = Date.now();
  for (const dir of [SOURCE_DIR, OUTPUT_DIR, CHUNK_DIR]) {
    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        try {
          const stat = await fs.stat(full);
          if (now - stat.mtimeMs > maxAgeMs) {
            await fs.rm(full, { recursive: true, force: true });
          }
        } catch {
          /* ignore race */
        }
      }
    } catch {
      /* dir may not exist yet */
    }
  }
}
