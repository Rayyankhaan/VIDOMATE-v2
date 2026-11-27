import "server-only";
import { registerDownload, sanitizeFilename } from "@/lib/download/tokens";
import { BROWSER_UA, fetchJson, fetchPublicWithRedirects, resolveRedirect } from "@/lib/utils/http";
import type { MediaFormat } from "@/types/media";
import { extractMediaRef, isHostOfPlatform } from "./detector";
import { failed, okResult, unavailable, unsupported } from "./result";
import type { PlatformAdapter } from "./types";

interface TikWmResponse {
  code?: number;
  msg?: string;
  data?: {
    id?: string;
    title?: string;
    cover?: string;
    origin_cover?: string;
    duration?: number;
    play?: string;
    hdplay?: string;
    wmplay?: string;
    size?: number;
    hd_size?: number;
    wm_size?: number;
    music?: string;
    images?: string[];
    author?: {
      unique_id?: string;
      nickname?: string;
    };
  };
}

interface TikTokOEmbed {
  title?: string;
  author_name?: string;
  author_url?: string;
  thumbnail_url?: string;
  embed_product_id?: string;
  html?: string;
}

interface RehydrationItem {
  id?: string;
  desc?: string;
  author?: {
    uniqueId?: string;
    nickname?: string;
  };
  video?: {
    duration?: number;
    cover?: string;
    originCover?: string;
    playAddr?: string;
    downloadAddr?: string;
    bitrateInfo?: {
      GearName?: string;
      Bitrate?: number;
      PlayAddr?: {
        UrlList?: string[];
        DataSize?: string | number;
      };
    }[];
  };
  music?: {
    title?: string;
    playUrl?: string;
  };
  imagePost?: {
    images?: {
      imageURL?: {
        urlList?: string[];
      };
    }[];
  };
}

const absTikWm = (u?: string) => (u ? (u.startsWith("http") ? u : `https://www.tikwm.com${u.startsWith("/") ? u : `/${u}`}`) : undefined);

async function fetchTikTokRehydration(
  targetUrl: string,
  signal: AbortSignal
): Promise<{ item: RehydrationItem; cookies: string } | null> {
  try {
    const timeout = AbortSignal.timeout(6000);
    const combined = AbortSignal.any([signal, timeout]);
    const { response: res } = await fetchPublicWithRedirects(targetUrl, {
      headers: {
        "User-Agent": BROWSER_UA,
        "Accept-Language": "en-US,en;q=0.9",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      signal: combined,
    });
    if (!res.ok) {
      await res.body?.cancel().catch(() => undefined);
      return null;
    }
    const rawSetCookies = typeof res.headers.getSetCookie === "function" ? res.headers.getSetCookie() : [];
    const cookies = rawSetCookies.map((c) => c.split(";")[0]).filter(Boolean).join("; ");
    const html = await res.text();
    const match = html.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/);
    if (!match) return null;
    const parsed = JSON.parse(match[1]) as {
      __DEFAULT_SCOPE__?: {
        "webapp.video-detail"?: {
          itemInfo?: { itemStruct?: RehydrationItem };
        };
      };
    };
    const item = parsed?.__DEFAULT_SCOPE__?.["webapp.video-detail"]?.itemInfo?.itemStruct;
    return item ? { item, cookies } : null;
  } catch {
    return null;
  }
}

