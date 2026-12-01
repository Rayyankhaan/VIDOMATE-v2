import "server-only";
import { registerDownload, sanitizeFilename } from "@/lib/download/tokens";
import { fetchJson } from "@/lib/utils/http";
import type { MediaFormat } from "@/types/media";
import { extractMediaRef } from "./detector";
import { failed, okResult, unavailable, unsupported } from "./result";
import type { PlatformAdapter } from "./types";

interface OEmbed {
  title?: string;
  author_name?: string;
  author_url?: string;
  thumbnail_url?: string;
}

interface VideosList {
  items?: {
    snippet?: { title?: string; channelTitle?: string; channelId?: string; thumbnails?: Record<string, { url: string }> };
    contentDetails?: { duration?: string };
  }[];
}

interface InnerTubeFormat {
  itag?: number;
  url?: string;
  mimeType?: string;
  qualityLabel?: string;
  audioQuality?: string;
  contentLength?: string;
  bitrate?: number;
  height?: number;
}

interface InnerTubeResponse {
  playabilityStatus?: { status?: string; reason?: string };
  videoDetails?: { title?: string; author?: string; channelId?: string; lengthSeconds?: string };
  streamingData?: {
    formats?: InnerTubeFormat[];
    adaptiveFormats?: InnerTubeFormat[];
  };
}

interface CobaltResponse {
  status?: string;
  url?: string;
  filename?: string;
  picker?: { type?: string; url?: string }[];
}

function isoDurationToSeconds(iso?: string): number | undefined {
  const m = iso?.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return undefined;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}

async function tryCobalt(canonical: string, title: string | undefined, signal: AbortSignal): Promise<MediaFormat[]> {
  const base = process.env.COBALT_API_URL?.replace(/\/$/, "");
  if (!base) return [];
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  if (process.env.COBALT_API_KEY) headers.Authorization = `Api-Key ${process.env.COBALT_API_KEY}`;

  const [vidRes, audRes] = await Promise.all([
    fetchJson<CobaltResponse>(base, {
      method: "POST",
      headers,
      body: JSON.stringify({ url: canonical, videoQuality: "1080", filenameStyle: "basic" }),
      signal,
      timeoutMs: 8000,
    }).catch(() => null),
    fetchJson<CobaltResponse>(base, {
      method: "POST",
      headers,
      body: JSON.stringify({ url: canonical, downloadMode: "audio", audioFormat: "mp3" }),
      signal,
      timeoutMs: 8000,
    }).catch(() => null),
  ]);

  const formats: MediaFormat[] = [];
  if (vidRes?.ok && vidRes.data?.url) {
    formats.push({
      id: "yt-cobalt-mp4",
      label: "Video (1080p / Best)",
      container: "mp4",
      quality: "1080p",
      hasAudio: true,
      href: registerDownload({
        kind: "proxy",
        url: vidRes.data.url,
        filename: sanitizeFilename(title, "video", "mp4"),
        contentType: "video/mp4",
      }),
    });
  }
  if (audRes?.ok && audRes.data?.url) {
    formats.push({
      id: "yt-cobalt-mp3",
      label: "Audio Only",
      container: "mp3",
      quality: "Audio",
      hasAudio: true,
      href: registerDownload({
        kind: "proxy",
        url: audRes.data.url,
        filename: sanitizeFilename(title, "audio", "mp3"),
        contentType: "audio/mpeg",
      }),
    });
  }
  return formats;
}

async function tryInnerTube(videoId: string, signal: AbortSignal): Promise<InnerTubeResponse | null> {
  const cookies = process.env.YOUTUBE_COOKIES;
  const clients = [
    {
      ua: "com.google.ios.youtube/19.29.1 (iPhone16,2; U; CPU iOS 17_5_1 like Mac OS X;)",
      context: { client: { clientName: "IOS", clientVersion: "19.29.1", deviceMake: "Apple", deviceModel: "iPhone16,2", hl: "en", gl: "US" } },
    },
    {
      ua: "com.google.android.apps.youtube.vr.oculus/1.56.21 (Linux; U; Android 12L; eureka-user Build/SQ3A.220605.009.A1) gzip",
      context: { client: { clientName: "ANDROID_VR", clientVersion: "1.56.21", deviceMake: "Oculus", deviceModel: "Quest 3", osName: "Android", osVersion: "12L", androidSdkVersion: 32, hl: "en", gl: "US" } },
    },
  ];

  for (const c of clients) {
    const headers: Record<string, string> = { "Content-Type": "application/json", "User-Agent": c.ua };
    if (cookies) headers.Cookie = cookies;
    const res = await fetchJson<InnerTubeResponse>("https://www.youtube.com/youtubei/v1/player?prettyPrint=false", {
      method: "POST",
      headers,
      body: JSON.stringify({ videoId, context: c.context }),
      signal,
      timeoutMs: 6000,
    }).catch(() => null);

    if (res?.ok && res.data?.streamingData && ((res.data.streamingData.formats?.length ?? 0) > 0 || (res.data.streamingData.adaptiveFormats?.length ?? 0) > 0)) {
      return res.data;
    }
  }
  return null;
}

