import "server-only";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { BROWSER_UA, fetchPublicWithRedirects } from "@/lib/utils/http";
import { assertPublicUrl } from "@/lib/validation/ssrf";
import {
  ensureProcessingDirs,
  isValidUuid,
  MAX_OUTPUT_BYTES,
  OUTPUT_DIR,
  pruneOrphanTempFiles,
  safePathInside,
  TEMP_TTL_MS,
} from "@/lib/video/processor";
import { getVideoSource } from "@/lib/video/sources";
import { getDownloadEntry, type DownloadEntry } from "./tokens";

export type JobStatus = "queued" | "processing" | "completed" | "failed";

export interface DownloadJob {
  id: string;
  status: JobStatus;
  progress: number;
  stage: string;
  filename: string;
  contentType: string;
  filePath: string;
  sizeBytes?: number;
  error?: string;
  createdAt: number;
  expiresAt: number;
}

const MAX_JOBS = 300;

declare global {
  // eslint-disable-next-line no-var
  var __vidomateJobs: Map<string, DownloadJob> | undefined;
}

function getJobStore(): Map<string, DownloadJob> {
  if (!globalThis.__vidomateJobs) {
    globalThis.__vidomateJobs = new Map<string, DownloadJob>();
  }
  return globalThis.__vidomateJobs;
}

async function cleanupExpiredJobs() {
  const store = getJobStore();
  const now = Date.now();
  for (const [id, job] of store) {
    if (job.expiresAt <= now || store.size > MAX_JOBS) {
      store.delete(id);
      await fs.unlink(job.filePath).catch(() => undefined);
      if (store.size <= Math.floor(MAX_JOBS * 0.8) && job.expiresAt > now) break;
    }
  }
  await pruneOrphanTempFiles();
}

function buildHeaderString(headers?: Record<string, string>): string | undefined {
  if (!headers) return undefined;
  const lines = Object.entries(headers)
    .filter(([k]) => k.toLowerCase() !== "user-agent")
    .map(([k, v]) => `${k}: ${v}`);
  return lines.length > 0 ? `${lines.join("\r\n")}\r\n` : undefined;
}

async function runProxyJob(job: DownloadJob, entry: DownloadEntry): Promise<void> {
  job.status = "processing";
  job.stage = "Connecting to media source…";
  job.progress = 5;

  const { response: res } = await fetchPublicWithRedirects(entry.url, {
    headers: { "User-Agent": BROWSER_UA, ...entry.headers },
    signal: AbortSignal.timeout(120_000),
  });

  if (!res.ok || !res.body) {
    await res.body?.cancel().catch(() => undefined);
    throw new Error(`Source server returned HTTP ${res.status}.`);
  }

  const declaredLength = Number(res.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_OUTPUT_BYTES) {
    await res.body.cancel().catch(() => undefined);
    throw new Error("Media file exceeds the 250 MB maximum size limit.");
  }

  const upstreamType = res.headers.get("content-type")?.split(";")[0]?.trim();
  if (upstreamType && (upstreamType.startsWith("video/") || upstreamType.startsWith("audio/") || upstreamType.startsWith("image/"))) {
    job.contentType = upstreamType;
  }

  job.stage = "Downloading media stream…";
  let received = 0;

  const reader = res.body.getReader();
  const nodeStream = new Readable({
    async read() {
      try {
        const { done, value } = await reader.read();
        if (done) {
          this.push(null);
          return;
        }
        received += value.byteLength;
        if (received > MAX_OUTPUT_BYTES) {
          await reader.cancel().catch(() => undefined);
          this.destroy(new Error("Media file exceeds the 250 MB maximum size limit."));
          return;
        }
        if (declaredLength > 0) {
          job.progress = Math.min(96, Math.max(8, Math.round((received / declaredLength) * 95)));
        } else {
          job.progress = Math.min(92, Math.max(10, job.progress + 2));
        }
        this.push(Buffer.from(value));
      } catch (err) {
        this.destroy(err instanceof Error ? err : new Error("Stream read failed"));
      }
    },
  });

  await pipeline(nodeStream, createWriteStream(job.filePath));
  const stat = await fs.stat(job.filePath);
  if (stat.size === 0) throw new Error("Downloaded file was empty.");

  job.sizeBytes = stat.size;
  job.progress = 100;
  job.stage = "Ready for download";
  job.status = "completed";
}

