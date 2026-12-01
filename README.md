# VidoMate

**Your Videos. Your Way. Anywhere.**

A production-ready multi-platform video processor and downloader built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and FFmpeg/FFprobe. Visitors can:

- **Upload a video file** (`.mp4`, `.mov`, `.webm`, `.mkv`, `.m4v`), inspect its real dimensions and codecs via `ffprobe`, pick genuine resolutions up to the source height (`360p`, `480p`, `720p`, `1080p`, or `Original`), and download a playable faststart MP4 or AAC audio track.
- **Paste a video URL** from supported platforms (TikTok, Instagram, Facebook, Dailymotion, Reddit, Pinterest, Threads, YouTube info) or a **direct public MP4/MOV/WebM URL**.

When a platform restricts unauthenticated server requests, requires login, or offers metadata only (such as YouTube Data API), VidoMate reports that honestly and links creators to official download options like YouTube Studio instead of inventing fake download buttons or bypassing protections.

## Run locally

Requires Node.js 18.18+ and `ffmpeg` + `ffprobe` available in `PATH`.

```bash
npm install
cp .env.example .env.local   # optional – see below
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run typecheck
```

## Architecture

- **Frontend:** Next.js 15 App Router, React 19, Tailwind CSS, dark/light theme, URL + Drag-and-Drop upload switcher, format & quality selector, inline preview player, and live FFmpeg job progress (`0–100%`).
- **API Endpoints:**
  - `POST /api/upload` & `POST /api/upload/chunk` — validates video extensions, MIME types, magic bytes, and file size (`MAX_UPLOAD_MB`, default `100 MB`), chunks uploads >3 MB to stay below Vercel's 4.5 MB payload cap, and runs `ffprobe` + thumbnail extraction.
  - `POST /api/analyze` — validates URLs (SSRF-guarded), detects supported social platforms OR inspects direct public `.mp4`/`.mov`/`.webm` video URLs with `ffprobe`.
  - `POST /api/download` — queues FFmpeg transcoding, HLS remuxing, DASH audio+video muxing, or stream download (`jobId`).
  - `GET /api/jobs/[id]` — polls real-time job progress (`0–100%`).
  - `GET /api/jobs/[id]/download` — delivers the final playable MP4/M4A file with `Content-Disposition: attachment` and `Content-Length`.
  - `GET /api/sources/[id]/[asset]` — serves temporary video thumbnails and Range-capable previews.
  - `GET /api/platforms` & `GET /api/health`
- **Security & Cleanup:** Platform/SSRF DNS blocking (`lib/validation/ssrf.ts`), magic-byte + `ffprobe` validation, `spawn(..., { shell: false })`, strict UUID + `path.resolve` containment inside `/tmp`, per-IP salted rate limiting, same-origin checks, and automatic 15-minute TTL + orphan temp file deletion.

## Deployment Architecture (Vercel Frontend + Render FFmpeg Worker)

Vercel Serverless Functions enforce a 4.5 MB request body limit, ephemeral `/tmp`, short execution windows, and do not bundle `ffmpeg`. To run real FFmpeg video processing in production:

1. **Frontend (Vercel):**
   - Set `NEXT_PUBLIC_SITE_URL` (for example `https://vidomate.vercel.app`) — required at build time in production.
   - Set `PROCESSOR_URL` (your Render worker URL, e.g. `https://vidomate-worker.onrender.com`) and `PROCESSOR_SECRET` (a strong random shared secret) as **server-side** Vercel Environment Variables. Never expose `PROCESSOR_SECRET` with `NEXT_PUBLIC_`.
2. **FFmpeg Processing Service (Render):**
   - Deploy `/render-worker` using the included `render.yaml` + `render-worker/Dockerfile` (installs Node 20 + `ffmpeg` + `ffprobe`).
   - Set the exact same `PROCESSOR_SECRET` in Render Environment Variables.
   - **Free-tier notes:** Works on Render's free Docker tier with ephemeral `/tmp` (15-minute auto-cleanup, `100 MB` default upload cap). Free Render services spin down after inactivity, causing a cold-start delay on the first job. Persistent disk storage is optional and only needed if you want longer file retention (not required for 15-minute processing).

## Optional Environment Variables (`.env.example`)

- `PROCESSOR_URL`, `PROCESSOR_SECRET`, `MAX_UPLOAD_MB`, `MAX_VIDEO_DURATION_SEC` — server-to-server Render worker bridge and processing limits.
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_DMCA_EMAIL`, `NEXT_PUBLIC_SOCIAL_SAME_AS` — public support/DMCA emails and social profile URLs.
- `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` — Google Tag Manager (`GTM-NV9XD8WH`), GA4 (`G-2ZW2FT5QNS`), and search console tags.
- `NEXT_PUBLIC_ADS_ENABLED`, `NEXT_PUBLIC_AD_NETWORK`, `ADS_TXT_LINE` — fixed-size Adsterra banner placements and `/ads.txt`.
- `YOUTUBE_API_KEY` — optional YouTube Data API v3 key for video metadata lookup (YouTube Data API provides metadata only, never video download streams).
- `META_OEMBED_ACCESS_TOKEN`, `PINTEREST_ACCESS_TOKEN`, `REDDIT_CLIENT_ID`, `REDDIT_CLIENT_SECRET`, `REDDIT_CONTACT_USERNAME` — optional platform metadata/OAuth credentials.
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` — optional distributed rate limiting.
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ENABLE_ANALYSIS_HISTORY` — optional contact form persistence and anonymous stats.
