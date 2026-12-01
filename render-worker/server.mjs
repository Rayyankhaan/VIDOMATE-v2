import http from "node:http";
import { spawn } from "node:child_process";
import { randomUUID, timingSafeEqual } from "node:crypto";
import dns from "node:dns/promises";
import { createReadStream, createWriteStream } from "node:fs";
import fs from "node:fs/promises";
import net from "node:net";
import path from "node:path";
import { Readable } from "node:stream";

const PORT = Number(process.env.PORT || 10000);
const SECRET = (process.env.PROCESSOR_SECRET || "").trim();
const BASE_DIR = path.resolve(process.env.VIDOMATE_TMP_DIR || "/tmp/vidomate-worker");
const SOURCE_DIR = path.join(BASE_DIR, "sources");
const OUTPUT_DIR = path.join(BASE_DIR, "outputs");
const CHUNK_DIR = path.join(BASE_DIR, "chunks");

const TTL_MS = 15 * 60 * 1000;
const ENV_MAX_MB = Number(process.env.MAX_UPLOAD_MB || 100);
const MAX_UPLOAD_BYTES = Math.min(Math.max(Number.isFinite(ENV_MAX_MB) ? ENV_MAX_MB : 100, 10), 250) * 1024 * 1024;
const MAX_OUTPUT_BYTES = 250 * 1024 * 1024;
const MAX_DURATION_SEC = Math.max(Number(process.env.MAX_VIDEO_DURATION_SEC || 1800) || 1800, 60);
const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";

const ALLOWED_EXTS = new Set([".mp4", ".mov", ".webm", ".mkv", ".m4v"]);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const sources = new Map();
const tokens = new Map();
const jobs = new Map();

function safeInside(base, ...parts) {
  const b = path.resolve(base);
  const r = path.resolve(b, ...parts);
  if (r !== b && !r.startsWith(b + path.sep)) {
    throw new Error("Path traversal blocked");
  }
  return r;
}

async function ensureDirs() {
  await Promise.all([
    fs.mkdir(SOURCE_DIR, { recursive: true }),
    fs.mkdir(OUTPUT_DIR, { recursive: true }),
    fs.mkdir(CHUNK_DIR, { recursive: true }),
  ]);
}

function isAuthorized(req) {
  if (!SECRET) return false;
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) return false;
  const provided = auth.slice(7).trim();
  const a = Buffer.from(provided);
  const b = Buffer.from(SECRET);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const p = ip.split(".").map(Number);
    if (p.length !== 4 || p.some(Number.isNaN)) return true;
    const [a, b] = p;
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    );
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === "::" || lower === "::1") return true;
    if (lower.startsWith("::ffff:")) return isPrivateIp(lower.slice(7));
    if (lower.startsWith("fc") || lower.startsWith("fd")) return true;
    if (/^fe[89ab]/.test(lower)) return true;
    return false;
  }
  return true;
}

async function assertPublicUrl(url) {
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Only http(s) URLs are allowed.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (!host || host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Non-public hosts are blocked.");
  }
  if (net.isIP(host)) {
    if (isPrivateIp(host)) throw new Error("Private IP addresses are blocked.");
    return;
  }
  const addrs = await dns.lookup(host, { all: true });
  if (!addrs.length) throw new Error("Host could not be resolved.");
  for (const a of addrs) {
    if (isPrivateIp(a.address)) throw new Error("Resolved private IP blocked.");
  }
}

async function fetchPublicWithRedirects(endpoint, opts = {}) {
  let current = new URL(endpoint);
  for (let hop = 0; hop <= 5; hop++) {
    await assertPublicUrl(current);
    const res = await fetch(current, {
      method: "GET",
      headers: opts.headers,
      redirect: "manual",
      cache: "no-store",
      signal: opts.signal,
    });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      await res.body?.cancel().catch(() => undefined);
      if (!loc || hop === 5) throw new Error("Too many redirects.");
      current = new URL(loc, current);
      continue;
    }
    return { response: res, finalUrl: current.toString() };
  }
  throw new Error("Too many redirects.");
}