function spawnFfmpegWithProgress(
  job: DownloadJob,
  args: string[],
  durationSeconds?: number,
  timeoutMs = 180_000,
  initialStage = "Processing MP4 with FFmpeg…"
): Promise<void> {
  return new Promise((resolve, reject) => {
    job.status = "processing";
    job.stage = initialStage;
    job.progress = 8;

    const proc = spawn("ffmpeg", args, { shell: false, stdio: ["ignore", "ignore", "pipe"] });
    const timeout = setTimeout(() => {
      proc.kill("SIGKILL");
      reject(new Error("FFmpeg processing timed out."));
    }, timeoutMs);

    let errTail = "";
    proc.stderr.on("data", (chunk: Buffer) => {
      const text = chunk.toString();
      errTail = (errTail + text).slice(-1000);
      const timeMatch = text.match(/out_time_us=(\d+)/);
      if (timeMatch) {
        const secs = Number(timeMatch[1]) / 1_000_000;
        if (durationSeconds && durationSeconds > 0) {
          job.progress = Math.min(95, Math.max(10, Math.round((secs / durationSeconds) * 92)));
        } else {
          job.progress = Math.min(90, Math.max(12, job.progress + 3));
        }
      }
      if (text.includes("progress=end")) {
        job.stage = "Finalizing MP4 container…";
        job.progress = 97;
      }
    });

    proc.on("error", (err) => {
      clearTimeout(timerFallback(timeout));
      reject(err);
    });

    proc.on("close", async (code) => {
      clearTimeout(timeout);
      if (code !== 0) {
        reject(new Error(`FFmpeg failed to process the video${errTail ? `: ${errTail.split("\n").slice(-2).join(" ").trim()}` : "."}`));
        return;
      }
      try {
        const stat = await fs.stat(job.filePath);
        if (stat.size === 0) {
          reject(new Error("Processed MP4 file was empty."));
          return;
        }
        job.sizeBytes = stat.size;
        job.progress = 100;
        job.stage = "Ready for download";
        job.status = "completed";
        resolve();
      } catch (e) {
        reject(e);
      }
    });
  });
}

function timerFallback(t: ReturnType<typeof setTimeout>) {
  return t;
}

function runRemoteFfmpegJob(job: DownloadJob, entry: DownloadEntry, durationSeconds?: number): Promise<void> {
  const ua = entry.headers?.["User-Agent"] || BROWSER_UA;
  const extra = buildHeaderString(entry.headers);

  const args =
    entry.kind === "mux" && entry.audioUrl
      ? [
          "-y",
          "-loglevel",
          "error",
          "-progress",
          "pipe:2",
          "-user_agent",
          ua,
          ...(extra ? ["-headers", extra] : []),
          "-i",
          entry.url,
          "-user_agent",
          ua,
          ...(extra ? ["-headers", extra] : []),
          "-i",
          entry.audioUrl,
          "-map",
          "0:v:0",
          "-map",
          "1:a:0",
          "-c:v",
          "copy",
          "-c:a",
          "aac",
          "-shortest",
          "-movflags",
          "+faststart",
          "-fs",
          String(MAX_OUTPUT_BYTES),
          "-f",
          "mp4",
          job.filePath,
        ]
      : [
          "-y",
          "-loglevel",
          "error",
          "-progress",
          "pipe:2",
          "-user_agent",
          ua,
          ...(extra ? ["-headers", extra] : []),
          "-i",
          entry.url,
          "-c",
          "copy",
          "-bsf:a",
          "aac_adtstoasc",
          "-movflags",
          "+faststart",
          "-fs",
          String(MAX_OUTPUT_BYTES),
          "-f",
          "mp4",
          job.filePath,
        ];

  return spawnFfmpegWithProgress(job, args, durationSeconds, 120_000, "Packaging MP4 with FFmpeg…");
}