export const tiktokAdapter: PlatformAdapter = {
  id: "tiktok",
  mode: "ready",
  isConfigured: () => true,

  async analyze(url, ctx) {
    const ref = extractMediaRef("tiktok", url);
    if (ref.kind === "profile" || ref.kind === "unknown") {
      return unsupported("tiktok", url.toString(), "Paste a link to a single public TikTok video. Profile and search pages aren't supported.");
    }

    try {
      let target = url;
      if (ref.needsResolve) {
        const resolved = await resolveRedirect(url, (u) => isHostOfPlatform("tiktok", u), ctx.signal);
        if (!resolved) return unavailable("tiktok", url.toString(), "This short link doesn't lead to a public TikTok video.");
        target = resolved;
      }
      const clean = new URL(target.origin + target.pathname);

      // Query TikWM, direct TikTok HTML rehydration, and TikTok oEmbed in parallel for speed & resilience
      const [tikwm, directPage, oembedRes] = await Promise.all([
        fetchJson<TikWmResponse>(`https://www.tikwm.com/api/?url=${encodeURIComponent(clean.toString())}&hd=1`, {
          signal: ctx.signal,
          timeoutMs: 5500,
        }).catch(() => null),
        fetchTikTokRehydration(clean.toString(), ctx.signal).catch(() => null),
        fetchJson<TikTokOEmbed>(`https://www.tiktok.com/oembed?url=${encodeURIComponent(clean.toString())}`, {
          signal: ctx.signal,
          timeoutMs: 5000,
        }).catch(() => null),
      ]);

      // 1. Primary: TikWM response
      if (tikwm?.ok && tikwm.data?.code === 0 && tikwm.data.data) {
        const d = tikwm.data.data;
        const title = d.title?.trim() || "TikTok Video";
        const creator = d.author?.nickname || (d.author?.unique_id ? `@${d.author.unique_id}` : undefined);
        const creatorUrl = d.author?.unique_id ? `https://www.tiktok.com/@${d.author.unique_id}` : undefined;
        const formats: MediaFormat[] = [];

        const hdUrl = absTikWm(d.hdplay);
        const sdUrl = absTikWm(d.play);
        const wmUrl = absTikWm(d.wmplay);
        const musicUrl = absTikWm(d.music);

        if (hdUrl && hdUrl !== sdUrl) {
          formats.push({
            id: "hd-mp4",
            label: "HD Video",
            container: "mp4",
            quality: "HD",
            sizeBytes: d.hd_size,
            hasAudio: true,
            href: registerDownload({
              kind: "proxy",
              url: hdUrl,
              filename: sanitizeFilename(title, "hd", "mp4"),
              contentType: "video/mp4",
            }),
          });
        }

        if (sdUrl) {
          formats.push({
            id: "sd-mp4",
            label: "Standard Video",
            container: "mp4",
            quality: "Standard",
            sizeBytes: d.size,
            hasAudio: true,
            href: registerDownload({
              kind: "proxy",
              url: sdUrl,
              filename: sanitizeFilename(title, "sd", "mp4"),
              contentType: "video/mp4",
            }),
          });
        }

        if (wmUrl) {
          formats.push({
            id: "orig-mp4",
            label: "Original Video",
            container: "mp4",
            quality: "Original",
            sizeBytes: d.wm_size,
            hasAudio: true,
            href: registerDownload({
              kind: "proxy",
              url: wmUrl,
              filename: sanitizeFilename(title, "original", "mp4"),
              contentType: "video/mp4",
            }),
          });
        }

        if (Array.isArray(d.images)) {
          d.images.slice(0, 10).forEach((img, idx) => {
            const imgUrl = absTikWm(img);
            if (!imgUrl) return;
            formats.push({
              id: `photo-${idx + 1}`,
              label: `Photo ${idx + 1}`,
              container: "jpg",
              quality: "Original",
              href: registerDownload({
                kind: "proxy",
                url: imgUrl,
                filename: sanitizeFilename(title, `photo-${idx + 1}`, "jpg"),
                contentType: "image/jpeg",
              }),
            });
          });
        }

        if (musicUrl) {
          formats.push({
            id: "audio-mp3",
            label: "Audio Only",
            container: "mp3",
            quality: "Audio",
            hasAudio: true,
            href: registerDownload({
              kind: "proxy",
              url: musicUrl,
              filename: sanitizeFilename(title, "audio", "mp3"),
              contentType: "audio/mpeg",
            }),
          });
        }

        return okResult("tiktok", {
          canonicalUrl: clean.toString(),
          title,
          creator,
          creatorUrl,
          thumbnailUrl: absTikWm(d.cover || d.origin_cover),
          durationSeconds: d.duration,
          mediaType: Array.isArray(d.images) && d.images.length > 0 && !sdUrl ? "image" : "video",
          formats,
        });
      }

      // 2. Fallback: Direct TikTok HTML rehydration data (with session cookies forwarded for stream proxy)
      if (directPage?.item) {
        const { item, cookies } = directPage;
        const title = item.desc?.trim() || oembedRes?.data?.title || "TikTok Video";
        const handle = item.author?.uniqueId;
        const creator = item.author?.nickname || (handle ? `@${handle}` : oembedRes?.data?.author_name);
        const creatorUrl = handle ? `https://www.tiktok.com/@${handle}` : oembedRes?.data?.author_url;
        const streamHeaders = {
          Referer: "https://www.tiktok.com/",
          ...(cookies ? { Cookie: cookies } : {}),
        };
        const formats: MediaFormat[] = [];

        const playUrl = item.video?.playAddr;
        const downloadUrl = item.video?.downloadAddr;
        const bestBitrate = item.video?.bitrateInfo?.[0];
        const hdCandidate = bestBitrate?.PlayAddr?.UrlList?.find((u) => u.startsWith("http"));
        const hdSize = bestBitrate?.PlayAddr?.DataSize ? Number(bestBitrate.PlayAddr.DataSize) : undefined;

        if (hdCandidate && hdCandidate !== playUrl) {
          formats.push({
            id: "hd-mp4",
            label: "HD Video",
            container: "mp4",
            quality: "HD",
            sizeBytes: Number.isFinite(hdSize) ? hdSize : undefined,
            hasAudio: true,
            href: registerDownload({
              kind: "proxy",
              url: hdCandidate,
              filename: sanitizeFilename(title, "hd", "mp4"),
              contentType: "video/mp4",
              headers: streamHeaders,
            }),
          });
        }

        if (playUrl) {
          formats.push({
            id: "sd-mp4",
            label: "Standard Video",
            container: "mp4",
            quality: "Standard",
            hasAudio: true,
            href: registerDownload({
              kind: "proxy",
              url: playUrl,
              filename: sanitizeFilename(title, "sd", "mp4"),
              contentType: "video/mp4",
              headers: streamHeaders,
            }),
          });
        }

        if (downloadUrl && downloadUrl !== playUrl) {
          formats.push({
            id: "orig-mp4",
            label: "Original Video",
            container: "mp4",
            quality: "Original",
            hasAudio: true,
            href: registerDownload({
              kind: "proxy",
              url: downloadUrl,
              filename: sanitizeFilename(title, "original", "mp4"),
              contentType: "video/mp4",
              headers: streamHeaders,
            }),
          });
        }

        const photoItems = item.imagePost?.images ?? [];
        photoItems.slice(0, 10).forEach((img, idx) => {
          const imgUrl = img.imageURL?.urlList?.find((u) => u.startsWith("http"));
          if (!imgUrl) return;
          formats.push({
            id: `photo-${idx + 1}`,
            label: `Photo ${idx + 1}`,
            container: "jpg",
            quality: "Original",
            href: registerDownload({
              kind: "proxy",
              url: imgUrl,
              filename: sanitizeFilename(title, `photo-${idx + 1}`, "jpg"),
              contentType: "image/jpeg",
              headers: streamHeaders,
            }),
          });
        });

        const musicUrl = item.music?.playUrl;
        if (musicUrl && musicUrl.startsWith("http")) {
          formats.push({
            id: "audio-mp3",
            label: "Audio Only",
            container: "mp3",
            quality: "Audio",
            hasAudio: true,
            href: registerDownload({
              kind: "proxy",
              url: musicUrl,
              filename: sanitizeFilename(title, "audio", "mp3"),
              contentType: "audio/mpeg",
              headers: streamHeaders,
            }),
          });
        }

        return okResult("tiktok", {
          canonicalUrl: clean.toString(),
          title,
          creator,
          creatorUrl,
          thumbnailUrl: item.video?.cover || item.video?.originCover || oembedRes?.data?.thumbnail_url,
          durationSeconds: item.video?.duration,
          mediaType: photoItems.length > 0 && !playUrl ? "image" : "video",
          formats,
        });
      }

      // 3. Final fallback: TikTok oEmbed metadata
      if (oembedRes?.ok && oembedRes.data && (oembedRes.data.title || oembedRes.data.author_name || oembedRes.data.embed_product_id || oembedRes.data.html)) {
        const urlHandle = clean.pathname.match(/^\/@([^/]+)/)?.[1];
        return okResult("tiktok", {
          canonicalUrl: clean.toString(),
          title: oembedRes.data.title || (urlHandle ? `TikTok by @${urlHandle}` : "TikTok Video"),
          creator: oembedRes.data.author_name || (urlHandle ? `@${urlHandle}` : undefined),
          creatorUrl: oembedRes.data.author_url || (urlHandle ? `https://www.tiktok.com/@${urlHandle}` : undefined),
          thumbnailUrl: oembedRes.data.thumbnail_url,
          mediaType: "video",
        });
      }
      if (oembedRes && oembedRes.status >= 400 && oembedRes.status < 500) {
        return unavailable("tiktok", clean.toString(), "This video is private, removed or not available in your region, so it can't be downloaded.");
      }
      return failed("tiktok");
    } catch {
      return failed("tiktok");
    }
  },
};