function hasValidVideoSignature(buf) {
  if (buf.length < 12) return false;
  const box = buf.subarray(4, 8).toString("ascii");
  if (["ftyp", "moov", "mdat", "wide", "free", "skip"].includes(box)) return true;
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) return true;
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "AVI ") return true;
  if (buf.subarray(0, 3).toString("ascii") === "FLV" || buf[0] === 0x47) return true;
  return false;
}

function sanitizeFilename(title, suffix, ext) {
  const base = (title || "vidomate-media")
    .replace(/[^\p{L}\p{N}\s._-]+/gu, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64)
    .replace(/^-+|-+$/g, "");
  const cleanBase = base || "vidomate-media";
  const cleanSuffix = suffix ? `-${suffix.replace(/[^a-zA-Z0-9_-]+/g, "")}` : "";
  const cleanExt = ext.replace(/[^a-zA-Z0-9]+/g, "").toLowerCase() || "mp4";
  return `${cleanBase}${cleanSuffix}.${cleanExt}`;
}

function computeScaledDimensions(srcW, srcH, targetShortSide) {
  const even = (n) => Math.max(2, Math.floor(n / 2) * 2);
  if (targetShortSide <= 0) return { width: even(srcW), height: even(srcH) };
  if (srcW >= srcH) {
    const h = Math.min(targetShortSide, srcH);
    return { width: even(Math.round((srcW * h) / srcH)), height: even(h) };
  }
  const w = Math.min(targetShortSide, srcW);
  return { width: even(w), height: even(Math.round((srcH * w) / srcW)) };
}

function buildResolutionOptions(width, height) {
  const shortSide = Math.min(width, height);
  const presets = [1080, 720, 480, 360].filter((p) => shortSide >= p);
  const opts = presets.map((p) => {
    const d = computeScaledDimensions(width, height, p);
    const labelPrefix = p === 1080 ? "1080p Full HD" : p === 720 ? "720p HD" : p === 480 ? "480p SD" : "360p";
    return {
      id: `mp4-${p}p`,
      label: `${labelPrefix} MP4`,
      quality: `${p}p`,
      targetHeight: p,
      width: d.width,
      height: d.height,
    };
  });
  if (!presets.includes(shortSide) || opts.length === 0) {
    const d = computeScaledDimensions(width, height, 0);
    opts.unshift({
      id: "mp4-original",
      label: `Original (${d.width}×${d.height}) MP4`,
      quality: `${shortSide}p`,
      targetHeight: 0,
      width: d.width,
      height: d.height,
    });
  }
  return opts;
}

async function probeVideoFile(filePath) {
  const stat = await fs.stat(filePath);
  if (stat.size === 0) throw new Error("Video file is empty.");
  if (stat.size > MAX_UPLOAD_BYTES) throw new Error("Video exceeds upload size limit.");

  const raw = await new Promise((resolve, reject) => {
    const proc = spawn("ffprobe", ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", filePath], {
      shell: false,
      stdio: ["ignore", "pipe", "pipe"],
    });
    const chunks = [];
    const timer = setTimeout(() => {
      proc.kill("SIGKILL");
      reject(new Error("ffprobe timed out."));
    }, 15_000);
    proc.stdout.on("data", (c) => chunks.push(c));
    proc.on("error", (e) => {
      clearTimeout(timer);
      reject(e);
    });
    proc.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) reject(new Error("Invalid or unreadable video stream."));
      else resolve(Buffer.concat(chunks).toString("utf8"));
    });
  });

  const parsed = JSON.parse(raw);
  const streams = parsed.streams || [];
  const video = streams.find((s) => s.codec_type === "video" && s.disposition?.attached_pic !== 1);
  if (!video?.width || !video?.height || video.width < 16 || video.height < 16) {
    throw new Error("No valid video stream found.");
  }
  const audio = streams.find((s) => s.codec_type === "audio");
  const dur = Number(parsed.format?.duration ?? video.duration);
  const durationSeconds = Number.isFinite(dur) && dur > 0 ? Math.round(dur * 10) / 10 : undefined;
  if (durationSeconds && durationSeconds > MAX_DURATION_SEC) {
    throw new Error("Video duration exceeds maximum allowed limit.");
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

function extractThumb(inputPath, thumbPath, durationSeconds) {
  const seek = durationSeconds && durationSeconds > 1.5 ? Math.min(1.2, durationSeconds * 0.25) : 0;
  return new Promise((resolve) => {
    const args = [
      "-y",
      "-loglevel",
      "error",
      ...(seek > 0 ? ["-ss", seek.toFixed(2)] : []),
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
    const proc = spawn("ffmpeg", args, { shell: false, stdio: "ignore" });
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
      if (code !== 0) return resolve(false);
      try {
        const s = await fs.stat(thumbPath);
        resolve(s.size > 0);
      } catch {
        resolve(false);
      }
    });
  });
}