function runSourceTranscodeJob(job: DownloadJob, entry: DownloadEntry): Promise<void> {
  if (!entry.sourceId) {
    return Promise.reject(new Error("Missing source video reference."));
  }
  const source = getVideoSource(entry.sourceId);
  if (!source) {
    return Promise.reject(new Error("Source video expired. Please upload or analyze the video again."));
  }

  if (entry.kind === "audio") {
    if (!source.probe.hasAudio) {
      return Promise.reject(new Error("This video does not contain an audio track."));
    }
    const args = [
      "-y",
      "-loglevel",
      "error",
      "-progress",
      "pipe:2",
      "-i",
      source.filePath,
      "-vn",
      "-map",
      "0:a:0",
      "-c:a",
      "aac",
      "-b:a",
      "192k",
      "-movflags",
      "+faststart",
      "-fs",
      String(MAX_OUTPUT_BYTES),
      "-f",
      "mp4",
      job.filePath,
    ];
    return spawnFfmpegWithProgress(job, args, source.probe.durationSeconds, 180_000, "Extracting AAC audio…");
  }

  const targetHeight = entry.targetHeight ?? 0;
  const ext = path.extname(source.originalFilename).toLowerCase();
  const canStreamCopyNative =
    targetHeight === 0 &&
    (ext === ".mp4" || ext === ".m4v") &&
    source.probe.videoCodec === "h264" &&
    (!source.probe.hasAudio || source.probe.audioCodec === "aac");

  if (canStreamCopyNative) {
    const args = [
      "-y",
      "-loglevel",
      "error",
      "-progress",
      "pipe:2",
      "-i",
      source.filePath,
      "-map",
      "0:v:0",
      "-map",
      "0:a?",
      "-c",
      "copy",
      "-movflags",
      "+faststart",
      "-fs",
      String(MAX_OUTPUT_BYTES),
      "-f",
      "mp4",
      job.filePath,
    ];
    return spawnFfmpegWithProgress(job, args, source.probe.durationSeconds, 120_000, "Optimizing MP4 container…");
  }

  const isPortrait = source.probe.height > source.probe.width;
  const scaleFilter =
    targetHeight > 0
      ? isPortrait
        ? `scale='min(${targetHeight},iw)':-2`
        : `scale=-2:'min(${targetHeight},ih)'`
      : "scale=trunc(iw/2)*2:trunc(ih/2)*2";

  const args = [
    "-y",
    "-loglevel",
    "error",
    "-progress",
    "pipe:2",
    "-i",
    source.filePath,
    "-vf",
    scaleFilter,
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "23",
    "-pix_fmt",
    "yuv420p",
    "-map",
    "0:v:0",
    "-map",
    "0:a?",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "+faststart",
    "-fs",
    String(MAX_OUTPUT_BYTES),
    "-f",
    "mp4",
    job.filePath,
  ];

  const label = targetHeight > 0 ? `Encoding ${targetHeight}p MP4…` : "Encoding MP4 with FFmpeg…";
  return spawnFfmpegWithProgress(job, args, source.probe.durationSeconds, 180_000, label);
}

export async function createDownloadJob(token: string, durationSeconds?: number): Promise<DownloadJob | null> {
  const entry = getDownloadEntry(token);
  if (!entry) return null;

  if (entry.kind === "proxy" || entry.kind === "hls" || entry.kind === "mux") {
    await assertPublicUrl(new URL(entry.url));
    if (entry.audioUrl) await assertPublicUrl(new URL(entry.audioUrl));
  } else {
    if (!entry.sourceId || !getVideoSource(entry.sourceId)) {
      return null;
    }
  }

  await ensureProcessingDirs();
  void cleanupExpiredJobs();

  const id = randomUUID();
  const ext = path.extname(entry.filename) || ".mp4";
  const filePath = safePathInside(OUTPUT_DIR, `${id}${ext}`);
  const now = Date.now();

  const job: DownloadJob = {
    id,
    status: "queued",
    progress: 0,
    stage: "Queued for processing…",
    filename: entry.filename,
    contentType: entry.contentType || "video/mp4",
    filePath,
    createdAt: now,
    expiresAt: now + TEMP_TTL_MS,
  };

  getJobStore().set(id, job);

  void (async () => {
    try {
      if (entry.kind === "proxy") {
        await runProxyJob(job, entry);
      } else if (entry.kind === "transcode" || entry.kind === "audio") {
        await runSourceTranscodeJob(job, entry);
      } else {
        await runRemoteFfmpegJob(job, entry, durationSeconds);
      }
    } catch (err) {
      job.status = "failed";
      job.stage = "Processing failed";
      job.error = err instanceof Error ? err.message : "Could not process media file.";
      await fs.unlink(job.filePath).catch(() => undefined);
    }
  })();

  return job;
}

export function getDownloadJob(id: string): DownloadJob | null {
  if (!id || !isValidUuid(id)) return null;
  const job = getJobStore().get(id);
  if (!job) return null;
  if (job.expiresAt <= Date.now()) {
    getJobStore().delete(id);
    void fs.unlink(job.filePath).catch(() => undefined);
    return null;
  }
  return job;
}
