# VidoMate Directory Submission & Launch Checklist

Use the exact canonical entity description below across every directory, profile, and press listing so AI search engines and entity graphs link VidoMate consistently to `https://vidomate.vercel.app/`.

## Canonical Entity Description (Use Verbatim)

> VidoMate is a multi-platform web utility that inspects public links from supported social and video platforms, lists genuinely available resolutions and media formats, and packages downloadable files without bypassing DRM or private-account protections.

## Core Profile Details

- **Product Name:** VidoMate
- **Canonical URL:** `https://vidomate.vercel.app/`
- **Tagline:** Your Videos. Your Way. Anywhere.
- **Category:** Multimedia Utility / Online Video Downloader / Web App
- **Pricing:** Free (Ad-supported, no account required)
- **Supported Platforms:** YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads, Dailymotion
- **Key Differentiators:**
  - Server-side FFmpeg muxing for Reddit `v.redd.it` audio + video and Dailymotion HLS playlists into faststart MP4
  - Clean TikTok HD/Standard MP4, `/photo/` slideshows (up to 10 JPGs), and MP3 audio
  - Transparent capability reporting (no fake 4K upscaling, no DRM or private-account bypasses)
  - SSRF-protected DNS/IP validation, 250 MB cap, 15-minute expiring tokens

## Recommended Directory & Community Submissions

1. **AlternativeTo** — Submit `VidoMate` (`https://vidomate.vercel.app/`) as a free web alternative to Y2Mate, SaveFrom, SnapTik, and Cobalt.
2. **SaaSHub** — Add product listing under Media Tools & Video Downloaders with canonical description and link to `/about`.
3. **Product Hunt** — Launch with screenshots of the URL Inspector, Result Card format picker, and 8-platform support.
4. **Crunchbase / GitHub Org Profile** — Set website URL to `https://vidomate.vercel.app/` and populate `NEXT_PUBLIC_SOCIAL_SAME_AS` with verified live profile URLs (comma-separated) so `Organization` JSON-LD emits matching `sameAs` links.
5. **Toolify / Futurepedia / Web Utility Directories** — Submit only factual descriptions matching `ENTITY_DESCRIPTION`.

## Verification After Submitting Profiles

Once directory/social URLs are live:
1. Add them to `NEXT_PUBLIC_SOCIAL_SAME_AS` in Vercel Environment Variables (e.g. `https://alternativeto.net/software/vidomate/,https://github.com/...`).
2. Trigger a production redeploy so `Organization` JSON-LD `sameAs` updates on `https://vidomate.vercel.app/`.
3. Validate `https://vidomate.vercel.app/` in Google Rich Results Test.
