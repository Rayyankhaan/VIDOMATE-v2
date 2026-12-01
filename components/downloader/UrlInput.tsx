"use client";

import { ArrowRight, ClipboardPaste, FileVideo, History, Link2, Loader2, Trash2, UploadCloud, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { trackEvent } from "@/lib/analytics/events";
import type { LocaleDictionary } from "@/lib/i18n/types";
import { PLATFORM_LIST, PLATFORMS } from "@/lib/platforms/catalog";
import { detectPlatform } from "@/lib/platforms/detector";
import { formatBytes } from "@/lib/utils/format";
import { parseUserUrl } from "@/lib/validation/url";
import type { AnalysisResult } from "@/types/media";
import type { PlatformId } from "@/types/platform";
import { AnalysisLoader } from "./AnalysisLoader";
import { ErrorState } from "./ErrorState";
import { ResultCard } from "./ResultCard";

type InputMode = "url" | "upload";

type State =
  | { phase: "idle" }
  | { phase: "loading"; platform: PlatformId | null; mode: InputMode }
  | { phase: "done"; result: AnalysisResult }
  | { phase: "error"; title?: string; message: string };

interface RecentItem {
  url: string;
  platform: PlatformId;
  title: string;
  formatCount: number;
}

const SUPPORTED_NAMES = PLATFORM_LIST.map((p) => p.name).join(", ");
const RECENT_KEY = "vm-recent-links";
const MAX_UPLOAD_MB = 100;
const MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024;
const DIRECT_UPLOAD_THRESHOLD = 3 * 1024 * 1024; // chunks > 3 MB avoid Vercel's 4.5 MB payload cap
const CHUNK_SIZE = 2.5 * 1024 * 1024;
const ALLOWED_EXT_RE = /\.(mp4|mov|webm|mkv|m4v)$/i;

const SAMPLES: { platform: PlatformId; label: string; url: string }[] = [
  { platform: "tiktok", label: "TikTok video", url: "https://www.tiktok.com/@tiktok/video/7106594312292453675" },
  { platform: "dailymotion", label: "Dailymotion clip", url: "https://www.dailymotion.com/video/x84sh87" },
  { platform: "pinterest", label: "Pinterest pin", url: "https://www.pinterest.com/pin/99360735500167749/" },
];

export function UrlInput({
  platformHint,
  large = false,
  copy,
  localePrefix = "",
}: {
  platformHint?: PlatformId;
  large?: boolean;
  copy?: Partial<LocaleDictionary["hero"]>;
  localePrefix?: string;
}) {
  const inputId = useId();
  const hintId = useId();
  const fileInputId = useId();

  const [mode, setMode] = useState<InputMode>("url");
  const [value, setValue] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [state, setState] = useState<State>({ phase: "idle" });
  const [pasteNote, setPasteNote] = useState<string | null>(null);
  const [recent, setRecent] = useState<RecentItem[]>([]);

  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RecentItem[];
        if (Array.isArray(parsed)) setRecent(parsed.slice(0, 4));
      }
    } catch {
      /* ignore storage errors */
    }
  }, []);

  function saveRecent(url: string, result: AnalysisResult) {
    if (!result.platform || result.status !== "ok") return;
    const item: RecentItem = {
      url,
      platform: result.platform,
      title: result.media?.title || `${PLATFORMS[result.platform].name} media`,
      formatCount: result.media?.formats.length ?? 0,
    };
    setRecent((prev) => {
      const next = [item, ...prev.filter((x) => x.url !== url)].slice(0, 4);
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  function clearRecent() {
    setRecent([]);
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch {
      /* ignore */
    }
  }

  const parsedInput = useMemo(() => {
    if (!value.trim()) return null;
    return parseUserUrl(value);
  }, [value]);

  const detected = useMemo<PlatformId | null>(() => {
    return parsedInput?.ok ? detectPlatform(parsedInput.url) : null;
  }, [parsedInput]);

  const isDirectVideoHint = useMemo(() => {
    if (!parsedInput?.ok || detected) return false;
    return /\.(mp4|mov|webm|mkv|m4v)(\?|$)/i.test(parsedInput.url.pathname);
  }, [parsedInput, detected]);

  const mismatch = platformHint && detected && detected !== platformHint ? detected : null;

  async function runAnalyze(rawUrl: string) {
    setPasteNote(null);

    const parsed = parseUserUrl(rawUrl);
    if (!parsed.ok) {
      trackEvent("analyze_error", { error_type: "invalid_url", download_status: "failed" });
      setState({ phase: "error", title: "Check your link", message: parsed.reason });
      inputRef.current?.focus();
      return;
    }

    const platform = detectPlatform(parsed.url);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setState({ phase: "loading", platform, mode: "url" });
    trackEvent("search", { search_term: platform ?? "direct_video_url", platform: platform ?? "direct_url" });

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: parsed.url.toString() }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(45_000)]),
      });
      const data = (await res.json()) as AnalysisResult;
      if (!data || typeof data.status !== "string") throw new Error("bad response");

      if (data.status === "ok") {
        trackEvent("analyze_success", {
          platform: platform ?? "direct_url",
          downloadSupport: data.downloadSupport,
          download_status: data.downloadSupport === "available" ? "available" : "not_offered",
          formatCount: data.media?.formats?.length ?? 0,
        });
      } else {
        trackEvent("analyze_error", {
          platform: platform ?? "direct_url",
          error_type: data.status,
          downloadSupport: data.downloadSupport,
          download_status: "failed",
        });
      }

      if (data.status === "invalid_url" || data.status === "rate_limited" || data.status === "error") {
        setState({
          phase: "error",
          title:
            data.status === "rate_limited"
              ? "Slow down a little"
              : data.status === "invalid_url"
                ? "Unsupported or invalid URL"
                : "Couldn't complete the check",
          message:
            data.message ??
            `Supported platforms: ${SUPPORTED_NAMES}, plus direct public MP4/MOV/WebM video links.`,
        });
      } else {
        setState({ phase: "done", result: data });
        saveRecent(parsed.url.toString(), data);
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      trackEvent("analyze_error", { platform: platform ?? "direct_url", error_type: "network_error", download_status: "failed" });
      setState({
        phase: "error",
        title: "Network problem",
        message:
          err instanceof DOMException && err.name === "TimeoutError"
            ? "The request took too long. Please try again."
            : "We couldn't reach VidoMate. Check your connection and try again.",
      });
    }
  }

  function validatePickedFile(file: File): string | null {
    if (!ALLOWED_EXT_RE.test(file.name)) {
      return "Unsupported file format. Please choose an MP4, MOV, WebM, MKV, or M4V video.";
    }
    if (file.size === 0) {
      return "The selected video file is empty.";
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return `Video file exceeds the ${MAX_UPLOAD_MB} MB upload limit.`;
    }
    return null;
  }

  function handleFileSelected(file: File | null) {
    if (!file) return;
    const err = validatePickedFile(file);
    if (err) {
      setSelectedFile(null);
      setState({ phase: "error", title: "Invalid video file", message: err });
      return;
    }
    setSelectedFile(file);
    setUploadProgress(0);
    setState({ phase: "idle" });
  }

  async function runUpload(file: File) {
    const err = validatePickedFile(file);
    if (err) {
      setState({ phase: "error", title: "Invalid video file", message: err });
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState({ phase: "loading", platform: null, mode: "upload" });
    setUploadProgress(4);
    trackEvent("search", { search_term: "upload_video", platform: "upload" });

    try {
      let analysis: AnalysisResult;

      if (file.size <= DIRECT_UPLOAD_THRESHOLD) {
        const fd = new FormData();
        fd.append("file", file, file.name);
        setUploadProgress(35);
        const res = await fetch("/api/upload", {
          method: "POST",
          body: fd,
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(60_000)]),
        });
        const payload = (await res.json()) as AnalysisResult & { error?: string };
        if (!res.ok) {
          throw new Error(payload.error || "Video upload failed.");
        }
        setUploadProgress(100);
        analysis = payload;
      } else {
        const uploadId = crypto.randomUUID();
        const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
        let finalAnalysis: AnalysisResult | null = null;

        for (let idx = 0; idx < totalChunks; idx++) {
          const start = idx * CHUNK_SIZE;
          const end = Math.min(start + CHUNK_SIZE, file.size);
          const slice = file.slice(start, end);
          const qs = new URLSearchParams({
            uploadId,
            chunkIndex: String(idx),
            totalChunks: String(totalChunks),
            filename: file.name,
            mimeType: file.type || "video/mp4",
          });

          const res = await fetch(`/api/upload/chunk?${qs.toString()}`, {
            method: "POST",
            headers: { "Content-Type": "application/octet-stream" },
            body: slice,
            signal: AbortSignal.any([controller.signal, AbortSignal.timeout(60_000)]),
          });
          const payload = (await res.json()) as {
            ok?: boolean;
            completed?: boolean;
            analysis?: AnalysisResult;
            error?: string;
          };
          if (!res.ok) {
            throw new Error(payload.error || "Chunk upload failed.");
          }

          setUploadProgress(Math.min(96, Math.round(((idx + 1) / totalChunks) * 95)));
          if (payload.completed && payload.analysis) {
            finalAnalysis = payload.analysis;
          }
        }

        if (!finalAnalysis) {
          throw new Error("Video upload finished without analysis result.");
        }
        setUploadProgress(100);
        analysis = finalAnalysis;
      }

      trackEvent("analyze_success", {
        platform: "upload",
        downloadSupport: analysis.downloadSupport,
        download_status: "available",
        formatCount: analysis.media?.formats?.length ?? 0,
      });
      setState({ phase: "done", result: analysis });
    } catch (uploadErr) {
      if (controller.signal.aborted) return;
      const msg = uploadErr instanceof Error ? uploadErr.message : "Could not upload or inspect this video.";
      trackEvent("analyze_error", { platform: "upload", error_type: "upload_failed", download_status: "failed" });
      setState({ phase: "error", title: "Upload failed", message: msg });
      setUploadProgress(0);
    }
  }

  function analyze(e?: React.FormEvent) {
    e?.preventDefault();
    if (mode === "upload") {
      if (!selectedFile) {
        setState({ phase: "error", title: "Choose a video", message: "Drop or browse an MP4, MOV, WebM, or MKV file first." });
        return;
      }
      void runUpload(selectedFile);
      return;
    }
    void runAnalyze(value);
  }

  function trySample(sampleUrl: string) {
    setMode("url");
    setValue(sampleUrl);
    void runAnalyze(sampleUrl);
  }

  async function paste() {
    try {
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        setPasteNote("Your clipboard is empty.");
        return;
      }
      const trimmed = text.trim();
      const parsed = parseUserUrl(trimmed);
      const pastedPlatform = parsed.ok ? detectPlatform(parsed.url) : null;
      trackEvent("paste", { source: "button", platform: pastedPlatform ?? "unknown" });
      setValue(trimmed);
      setPasteNote(null);
      setState({ phase: "idle" });
      inputRef.current?.focus();
    } catch {
      setPasteNote("Clipboard access was blocked. Click the box and press Ctrl/⌘ + V instead.");
      inputRef.current?.focus();
    }
  }

  function clear() {
    abortRef.current?.abort();
    setValue("");
    setPasteNote(null);
    setState({ phase: "idle" });
    inputRef.current?.focus();
  }

  const loading = state.phase === "loading";

  return (
    <div className="w-full">
      <div className="mb-3 flex justify-center">
        <div
          role="tablist"
          aria-label="Video source mode"
          className="inline-grid w-full max-w-sm grid-cols-2 gap-1 rounded-xl border border-fg/10 bg-surface/70 p-1 backdrop-blur-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "url"}
            onClick={() => {
              setMode("url");
              if (state.phase === "error") setState({ phase: "idle" });
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
              mode === "url" ? "bg-brand-gradient text-[#06070d] shadow-glow" : "text-muted hover:text-fg"
            }`}
          >
            <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Paste Video URL</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "upload"}
            onClick={() => {
              setMode("upload");
              if (state.phase === "error") setState({ phase: "idle" });
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
              mode === "upload" ? "bg-brand-gradient text-[#06070d] shadow-glow" : "text-muted hover:text-fg"
            }`}
          >
            <UploadCloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Upload Video</span>
          </button>
        </div>
      </div>

      {mode === "url" ? (
        <form onSubmit={analyze} noValidate className={`glass-dock flex flex-col gap-3 p-3 sm:flex-row sm:items-center ${large ? "sm:p-3.5" : ""}`}>
          <label htmlFor={inputId} className="sr-only">
            Media URL
          </label>
          <div className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              id={inputId}
              type="url"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (state.phase === "error") setState({ phase: "idle" });
              }}
              onPaste={(e) => {
                const pasted = e.clipboardData?.getData("text")?.trim();
                if (!pasted) return;
                const parsed = parseUserUrl(pasted);
                const pastedPlatform = parsed.ok ? detectPlatform(parsed.url) : null;
                trackEvent("paste", { source: "keyboard", platform: pastedPlatform ?? "unknown" });
              }}
              placeholder={copy?.placeholder ?? "Paste a video link or direct .mp4 URL..."}
              aria-describedby={hintId}
              className={`w-full min-w-0 rounded-xl border border-fg/10 bg-bg/80 px-3.5 pr-24 text-fg placeholder:text-muted/70 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 sm:px-4 ${large ? "h-14 text-base" : "h-12 text-sm"}`}
            />
            {value && (
              <button
                type="button"
                onClick={clear}
                aria-label="Clear link"
                className="absolute right-16 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted transition hover:text-fg"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={paste}
              className="absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-lg border border-fg/10 bg-fg/[0.06] px-2.5 py-1.5 text-xs font-semibold text-fg transition hover:bg-fg/[0.12]"
            >
              <ClipboardPaste className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy?.pasteBtn ?? "Paste"}</span>
            </button>
          </div>
          <button type="submit" disabled={loading} className={`btn-primary ${large ? "h-14 px-7" : "h-12"}`}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{copy?.fetchingBtn ?? "Analyzing…"}</span>
              </>
            ) : (
              <>
                <span>{copy?.submitBtn ?? "Analyze & Download"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={analyze} noValidate className="glass-dock flex flex-col gap-3 p-3 sm:p-4">
          <input
            ref={fileInputRef}
            id={fileInputId}
            type="file"
            accept=".mp4,.mov,.webm,.mkv,.m4v,video/mp4,video/quicktime,video/webm,video/x-matroska"
            className="sr-only"
            onChange={(e) => handleFileSelected(e.target.files?.[0] ?? null)}
          />
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              handleFileSelected(e.dataTransfer.files?.[0] ?? null);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition ${
              dragActive
                ? "border-primary bg-primary/15"
                : selectedFile
                  ? "border-accent/50 bg-bg/75"
                  : "border-fg/20 bg-bg/60 hover:border-primary/50"
            }`}
          >
            {selectedFile ? (
              <div className="flex w-full max-w-lg items-center justify-between gap-3 text-left">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-accent">
                    <FileVideo className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-fg">{selectedFile.name}</p>
                    <p className="font-mono text-xs text-muted tabular-nums">
                      {formatBytes(selectedFile.size) ?? `${selectedFile.size} B`} · Ready for FFprobe inspection
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Remove selected file"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(null);
                    setUploadProgress(0);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="rounded-lg p-1.5 text-muted transition hover:bg-fg/10 hover:text-fg"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <>
                <UploadCloud className="h-7 w-7 text-accent" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-fg">
                  Drop your video here or <span className="text-accent underline underline-offset-4">browse files</span>
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  MP4, MOV, WebM, MKV, M4V · Up to {MAX_UPLOAD_MB} MB
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-left text-xs text-muted">
              Uploaded videos are inspected with FFprobe for true resolutions (360p–1080p) and auto-deleted after 15 minutes.
            </p>
            <button type="submit" disabled={loading || !selectedFile} className="btn-primary h-12 px-6">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{uploadProgress > 0 && uploadProgress < 100 ? `Uploading (${uploadProgress}%)…` : "Inspecting video…"}</span>
                </>
              ) : (
                <>
                  <span>Analyze &amp; Convert</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </form>
      )}

      <p className="mt-2.5 text-center text-[11px] text-muted/85">
        {copy?.disclaimer ?? "Only download or process content you own or have permission to use."}
      </p>

      {mode === "url" && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted">
          <div id={hintId} aria-live="polite">
            {detected ? (
              <span className="inline-flex items-center gap-2 text-fg">
                <PlatformIcon id={detected} size={18} />
                {copy?.detectedPrefix ?? "Detected:"} <strong>{PLATFORMS[detected].name}</strong>
              </span>
            ) : isDirectVideoHint ? (
              <span className="inline-flex items-center gap-1.5 text-fg">
                <FileVideo className="h-4 w-4 text-accent" aria-hidden="true" />
                Detected: <strong>Direct Video URL</strong>
              </span>
            ) : pasteNote ? (
              <span>{pasteNote}</span>
            ) : (
              <span>{copy?.trySample ?? "Try a sample:"}</span>
            )}
          </div>

          {!detected && !isDirectVideoHint && !pasteNote && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SAMPLES.filter((s) => !platformHint || s.platform === platformHint).map((s) => (
                <button
                  key={s.platform}
                  type="button"
                  onClick={() => trySample(s.url)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-fg/10 bg-surface/65 px-2.5 py-1 text-xs font-medium text-fg/90 backdrop-blur-md transition hover:border-primary/50 hover:text-fg"
                >
                  <PlatformIcon id={s.platform} size={14} />
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {mode === "url" && mismatch && (
        <p className="mt-2 text-center text-sm text-muted">
          This looks like a {PLATFORMS[mismatch].name} link.{" "}
          <Link href={`${localePrefix}/${mismatch}`} className="text-accent underline-offset-4 hover:underline">
            Visit the {PLATFORMS[mismatch].name} page
          </Link>{" "}
          — or just press Analyze &amp; Download.
        </p>
      )}

      <div className="mt-6" aria-live="polite">
        <AnimatePresence mode="wait">
          {state.phase === "loading" && (
            <motion.div key="loading" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
              <AnalysisLoader platform={state.platform} mode={state.mode} />
            </motion.div>
          )}
          {state.phase === "error" && (
            <motion.div key="error" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
              <ErrorState title={state.title} message={state.message} onRetry={() => void analyze()} />
            </motion.div>
          )}
          {state.phase === "done" && (
            <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}>
              <ResultCard
                result={state.result}
                onRefresh={
                  state.result.sourceKind !== "upload" && state.result.media?.canonicalUrl
                    ? () => void runAnalyze(state.result.media!.canonicalUrl)
                    : undefined
                }
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {recent.length > 0 && state.phase === "idle" && mode === "url" && (
        <div className="card mt-6 p-4 text-left">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-fg/90">
              <History className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Recent links
            </span>
            <button type="button" onClick={clearRecent} className="inline-flex items-center gap-1 text-muted transition hover:text-fg">
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
          <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {recent.map((item) => (
              <li key={item.url}>
                <button
                  type="button"
                  onClick={() => trySample(item.url)}
                  className="flex w-full items-center gap-3 rounded-xl border border-fg/10 bg-bg/60 px-3 py-2 text-left transition hover:border-primary/40"
                >
                  <PlatformIcon id={item.platform} size={24} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium text-fg">{item.title}</span>
                    <span className="block font-mono text-[11px] text-muted tabular-nums">
                      {PLATFORMS[item.platform].name} · {item.formatCount} {item.formatCount === 1 ? "format" : "formats"}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