async function registerSource({ id, filePath, originalFilename, sourceKind, canonicalUrl }) {
  const handle = await fs.open(filePath, "r");
  let sigOk = false;
  try {
    const buf = Buffer.alloc(32);
    const { bytesRead } = await handle.read(buf, 0, 32, 0);
    sigOk = hasValidVideoSignature(buf.subarray(0, bytesRead));
  } finally {
    await handle.close();
  }
  if (!sigOk) {
    await fs.unlink(filePath).catch(() => undefined);
    throw new Error("Unsupported or corrupted video file.");
  }

  const probe = await probeVideoFile(filePath).catch(async (err) => {
    await fs.unlink(filePath).catch(() => undefined);
    throw err;
  });

  const thumbPath = safeInside(SOURCE_DIR, `${id}-thumb.jpg`);
  const thumbOk = await extractThumb(filePath, thumbPath, probe.durationSeconds);

  const cleanTitle =
    path.basename(originalFilename, path.extname(originalFilename)).replace(/[-_]+/g, " ").trim() || "Video File";

  const now = Date.now();
  sources.set(id, {
    id,
    sourceKind,
    title: cleanTitle,
    originalFilename,
    canonicalUrl,
    filePath,
    thumbPath: thumbOk ? thumbPath : undefined,
    probe,
    expiresAt: now + TTL_MS,
  });

  const expiresAtIso = new Date(now + TTL_MS).toISOString();
  const opts = buildResolutionOptions(probe.width, probe.height);
  const formats = opts.map((opt) => {
    const tok = randomUUID();
    tokens.set(tok, {
      kind: "transcode",
      sourceId: id,
      targetHeight: opt.targetHeight,
      filename: sanitizeFilename(cleanTitle, opt.quality, "mp4"),
      contentType: "video/mp4",
      expiresAt: now + TTL_MS,
    });
    return {
      id: opt.id,
      label: opt.label,
      container: "mp4",
      quality: opt.quality,
      width: opt.width,
      height: opt.height,
      hasAudio: probe.hasAudio,
      expiresAt: expiresAtIso,
      href: `/api/download?token=${encodeURIComponent(tok)}`,
    };
  });

  if (probe.hasAudio) {
    const audTok = randomUUID();
    tokens.set(audTok, {
      kind: "audio",
      sourceId: id,
      filename: sanitizeFilename(cleanTitle, "audio", "m4a"),
      contentType: "audio/mp4",
      expiresAt: now + TTL_MS,
    });
    formats.push({
      id: "audio-m4a",
      label: "Audio Only (AAC)",
      container: "m4a",
      quality: "192k",
      hasAudio: true,
      expiresAt: expiresAtIso,
      href: `/api/download?token=${encodeURIComponent(audTok)}`,
    });
  }

  return {
    status: "ok",
    platform: null,
    platformName: sourceKind === "upload" ? "Uploaded Video" : "Direct Video URL",
    sourceKind,
    expiresAt: expiresAtIso,
    downloadSupport: "available",
    media: {
      title: cleanTitle,
      creator: sourceKind === "upload" ? "Uploaded video" : "Direct video URL",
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
      sourceKind,
      mediaType: "video",
      canonicalUrl,
      formats,
    },
    actions:
      sourceKind === "direct_url"
        ? [{ id: "open-original", kind: "open_original", label: "Open source URL", href: canonicalUrl }]
        : [],
    notices: [
      `Inspected via FFprobe (${probe.width}×${probe.height}, ${probe.videoCodec.toUpperCase()}). Temporary files expire after 15 minutes.`,
    ],
  };
}

