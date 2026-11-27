export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "How do I save a YouTube video?",
    a: "Paste the public YouTube video or Shorts URL into VidoMate and click Download video. VidoMate retrieves verified metadata (title, channel, thumbnail, and duration) and exposes direct MP4 or M4A downloads when server extraction credentials (YOUTUBE_COOKIES or COBALT_API_URL) are configured and permitted. When upstream bot checks block automated access, VidoMate links directly to YouTube Studio for your own uploads or YouTube's offline app.",
  },
  {
    q: "How do I save Instagram Reels?",
    a: "Copy the public Reel link (instagram.com/reel/...) using Share → Copy link, paste it into VidoMate, and press Download video. VidoMate checks the public embed and post metadata to provide the available MP4 stream or cover image. Private accounts and login-gated Stories cannot be accessed.",
  },
  {
    q: "How do I download my own TikTok video?",
    a: "Copy the TikTok video link or vm.tiktok.com share URL and submit it in VidoMate. For public TikTok videos, VidoMate detects HD MP4, Standard MP4, Original MP4, Photo slides, and MP3 audio options directly from the source response. Creators can also manage or export their own videos inside the TikTok app.",
  },
  {
    q: "How do I save Facebook Reels?",
    a: "Open a public Facebook Reel or Watch video, tap Share → Copy link, and paste it into VidoMate. When Facebook serves public stream metadata (including fb.watch short links), VidoMate lists available HD and SD MP4 streams. Videos limited to friends or private groups are never accessed.",
  },
  {
    q: "Why is my video link not working?",
    a: "A link usually fails because the post is private, deleted, age-restricted, region-locked, or points to a profile/playlist instead of a single media post. Make sure the URL opens in a logged-out browser window and comes from a supported platform: YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads, or Dailymotion.",
  },
  {
    q: "Which video formats are supported?",
    a: "Depending on the platform and source availability, VidoMate supports MP4 video (up to 1080p HD or original resolution when exposed), MP3 and M4A audio tracks, and original-resolution JPG, PNG, WebP, or GIF images. HLS playlists and separate audio/video DASH streams are packaged into faststart MP4 files using FFmpeg without upscaling.",
  },
  {
    q: "Does VidoMate store my submitted links or downloaded files?",
    a: "No. Submitted URLs are validated for security, processed on demand, and never saved to user accounts or link histories on our servers. Temporary processing tokens and packaged files expire automatically after 15 minutes.",
  },
  {
    q: "What permissions and copyright rules apply?",
    a: "You should only download media you own, have explicit permission from the creator to save, or that is licensed for reuse. VidoMate never bypasses DRM, paywalls, or private-account login gates.",
  },
];

export const HOW_IT_WORKS = [
  {
    title: "Copy a public media link",
    body: "Open the public video, Reel, pin, or post and tap Share → Copy link (or copy the browser address).",
  },
  {
    title: "Paste into VidoMate",
    body: "Drop the URL in the downloader dock and press Download video. VidoMate validates the host and detects the platform automatically.",
  },
  {
    title: "Select a real quality & save",
    body: "Review only genuinely available MP4, MP3/M4A, or original image options and save directly to your device.",
  },
];

export const FEATURES = [
  {
    title: "Real quality detection",
    body: "Displays only resolutions and containers actually exposed by the source — never invented HD labels or upscaled streams.",
  },
  {
    title: "Server-side FFmpeg packaging",
    body: "Remuxes HLS playlists and merges separate Reddit or YouTube audio+video streams into portable faststart MP4 files.",
  },
  {
    title: "Strict SSRF & URL safety",
    body: "Every submitted URL and redirect hop passes domain allowlist, scheme, port, and public-IP DNS verification.",
  },
  {
    title: "Zero account required",
    body: "Inspect metadata and save compatible public media right away with no sign-up or browser extension.",
  },
  {
    title: "15-minute auto-expiry",
    body: "Temporary download tokens and server-side processing buffers expire automatically after 15 minutes.",
  },
  {
    title: "Honest platform limits",
    body: "Respects DRM, login walls, and private accounts — clearly showing official alternatives when a stream is gated.",
  },
];
