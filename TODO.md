# VidoMate Unsupported / Noindex Tool Roadmap

Pages listed below exist on the site strictly with `<meta name="robots" content="noindex, follow">` and are excluded from `sitemap.xml` because the corresponding adapters in `lib/platforms/*` do not genuinely deliver those outputs yet. Once an adapter adds tested support, remove `noindex: true` and update the tool's `formatTable` and `updatedAt`.

| Route | Status | Why Unsupported Currently | Adapter Work Required |
| --- | --- | --- | --- |
| `/youtube/song-downloader` | `noindex` | Commercial label music often carries DRM/licensing restrictions; only public metadata & non-DRM open uploads work. | Maintain as informational / keep DRM compliance; never scrape DRM tracks. |
| `/youtube/movies` | `noindex` | Paid YouTube Movies & Shows are encrypted with Widevine/PlayReady DRM. | Never bypass DRM; keep permanently `noindex`. |
| `/youtube/to-wav` | `noindex` | `lib/platforms/youtube.ts` outputs `MP4`, native `M4A` (AAC), or Cobalt `MP3`—not PCM `WAV`. | Add explicit FFmpeg `-c:a pcm_s16le` WAV transcode pipeline option if desired later. |
| `/instagram/story-downloader` | `noindex` | `lib/platforms/instagram.ts` explicitly rejects `/stories/` URLs requiring authentication. | Would require authenticated session handling (intentionally avoided for user safety). |
| `/instagram/story-viewer` | `noindex` | Anonymous Instagram Story viewing requires authenticated accounts. | Intentionally unsupported without user cookies. |
| `/instagram/profile-media-downloader` | `noindex` | `lib/platforms/instagram.ts` requires a post shortcode (`/p/`, `/reel/`, `/tv/`) and rejects user handles. | Would require GraphQL user pagination with authenticated cookies (avoided). |
| `/instagram/profile-picture` | `noindex` | Profile avatar scraping is rejected by `lib/platforms/instagram.ts`. | Would require unauthenticated profile GraphQL lookup or official Meta API token. |
| `/tiktok/story-downloader` | `noindex` | TikTok 24h Stories are not reliably exposed on unauthenticated endpoints in `lib/platforms/tiktok.ts`. | Verify stable public endpoint for TikTok Story items if exposed. |
| `/facebook/story-downloader` | `noindex` | `lib/platforms/facebook.ts` requires public `/watch/`, `/videos/`, `/reel/`, or `fb.watch` URLs; Stories sit behind login walls. | Intentionally unsupported without user login. |
| `/threads/authorized-media-downloader` | `noindex` | Informational guide pointing to Meta Accounts Center personal export rather than a distinct downloader tool. | Move into `/guides` or keep as helper reference. |
| `/dailymotion/to-mp3` | `noindex` | `lib/platforms/dailymotion.ts` remuxes HLS video streams to MP4 (`MP4` output only) with no audio-only MP3 option yet. | Add an audio-only HLS FFmpeg MP3 job type (`-vn -c:a libmp3lame`) in Dailymotion adapter + `/api/download`. |
| `/x`, `/x/video-downloader`, `/x/gif-downloader` | `noindex` | No X (`twitter.com` / `x.com`) adapter exists yet in `lib/platforms/`. | Implement `lib/platforms/x.ts` using public syndication/media endpoints, register in `detector.ts` + `catalog.ts`, then remove `noindex`. |