function spawnFfmpegJob(job, args, durationSeconds, stage) {
  return new Promise((resolve, reject) => {
    job.status = "processing";
    job.stage = stage;
    job.progress = 8;

    const proc = spawn("ffmpeg", args, { shell: false, stdio: ["ignore", "ignore", "pipe"] });
    const timer = setTimeout(() => {
      proc.kill("SIGKILL");
      reject(new Error("FFmpeg processing timed out."));
    }, 180_000);

    proc.stderr.on("data", (c) => {
      const text = c.toString();
      const m = text.match(/out_time_us=(\d+)/);
      if (m) {
        const secs = Number(m[1]) / 1_000_000;
        job.progress =
          durationSeconds && durationSeconds > 0
            ? Math.min(95, Math.max(10, Math.round((secs / durationSeconds) * 92)))
            : Math.min(90, Math.max(12, job.progress + 3));
      }
      if (text.includes("progress=end")) {
        job.stage = "Finalizing MP4 container…";
        job.progress = 97;
      }
    });

    proc.on("error", (e) => {
      clearTimeout(timer);
      reject(e);
    });
    proc.on("close", async (code) => {
      clearTimeout(timer);
      if (code !== 0) return reject(new Error("FFmpeg failed to process video."));
      const stat = await fs.stat(job.filePath).catch(() => null);
      if (!stat || stat.size === 0) return reject(new Error("Processed file was empty."));
      job.sizeBytes = stat.size;
      job.progress = 100;
      job.stage = "Ready for download";
      job.status = "completed";
      resolve();
    });
  });
}

async function runJobEntry(job, entry, durationSeconds) {
  if (entry.kind === "transcode" || entry.kind === "audio") {
    const src = sources.get(entry.sourceId);
    if (!src || src.expiresAt <= Date.now()) throw new Error("Source video expired.");

    if (entry.kind === "audio") {
      if (!src.probe.hasAudio) throw new Error("Video has no audio track.");
      return spawnFfmpegJob(
        job,
        [
          "-y",
          "-loglevel",
          "error",
          "-progress",
          "pipe:2",
          "-i",
          src.filePath,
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
        ],
        src.probe.durationSeconds,
        "Extracting AAC audio…"
      );
    }

    const th = entry.targetHeight || 0;
    const isPortrait = src.probe.height > src.probe.width;
    const scale =
      th > 0
        ? isPortrait
          ? `scale='min(${th},iw)':-2`
          : `scale=-2:'min(${th},ih)'`
        : "scale=trunc(iw/2)*2:trunc(ih/2)*2";

    return spawnFfmpegJob(
      job,
      [
        "-y",
        "-loglevel",
        "error",
        "-progress",
        "pipe:2",
        "-i",
        src.filePath,
        "-vf",
        scale,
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
      ],
      src.probe.durationSeconds,
      th > 0 ? `Encoding ${th}p MP4…` : "Encoding MP4…"
    );
  }

  await assertPublicUrl(new URL(entry.url));
  if (entry.audioUrl) await assertPublicUrl(new URL(entry.audioUrl));

  if (entry.kind === "proxy") {
    job.status = "processing";
    job.stage = "Downloading media stream…";
    job.progress = 10;
    const { response: r } = await fetchPublicWithRedirects(entry.url, {
      headers: { "User-Agent": BROWSER_UA, ...(entry.headers || {}) },
      signal: AbortSignal.timeout(120_000),
    });
    if (!r.ok || !r.body) throw new Error(`Source returned HTTP ${r.status}`);
    const writer = createWriteStream(job.filePath);
    const reader = r.body.getReader();
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_OUTPUT_BYTES) throw new Error("Media exceeds 250 MB limit.");
      writer.write(Buffer.from(value));
    }
    await new Promise((res, rej) => {
      writer.end(res);
      writer.on("error", rej);
    });
    const stat = await fs.stat(job.filePath);
    job.sizeBytes = stat.size;
    job.progress = 100;
    job.stage = "Ready for download";
    job.status = "completed";
    return;
  }

  const ua = entry.headers?.["User-Agent"] || BROWSER_UA;
  const extraLines = Object.entries(entry.headers || {})
    .filter(([k]) => k.toLowerCase() !== "user-agent")
    .map(([k, v]) => `${k}: ${v}`);
  const extra = extraLines.length ? `${extraLines.join("\r\n")}\r\n` : "";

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

  return spawnFfmpegJob(job, args, durationSeconds, "Packaging MP4 with FFmpeg…");
}

