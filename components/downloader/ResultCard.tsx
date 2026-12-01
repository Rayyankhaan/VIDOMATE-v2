"use client";

import { AlertCircle, ArrowUpRight, CheckCircle2, Clock, Download, EyeOff, FileVideo, Film, Loader2, Music, Play, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { safeHost, trackEvent } from "@/lib/analytics/events";
import { PLATFORMS } from "@/lib/platforms/catalog";
import { formatBytes, formatDuration, isHttpsUrl } from "@/lib/utils/format";
import type { AnalysisResult, MediaFormat } from "@/types/media";

const BANNERS: Record<string, { title: string; tone: string }> = {
  not_configured: { title: "Integration not configured", tone: "border-amber-400/30 bg-amber-400/10" },
  unsupported: { title: "Not supported for this link", tone: "border-primary/30 bg-primary/10" },
  unavailable: { title: "Media unavailable", tone: "border-amber-400/30 bg-amber-400/10" },
};

type FormatFilter = "all" | "video" | "audio" | "image";

type JobState =
  | { phase: "idle" }
  | { phase: "working"; formatId: string; progress: number; stage: string }
  | { phase: "ready"; formatId: string; downloadUrl: string; filename: string; sizeBytes?: number }
  | { phase: "error"; formatId: string; message: string; expired?: boolean };

function getFormatCategory(f: MediaFormat): Exclude<FormatFilter, "all"> {
  const c = (f.container || "").toLowerCase();
  if (c === "mp3" || c === "m4a" || c === "aac" || c === "wav") return "audio";
  if (c === "jpg" || c === "jpeg" || c === "png" || c === "webp" || c === "gif") return "image";
  return "video";
}

function isSafeThumbSrc(url?: string): url is string {
  if (!url) return false;
  return url.startsWith("/api/sources/") || isHttpsUrl(url);
}

export function ResultCard({ result, onRefresh }: { result: AnalysisResult; onRefresh?: () => void }) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [filter, setFilter] = useState<FormatFilter>("all");
  const formats = result.media?.formats ?? [];
  const [selectedId, setSelectedId] = useState<string>(formats[0]?.id ?? "");
  const [job, setJob] = useState<JobState>({ phase: "idle" });
  const [isExpired, setIsExpired] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setSelectedId(result.media?.formats?.[0]?.id ?? "");
    setFilter("all");
    setJob({ phase: "idle" });
    setThumbFailed(false);
    setPreviewOpen(false);

    const expiryMs = result.expiresAt ? Date.parse(result.expiresAt) : NaN;
    let expiryTimer: ReturnType<typeof setTimeout> | null = null;
    if (Number.isFinite(expiryMs)) {
      const remaining = expiryMs - Date.now();
      if (remaining <= 0) {
        setIsExpired(true);
      } else {
        setIsExpired(false);
        expiryTimer = setTimeout(() => setIsExpired(true), remaining);
      }
    } else {
      setIsExpired(false);
    }

    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
      if (expiryTimer) clearTimeout(expiryTimer);
    };
  }, [result]);

  const categoriesPresent = useMemo(() => {
    const cats = new Set<Exclude<FormatFilter, "all">>();
    for (const f of formats) cats.add(getFormatCategory(f));
    return cats;
  }, [formats]);

  const visibleFormats = useMemo(() => {
    if (filter === "all") return formats;
    return formats.filter((f) => getFormatCategory(f) === filter);
  }, [formats, filter]);

  const expiryTimeLabel = useMemo(() => {
    if (!result.expiresAt) return null;
    const ts = Date.parse(result.expiresAt);
    if (!Number.isFinite(ts)) return null;
    return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }, [result.expiresAt]);

  if (!result.platform && !result.sourceKind && !result.media) return null;

  const platform = result.platform ? PLATFORMS[result.platform] : null;
  const sourceLabel = result.platformName ?? platform?.name ?? (result.sourceKind === "upload" ? "Uploaded Video" : "Direct Video URL");
  const analyticsPlatform = result.platform ?? result.sourceKind ?? "direct";
  const media = result.media;
  const banner = BANNERS[result.status];
  const duration = formatDuration(media?.durationSeconds);
  const resolutionLabel =
    media?.width && media?.height ? `${media.width}×${media.height}` : media?.resolution;
  const showThumb = isSafeThumbSrc(media?.thumbnailUrl) && !thumbFailed;
  const hasFormats = formats.length > 0;
  const selectedFormat: MediaFormat | undefined =
    visibleFormats.find((f) => f.id === selectedId) ?? visibleFormats[0] ?? formats[0];
  const previewSrc = media?.previewUrl || (selectedFormat?.container === "mp4" ? selectedFormat.href : undefined);
  const canPreviewVideo = Boolean(previewSrc) && !isExpired;
  const hasMultipleCategories = categoriesPresent.size > 1;

  function stopPolling() {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }

  function triggerBrowserSave(url: string, filename: string) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function startDownload(format: MediaFormat) {
    stopPolling();
    const downloadFormat = `${format.quality ?? "auto"}-${format.container ?? "mp4"}`;
    const fileExtension = format.container ?? "mp4";
    setJob({ phase: "working", formatId: format.id, progress: 4, stage: "Starting media job…" });
    trackEvent("video_download_attempt", {
      platform: analyticsPlatform,
      download_format: downloadFormat,
      download_status: "started",
    });

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ href: format.href, durationSeconds: media?.durationSeconds }),
      });
      const init = (await res.json()) as { jobId?: string; error?: string; expired?: boolean; progress?: number; stage?: string };
      if (!res.ok || !init.jobId) {
        const linkExpired = res.status === 410 || Boolean(init.expired);
        if (linkExpired) setIsExpired(true);
        trackEvent("download_error", {
          platform: analyticsPlatform,
          download_format: downloadFormat,
          download_status: "failed",
          error_type: linkExpired ? "link_expired" : "init_failed",
        });
        setJob({
          phase: "error",
          formatId: format.id,
          message: init.error || "Could not start download job.",
          expired: linkExpired,
        });
        return;
      }

      const jobId = init.jobId;
      setJob({ phase: "working", formatId: format.id, progress: init.progress ?? 8, stage: init.stage || "Preparing media…" });

      pollRef.current = setInterval(async () => {
        try {
          const poll = await fetch(`/api/jobs/${encodeURIComponent(jobId)}`, { cache: "no-store" });
          const data = (await poll.json()) as {
            status?: string;
            progress?: number;
            stage?: string;
            downloadUrl?: string;
            filename?: string;
            sizeBytes?: number;
            error?: string;
            expired?: boolean;
          };

          if (!poll.ok) {
            stopPolling();
            const linkExpired = poll.status === 410 || Boolean(data.expired);
            if (linkExpired) setIsExpired(true);
            trackEvent("download_error", {
              platform: analyticsPlatform,
              download_format: downloadFormat,
              download_status: "failed",
              error_type: linkExpired ? "link_expired" : "poll_failed",
            });
            setJob({
              phase: "error",
              formatId: format.id,
              message: data.error || "Job status check failed.",
              expired: linkExpired,
            });
            return;
          }

          if (data.status === "completed" && data.downloadUrl) {
            stopPolling();
            const filename = data.filename || "vidomate-download.mp4";
            trackEvent("video_download_success", {
              platform: analyticsPlatform,
              download_format: downloadFormat,
              download_status: "completed",
            });
            trackEvent("file_download", {
              platform: analyticsPlatform,
              download_format: downloadFormat,
              file_extension: fileExtension,
              download_status: "completed",
            });
            setJob({
              phase: "ready",
              formatId: format.id,
              downloadUrl: data.downloadUrl,
              filename,
              sizeBytes: data.sizeBytes,
            });
            triggerBrowserSave(data.downloadUrl, filename);
            return;
          }

          if (data.status === "failed") {
            stopPolling();
            trackEvent("download_error", {
              platform: analyticsPlatform,
              download_format: downloadFormat,
              download_status: "failed",
              error_type: "processing_failed",
            });
            setJob({ phase: "error", formatId: format.id, message: data.error || "Media processing failed." });
            return;
          }

          setJob({
            phase: "working",
            formatId: format.id,
            progress: typeof data.progress === "number" ? data.progress : 25,
            stage: data.stage || "Processing media…",
          });
        } catch {
          stopPolling();
          trackEvent("download_error", {
            platform: analyticsPlatform,
            download_format: downloadFormat,
            download_status: "failed",
            error_type: "poll_network",
          });
          setJob({ phase: "error", formatId: format.id, message: "Lost connection while checking processing progress." });
        }
      }, 450);
    } catch {
      trackEvent("download_error", {
        platform: analyticsPlatform,
        download_format: downloadFormat,
        download_status: "failed",
        error_type: "start_network",
      });
      setJob({ phase: "error", formatId: format.id, message: "Network error starting download." });
    }
  }

  return (
    <motion.article
      aria-label="Analysis result"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="card overflow-hidden text-left"
    >
      {banner && (
        <div className={`border-b px-5 py-3 ${banner.tone}`}>
          <p className="text-sm font-semibold">{banner.title}</p>
          {result.message && <p className="mt-1 text-sm leading-relaxed text-fg/80">{result.message}</p>}
        </div>
      )}

      <div className="p-5 sm:p-6">
        {media && (
          <div className="flex flex-col gap-5 sm:flex-row">
            {showThumb ? (
              <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-fg/10 bg-bg sm:w-60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={media.thumbnailUrl}
                  alt={media.title ? `Thumbnail for ${media.title}` : "Media thumbnail"}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setThumbFailed(true)}
                  className="h-full w-full object-cover"
                />
                {duration && (
                  <span className="absolute bottom-2 right-2 rounded-md bg-black/75 px-2 py-0.5 font-mono text-xs font-medium text-white tabular-nums">
                    {duration}
                  </span>
                )}
              </div>
            ) : (
              <div className="flex aspect-video w-full shrink-0 items-center justify-center rounded-xl border border-fg/10 bg-bg sm:w-60">
                {platform ? <PlatformIcon id={platform.id} size={48} /> : <FileVideo className="h-10 w-10 text-accent" aria-hidden="true" />}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                {platform ? (
                  <PlatformIcon id={platform.id} size={20} />
                ) : (
                  <Film className="h-4 w-4 text-accent" aria-hidden="true" />
                )}
                <span className="font-medium text-fg/90">{sourceLabel}</span>
                {resolutionLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{resolutionLabel}</span>
                  </>
                )}
                {media.videoCodec && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono uppercase">{media.videoCodec}</span>
                  </>
                )}
                {duration && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{duration}</span>
                  </>
                )}
                {media.fileSizeBytes && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{formatBytes(media.fileSizeBytes)}</span>
                  </>
                )}
              </div>
              <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug">{media.title || "Untitled media"}</h3>
              {media.creator && (
                <p className="mt-2 truncate text-sm text-muted">
                  Source: <span className="text-fg/90">{media.creator}</span>
                </p>
              )}
            </div>
          </div>
        )}

        {previewOpen && previewSrc && (
          <div className="mt-5 overflow-hidden rounded-xl border border-fg/10 bg-black">
            <video key={previewSrc} src={previewSrc} controls playsInline className="max-h-80 w-full" />
          </div>
        )}

        {result.status === "ok" && (
          <div className="mt-6 border-t border-fg/10 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h4 className="text-sm font-semibold">Select format &amp; quality</h4>

              {hasFormats && (
                <div className="flex flex-wrap items-center gap-3">
                  {hasMultipleCategories && (
                    <div className="flex flex-wrap items-center gap-1 rounded-lg border border-fg/10 bg-bg/60 p-1 text-xs">
                      {(
                        [
                          { id: "all", label: "All" },
                          ...(categoriesPresent.has("video") ? [{ id: "video", label: "MP4 Video" }] : []),
                          ...(categoriesPresent.has("audio") ? [{ id: "audio", label: "Audio" }] : []),
                          ...(categoriesPresent.has("image") ? [{ id: "image", label: "Image" }] : []),
                        ] as { id: FormatFilter; label: string }[]
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setFilter(tab.id);
                            const firstMatch = tab.id === "all" ? formats[0] : formats.find((f) => getFormatCategory(f) === tab.id);
                            if (firstMatch) setSelectedId(firstMatch.id);
                          }}
                          className={`rounded-md px-2.5 py-1 font-medium transition ${
                            filter === tab.id ? "bg-primary/25 text-fg" : "text-muted hover:text-fg"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-3 font-mono text-xs text-muted tabular-nums">
                    {!hasMultipleCategories && <span>{formats.length} available</span>}
                    {expiryTimeLabel && !isExpired && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        <span>Expires {expiryTimeLabel}</span>
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {hasFormats ? (
              <>
                <fieldset className="mt-3 grid gap-2 sm:grid-cols-2" aria-label="Available download qualities">
                  {visibleFormats.map((f) => {
                    const sizeLabel = formatBytes(f.sizeBytes);
                    const dims = f.width && f.height ? `${f.width}×${f.height}` : null;
                    const isAudio = getFormatCategory(f) === "audio";
                    const isSelected = selectedFormat?.id === f.id;
                    return (
                      <label
                        key={f.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                          isSelected ? "border-primary bg-primary/15" : "border-fg/10 bg-bg/55 hover:border-fg/25"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <input
                            type="radio"
                            name="quality-format"
                            value={f.id}
                            checked={isSelected}
                            onChange={() => {
                              setSelectedId(f.id);
                              if (job.phase !== "working") setJob({ phase: "idle" });
                            }}
                            className="h-4 w-4 shrink-0 accent-primary"
                          />
                          <div className="min-w-0">
                            <span className="flex items-center gap-1.5 truncate font-medium text-fg">
                              {isAudio && <Music className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />}
                              <span className="truncate">{f.label}</span>
                            </span>
                            <span className="block font-mono text-xs text-muted tabular-nums">
                              {[f.quality, f.container?.toUpperCase(), dims, f.hasAudio === false ? "Video only" : null]
                                .filter(Boolean)
                                .join(" · ")}
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
                          {sizeLabel ?? (f.width ? "FFmpeg" : "Stream")}
                        </span>
                      </label>
                    );
                  })}
                </fieldset>

                {selectedFormat && (
                  <div className="mt-4 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={job.phase === "working" || isExpired}
                        onClick={() => void startDownload(selectedFormat)}
                        className="btn-primary w-full sm:w-auto"
                      >
                        {job.phase === "working" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Processing ({job.progress}%)…</span>
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4" aria-hidden="true" />
                            <span>
                              Download {selectedFormat.quality ? `${selectedFormat.quality} ` : ""}
                              {(selectedFormat.container || "MP4").toUpperCase()}
                            </span>
                          </>
                        )}
                      </button>

                      {canPreviewVideo && (
                        <button type="button" onClick={() => setPreviewOpen((p) => !p)} className="btn-ghost w-full sm:w-auto">
                          {previewOpen ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                          <span>{previewOpen ? "Hide preview" : "Preview video"}</span>
                        </button>
                      )}

                      {job.phase === "ready" && !isExpired && (
                        <a href={job.downloadUrl} download={job.filename} className="btn-ghost w-full sm:w-auto">
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>Save file{job.sizeBytes ? ` (${formatBytes(job.sizeBytes)})` : ""}</span>
                        </a>
                      )}

                      {(isExpired || (job.phase === "error" && job.expired)) && onRefresh && (
                        <button type="button" onClick={onRefresh} className="btn-primary w-full sm:w-auto">
                          <RefreshCw className="h-4 w-4" aria-hidden="true" />
                          <span>Refresh Download Links</span>
                        </button>
                      )}
                    </div>

                    {isExpired && job.phase !== "error" && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs text-amber-100" role="status">
                        <span className="inline-flex items-center gap-2">
                          <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {onRefresh
                              ? "This temporary download link expired after 15 minutes. Refresh to generate a new link."
                              : "This temporary upload session expired after 15 minutes. Upload the file again to convert or download."}
                          </span>
                        </span>
                      </div>
                    )}

                    {job.phase === "working" && (
                      <div className="rounded-xl border border-fg/10 bg-bg/70 p-3.5" role="status" aria-live="polite">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-fg">{job.stage}</span>
                          <span className="font-mono text-accent tabular-nums">{job.progress}%</span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-fg/10">
                          <motion.div
                            className="h-full rounded-full bg-brand-gradient"
                            initial={{ width: 0 }}
                            animate={{ width: `${job.progress}%` }}
                            transition={{ duration: 0.25 }}
                          />
                        </div>
                      </div>
                    )}

                    {job.phase === "ready" && (
                      <p className="inline-flex items-center gap-2 text-xs text-accent" role="status">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          Download ready: <span className="font-medium">{job.filename}</span>
                          {job.sizeBytes ? ` (${formatBytes(job.sizeBytes)})` : ""}.
                        </span>
                      </p>
                    )}

                    {job.phase === "error" && (
                      <div className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs text-rose-200" role="alert">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{job.message}</span>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-muted">{result.message}</p>
            )}
          </div>
        )}

        {result.actions.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-3">
            {result.actions.map((a) => (
              <a
                key={a.id}
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                title={a.description}
                onClick={() =>
                  trackEvent("outbound_click", {
                    platform: analyticsPlatform,
                    link_domain: safeHost(a.href),
                  })
                }
                className={a.kind === "download" ? "btn-primary" : "btn-ghost"}
              >
                <span>{a.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}

        {result.notices && result.notices.length > 0 && (
          <ul className="mt-5 space-y-1 border-t border-fg/10 pt-4 text-xs leading-relaxed text-muted">
            {result.notices.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}