export const youtubeAdapter: PlatformAdapter = {
  id: "youtube",
  mode: "ready",
  isConfigured: () => true,

  async analyze(url, ctx) {
    const ref = extractMediaRef("youtube", url);
    const original = url.toString();

    if (!ref.id) {
      return unsupported(
        "youtube",
        original,
        ref.kind === "non-media"
          ? "Playlists, channels and search pages aren't supported. Paste a link to a single video."
          : "We couldn't find a video in this link. Paste a full YouTube video, Shorts or Music link."
      );
    }

    const canonical = `https://www.youtube.com/watch?v=${ref.id}`;
    const key = process.env.YOUTUBE_API_KEY;

    try {
      let title: string | undefined;
      let creator: string | undefined;
      let creatorUrl: string | undefined;
      let thumbnailUrl: string | undefined;
      let durationSeconds: number | undefined;

      if (key) {
        const api = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=${ref.id}&key=${encodeURIComponent(key)}`;
        const res = await fetchJson<VideosList>(api, { signal: ctx.signal }).catch(() => null);
        const item = res?.data?.items?.[0];
        if (res?.ok && item) {
          const thumbs = item.snippet?.thumbnails;
          title = item.snippet?.title;
          creator = item.snippet?.channelTitle;
          creatorUrl = item.snippet?.channelId ? `https://www.youtube.com/channel/${item.snippet.channelId}` : undefined;
          thumbnailUrl = (thumbs?.maxres ?? thumbs?.high ?? thumbs?.medium ?? thumbs?.default)?.url;
          durationSeconds = isoDurationToSeconds(item.contentDetails?.duration);
        } else if (res?.ok && !item) {
          return unavailable("youtube", canonical, "This video is private, removed or not available in our region.");
        }
      }

      if (!title) {
        const oembed = await fetchJson<OEmbed>(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(canonical)}`, { signal: ctx.signal });
        if (oembed.ok && oembed.data) {
          title = oembed.data.title;
          creator = oembed.data.author_name;
          creatorUrl = oembed.data.author_url;
          thumbnailUrl = oembed.data.thumbnail_url;
        } else if (oembed.status === 401 || oembed.status === 403 || oembed.status === 404) {
          return unavailable("youtube", canonical, "This video is private, removed, age-restricted or has embedding disabled.");
        } else {
          return failed("youtube");
        }
      }

      // YouTube's official Data API provides metadata, not downloadable video streams.
      // Do not use unofficial stream-extraction or access-control workarounds here.
      const formats: MediaFormat[] = [];

      // Expose verified public JPG thumbnails (appended after video/audio formats so primary video stays default)
      let maxresOk = false;
      try {
        const head = await fetch(`https://i.ytimg.com/vi/${ref.id}/maxresdefault.jpg`, {
          method: "HEAD",
          signal: AbortSignal.any([ctx.signal, AbortSignal.timeout(2500)]),
        });
        maxresOk = head.ok;
      } catch {
        maxresOk = false;
      }

      if (maxresOk) {
        formats.push({
          id: "yt-thumb-maxres",
          label: "Thumbnail HD (1280×720)",
          container: "jpg",
          quality: "1280×720",
          href: registerDownload({
            kind: "proxy",
            url: `https://i.ytimg.com/vi/${ref.id}/maxresdefault.jpg`,
            filename: sanitizeFilename(title || ref.id, "thumbnail-hd", "jpg"),
            contentType: "image/jpeg",
          }),
        });
      }

      const hqThumb = thumbnailUrl && thumbnailUrl.startsWith("https://") ? thumbnailUrl : `https://i.ytimg.com/vi/${ref.id}/hqdefault.jpg`;
      formats.push({
        id: "yt-thumb-hq",
        label: "Thumbnail Standard (480×360)",
        container: "jpg",
        quality: "480×360",
        href: registerDownload({
          kind: "proxy",
          url: hqThumb,
          filename: sanitizeFilename(title || ref.id, "thumbnail-hq", "jpg"),
          contentType: "image/jpeg",
        }),
      });

      const hasMediaStreams = formats.some((f) => f.container === "mp4" || f.container === "m4a" || f.container === "mp3");
      const notices = !hasMediaStreams
        ? [
            "YouTube does not provide an official download API for arbitrary public videos. VidoMate can show video details and thumbnails, but it cannot offer an MP4 download unless the video owner provides an authorized downloadable file. If this is your own video, use YouTube Studio to download it.",
          ]
        : undefined;

      return okResult(
        "youtube",
        {
          canonicalUrl: canonical,
          title,
          creator,
          creatorUrl,
          thumbnailUrl,
          durationSeconds,
          mediaType: "video",
          formats,
        },
        notices ? { notices } : {}
      );
    } catch {
      return failed("youtube");
    }
  },
};