function startJob(entry, durationSeconds) {
  const id = randomUUID();
  const ext = path.extname(entry.filename || "") || ".mp4";
  const filePath = safeInside(OUTPUT_DIR, `${id}${ext}`);
  const now = Date.now();
  const job = {
    id,
    status: "queued",
    progress: 0,
    stage: "Queued for processing…",
    filename: entry.filename || "vidomate-video.mp4",
    contentType: entry.contentType || "video/mp4",
    filePath,
    expiresAt: now + TTL_MS,
  };
  jobs.set(id, job);
  void runJobEntry(job, entry, durationSeconds).catch(async (err) => {
    job.status = "failed";
    job.stage = "Processing failed";
    job.error = err instanceof Error ? err.message : "Processing failed.";
    await fs.unlink(job.filePath).catch(() => undefined);
  });
  return job;
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  const chunks = [];
  let len = 0;
  for await (const c of req) {
    len += c.length;
    if (len > maxBytes) throw new Error("Request body too large.");
    chunks.push(c);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

async function sweepExpired() {
  const now = Date.now();
  for (const [k, v] of tokens) if (v.expiresAt <= now) tokens.delete(k);
  for (const [k, v] of sources) {
    if (v.expiresAt <= now) {
      sources.delete(k);
      await fs.unlink(v.filePath).catch(() => undefined);
      if (v.thumbPath) await fs.unlink(v.thumbPath).catch(() => undefined);
    }
  }
  for (const [k, v] of jobs) {
    if (v.expiresAt <= now) {
      jobs.delete(k);
      await fs.unlink(v.filePath).catch(() => undefined);
    }
  }
  for (const dir of [SOURCE_DIR, OUTPUT_DIR, CHUNK_DIR]) {
    const entries = await fs.readdir(dir).catch(() => []);
    for (const name of entries) {
      const full = path.join(dir, name);
      const stat = await fs.stat(full).catch(() => null);
      if (stat && now - stat.mtimeMs > TTL_MS) {
        await fs.rm(full, { recursive: true, force: true }).catch(() => undefined);
      }
    }
  }
}

setInterval(() => void sweepExpired(), 5 * 60 * 1000).unref();

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

    if (req.method === "GET" && reqUrl.pathname === "/health") {
      return sendJson(res, 200, { status: "ok", time: new Date().toISOString() });
    }

    if (!isAuthorized(req)) {
      return sendJson(res, 401, { error: "Unauthorized worker request." });
    }

    await ensureDirs();

    if (req.method === "POST" && reqUrl.pathname === "/worker/upload") {
      const webReq = new Request(`http://localhost${reqUrl.pathname}`, {
        method: "POST",
        headers: req.headers,
        body: Readable.toWeb(req),
        duplex: "half",
      });
      const fd = await webReq.formData();
      const file = fd.get("file");
      if (!(file instanceof File)) return sendJson(res, 400, { error: "Missing file." });
      const ext = path.extname(file.name).toLowerCase();
      if (!ALLOWED_EXTS.has(ext)) return sendJson(res, 400, { error: "Unsupported video format." });
      if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) return sendJson(res, 400, { error: "Invalid file size." });

      const id = randomUUID();
      const dest = safeInside(SOURCE_DIR, `${id}${ext}`);
      await fs.writeFile(dest, Buffer.from(await file.arrayBuffer()));
      const analysis = await registerSource({
        id,
        filePath: dest,
        originalFilename: file.name,
        sourceKind: "upload",
        canonicalUrl: `upload://${id}`,
      });
      return sendJson(res, 200, analysis);
    }

    if (req.method === "POST" && reqUrl.pathname === "/worker/upload/chunk") {
      const uploadId = reqUrl.searchParams.get("uploadId") || "";
      const chunkIndex = Number(reqUrl.searchParams.get("chunkIndex"));
      const totalChunks = Number(reqUrl.searchParams.get("totalChunks"));
      const filename = reqUrl.searchParams.get("filename") || "";
      const ext = path.extname(filename).toLowerCase();
      if (!UUID_RE.test(uploadId) || !ALLOWED_EXTS.has(ext) || !Number.isInteger(chunkIndex) || !Number.isInteger(totalChunks)) {
        return sendJson(res, 400, { error: "Invalid chunk upload metadata." });
      }
      const chunks = [];
      let size = 0;
      for await (const c of req) {
        size += c.length;
        if (size > 4 * 1024 * 1024) return sendJson(res, 400, { error: "Chunk too large." });
        chunks.push(c);
      }
      const sessionDir = safeInside(CHUNK_DIR, uploadId);
      await fs.mkdir(sessionDir, { recursive: true });
      await fs.writeFile(safeInside(sessionDir, `${String(chunkIndex).padStart(5, "0")}.part`), Buffer.concat(chunks));
      if (chunkIndex < totalChunks - 1) return sendJson(res, 200, { ok: true, completed: false });

      const dest = safeInside(SOURCE_DIR, `${uploadId}${ext}`);
      const writer = createWriteStream(dest);
      let total = 0;
      for (let i = 0; i < totalChunks; i++) {
        const part = await fs.readFile(safeInside(sessionDir, `${String(i).padStart(5, "0")}.part`));
        total += part.length;
        if (total > MAX_UPLOAD_BYTES) {
          writer.destroy();
          await fs.unlink(dest).catch(() => undefined);
          await fs.rm(sessionDir, { recursive: true, force: true }).catch(() => undefined);
          return sendJson(res, 413, { error: "File exceeds max upload limit." });
        }
        writer.write(part);
      }
      await new Promise((r) => writer.end(r));
      await fs.rm(sessionDir, { recursive: true, force: true }).catch(() => undefined);
      const analysis = await registerSource({
        id: uploadId,
        filePath: dest,
        originalFilename: filename,
        sourceKind: "upload",
        canonicalUrl: `upload://${uploadId}`,
      });
      return sendJson(res, 200, { ok: true, completed: true, analysis });
    }

    if (req.method === "POST" && reqUrl.pathname === "/worker/analyze-direct") {
      const body = await readJsonBody(req);
      const parsed = new URL(String(body.url || ""));
      const { response: r, finalUrl } = await fetchPublicWithRedirects(parsed.toString(), {
        headers: { "User-Agent": BROWSER_UA },
        signal: AbortSignal.timeout(45_000),
      });
      const rawType = (r.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
      const urlExt = path.extname(new URL(finalUrl).pathname).toLowerCase();
      const ext = ALLOWED_EXTS.has(urlExt) ? urlExt : rawType === "video/webm" ? ".webm" : rawType === "video/quicktime" ? ".mov" : ".mp4";
      if (!r.ok || !r.body || (!rawType.startsWith("video/") && !(rawType === "application/octet-stream" && ALLOWED_EXTS.has(urlExt)))) {
        await r.body?.cancel().catch(() => undefined);
        return sendJson(res, 400, {
          status: "invalid_url",
          platform: null,
          message: "URL did not return a direct video stream.",
          actions: [],
          downloadSupport: "not_offered",
        });
      }
      const id = randomUUID();
      const dest = safeInside(SOURCE_DIR, `${id}${ext}`);
      const writer = createWriteStream(dest);
      const reader = r.body.getReader();
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        received += value.byteLength;
        if (received > MAX_UPLOAD_BYTES) {
          writer.destroy();
          await fs.unlink(dest).catch(() => undefined);
          return sendJson(res, 400, {
            status: "invalid_url",
            platform: null,
            message: "Remote video exceeds size limit.",
            actions: [],
            downloadSupport: "not_offered",
          });
        }
        writer.write(Buffer.from(value));
      }
      await new Promise((resEnd) => writer.end(resEnd));
      const analysis = await registerSource({
        id,
        filePath: dest,
        originalFilename: path.basename(new URL(finalUrl).pathname) || `video${ext}`,
        sourceKind: "direct_url",
        canonicalUrl: finalUrl,
      });
      return sendJson(res, 200, analysis);
    }

    if (req.method === "POST" && reqUrl.pathname === "/worker/jobs") {
      const body = await readJsonBody(req);
      const entry = tokens.get(String(body.token || ""));
      if (!entry || entry.expiresAt <= Date.now()) {
        return sendJson(res, 410, { error: "Download link expired. Refresh to generate a new link.", expired: true });
      }
      const job = startJob(entry, typeof body.durationSeconds === "number" ? body.durationSeconds : undefined);
      return sendJson(res, 202, { jobId: job.id, status: job.status, progress: job.progress, stage: job.stage, filename: job.filename });
    }

    if (req.method === "POST" && reqUrl.pathname === "/worker/jobs/from-entry") {
      const body = await readJsonBody(req);
      const job = startJob(body.entry, typeof body.durationSeconds === "number" ? body.durationSeconds : undefined);
      return sendJson(res, 202, { jobId: job.id, status: job.status, progress: job.progress, stage: job.stage, filename: job.filename });
    }

    const srcMatch = reqUrl.pathname.match(/^\/worker\/sources\/([^/]+)\/(thumbnail|preview)$/);
    if (req.method === "GET" && srcMatch) {
      const [, id, asset] = srcMatch;
      const src = UUID_RE.test(id) ? sources.get(id) : null;
      if (!src || src.expiresAt <= Date.now()) return sendJson(res, 404, { error: "Source not found." });
      const filePath = asset === "thumbnail" ? src.thumbPath : src.filePath;
      if (!filePath) return sendJson(res, 404, { error: "Asset not available." });
      const stat = await fs.stat(filePath);
      res.writeHead(200, {
        "Content-Type": asset === "thumbnail" ? "image/jpeg" : "video/mp4",
        "Content-Length": stat.size,
        "Cache-Control": "no-store",
      });
      return createReadStream(filePath).pipe(res);
    }

    const jobDlMatch = reqUrl.pathname.match(/^\/worker\/jobs\/([^/]+)\/download$/);
    if (req.method === "GET" && jobDlMatch) {
      const id = jobDlMatch[1];
      const job = UUID_RE.test(id) ? jobs.get(id) : null;
      if (!job || job.expiresAt <= Date.now()) {
        return sendJson(res, 410, { error: "Download link expired. Refresh to generate a new link.", expired: true });
      }
      if (job.status !== "completed") return sendJson(res, 409, { error: "Job not ready." });
      const stat = await fs.stat(job.filePath);
      const ascii = job.filename.replace(/[^\x20-\x7E]+/g, "_").replace(/["\\]/g, "_");
      res.writeHead(200, {
        "Content-Type": job.contentType,
        "Content-Length": stat.size,
        "Content-Disposition": `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(job.filename)}`,
        "Cache-Control": "no-store",
      });
      return createReadStream(job.filePath).pipe(res);
    }

    const jobMatch = reqUrl.pathname.match(/^\/worker\/jobs\/([^/]+)$/);
    if (req.method === "GET" && jobMatch) {
      const id = jobMatch[1];
      const job = UUID_RE.test(id) ? jobs.get(id) : null;
      if (!job || job.expiresAt <= Date.now()) {
        return sendJson(res, 410, { error: "Download link expired. Refresh to generate a new link.", expired: true });
      }
      return sendJson(res, 200, {
        id: job.id,
        status: job.status,
        progress: job.progress,
        stage: job.stage,
        filename: job.filename,
        contentType: job.contentType,
        sizeBytes: job.sizeBytes,
        error: job.error,
      });
    }

    sendJson(res, 404, { error: "Not found." });
  } catch (err) {
    sendJson(res, 500, { error: err instanceof Error ? err.message : "Internal worker error." });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`VidoMate FFmpeg worker listening on :${PORT}`);
});
