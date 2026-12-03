# VidoMate

**Your Videos. Your Way. Anywhere.**

VidoMate is a multi-platform media URL analyzer and video-processing application built with Next.js 15, React 19, and TypeScript. It provides a consistent interface for supported public media URLs and user-uploaded files, while respecting platform access restrictions and reporting unsupported operations clearly.

## Features

- Analyze supported media URLs and identify source platforms.
- Platform-specific flows for YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads, and Dailymotion where supported by the implementation.
- Upload local video files and inspect media metadata.
- Submit supported media to the configured processing service.
- Track processing jobs and retrieve generated output.
- Responsive interface, SEO metadata, sitemap, robots rules, and legal/help pages.
- Optional analytics and advertising integrations.

Platform support depends on authentication, provider policies, API availability, and source restrictions. Use content you own or are authorized to process; this project is not intended to bypass DRM, paywalls, or access controls.

## Technology

Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, Supabase client integration, optional Vercel Analytics, and an external FFmpeg/FFprobe media processor.

## Local development

Requirements: Node.js 18.18+, npm.

1. Clone this repository.
2. Run npm install.
3. Copy .env.example to .env.local.
4. Configure the required values.
5. Run npm run dev and open http://localhost:3000.

## Commands

- npm run dev — development server
- npm run build — production build
- npm start — production server
- npm run lint — TypeScript checks
- npm run typecheck — TypeScript checks

## Architecture

- app — pages, metadata, sitemap, and API routes
- app/api/analyze — URL analysis
- app/api/upload — file and chunk upload endpoints
- app/api/download — processing requests
- app/api/jobs — job status and output retrieval
- components/downloader — URL input, platform selection, progress, and results
- lib/platforms — platform catalog and adapters
- lib/validation — URL and SSRF validation

## Deployment

Deploy the Next.js frontend to a compatible Node.js host. If processing is delegated to a worker, deploy it independently and configure the processor URL and shared server-side secret on both services. Verify temporary storage, request-size limits, execution timeouts, and cleanup behavior.

## Responsible use

Only process media you own, have permission to use, or that the platform makes available for the requested use. Respect copyright, privacy, platform terms, and applicable law.
