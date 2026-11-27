import type { PlatformId } from "@/types/platform";

export interface FormatMatrixRow {
  format: string;
  quality: string;
  audio: string;
  notes: string;
}

export interface SectionHeadings {
  about: string;
  formats: string;
  howTo: string;
  matrix: string;
  capabilities: string;
  tips: string;
  limits: string;
  troubleshooting: string;
  permissions: string;
}

export interface PlatformMeta {
  id: PlatformId;
  name: string;
  glyph: string;
  tint: string;
  short: string;
  blurb: string;
  updatedAt: string;
  /** Page-level SEO (seoTitle <= 48 chars so rendered + " | VidoMate" < 60; seoDescription 120–155 chars). */
  seoTitle: string;
  seoDescription: string;
  h1: string;
  headings: SectionHeadings;
  intro: string[];
  urlFormats: string[];
  formatTable: FormatMatrixRow[];
  capabilities: string[];
  supports: string[];
  tips: string[];
  limits: string[];
  troubleshooting: { issue: string; fix: string }[];
  permissionsNote: string;
  officialHelpUrl: string;
  officialDocsLabel: string;
  officialOptionsNote: string;
  faqs: { q: string; a: string }[];
}

export const PLATFORMS: Record<PlatformId, PlatformMeta> = {
  youtube: {
    id: "youtube",
    name: "YouTube",
    glyph: "Yt",
    tint: "#FF4E45",
    short: "Videos, Shorts, Audio, Thumbnails",
    blurb: "Download YouTube HD thumbnails, inspect verified metadata, and save permitted MP4 or M4A streams cleanly.",
    updatedAt: "2026-11-27",
    seoTitle: "YouTube Video & Shorts Downloader",
    seoDescription:
      "Download public YouTube videos, Shorts, HD thumbnails, and permitted MP4 or M4A audio streams online in seconds with no registration.",
    h1: "YouTube Video & Shorts Downloader",
    headings: {
      about: "How VidoMate handles YouTube videos, Shorts & thumbnails",
      formats: "Accepted YouTube watch, Shorts & youtu.be URLs",
      howTo: "Save YouTube media in three clear steps",
      matrix: "Real YouTube formats delivered by this integration",
      capabilities: "What our YouTube integration delivers",
      tips: "Practical YouTube MP4, M4A & thumbnail tips",
      limits: "YouTube access boundaries & rate limits",
      troubleshooting: "Fixing common YouTube URL & stream issues",
      permissions: "Creator rights & YouTube Studio backups",
    },
    intro: [
      "YouTube serves standard widescreen videos, vertical Shorts, and music tracks through watch links, shortened youtu.be shares, and /shorts/ URLs. Paste any public single-video link into VidoMate and our server validates the 11-character ID, pulls verified title, channel, and duration metadata, and fetches verified HD (1280×720) and standard (480×360) JPG thumbnail files immediately.",
      "High-definition YouTube streams from 720p to 1080p+ separate video frames from AAC audio via adaptive bitrate streaming. Whenever server-side YouTube credentials (YOUTUBE_COOKIES or COBALT_API_URL) are active and permitted by the source, VidoMate lists real available resolutions and runs FFmpeg on the server to mux video and audio into one faststart MP4—or exposes standalone MP3/M4A audio.",
      "If datacenter IP protections prevent automated video extraction on a given server deployment, VidoMate never invents fake resolution buttons or upscaled files. Verified metadata and real JPG thumbnails remain available, alongside direct links to YouTube Studio for backing up your own uploads.",
      "Because every analysis validates hostnames against official YouTube domains and checks public IP DNS records before fetching, pasting shared mobile links works safely across iPhone, Android, Windows, and macOS browsers without installing browser extensions.",
    ],
    urlFormats: [
      "https://www.youtube.com/watch?v=VIDEO_ID",
      "https://youtu.be/VIDEO_ID",
      "https://www.youtube.com/shorts/VIDEO_ID",
      "https://music.youtube.com/watch?v=VIDEO_ID",
    ],
    formatTable: [
      { format: "MP4 Video", quality: "360p – 1080p+ (when enabled)", audio: "Included (AAC)", notes: "Requires configured YOUTUBE_COOKIES or COBALT_API_URL" },
      { format: "Audio (M4A / MP3)", quality: "Native AAC / 128–320k", audio: "Audio Only", notes: "M4A via InnerTube or MP3 via Cobalt when active" },
      { format: "Thumbnail (JPG)", quality: "1280×720 HD / 480×360", audio: "None (Image)", notes: "Always available for public YouTube videos & Shorts" },
    ],
    capabilities: [
      "Always delivers verified 1280×720 HD and 480×360 JPG thumbnails on public videos",
      "FFmpeg faststart MP4 (360p–1080p+) and M4A/MP3 audio when stream credentials are configured",
      "Strict DRM protection: never bypasses YouTube Movies rentals or private videos",
    ],
    supports: [
      "Standard watch URLs (youtube.com/watch?v=…)",
      "Shortened mobile share URLs (youtu.be/…)",
      "Vertical YouTube Shorts (youtube.com/shorts/…)",
      "YouTube Music single-track URLs for metadata & cover lookup",
    ],
    tips: [
      "Remove extra &list= playlist parameters if you copied a clip while watching a queue so VidoMate resolves the single video immediately.",
      "Pick native M4A audio when available for spoken lectures—YouTube encodes AAC natively inside M4A with cleaner fidelity than double-transcoded MP3.",
      "Use Thumbnail HD (1280×720) to grab crisp poster frames from public videos without taking blurry screenshots.",
      "Channel creators can download original source MP4 masters of their own uploads anytime from YouTube Studio → Content.",
    ],
    limits: [
      "Private, deleted, age-restricted, and DRM-encrypted YouTube Movies or rentals are strictly blocked.",
      "Full playlists, channels, and search results are rejected—submit one individual video link at a time.",
      "Unauthenticated cloud IPs return metadata and JPG thumbnails unless YOUTUBE_COOKIES or COBALT_API_URL is configured.",
    ],
    troubleshooting: [
      {
        issue: "Only JPG thumbnails and metadata show without MP4 video buttons",
        fix: "YouTube limits unauthenticated stream extraction from cloud server IPs. Configure YOUTUBE_COOKIES or COBALT_API_URL on self-hosted deployments, or download your own uploads from YouTube Studio.",
      },
      {
        issue: "Error says playlists and channels are unsupported",
        fix: "Open an individual video or Short and copy its specific watch?v= or /shorts/ URL instead of a playlist or @handle.",
      },
      {
        issue: "Video reports as private or unavailable",
        fix: "Verify the uploader did not set the video to Private, remove it, or disable public embedding in your region.",
      },
    ],
    permissionsNote: "Only save YouTube videos, audio, or thumbnails that you created, hold explicit rights to use, or carry an open license.",
    officialHelpUrl: "https://support.google.com/youtube/answer/6141269",
    officialDocsLabel: "YouTube Offline & Creator Studio Docs",
    officialOptionsNote: "Download your own channel uploads from YouTube Studio or save permitted offline videos inside the official YouTube app.",
    faqs: [
      {
        q: "How do I save a YouTube video or Short with VidoMate?",
        a: "Paste the public watch, youtu.be, or /shorts/ URL into the box above and click Download video. You immediately get verified metadata, real JPG thumbnail downloads, and MP4/M4A formats whenever server stream access is active.",
      },
      {
        q: "Why do thumbnails download immediately while MP4 depends on server config?",
        a: "YouTube exposes public video metadata and i.ytimg.com thumbnails openly, while cloud IPs face bot checks on raw MP4/audio streams unless YOUTUBE_COOKIES or COBALT_API_URL is configured.",
      },
      {
        q: "Can I download DRM-protected YouTube Movies or paid rentals?",
        a: "No. DRM-encrypted cinema releases and rentals cannot be extracted and must be watched inside the official YouTube app.",
      },
      {
        q: "Does VidoMate upscale 360p or 720p videos to 1080p?",
        a: "Never. Every quality shown corresponds strictly to an actual stream exposed by the source, muxed cleanly via FFmpeg.",
      },
      {
        q: "Where can I legally download my own YouTube videos?",
        a: "Sign in to YouTube Studio, open Content, click the menu beside any upload, and choose Download.",
      },
    ],
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    glyph: "Ig",
    tint: "#E1306C",
    short: "Reels, Feed Videos, Photos",
    blurb: "Save public Instagram Reels, feed videos, and single photos in MP4 or JPG cleanly without installing apps.",
    updatedAt: "2026-11-27",
    seoTitle: "Instagram Reels, Video & Photo Downloader",
    seoDescription:
      "Save public Instagram Reels, feed videos, and photos in MP4 or JPG online. Fast, mobile-friendly, and works without login or apps.",
    h1: "Instagram Video & Reels Downloader",
    headings: {
      about: "Saving public Instagram Reels, feed videos & photos",
      formats: "Supported Instagram post, Reel & IGTV links",
      howTo: "How to save public Instagram media",
      matrix: "Available Instagram media formats",
      capabilities: "Instagram extractor features",
      tips: "Tips for clean Reels MP4 & photo JPG saves",
      limits: "Instagram privacy & login boundaries",
      troubleshooting: "Solving Instagram link & privacy errors",
      permissions: "Attribution & Meta Accounts Center backups",
    },
    intro: [
      "Instagram delivers vertical Reels, square and widescreen feed videos, single photography posts, and multi-slide carousels across /reel/, /reels/, /p/, and legacy /tv/ URLs. Paste any public single-post link into VidoMate and our server checks public post and embed endpoints—plus Meta Graph oEmbed when configured—to fetch verified creator details and cover artwork.",
      "Whenever an unauthenticated public post exposes its direct H.264 MP4 video stream or high-resolution JPG photo, VidoMate presents the exact file with one-click browser downloading and an inline video preview player.",
      "Because privacy controls matter, VidoMate never asks for your Instagram login, never collects session cookies, and strictly refuses private accounts and login-gated 24-hour Stories. Dedicated tools below cover Reels, feed videos, photos, and carousels.",
      "Clean downloads avoid blurry screen recordings and cropped edges, keeping your saved MP4 Reels and JPG photography sharp across iPhone Safari, Android Chrome, and desktop editors.",
    ],
    urlFormats: [
      "https://www.instagram.com/reel/SHORTCODE/",
      "https://www.instagram.com/reels/SHORTCODE/",
      "https://www.instagram.com/p/SHORTCODE/",
      "https://www.instagram.com/tv/SHORTCODE/",
    ],
    formatTable: [
      { format: "Reel / Video (MP4)", quality: "HD / Source MP4", audio: "Included (AAC)", notes: "Exposed for public Reels, feed videos & /tv/ posts" },
      { format: "Post Photo (JPG)", quality: "Original Post JPG", audio: "None (Image)", notes: "Exposed for public single-photo /p/ posts" },
      { format: "Carousels", quality: "Primary Slide", audio: "Depends on slide", notes: "Public endpoints return lead slide; full sets need Accounts Center" },
    ],
    capabilities: [
      "Saves public Instagram Reels and video posts as clean H.264 MP4 with audio",
      "Extracts single-photo posts in crisp JPG without UI overlays or cropped screenshots",
      "Optional Meta oEmbed enrichment via META_OEMBED_ACCESS_TOKEN",
    ],
    supports: [
      "Public Instagram Reels (instagram.com/reel/… and /reels/…)",
      "Public feed video and single-photo posts (instagram.com/p/…)",
      "Legacy public long-form /tv/ video posts",
      "Creator attribution and caption verification",
    ],
    tips: [
      "Open the link in an incognito logged-out browser tab if unsure whether the creator's account is Public.",
      "You don't have to clean ?igsh= tracking strings—VidoMate accepts both raw mobile shares and clean post URLs.",
      "On iPhone Safari, open Files → Downloads after saving an MP4, tap Share, and press Save Video to add it to Photos.",
      "For backing up your own Stories and multi-slide carousels in full, use Meta Accounts Center's official archive export.",
    ],
    limits: [
      "Instagram Stories, private accounts, and Close Friends updates require authentication and are unsupported.",
      "Profile grid URLs and Explore pages are rejected—submit one individual post or Reel link.",
      "Unauthenticated datacenter requests may occasionally be rate-limited by Instagram.",
    ],
    troubleshooting: [
      {
        issue: "Story link returns 'Unsupported'",
        fix: "Stories expire in 24 hours and require a logged-in account. Save your own active Stories inside Instagram via More → Save or turn on Story Archive.",
      },
      {
        issue: "Public post shows 'Didn't expose public media'",
        fix: "Verify the account is Public and not age-restricted or login-gated when viewed logged out.",
      },
      {
        issue: "Carousel post returns only the cover slide",
        fix: "Unauthenticated public embed data exposes the lead slide; export your own full carousels via Meta Accounts Center.",
      },
    ],
    permissionsNote: "Only download public Instagram media you own or have permission from the creator to archive.",
    officialHelpUrl: "https://help.instagram.com/181231772500920",
    officialDocsLabel: "Instagram Help: Download Your Information",
    officialOptionsNote: "Export all of your own photos, Stories, carousels, and Reels from Meta Accounts Center → Download your information.",
    faqs: [
      {
        q: "How do I download an Instagram Reel as MP4?",
        a: "Open the public Reel, tap Share → Copy link, paste the URL into VidoMate, and click Download on the exposed MP4 format.",
      },
      {
        q: "Can VidoMate download Instagram Stories or private profiles?",
        a: "No. Stories and private profiles require user authentication and are never scraped or bypassed.",
      },
      {
        q: "Are ?igsh= tracking tokens removed automatically?",
        a: "Yes. VidoMate parses the canonical shortcode cleanly regardless of mobile share parameters.",
      },
      {
        q: "Does it work on iPhone Safari without an app?",
        a: "Yes. Save directly in Safari, then open Files → Downloads → Share → Save Video to move clips to Photos.",
      },
      {
        q: "How do I back up all slides of my own multi-photo carousel?",
        a: "Use Meta Accounts Center → Your information and permissions → Download your information to export complete archives.",
      },
    ],
  },
  facebook: {
    id: "facebook",
    name: "Facebook",
    glyph: "Fb",
    tint: "#4C8DFF",
    short: "HD & SD Videos, Watch, Reels",
    blurb: "Download public Facebook videos, Watch clips, Reels, and fb.watch links in genuine HD or SD MP4.",
    updatedAt: "2026-11-27",
    seoTitle: "Facebook Video & Reels Downloader in HD",
    seoDescription:
      "Download public Facebook videos, Watch clips, Reels, and fb.watch links in crisp HD or SD MP4 right in your browser without signing in.",
    h1: "Facebook Video & Reels Downloader",
    headings: {
      about: "Saving public Facebook videos, Watch clips & Reels",
      formats: "Supported Facebook Watch, Reel & fb.watch links",
      howTo: "Download public Facebook MP4s step by step",
      matrix: "Facebook video qualities & container details",
      capabilities: "What VidoMate detects for Facebook links",
      tips: "Choosing HD vs SD MP4 & Page backup tips",
      limits: "Audience & privacy limits on Facebook",
      troubleshooting: "Troubleshooting Facebook & fb.watch errors",
      permissions: "Page ownership & Meta Business Suite",
    },
    intro: [
      "Public Facebook videos circulate across Page timelines, Facebook Watch streams, vertical Facebook Reels, and shortened fb.watch share URLs. Because mobile share links obscure their final destination, VidoMate validates and resolves every redirect hop strictly on verified Facebook domains before checking available video streams.",
      "Whenever Facebook publishes playable HD and SD MP4 streams in the public response, VidoMate surfaces each authentic tier separately—letting you pick crisp HD Video (MP4) for widescreen viewing or lighter SD Video (MP4) for faster cellular saving.",
      "Audience privacy is respected at every step: posts restricted to Friends, inside closed or private Facebook Groups, or gated behind age/login checks remain strictly inaccessible, and Page admins can export masters anytime from Meta Business Suite.",
    ],
    urlFormats: [
      "https://www.facebook.com/watch/?v=VIDEO_ID",
      "https://www.facebook.com/reel/REEL_ID",
      "https://www.facebook.com/PAGE/videos/VIDEO_ID",
      "https://fb.watch/SHORT_CODE/",
    ],
    formatTable: [
      { format: "HD Video (MP4)", quality: "720p / 1080p HD", audio: "Included (AAC)", notes: "Listed only when Facebook exposes a public HD stream" },
      { format: "SD Video (MP4)", quality: "Standard (360p–480p)", audio: "Included (AAC)", notes: "Lightweight MP4 fallback with full synchronized audio" },
    ],
    capabilities: [
      "Safe hop-by-hop fb.watch short-link redirect validation",
      "Separates genuine HD MP4 and SD MP4 streams when exposed",
      "Inline MP4 preview player inside the result card before saving",
    ],
    supports: [
      "Public Page video uploads (facebook.com/PAGE/videos/…)",
      "Public Facebook Watch videos (facebook.com/watch/?v=…)",
      "Public Facebook Reels (facebook.com/reel/…)",
      "Shortened fb.watch/… mobile share URLs",
    ],
    tips: [
      "Check for the globe Public icon on the post—Friends-only and private group posts never expose public streams.",
      "Use Preview video inside the result card to confirm framing and sound before downloading.",
      "Pick SD Video when traveling on limited data, or HD Video when captions and small text matter.",
      "Page owners can export uncompressed masters directly inside Meta Business Suite.",
    ],
    limits: [
      "Facebook Stories, Friends-only clips, and closed/private group videos are never accessed.",
      "Active live streams must finish broadcasting and convert to VOD before MP4 streams appear.",
    ],
    troubleshooting: [
      {
        issue: "Only SD Video appears instead of HD Video",
        fix: "Facebook only serves an HD URL when the creator uploaded HD and exposed it publicly. VidoMate never upscales SD to fake HD.",
      },
      {
        issue: "Private Facebook Group video fails to load",
        fix: "Private group content requires group membership login; VidoMate processes publicly visible posts only.",
      },
      {
        issue: "fb.watch link returns unavailable",
        fix: "Open the short link in a browser to make sure the underlying post was not deleted or locked to Friends only.",
      },
    ],
    permissionsNote: "Respect audience settings and creator copyright; only download public Facebook videos you own or have permission to save.",
    officialHelpUrl: "https://www.facebook.com/help/177066345680802",
    officialDocsLabel: "Facebook Help: Saving & Managing Videos",
    officialOptionsNote: "Page administrators can download original uploads directly from Meta Business Suite.",
    faqs: [
      {
        q: "How do I download a public Facebook video in HD MP4?",
        a: "Tap Share → Copy link on the public post, paste the URL into VidoMate, and choose HD Video (MP4) when available.",
      },
      {
        q: "Do fb.watch mobile short links work?",
        a: "Yes. VidoMate safely resolves fb.watch redirects to the underlying video before extracting MP4 qualities.",
      },
      {
        q: "Can VidoMate access private Facebook groups or Stories?",
        a: "No. Private groups, Friends-only videos, and Facebook Stories require login and are never accessed.",
      },
      {
        q: "Do saved Facebook MP4 videos include audio?",
        a: "Yes. Both HD and SD Facebook MP4 streams contain synchronized AAC audio.",
      },
      {
        q: "Why does a clip list SD only?",
        a: "Not every Facebook upload provides a public HD stream. VidoMate reports only genuine stream resolutions.",
      },
    ],
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    glyph: "Tk",
    tint: "#2FE4D3",
    short: "HD MP4, No Watermark, Slides & MP3",
    blurb: "Download public TikTok videos in HD MP4 without corner watermarks, Photo slides, or MP3 audio.",
    updatedAt: "2026-11-27",
    seoTitle: "TikTok Video, No Watermark & MP3 Saver",
    seoDescription:
      "Download public TikTok videos in HD MP4 without watermark overlays, Photo Mode JPG slides, or standalone MP3 audio on any device.",
    h1: "TikTok Video & MP3 Downloader",
    headings: {
      about: "Downloading clean TikTok MP4 videos, Photo Mode slides & MP3 audio",
      formats: "Supported TikTok video, photo & vm.tiktok.com links",
      howTo: "Save TikTok videos or MP3s in 3 steps",
      matrix: "TikTok output formats & stream comparison",
      capabilities: "TikTok downloader capabilities",
      tips: "Choosing HD vs Standard MP4, Photo slides & MP3",
      limits: "TikTok account & link restrictions",
      troubleshooting: "Fixing throttled, private, or short TikTok links",
      permissions: "TikTok creator credit & copyright rules",
    },
    intro: [
      "TikTok clips circulate across full @username/video/ links, /photo/ carousel links, and shortened mobile share URLs on vm.tiktok.com and vt.tiktok.com. VidoMate resolves short links safely across verified TikTok domains and queries stream and oEmbed endpoints in parallel for resilient, fast detection.",
      "For public TikTok posts, VidoMate lists every stream genuinely returned by the source alongside real byte sizes: clean HD Video (MP4) and Standard Video (MP4) without the bouncing app watermark, Original Video (MP4) with the watermark when desired, up to 10 Photo Mode JPG slides, and standalone Audio Only (MP3).",
      "Everything processes securely server-side with 15-minute temporary download tokens and zero logs of your pasted URLs. Private and follower-only TikTok accounts remain completely inaccessible.",
    ],
    urlFormats: [
      "https://www.tiktok.com/@username/video/VIDEO_ID",
      "https://www.tiktok.com/@username/photo/PHOTO_ID",
      "https://vm.tiktok.com/SHORT_CODE/",
      "https://vt.tiktok.com/SHORT_CODE/",
    ],
    formatTable: [
      { format: "HD Video (MP4)", quality: "720p / 1080p HD", audio: "Included", notes: "Clean unwatermarked playback stream with byte size" },
      { format: "Standard Video (MP4)", quality: "Standard MP4", audio: "Included", notes: "Clean unwatermarked MP4 optimized for smaller file size" },
      { format: "Original Video (MP4)", quality: "Source + Watermark", audio: "Included", notes: "Includes standard TikTok bouncing corner watermark" },
      { format: "Photo 1–10 (JPG)", quality: "Original JPG", audio: "Separate MP3", notes: "Lists each slide individually on TikTok Photo Mode posts" },
      { format: "Audio Only (MP3)", quality: "Audio Stream", audio: "MP3 Track", notes: "Extracts standalone soundtrack from video or photo posts" },
    ],
    capabilities: [
      "Clean HD MP4 and Standard MP4 playback streams separated from watermarked Original MP4",
      "Full Photo Mode carousel support (individual JPG slides + background MP3)",
      "Safe vm.tiktok.com & vt.tiktok.com short-link resolution + exact byte sizes",
    ],
    supports: [
      "Public TikTok videos (tiktok.com/@user/video/…)",
      "Public TikTok Photo Mode slideshows (/photo/…)",
      "Mobile share links on vm.tiktok.com and vt.tiktok.com",
      "Standalone Audio Only (MP3) extraction from posts",
    ],
    tips: [
      "Pick HD Video (MP4) or Standard Video (MP4) for clean frames without corner logos, or Original Video if you need the watermarked copy.",
      "Compare byte sizes shown next to each option before downloading on mobile cellular plans.",
      "Need only the soundtrack? Scroll to Audio Only · MP3 in the format list—works for Photo Mode posts too.",
      "Always copy an individual post link (/video/ or /photo/) rather than a creator profile or /music/ feed URL.",
    ],
    limits: [
      "Private, friends-only, deleted, and region-locked TikToks cannot be inspected.",
      "TikTok Stories, profile pages, and /music/ catalog feeds are unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Metadata appears without MP4 download buttons",
        fix: "Upstream endpoints occasionally throttle bursts; VidoMate falls back cleanly to TikTok oEmbed metadata. Wait a few seconds and retry.",
      },
      {
        issue: "Copied a TikTok /music/ sound page URL",
        fix: "Open any public video using that sound, tap Share → Copy link, and paste that individual post URL instead.",
      },
      {
        issue: "Short vm.tiktok.com link says invalid",
        fix: "Remove any extra caption text copied beside the URL so only the https://vm.tiktok.com/... address remains.",
      },
    ],
    permissionsNote: "Only save public TikTok videos, photo slides, or MP3 sounds that you own or have permission from the creator to keep.",
    officialHelpUrl: "https://support.tiktok.com/en/using-tiktok/exploring-videos/video-downloads",
    officialDocsLabel: "TikTok Help: Downloads & Privacy Settings",
    officialOptionsNote: "Creators can manage built-in Save video permissions or request full archives inside TikTok Privacy settings.",
    faqs: [
      {
        q: "How do I save a TikTok video without watermark?",
        a: "Paste the public TikTok or vm.tiktok.com link above and choose HD Video (MP4) or Standard Video (MP4). Original Video (MP4) is the separate watermarked variant.",
      },
      {
        q: "Can I convert TikTok videos to MP3 here?",
        a: "Yes. Whenever the post exposes an audio track, VidoMate lists Audio Only (MP3) right inside the quality picker.",
      },
      {
        q: "Does VidoMate support TikTok Photo Mode slideshows?",
        a: "Yes. Photo carousel posts return each slide individually in JPG format alongside the background MP3 track.",
      },
      {
        q: "Why don't TikTok Stories work?",
        a: "TikTok Stories use separate temporary endpoints that our adapter does not extract.",
      },
      {
        q: "Does VidoMate crop videos to remove the watermark?",
        a: "Never. Clean HD and Standard options deliver the native uncropped stream exposed by the source.",
      },
    ],
  },
  pinterest: {
    id: "pinterest",
    name: "Pinterest",
    glyph: "Pi",
    tint: "#F2506B",
    short: "MP4 Video Pins, GIFs & Original Images",
    blurb: "Download public Pinterest Video Pins in MP4, animated GIFs, and original full-resolution JPG, PNG, or WebP images.",
    updatedAt: "2026-11-27",
    seoTitle: "Pinterest Video, Image & GIF Downloader",
    seoDescription:
      "Save public Pinterest Video Pins in MP4, animated GIFs, and original full-resolution JPG, PNG, or WebP images from pin.it and pin URLs.",
    h1: "Pinterest Video & Image Downloader",
    headings: {
      about: "Saving Pinterest Video Pins, GIFs & full-resolution images",
      formats: "Supported Pinterest pin.it & regional pin URLs",
      howTo: "Save Pinterest videos, GIFs & images in 3 steps",
      matrix: "Pinterest formats extracted by VidoMate",
      capabilities: "Pinterest pin extraction capabilities",
      tips: "Getting full i.pinimg.com/originals assets cleanly",
      limits: "Board, secret pin & licensing boundaries",
      troubleshooting: "Resolving pin.it, GIF & static pin issues",
      permissions: "Respecting photographer & creator rights",
    },
    intro: [
      "Pinterest pins combine motion Video and Idea Pins with high-resolution photography, recipes, UI references, and animated GIFs. Saving thumbnails straight from feed grids gives you tiny compressed previews, while Video Pins lack a direct MP4 download button.",
      "Paste any single pinterest.com/pin/ URL, regional domain link (.co.uk, .de, .fr, .in), or mobile pin.it share URL into VidoMate. Our server validates redirects securely, inspects pin metadata (plus Pinterest API v5 when configured), and extracts native MP4 video streams or unscaled i.pinimg.com/originals/ JPG, PNG, WebP, and GIF files.",
      "Static image pins never show fake MP4 buttons—VidoMate returns the exact container hosted on Pinterest so design edges and GIF loops remain crisp.",
    ],
    urlFormats: [
      "https://www.pinterest.com/pin/PIN_ID/",
      "https://pin.it/SHORT_CODE",
      "https://www.pinterest.co.uk/pin/PIN_ID/",
    ],
    formatTable: [
      { format: "Pin Video (MP4)", quality: "720p / HD", audio: "Included", notes: "Listed when the pin contains a genuine v.pinimg MP4 stream" },
      { format: "Original Image", quality: "Source Resolution", audio: "None", notes: "JPG, PNG, or WebP pulled from i.pinimg.com/originals/" },
      { format: "Animated GIF", quality: "Original GIF", audio: "None", notes: "Preserves looping animation frame timing on GIF pins" },
    ],
    capabilities: [
      "Extracts 720p/HD MP4 video streams on public Video & Idea Pins",
      "Locates unscaled i.pinimg.com/originals/ JPG, PNG, WebP, and GIF assets",
      "Resolves shortened pin.it links and international Pinterest country domains",
    ],
    supports: [
      "Public Video Pins & Idea Pins (pinterest.com/pin/…)",
      "Static high-resolution photo & infographic pins",
      "Animated GIF pins in native .gif container",
      "Mobile pin.it short URLs and regional country domains",
    ],
    tips: [
      "Open a single pin page (/pin/12345...) rather than copying a search grid or board URL.",
      "Choose Original Image to keep maximum sharpness on typography and illustrations.",
      "Check the pin's linked source website before using any asset commercially.",
      "Use Pinterest Account Settings → Request your data to export all pins from your own boards.",
    ],
    limits: [
      "Whole boards, search feeds, and Secret Boards cannot be downloaded in bulk.",
      "Visual assets belong to external creators—verify licensing before external publication.",
    ],
    troubleshooting: [
      {
        issue: "Pin offers JPG or GIF instead of MP4",
        fix: "Static and GIF pins do not contain an MP4 video track; VidoMate offers Pin Video (MP4) only when a video stream exists.",
      },
      {
        issue: "pin.it link fails with 'Doesn't lead to a pin'",
        fix: "Some pin.it links point to boards or user profiles rather than an individual /pin/ID page.",
      },
      {
        issue: "Image downloads as WebP instead of JPG",
        fix: "VidoMate preserves the exact native format hosted by Pinterest (JPG, PNG, WebP, or GIF) without lossy conversion.",
      },
    ],
    permissionsNote: "Respect original photographers, illustrators, and brands; verify source licensing before commercial reuse.",
    officialHelpUrl: "https://help.pinterest.com/en/article/download-your-pinterest-data",
    officialDocsLabel: "Pinterest Help: Export Account Pins",
    officialOptionsNote: "Export a full archive of your own saved pins and boards inside Pinterest Account Settings.",
    faqs: [
      {
        q: "How do I save a Pinterest Video Pin as MP4?",
        a: "Open the pin, tap Share → Copy link (or copy the pin.it URL), paste it into VidoMate, and download Pin Video (MP4).",
      },
      {
        q: "Does VidoMate preserve animated GIF pins?",
        a: "Yes. Native GIF pins are detected and delivered in .gif format without flattening them into static photos.",
      },
      {
        q: "Do regional links like pinterest.co.uk and in.pinterest.com work?",
        a: "Yes. VidoMate normalizes all official Pinterest regional domains and pin.it short links.",
      },
      {
        q: "Why does Original Image preserve better quality than right-click saving?",
        a: "Feed grids show downscaled 236px–564px previews, whereas VidoMate targets the full i.pinimg.com/originals/ file.",
      },
      {
        q: "Can I download an entire Pinterest board at once?",
        a: "No. Paste one individual pin URL at a time, or use Pinterest's official Request your data archive.",
      },
    ],
  },
  reddit: {
    id: "reddit",
    name: "Reddit",
    glyph: "Rd",
    tint: "#FF7A45",
    short: "Muxed MP4 With Sound & GIFs",
    blurb: "Download Reddit v.redd.it videos with audio automatically merged via FFmpeg into MP4, plus GIFs and images.",
    updatedAt: "2026-11-27",
    seoTitle: "Reddit Video Downloader With Sound MP4",
    seoDescription:
      "Download Reddit videos with audio automatically merged via FFmpeg into MP4, plus i.redd.it GIFs and images from redd.it share links.",
    h1: "Reddit Video & GIF Downloader",
    headings: {
      about: "Downloading Reddit videos with sound & GIFs",
      formats: "Accepted Reddit post, redd.it & mobile /s/ links",
      howTo: "Save Reddit MP4s with audio in 3 steps",
      matrix: "Reddit video, DASH audio & GIF formats",
      capabilities: "Server-side FFmpeg muxing & NSFW safety",
      tips: "Video + Audio vs silent GIF tips",
      limits: "Subreddit visibility & cloud rate limits",
      troubleshooting: "Fixing silent clips, rate limits & embeds",
      permissions: "Reddit creator & community attribution",
    },
    intro: [
      "Reddit hosts native v.redd.it clips in separated MPEG-DASH video and audio streams. Saving the raw video URL directly leaves you with a silent MP4 file, frustrating anyone archiving clips they posted or saved.",
      "VidoMate resolves desktop /comments/ links, old.reddit.com URLs, redd.it short links, and new Reddit mobile /r/.../s/... share links automatically. Our server actively probes matching DASH audio tracks and invokes FFmpeg to mux video and sound into one faststart MP4.",
      "Silent GIF conversions display accurately as Video only without inventing fake sound, while i.redd.it animated GIFs and static images download natively and 18+ / NSFW thumbnails stay hidden safely in the UI.",
    ],
    urlFormats: [
      "https://www.reddit.com/r/SUBREDDIT/comments/POST_ID/slug/",
      "https://www.reddit.com/r/SUBREDDIT/s/SHARE_ID",
      "https://redd.it/POST_ID",
      "https://old.reddit.com/r/SUBREDDIT/comments/POST_ID/",
    ],
    formatTable: [
      { format: "Video + Audio (MP4)", quality: "Source (up to 1080p)", audio: "Included (FFmpeg)", notes: "Merges v.redd.it DASH video and audio into faststart MP4" },
      { format: "Video Stream (MP4)", quality: "Source Resolution", audio: "Video Only", notes: "Exposed for silent uploads or raw video-only copies" },
      { format: "Animated GIF / Image", quality: "Original", audio: "None", notes: "Direct i.redd.it GIF, JPG, PNG, or WebP posts" },
    ],
    capabilities: [
      "Automatic FFmpeg DASH video + audio muxing (plus HLS fallback)",
      "Mobile /r/.../s/... share link and redd.it short-link resolution",
      "Direct i.redd.it GIF & image support + automatic 18+/NSFW thumbnail masking",
    ],
    supports: [
      "Public Reddit post URLs (reddit.com/r/…/comments/…)",
      "Mobile /s/ share URLs, redd.it short links, and old.reddit.com",
      "v.redd.it video+audio MP4 muxing via FFmpeg",
      "i.redd.it animated GIF and high-resolution image posts",
    ],
    tips: [
      "Choose 'Video + Audio' whenever listed—that triggers FFmpeg muxing for full synchronized sound.",
      "If only 'Video Stream (Video only)' appears, the original post was uploaded as a silent clip or GIF.",
      "Wait for the live FFmpeg progress bar on longer videos before saving.",
      "Crossposted videos resolve transparently to the underlying media stream.",
    ],
    limits: [
      "Private, removed, and quarantined subreddits are never accessed.",
      "Anonymous datacenter JSON requests may be throttled unless REDDIT_CLIENT_ID and REDDIT_CLIENT_SECRET are set.",
    ],
    troubleshooting: [
      {
        issue: "Reddit returns rate-limited from cloud IP",
        fix: "Site operators can add REDDIT_CLIENT_ID and REDDIT_CLIENT_SECRET in env settings for reliable Reddit OAuth access.",
      },
      {
        issue: "Post embeds a YouTube or external video instead of v.redd.it",
        fix: "If the thread links to YouTube or Dailymotion rather than hosting on Reddit, paste that direct video URL into VidoMate.",
      },
      {
        issue: "Thumbnail is missing with an 18+ notice",
        fix: "VidoMate intentionally hides thumbnail previews for posts flagged over_18.",
      },
    ],
    permissionsNote: "Clips, animations, and photos belong to their original creators; only save Reddit posts you own or have permission to keep.",
    officialHelpUrl: "https://support.reddithelp.com/hc/en-us/articles/360043048352",
    officialDocsLabel: "Reddit Help: Saving Posts & Content",
    officialOptionsNote: "Bookmark threads inside Reddit anytime using the built-in Save button.",
    faqs: [
      {
        q: "Does VidoMate download Reddit videos with sound?",
        a: "Yes. When the post includes a DASH audio track, VidoMate merges video and audio automatically using FFmpeg into one MP4.",
      },
      {
        q: "Do mobile Reddit /s/ share links work?",
        a: "Yes. VidoMate resolves /r/.../s/... redirects securely on Reddit domains before fetching media.",
      },
      {
        q: "Can I download animated GIFs from Reddit?",
        a: "Yes. Direct i.redd.it GIF posts return native .gif files, and silent MP4 loops download cleanly.",
      },
      {
        q: "Why do some posts say 'Video only'?",
        a: "Silent GIF-to-MP4 uploads on Reddit contain no audio stream. VidoMate labels that honestly.",
      },
      {
        q: "What is the max Reddit video file size?",
        a: "FFmpeg-processed MP4 files are capped at 250 MB for fast, reliable delivery.",
      },
    ],
  },
  threads: {
    id: "threads",
    name: "Threads",
    glyph: "Th",
    tint: "#C9CEDD",
    short: "Public Videos & Post Photos",
    blurb: "Save public Threads videos in MP4 and full post images in JPG from threads.net and threads.com links cleanly.",
    updatedAt: "2026-11-27",
    seoTitle: "Threads Video & Photo Downloader MP4",
    seoDescription:
      "Save public Threads videos in MP4 and full post images in JPG from threads.net and threads.com links cleanly without an account.",
    h1: "Threads Video & Photo Downloader",
    headings: {
      about: "Saving Threads MP4 videos & post images",
      formats: "Supported threads.net & threads.com post URLs",
      howTo: "Save Threads videos and photos in 3 steps",
      matrix: "Threads video and photo formats",
      capabilities: "Threads extractor features",
      tips: "Clean Threads link & archive tips",
      limits: "Private Threads accounts & text-only posts",
      troubleshooting: "Fixing Threads post & domain errors",
      permissions: "Threads author credit & Meta export",
    },
    intro: [
      "Meta's Threads operates across both threads.net and threads.com domains, where creators publish vertical videos, behind-the-scenes clips, and crisp photos. Because Threads provides no built-in download button on web or mobile posts, saving your own public clips or authorized photography takes extra care.",
      "Paste any public @username/post/POST_ID URL into VidoMate and our server checks both video_versions metadata and OpenGraph tags to surface exposed MP4 videos (with synchronized audio) or JPG post images.",
      "Text-only threads show verified post metadata and a direct source link without inventing fake downloads, and private Threads profiles are never accessed.",
    ],
    urlFormats: [
      "https://www.threads.net/@username/post/POST_ID",
      "https://www.threads.com/@username/post/POST_ID",
    ],
    formatTable: [
      { format: "Threads Video (MP4)", quality: "HD / Source MP4", audio: "Included", notes: "Extracted from video_versions / OpenGraph video tags" },
      { format: "Post Image (JPG)", quality: "Original JPG", audio: "None", notes: "Offered when the Threads post contains a photo without video" },
    ],
    capabilities: [
      "Works identically across threads.net and threads.com links",
      "Extracts public MP4 video posts with audio and static JPG post photos",
      "Inline MP4 playback preview inside the result card",
    ],
    supports: [
      "Public Threads video posts (@user/post/…)",
      "Public single-image Threads posts",
      "Both threads.net and threads.com domains",
    ],
    tips: [
      "Copy an individual /post/POST_ID link rather than just a @username profile link.",
      "Click Preview video inside the result card to confirm playback before saving.",
      "Both threads.net and threads.com resolve through the exact same parser.",
      "Export all of your own Threads posts and media anytime through Meta Accounts Center.",
    ],
    limits: [
      "Private Threads accounts and profile feeds are unsupported.",
      "Text-only threads without media attachments display post info and source link only.",
    ],
    troubleshooting: [
      {
        issue: "Threads link shows 'Couldn't be loaded publicly'",
        fix: "Verify the profile is Public and the URL ends with /post/POST_ID rather than a profile grid.",
      },
      {
        issue: "Post saves as JPG instead of MP4",
        fix: "Text/image threads without an exposed public MP4 video tag offer the post image only.",
      },
    ],
    permissionsNote: "Only save Threads videos or photos that you created or have the author's permission to archive.",
    officialHelpUrl: "https://help.instagram.com/788669719351544",
    officialDocsLabel: "Threads Help Center",
    officialOptionsNote: "Export a complete backup of your own Threads profile from Meta Accounts Center.",
    faqs: [
      {
        q: "Do both threads.net and threads.com URLs work?",
        a: "Yes. VidoMate recognizes and validates post links across both domains automatically.",
      },
      {
        q: "Can I download photos from Threads posts too?",
        a: "Yes. When a public Threads post contains an image instead of video, VidoMate lists Post Image (JPG).",
      },
      {
        q: "Do Threads MP4 videos keep audio?",
        a: "Yes. Public MP4 streams exposed by Threads include synchronized audio.",
      },
      {
        q: "Can VidoMate access private Threads accounts?",
        a: "No. Private profiles require authentication and cannot be inspected.",
      },
      {
        q: "How do I back up all of my own Threads posts?",
        a: "Open Threads Settings → Account → Download your information inside Meta Accounts Center.",
      },
    ],
  },
  dailymotion: {
    id: "dailymotion",
    name: "Dailymotion",
    glyph: "Dm",
    tint: "#5B9CFF",
    short: "Real 240p–1080p HD MP4",
    blurb: "Download public Dailymotion and dai.ly videos in real 240p–1080p HD MP4 with lossless FFmpeg HLS remuxing.",
    updatedAt: "2026-11-27",
    seoTitle: "Dailymotion Video Downloader HD MP4",
    seoDescription:
      "Download public Dailymotion and dai.ly videos in real 240p to 1080p HD MP4 with lossless FFmpeg HLS remuxing directly in your browser.",
    h1: "Dailymotion Video Downloader",
    headings: {
      about: "Converting Dailymotion HLS streams to faststart MP4",
      formats: "Supported Dailymotion, dai.ly & embed URLs",
      howTo: "Download Dailymotion MP4 videos in 3 steps",
      matrix: "Dailymotion resolutions & container output",
      capabilities: "Real HLS manifest parsing & FFmpeg remuxing",
      tips: "Choosing 720p vs 1080p & faststart playback",
      limits: "Geo-blocks, private videos & file size limits",
      troubleshooting: "Fixing missing 1080p or remux delays",
      permissions: "Channel rights & Dailymotion Studio",
    },
    intro: [
      "Dailymotion delivers video through adaptive HLS (.m3u8) master playlists that split video into short transport segments across multiple bitrate tiers such as 240p, 380p, 480p, 720p HD, and 1080p Full HD. Standard browser right-click saving cannot combine an HLS playlist into one portable MP4.",
      "VidoMate queries Dailymotion's public Data API and player manifest in real time, parsing every authentic resolution tier encoded in the HLS playlist without ever inventing missing HD options. Click Download and server-side FFmpeg remuxes your chosen resolution into a faststart MP4 with zero re-encoding quality loss.",
      "Full dailymotion.com/video/ links, /embed/video/ URLs, and shortened dai.ly shares all work seamlessly across mobile and desktop browsers.",
    ],
    urlFormats: [
      "https://www.dailymotion.com/video/VIDEO_ID",
      "https://dai.ly/VIDEO_ID",
      "https://www.dailymotion.com/embed/video/VIDEO_ID",
    ],
    formatTable: [
      { format: "Video MP4 (HLS Remux)", quality: "240p – 1080p HD", audio: "Included", notes: "Parsed live from HLS master playlist; remuxed via FFmpeg" },
      { format: "Direct MP4 (when listed)", quality: "Source Quality", audio: "Included", notes: "Proxied directly if player metadata provides direct MP4" },
    ],
    capabilities: [
      "Live HLS master playlist resolution inspection (no guessed or upscaled qualities)",
      "Lossless FFmpeg -c copy faststart MP4 packaging with live progress bar",
      "Supports dai.ly short URLs and /embed/video/ permalinks",
    ],
    supports: [
      "Public video URLs (dailymotion.com/video/…)",
      "Shortened dai.ly/… and /embed/video/… links",
      "Multi-resolution MP4 conversion (240p, 380p, 480p, 720p, 1080p)",
      "720p poster artwork, channel credit & duration lookup",
    ],
    tips: [
      "Pick 720p HD for compact mobile downloads or 1080p Full HD when watching on large monitors.",
      "FFmpeg stream-copies the original video bitstream, keeping 100% source sharpness.",
      "Keep videos within the 250 MB server safety cap for fast remuxing.",
      "Short dai.ly links work directly without expanding them first.",
    ],
    limits: [
      "Private, password-protected, deleted, and geo-restricted videos cannot be downloaded.",
      "MP3 audio-only extraction is not offered for Dailymotion links.",
    ],
    troubleshooting: [
      {
        issue: "1080p is missing on a clip",
        fix: "VidoMate displays only resolutions actually present in Dailymotion's HLS manifest and never upscales 480p/720p uploads.",
      },
      {
        issue: "Download spends a few seconds preparing before saving",
        fix: "FFmpeg fetches HLS segments and writes a faststart MP4 header so mobile and desktop players seek smoothly.",
      },
    ],
    permissionsNote: "Only save Dailymotion videos you uploaded or have permission from the channel owner to archive.",
    officialHelpUrl: "https://faq.dailymotion.com/hc/en-us",
    officialDocsLabel: "Dailymotion Help Center",
    officialOptionsNote: "Channel partners can manage and export their own uploads inside Dailymotion Studio.",
    faqs: [
      {
        q: "How does VidoMate download Dailymotion videos as MP4?",
        a: "VidoMate parses Dailymotion's HLS master playlist for genuine resolutions and uses FFmpeg to remux the chosen stream into a faststart MP4 file.",
      },
      {
        q: "Do shortened dai.ly links work?",
        a: "Yes. Both dai.ly/... and dailymotion.com/video/... URLs work identically.",
      },
      {
        q: "Does FFmpeg remuxing degrade video quality?",
        a: "No. Remuxing copies existing video and audio streams into MP4 without lossy re-encoding.",
      },
      {
        q: "Can I extract MP3 audio only from Dailymotion?",
        a: "Not currently. Dailymotion downloads are delivered as complete MP4 video + audio files.",
      },
      {
        q: "Why are password-protected clips blocked?",
        a: "Private and password-protected Dailymotion uploads require publisher authorization.",
      },
    ],
  },
};

export const PLATFORM_LIST: PlatformMeta[] = Object.values(PLATFORMS);

export function getPlatform(id: string): PlatformMeta | undefined {
  return (PLATFORMS as Record<string, PlatformMeta>)[id];
}
