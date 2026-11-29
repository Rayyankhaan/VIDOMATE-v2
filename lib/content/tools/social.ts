import type { ComingSoonToolPage, ToolPage } from "./types";

export const SOCIAL_TOOLS: ToolPage[] = [
  // ================= FACEBOOK =================
  {
    platform: "facebook",
    slug: "video-downloader",
    name: "Facebook Video Downloader",
    seoTitle: "Facebook Video Downloader – HD & SD MP4",
    description:
      "Download public Facebook videos, /watch clips, and fb.watch share links in HD or SD MP4 with audio directly in your browser.",
    h1: "Facebook Video Downloader",
    lead: "Save public Facebook watch videos, page posts, and fb.watch links in genuine HD or SD MP4.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "How VidoMate resolves public Facebook HD and SD streams",
      formats: "Accepted Facebook watch, post & fb.watch URLs",
      howTo: "Save a Facebook video in 3 quick steps",
      matrix: "Facebook HD & SD MP4 output matrix",
      capabilities: "Public Facebook video & fb.watch support",
      tips: "Choosing HD vs SD MP4 on Facebook links",
      limits: "Friends-only posts, Groups & Stories limits",
      troubleshooting: "Solving Facebook URL & stream errors",
      permissions: "Page creator rights & Meta archive exports",
    },
    about: [
      "Facebook hosts millions of public tutorials, community livestreams, and page clips across facebook.com/watch?v=, /videos/, and shortened fb.watch redirects. Saving a single clip from a public business page or sports highlight often forces you through clumsy browser developer tools unless a clean extractor reads Facebook's exposed stream URLs.",
      "Paste any public Facebook video link into VidoMate. Our server validates official facebook.com and fb.watch hostnames, follows verified redirects cleanly, and parses exposed HD Video (MP4) and SD Video (MP4) streams with original AAC audio—never faking an HD label if the page only uploaded SD.",
      "Zero Facebook login or cookie prompts are ever required, and downloaded MP4 files play cleanly on iPhone, Android, Windows, and macOS.",
    ],
    urlFormats: [
      "https://www.facebook.com/watch/?v=VIDEO_ID",
      "https://www.facebook.com/PAGE/videos/VIDEO_ID/",
      "https://fb.watch/SHORT_CODE/",
    ],
    formatTable: [
      { format: "HD Video (MP4)", quality: "720p – 1080p (when exposed)", audio: "Included (AAC)", notes: "Shown only when Facebook provides an HD MP4 stream" },
      { format: "SD Video (MP4)", quality: "360p – 480p", audio: "Included (AAC)", notes: "Lightweight MP4 fallback for slower mobile connections" },
    ],
    extraSections: [
      {
        heading: "How VidoMate resolves fb.watch short links securely",
        paragraphs: [
          "Mobile shares from Facebook routinely generate compact fb.watch links that redirect toward full /watch/ or /reel/ endpoints. VidoMate traces up to 5 hops server-side while verifying every target host remains an official Facebook or Meta domain.",
          "Both HD MP4 and SD MP4 streams stay strictly unwatermarked and include synchronized audio.",
        ],
      },
      {
        heading: "Backing up your own Facebook page & profile videos",
        paragraphs: [
          "Managing a brand page or archiving years of family clips? Meta Accounts Center lets you export your entire Facebook video history under Settings → Your information and permissions → Download your information.",
        ],
      },
    ],
    noun: "Facebook video",
    where: "Open the public Facebook video, click Share → Copy link.",
    supports: [
      "Public Facebook /watch?v=, /videos/, and /share/v/ links",
      "Shortened fb.watch mobile share URLs",
      "Real HD Video (MP4) and SD Video (MP4) with sound",
      "No Facebook account login required",
    ],
    tips: [
      "Make sure the post privacy globe icon is set to Public—Friends-only videos cannot be read externally.",
      "Pick SD MP4 when saving long talks over metered mobile data.",
      "For private Facebook Groups you belong to, use Facebook's in-app Save button to bookmark posts.",
    ],
    limits: [
      "Friends-only posts, Private Groups, and Messenger clips are strictly inaccessible.",
      "24-hour Facebook Stories are unsupported without user session auth.",
    ],
    troubleshooting: [
      {
        issue: "Video link fails with privacy or login error",
        fix: "Confirm the video plays in an incognito browser tab without logging into Facebook. Only Public globe-icon posts can be fetched.",
      },
      {
        issue: "Only SD Video appears without HD Video",
        fix: "Either the uploader published in standard definition or Facebook exposed only the SD stream to guest requests.",
      },
    ],
    permissionsNote: "Only save public Facebook videos you created, hold explicit creator permission for, or archive within fair rights.",
    faqs: [
      {
        q: "Can I download Facebook videos in HD MP4?",
        a: "Yes. Whenever Facebook exposes an HD MP4 stream on a public post, VidoMate lists HD Video (MP4) alongside SD Video (MP4).",
      },
      {
        q: "Do fb.watch mobile links work?",
        a: "Yes. VidoMate resolves fb.watch short links automatically.",
      },
      {
        q: "Can I download videos from private Facebook Groups?",
        a: "No. Private Group and Friends-only posts require logged-in membership and are strictly respected.",
      },
      {
        q: "Does downloaded Facebook MP4 include audio?",
        a: "Yes—original audio stays inside both HD and SD MP4 streams.",
      },
      {
        q: "Do I need to install a Chrome extension?",
        a: "No. VidoMate works directly inside your browser on desktop and mobile.",
      },
    ],
    related: ["reels-downloader", "media-viewer", "story-downloader"],
  },
  {
    platform: "facebook",
    slug: "reels-downloader",
    name: "Facebook Reels Downloader",
    seoTitle: "Facebook Reels Downloader – HD Vertical MP4",
    description:
      "Save public Facebook Reels in native vertical HD or SD MP4 with synchronized audio directly from /reel/ and fb.watch share URLs.",
    h1: "Facebook Reels Downloader",
    lead: "Download public vertical Facebook Reels as clean HD or SD MP4 files with original audio.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Extracting vertical Facebook Reels cleanly without cropping",
      formats: "Supported Facebook /reel/ & fb.watch URLs",
      howTo: "Save a Facebook Reel in 3 easy steps",
      matrix: "Facebook Reels MP4 quality options",
      capabilities: "Clean vertical Facebook Reels features",
      tips: "Tips for saving Facebook Reels on phone & PC",
      limits: "Public Reels vs private profile Reel limits",
      troubleshooting: "Fixing Facebook Reels URL errors",
      permissions: "Reels creator attribution & audio rights",
    },
    about: [
      "Facebook Reels bring fast 9:16 short clips across Creator profiles, public Pages, and the Watch feed—often shared through facebook.com/reel/ID or shortened fb.watch links. Unlike screen recordings that burn overlays onto the clip, fetching the exposed MP4 stream preserves crisp original edges and clean audio.",
      "Paste any public Facebook Reel URL into VidoMate. Our Facebook adapter verifies the link against official domains, inspects public Reel metadata, and lists exposed HD Video (MP4) and SD Video (MP4) streams ready for immediate download.",
    ],
    urlFormats: [
      "https://www.facebook.com/reel/REEL_ID",
      "https://fb.watch/SHORT_CODE/",
    ],
    formatTable: [
      { format: "HD Video (MP4)", quality: "Vertical 720p – 1080p", audio: "Included (AAC)", notes: "Preserves 9:16 vertical aspect ratio without captions" },
      { format: "SD Video (MP4)", quality: "Vertical 360p – 480p", audio: "Included (AAC)", notes: "Fast mobile-friendly MP4 fallback" },
    ],
    extraSections: [
      {
        heading: "Preserving 9:16 aspect ratio for your own Facebook Reels",
        paragraphs: [
          "Creators frequently cross-post vertical edits between Instagram and Facebook Reels. If you lose an original phone export, pulling your public Facebook Reel MP4 keeps native 9:16 dimensions without Facebook interface buttons covering the frame.",
        ],
      },
      {
        heading: "Finding the right Share link inside the Facebook app",
        paragraphs: [
          "Tap the Share arrow on the right edge of the Reel and choose Copy link. Even if Facebook outputs a /share/r/... redirect URL, VidoMate handles it cleanly.",
        ],
      },
    ],
    noun: "Facebook Reel",
    where: "Open the public Facebook Reel, tap Share, and choose Copy link.",
    supports: [
      "Public /reel/ and /share/r/ Facebook Reels links",
      "Shortened fb.watch redirects",
      "Clean vertical HD & SD MP4 with sound",
    ],
    tips: [
      "Ensure the Reel isn't restricted to Friends only before pasting.",
      "On iPhone Safari, tap Share → Save Video inside Files → Downloads to save to Photos.",
    ],
    limits: [
      "Friends-only Reels and private Group Reels are inaccessible.",
    ],
    troubleshooting: [
      {
        issue: "Facebook Reel returns unavailable",
        fix: "Verify the Reel opens in a logged-out private browser tab; creator privacy may be set to Friends.",
      },
    ],
    permissionsNote: "Only save your own Facebook Reels or Reels you have explicit permission to store.",
    faqs: [
      {
        q: "Does VidoMate download Facebook Reels with sound?",
        a: "Yes. Both HD and SD Facebook Reels MP4 files include original audio.",
      },
      {
        q: "Does VidoMate work on fb.watch Reels links?",
        a: "Yes. Shortened fb.watch URLs resolve cleanly.",
      },
      {
        q: "Can I save Friends-only Facebook Reels?",
        a: "No. Only Public Reels can be fetched without login.",
      },
      {
        q: "Are any watermarks added?",
        a: "Never—VidoMate returns the untouched MP4 stream.",
      },
    ],
    related: ["video-downloader", "media-viewer", "story-downloader"],
  },
  {
    platform: "facebook",
    slug: "media-viewer",
    name: "Facebook Media Preview & Downloader",
    seoTitle: "Facebook Media Viewer & MP4 Downloader",
    description:
      "Preview public Facebook video metadata, title, cover thumbnail, and real HD or SD MP4 streams cleanly before downloading.",
    h1: "Facebook Media Preview & Downloader",
    lead: "Inspect public Facebook video previews and choose between genuine HD and SD MP4 streams.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Checking Facebook video streams & previews safely",
      formats: "Supported Facebook video & Watch URLs",
      howTo: "Inspect and download Facebook media in 3 steps",
      matrix: "Exposed Facebook video formats",
      capabilities: "Clean stream preview & size transparency",
      tips: "Verifying video quality before saving",
      limits: "Public page & guest access limits",
      troubleshooting: "Solving Facebook media lookup issues",
      permissions: "Public Facebook content guidelines",
    },
    about: [
      "Shared Facebook links often hide behind vague fb.watch or /share/v/ slugs with zero clue whether the video is still live, how high the resolution goes, or whether the clip matches what you wanted.",
      "Paste the link into VidoMate's Facebook Media Preview & Downloader to inspect the post title, thumbnail preview, and real HD or SD MP4 download choices before downloading a single byte.",
    ],
    urlFormats: [
      "https://www.facebook.com/watch/?v=VIDEO_ID",
      "https://www.facebook.com/reel/REEL_ID",
      "https://fb.watch/SHORT_CODE/",
    ],
    formatTable: [
      { format: "HD Video (MP4)", quality: "720p – 1080p", audio: "Included", notes: "Exposed when source provides HD MP4" },
      { format: "SD Video (MP4)", quality: "360p – 480p", audio: "Included", notes: "Standard fallback MP4 stream" },
    ],
    extraSections: [
      {
        heading: "SSRF-checked link validation before opening unknown shares",
        paragraphs: [
          "Every URL pasted into VidoMate passes hostname verification and DNS/IP validation on our server before fetching—protecting users against suspicious non-Facebook redirects.",
        ],
      },
    ],
    noun: "Facebook media link",
    where: "Copy any public Facebook video, Reel, or fb.watch Share link.",
    supports: [
      "Public /watch/, /videos/, /reel/, and fb.watch URLs",
      "Live title, thumbnail preview & stream quality inspection",
      "Real HD and SD MP4 downloads with audio",
    ],
    tips: [
      "Always double-check the thumbnail and title preview before clicking Download.",
    ],
    limits: [
      "Friends-only, Group, and login-gated Facebook posts are unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Preview fails on a shared link",
        fix: "Confirm the original post is set to Public visibility and still active.",
      },
    ],
    permissionsNote: "Save only authorized or public videos you have permission to store.",
    faqs: [
      {
        q: "Can I preview a Facebook link before downloading it?",
        a: "Yes. VidoMate shows the title, thumbnail, and available MP4 qualities before starting any file download.",
      },
      {
        q: "Does it show exact available resolutions?",
        a: "Yes—HD Video (MP4) and SD Video (MP4) appear only when genuinely returned by the post.",
      },
      {
        q: "Is Facebook login required?",
        a: "No.",
      },
      {
        q: "Does VidoMate store checked links?",
        a: "No user history is persisted; download tokens auto-expire in 15 minutes.",
      },
    ],
    related: ["video-downloader", "reels-downloader", "story-downloader"],
  },
  {
    platform: "facebook",
    slug: "story-downloader",
    name: "Facebook Story Downloader",
    seoTitle: "Facebook Story Downloader – Info & Limits",
    description:
      "Learn why 24-hour Facebook Stories require login and how to download your own Stories inside Facebook or save public Reels.",
    h1: "Facebook Story Downloader",
    lead: "Facebook Stories require logged-in viewer permissions; save your own Stories in-app or paste public Reels.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "Facebook Stories require authenticated session cookies and are unsupported by lib/platforms/facebook.ts.",
    headings: {
      about: "Why Facebook Stories require authenticated sessions",
      formats: "Supported public Facebook links instead",
      howTo: "Save your own Facebook Stories officially",
      matrix: "Facebook Stories vs public Reels & Watch",
      capabilities: "Supported Facebook video & Reel tools",
      tips: "Enabling Facebook Story Archive",
      limits: "Story privacy & session bounds",
      troubleshooting: "Fixing unsupported Story URLs",
      permissions: "Respecting Facebook Story privacy",
    },
    about: [
      "Facebook Stories (/stories/) are tied to logged-in friend lists and audience privacy controls. Because VidoMate never asks visitors for Facebook logins or browser cookies, Facebook Stories cannot be fetched automatically.",
      "To save your own Facebook Stories, open Story Archive inside your Facebook profile or tap More (⋯) → Save photo/video while viewing your Story. For public Clips and Reels, use our Facebook Video or Reels Downloader.",
    ],
    urlFormats: [
      "https://www.facebook.com/watch/?v=VIDEO_ID (Supported)",
      "https://www.facebook.com/reel/REEL_ID (Supported)",
    ],
    formatTable: [
      { format: "Facebook Stories", quality: "Unsupported (Login Wall)", audio: "N/A", notes: "Use Facebook Story Archive for your own Stories" },
      { format: "Public Videos & Reels", quality: "HD / SD MP4", audio: "Included", notes: "Fully supported via /watch/ and /reel/" },
    ],
    extraSections: [
      {
        heading: "Turning on Facebook Story Archive",
        paragraphs: [
          "Open your Facebook profile → Story Archive → Settings → Turn on Story Archive to automatically preserve every Story you upload privately inside your account.",
        ],
      },
    ],
    noun: "Facebook post",
    where: "Use a public /watch/, /reel/, or fb.watch link instead of /stories/.",
    supports: [
      "Public Facebook Videos and Reels (alternative)",
    ],
    tips: [
      "Save your own Stories directly in Facebook before the 24-hour timer ends.",
    ],
    limits: [
      "Facebook Stories (/stories/) are unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Story link declined",
        fix: "Paste a public /watch/, /videos/, or /reel/ link instead.",
      },
    ],
    permissionsNote: "Respect ephemeral Story privacy and never enter Facebook passwords into third-party sites.",
    faqs: [
      {
        q: "Can VidoMate download Facebook Stories?",
        a: "No. Facebook Stories require login; only public /watch/, /videos/, /reel/, and fb.watch videos are supported.",
      },
      {
        q: "How do I save my own Facebook Story?",
        a: "Open your Story in the Facebook app, tap the three-dot menu, and tap Save video.",
      },
      {
        q: "Do public Facebook Reels work cleanly?",
        a: "Yes—paste any public /reel/ URL into our Facebook Reels Downloader.",
      },
      {
        q: "Does VidoMate ask for Facebook login?",
        a: "Never.",
      },
    ],
    related: ["video-downloader", "reels-downloader", "media-viewer"],
  },

  // ================= REDDIT =================
  {
    platform: "reddit",
    slug: "video-downloader",
    name: "Reddit Video Downloader",
    seoTitle: "Reddit Video Downloader – MP4 With Audio",
    description:
      "Download Reddit v.redd.it videos with merged audio via server FFmpeg, save native GIFs, and resolve redd.it short links—no silent clips.",
    h1: "Reddit Video Downloader",
    lead: "Save Reddit v.redd.it videos as faststart MP4 with merged audio—no silent video clips.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "Why Reddit videos go silent without server FFmpeg muxing",
      formats: "Accepted Reddit post, /s/ share & v.redd.it links",
      howTo: "Save a Reddit video with audio in 3 steps",
      matrix: "Reddit MP4, HLS & GIF output options",
      capabilities: "Automatic v.redd.it audio merging & HLS packaging",
      tips: "Handling Reddit /s/ mobile shares & audio checks",
      limits: "Private subreddits, quarantine & 250 MB bounds",
      troubleshooting: "Solving silent clips & /s/ redirect errors",
      permissions: "Subreddit creator attribution & rights",
    },
    about: [
      "Reddit hosts user-uploaded clips on v.redd.it using split adaptive streams—storing DASH_720.mp4 video separately from DASH_audio.mp4. That is why saving video directly from a browser 'Save Video As' menu produces a completely silent clip.",
      "Paste any public reddit.com/r/subreddit/comments/... link, mobile /s/ share link, or redd.it short URL into VidoMate. Our Reddit integration inspects Reddit's post JSON, detects matching video and audio streams automatically, and runs FFmpeg on the server to mux them into one faststart MP4 with crystal-clear sound.",
      "If a post contains a silent loop or native animated GIF instead, VidoMate labels it transparently as Video Stream (Silent MP4) or Animated GIF (.gif) rather than inventing fake sound.",
    ],
    urlFormats: [
      "https://www.reddit.com/r/SUBREDDIT/comments/POST_ID/title/",
      "https://www.reddit.com/r/SUBREDDIT/s/SHARE_CODE",
      "https://redd.it/POST_ID",
    ],
    formatTable: [
      { format: "Video + Audio (MP4)", quality: "Up to 1080p (FFmpeg Muxed)", audio: "Included (DASH Audio)", notes: "Merges separate v.redd.it video & audio tracks into faststart MP4" },
      { format: "HLS Video (MP4)", quality: "Native HLS Mux", audio: "Included", notes: "Direct HLS-to-MP4 remux fallback when DASH audio isn't exposed" },
      { format: "Video Stream (MP4)", quality: "Native Resolution", audio: "None (Silent Upload)", notes: "Shown honestly when the original Reddit upload has no audio track" },
      { format: "Animated GIF (.gif)", quality: "Native GIF", audio: "None (GIF)", notes: "Direct original GIF when post uses native Reddit GIF hosting" },
    ],
    extraSections: [
      {
        heading: "Resolving modern Reddit /s/ mobile share links",
        paragraphs: [
          "The official Reddit app generates short /r/subreddit/s/CODE share links instead of full /comments/ URLs. VidoMate follows official Reddit redirects server-side cleanly so you can paste mobile links without expanding them first.",
        ],
      },
      {
        heading: "Handling crossposts cleanly without extra steps",
        paragraphs: [
          "When someone crossposts a clip from another community, Reddit nests the real v.redd.it media inside crosspost_parent_list. VidoMate inspects crosspost parents automatically so the underlying MP4 and audio extract cleanly.",
        ],
      },
    ],
    noun: "Reddit video",
    where: "Open the public Reddit post, tap Share → Copy link.",
    supports: [
      "Public /comments/, /s/ mobile shares, and redd.it short links",
      "Automatic server FFmpeg v.redd.it video + audio merging",
      "Crosspost parent video detection & native .gif extraction",
      "Faststart MP4 playback across iOS, Android, macOS & Windows",
    ],
    tips: [
      "Choose 'Video + Audio (MP4)' at the top whenever the post includes sound.",
      "Look at the Audio badge before downloading: GIF uploads and silent screen clips genuinely have no audio track.",
      "Mobile /s/ links work straight out of the Reddit app Share sheet.",
    ],
    limits: [
      "Private subreddits, deleted posts, and external YouTube/Streamable embeds hosted off v.redd.it follow their respective source links.",
      "Outputs capped at 250 MB for server FFmpeg stability.",
    ],
    troubleshooting: [
      {
        issue: "Downloaded video has no audio",
        fix: "Check whether the original Reddit upload is a silent GIF/clip (labeled 'No audio'). If the original post had sound, ensure you chose 'Video + Audio (MP4)'.",
      },
      {
        issue: "Post shows external link instead of Reddit video",
        fix: "If the Reddit post embeds a YouTube or TikTok link rather than v.redd.it, copy that direct source link into VidoMate instead.",
      },
    ],
    permissionsNote: "Only download Reddit videos you posted yourself, hold creator permission for, or archive cleanly within rights.",
    faqs: [
      {
        q: "Why does VidoMate include audio on Reddit v.redd.it downloads?",
        a: "Reddit stores DASH video and audio separately; VidoMate runs FFmpeg on the server to combine both into one faststart MP4 with sound.",
      },
      {
        q: "Do mobile reddit.com/r/.../s/... share links work?",
        a: "Yes. VidoMate resolves /s/ redirects and redd.it short links automatically.",
      },
      {
        q: "Can VidoMate download Reddit crossposts?",
        a: "Yes—our adapter checks crosspost_parent_list automatically.",
      },
      {
        q: "Why do some clips say 'Silent' or 'No audio'?",
        a: "The original upload on Reddit genuinely contained no audio stream (such as a silent screen capture or muted clip).",
      },
      {
        q: "Are private subreddit posts supported?",
        a: "No. Only public Reddit posts can be analyzed.",
      },
    ],
    related: ["gif-downloader", "media-viewer"],
  },
  {
    platform: "reddit",
    slug: "gif-downloader",
    name: "Reddit GIF Downloader",
    seoTitle: "Reddit GIF Downloader – Save GIF & MP4 Loop",
    description:
      "Save public Reddit native animated GIFs (.gif) or looping MP4 clips cleanly in original frame quality—works on desktop and mobile.",
    h1: "Reddit GIF Downloader",
    lead: "Download native Reddit animated GIFs (.gif) and looping clips cleanly without quality loss.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Extracting native Reddit GIFs and MP4 loops cleanly",
      formats: "Supported Reddit GIF & post URLs",
      howTo: "Save a Reddit GIF in 3 steps",
      matrix: "Reddit GIF vs MP4 loop outputs",
      capabilities: "Native .gif and smooth MP4 loop handling",
      tips: "Choosing .gif vs .mp4 for messaging & edits",
      limits: "Subreddit visibility & external host limits",
      troubleshooting: "Fixing Reddit GIF download issues",
      permissions: "Creator GIF rights & attribution",
    },
    about: [
      "Subreddits share thousands of reaction loops, game highlights, and visual demos either as native animated .gif files or silent looping MP4s. Right-clicking inside the Reddit feed often downloads an HTML wrapper or static poster frame instead of the animated file.",
      "Paste any public Reddit post URL into VidoMate. When Reddit hosts a native GIF (i.redd.it or preview.redd.it GIF variants), VidoMate surfaces the direct Animated GIF (.gif) download—and when the post uses a silent v.redd.it MP4 loop, VidoMate gives you the crisp MP4 without bloated conversion.",
    ],
    urlFormats: [
      "https://www.reddit.com/r/SUBREDDIT/comments/POST_ID/title/",
      "https://www.reddit.com/r/SUBREDDIT/s/SHARE_CODE",
      "https://redd.it/POST_ID",
    ],
    formatTable: [
      { format: "Animated GIF (.gif)", quality: "Original GIF", audio: "None (GIF)", notes: "Native .gif stream when Reddit hosts an animated GIF" },
      { format: "Looping Video (MP4)", quality: "Original HD MP4", audio: "None / Included", notes: "Crisper smaller file when Reddit encodes loops as MP4" },
    ],
    extraSections: [
      {
        heading: "Why Reddit encodes many 'GIFs' as silent MP4 files",
        paragraphs: [
          "True .gif files lack modern compression and balloon to tens of megabytes for 5-second clips. Reddit converts many uploaded GIFs into crisp looping MP4s automatically—and VidoMate surfaces whichever native file Reddit serves.",
        ],
      },
    ],
    noun: "Reddit GIF post",
    where: "Open the public Reddit post containing the GIF, tap Share → Copy link.",
    supports: [
      "Public Reddit /comments/, /s/, and redd.it URLs",
      "Native Animated GIF (.gif) extraction when hosted as GIF",
      "Crisp looping MP4 extraction for v.redd.it silent clips",
    ],
    tips: [
      "Use .gif when dropping reactions into Discord/Slack chats; prefer .mp4 for crisp smaller backups.",
    ],
    limits: [
      "Private or deleted subreddit posts are unavailable.",
    ],
    troubleshooting: [
      {
        issue: "GIF post downloads as .mp4 instead of .gif",
        fix: "Reddit converted that upload into a looping MP4 at upload time; VidoMate serves the real native stream rather than bloating quality.",
      },
    ],
    permissionsNote: "Respect creators and subreddit artists—only save GIFs you have permission to use.",
    faqs: [
      {
        q: "Does VidoMate output real .gif files from Reddit?",
        a: "Yes, whenever the Reddit post hosts a native animated GIF file.",
      },
      {
        q: "Why do some Reddit 'GIF' posts return MP4?",
        a: "Reddit often stores looping animations as silent MP4 streams; VidoMate gives you the exact native format.",
      },
      {
        q: "Do mobile /s/ Reddit links work?",
        a: "Yes.",
      },
      {
        q: "Is any software install needed?",
        a: "No—works straight in your browser.",
      },
    ],
    related: ["video-downloader", "media-viewer"],
  },
  {
    platform: "reddit",
    slug: "media-viewer",
    name: "Reddit Post & Media Preview",
    seoTitle: "Reddit Media Preview & MP4 Video Saver",
    description:
      "Preview public Reddit post title, subreddit, thumbnail, and available FFmpeg-muxed MP4 or native GIF files before downloading.",
    h1: "Reddit Post & Media Preview",
    lead: "Verify public Reddit post media, crosspost sources, audio presence, and resolution before saving.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Checking Reddit post audio & format details beforehand",
      formats: "Accepted Reddit post & mobile share URLs",
      howTo: "Inspect a Reddit post in 3 steps",
      matrix: "Formats detected on public Reddit posts",
      capabilities: "Crosspost resolution & stream verification",
      tips: "Checking audio availability before saving",
      limits: "Subreddit visibility & external embed limits",
      troubleshooting: "Solving Reddit post preview errors",
      permissions: "Reddit community respect",
    },
    about: [
      "Reddit threads regularly wrap crossposted clips, mobile /s/ short links, or third-party embeds under cryptic titles. VidoMate inspects Reddit's post metadata first—displaying verified post title, subreddit author details, preview thumbnail, and exact stream types (Video + Audio MP4, HLS MP4, Silent Video, or GIF) before you start downloading.",
    ],
    urlFormats: [
      "https://www.reddit.com/r/SUBREDDIT/comments/POST_ID/title/",
      "https://www.reddit.com/r/SUBREDDIT/s/SHARE_CODE",
      "https://redd.it/POST_ID",
    ],
    formatTable: [
      { format: "Video + Audio (MP4)", quality: "Up to 1080p", audio: "Included", notes: "FFmpeg-muxed v.redd.it video and audio" },
      { format: "Animated GIF (.gif)", quality: "Native GIF", audio: "None", notes: "Direct native GIF when hosted on Reddit" },
    ],
    extraSections: [
      {
        heading: "Verifying whether a Reddit video actually has audio",
        paragraphs: [
          "Each format row in VidoMate explicitly marks whether audio is included or the clip is silent—saving time and bandwidth before transferring larger HD files.",
        ],
      },
    ],
    noun: "Reddit post",
    where: "Copy the public Reddit post URL from Share → Copy link.",
    supports: [
      "Public /comments/, /s/ shares, redd.it, and crossposts",
      "Clear audio vs silent-stream labeling before download",
    ],
    tips: [
      "Check the quality & audio badge on each result card before clicking Download.",
    ],
    limits: [
      "Private subreddits and non-Reddit third-party embeds are not extracted directly here.",
    ],
    troubleshooting: [
      {
        issue: "Post shows no downloadable streams",
        fix: "The post may be text-only, deleted, or link to an external site instead of Reddit-hosted media.",
      },
    ],
    permissionsNote: "Save only authorized posts and credit Reddit creators cleanly.",
    faqs: [
      {
        q: "Can I see if a Reddit clip has sound before downloading?",
        a: "Yes. VidoMate checks the exposed audio track and labels each format option clearly.",
      },
      {
        q: "Do /s/ mobile links preview properly?",
        a: "Yes.",
      },
      {
        q: "Does VidoMate track my Reddit browsing?",
        a: "No. Temporary tokens expire automatically in 15 minutes.",
      },
      {
        q: "Can I preview crossposted clips?",
        a: "Yes—VidoMate follows crosspost_parent_list automatically.",
      },
    ],
    related: ["video-downloader", "gif-downloader"],
  },

  // ================= PINTEREST =================
  {
    platform: "pinterest",
    slug: "video-downloader",
    name: "Pinterest Video Downloader",
    seoTitle: "Pinterest Video Downloader – HD MP4 Pins",
    description:
      "Download public Pinterest Idea Pins and video Pins in native HD MP4 alongside original JPG images—free, clean, and pin.it compatible.",
    h1: "Pinterest Video Downloader",
    lead: "Save public Pinterest video Pins and Idea Pins as clean MP4 files with audio.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "How VidoMate extracts public Pinterest video Pins in MP4",
      formats: "Supported pinterest.com/pin/ & pin.it short URLs",
      howTo: "Save a Pinterest video Pin in 3 steps",
      matrix: "Pinterest MP4, JPG & GIF Pin formats",
      capabilities: "Video Pin, Idea Pin & pin.it short-link support",
      tips: "Saving crisp DIY, recipe & design Pins cleanly",
      limits: "Secret boards & private Pin boundaries",
      troubleshooting: "Solving Pinterest video & HLS fallback issues",
      permissions: "Respecting Pinterest creators & designers",
    },
    about: [
      "Pinterest houses millions of quick cooking recipes, interior design walkthroughs, workout demos, and craft tutorials inside Video Pins and Idea Pins. Inside the Pinterest app, Pins don't offer a direct Save MP4 button, forcing users into grainy screen recordings.",
      "Paste any public pinterest.com/pin/PIN_ID link or shortened pin.it mobile share into VidoMate. Our Pinterest integration resolves official country subdomains (like in.pinterest.com or uk.pinterest.com) and pin.it redirects securely, parses exposed MP4 streams (or remuxes HLS video Pins via FFmpeg when needed), and provides original JPG artwork alongside.",
    ],
    urlFormats: [
      "https://www.pinterest.com/pin/PIN_ID/",
      "https://pin.it/SHORT_CODE",
      "https://in.pinterest.com/pin/PIN_ID/",
    ],
    formatTable: [
      { format: "Video Pin (MP4)", quality: "Native HD MP4", audio: "Included", notes: "Direct MP4 or FFmpeg-packaged HLS video Pin" },
      { format: "Original Image (JPG)", quality: "Full i.pinimg.com Originals", audio: "None (Image)", notes: "Cover poster or high-res image Pin" },
      { format: "Animated GIF (.gif)", quality: "Original GIF", audio: "None (GIF)", notes: "Shown when Pin hosts an animated GIF" },
    ],
    extraSections: [
      {
        heading: "Supporting global Pinterest country domains & pin.it links",
        paragraphs: [
          "Whether you copied a link from www.pinterest.com, in.pinterest.com, br.pinterest.com, or a compact pin.it mobile short link, VidoMate validates official Pinterest hosts cleanly and extracts the exact Pin media.",
        ],
      },
      {
        heading: "Organizing creative reference Pins responsibly",
        paragraphs: [
          "Keep creator board links saved inside Pinterest for ongoing design research, and download single MP4 or JPG references only when you need offline access for personal moodboards or authorized work.",
        ],
      },
    ],
    noun: "Pinterest video Pin",
    where: "Open the public Pin on Pinterest, tap Share → Copy link.",
    supports: [
      "Public pinterest.com/pin/ and country-specific Pinterest domains",
      "Shortened pin.it mobile share links",
      "Native MP4 video Pins (plus FFmpeg HLS packaging when needed)",
      "Full-resolution i.pinimg.com/originals/ JPG images",
    ],
    tips: [
      "Paste pin.it short links straight from the Pinterest mobile Share menu.",
      "For static recipe cards or graphics, grab Original Image (JPG) alongside or instead of video.",
      "Make sure the Pin doesn't live inside a locked Secret Board.",
    ],
    limits: [
      "Secret Boards and private profile Pins cannot be accessed.",
      "Shoppable ad Pins that redirect straight to external retailers without video aren't downloadable media.",
    ],
    troubleshooting: [
      {
        issue: "Pin returns only a JPG image instead of an MP4 video",
        fix: "The Pin may be a static graphic or a multi-slide Idea Pin without an exposed video stream; VidoMate offers the real Original JPG.",
      },
      {
        issue: "pin.it link fails to resolve",
        fix: "Verify the Pin opens in an incognito browser tab and wasn't moved to a Secret Board.",
      },
    ],
    permissionsNote: "Only save Pinterest videos and graphics you created, hold rights to, or keep strictly for authorized personal reference.",
    faqs: [
      {
        q: "Can VidoMate download Pinterest videos as MP4?",
        a: "Yes. Public Video Pins download as clean MP4 files with audio.",
      },
      {
        q: "Do shortened pin.it links work?",
        a: "Yes. VidoMate resolves pin.it links safely across regional Pinterest domains.",
      },
      {
        q: "Can I save Secret Board Pins?",
        a: "No. Secret Boards are private and strictly inaccessible.",
      },
      {
        q: "Does VidoMate also grab the Pin's original image?",
        a: "Yes—original i.pinimg.com JPG artwork is listed whenever available.",
      },
      {
        q: "Are VidoMate watermarks added?",
        a: "Never.",
      },
    ],
    related: ["image-downloader", "gif-downloader"],
  },
  {
    platform: "pinterest",
    slug: "image-downloader",
    name: "Pinterest Image Downloader",
    seoTitle: "Pinterest Image Downloader – Full HD JPG",
    description:
      "Save public Pinterest photos, wallpapers, and infographics in full i.pinimg.com/originals/ JPG quality without cropped previews.",
    h1: "Pinterest Image Downloader",
    lead: "Download full-resolution original JPG images and infographics from public Pinterest Pins.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Fetching Pinterest /originals/ JPG quality instead of feed thumbnails",
      formats: "Supported Pinterest Pin & pin.it image links",
      howTo: "Download a full-res Pinterest image in 3 steps",
      matrix: "Pinterest original image formats",
      capabilities: "Full-resolution JPG & PNG retrieval",
      tips: "Checking original aspect ratios on wallpapers & graphics",
      limits: "Secret Pins & external ad redirect boundaries",
      troubleshooting: "Solving Pinterest image download errors",
      permissions: "Artists, illustrators & Pinterest image credit",
    },
    about: [
      "Pinterest compresses images inside its masonry feed grid into small 236px or 564px previews. Taking screenshots or saving thumbnails directly leaves unreadable typography on infographics and blurry wallpapers on modern OLED phone screens.",
      "Paste any public Pinterest Pin URL or pin.it short link into VidoMate. Our Pinterest adapter inspects the Pin metadata and resolves the full-resolution i.pinimg.com/originals/ image directly—giving you the crispest original upload available.",
    ],
    urlFormats: [
      "https://www.pinterest.com/pin/PIN_ID/",
      "https://pin.it/SHORT_CODE",
    ],
    formatTable: [
      { format: "Original Image (JPG/PNG)", quality: "Full i.pinimg.com/originals/", audio: "None (Image)", notes: "Highest native resolution uploaded by the Pin creator" },
    ],
    extraSections: [
      {
        heading: "Why /originals/ resolution matters for wallpapers and charts",
        paragraphs: [
          "Educational diagrams, sewing patterns, and mobile wallpapers lose sharp linework when saved at masonry preview width. Resolving the direct originals path preserves native pixel dimensions cleanly.",
        ],
      },
    ],
    noun: "Pinterest image Pin",
    where: "Open the public Pin on Pinterest and tap Share → Copy link.",
    supports: [
      "Full-resolution i.pinimg.com/originals/ Pin images",
      "Public pinterest.com/pin/ and pin.it short URLs",
      "Clean JPG/PNG output across iOS, Android & desktop",
    ],
    tips: [
      "Use pin.it short links straight from the Pinterest mobile app.",
      "Bookmark boards in Pinterest for ongoing organization and download originals only when needed.",
    ],
    limits: [
      "Secret Boards and removed Pins are inaccessible.",
    ],
    troubleshooting: [
      {
        issue: "Pin link fails to resolve an image",
        fix: "Ensure you copied the /pin/ID link rather than a board folder or search page URL.",
      },
    ],
    permissionsNote: "Respect illustrators, photographers, and designers—use saved Pinterest images only within permission.",
    faqs: [
      {
        q: "Does VidoMate download original full-resolution Pinterest images?",
        a: "Yes. VidoMate resolves Pinterest's i.pinimg.com/originals/ source asset rather than small feed thumbnails.",
      },
      {
        q: "Do pin.it mobile share links work?",
        a: "Yes.",
      },
      {
        q: "Can I download images from Secret Boards?",
        a: "No. Secret Boards are private.",
      },
      {
        q: "Is any login required?",
        a: "No.",
      },
    ],
    related: ["video-downloader", "gif-downloader"],
  },
  {
    platform: "pinterest",
    slug: "gif-downloader",
    name: "Pinterest GIF Downloader",
    seoTitle: "Pinterest GIF Downloader – Animated Pins",
    description:
      "Save animated GIF Pins and looping visual Pins from public Pinterest and pin.it links cleanly in native .gif or crisp MP4.",
    h1: "Pinterest GIF Downloader",
    lead: "Download animated GIFs and short visual loops from public Pinterest Pins cleanly.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Saving animated GIF Pins without static thumbnail bugs",
      formats: "Supported Pinterest GIF Pin URLs",
      howTo: "Save a Pinterest GIF in 3 steps",
      matrix: "Pinterest GIF & MP4 loop outputs",
      capabilities: "Native animated .gif detection",
      tips: "Preserving smooth animation frames on mobile",
      limits: "Static Pins vs animated GIF Pins",
      troubleshooting: "When a Pin saves as static JPG or MP4",
      permissions: "Animation creator attribution",
    },
    about: [
      "Animation references, motion graphics studies, and reaction loops on Pinterest often freeze into static frames if saved straight from mobile browsers. Paste any public Pinterest Pin URL or pin.it link into VidoMate—our adapter checks for native .gif sources first and lists Animated GIF (.gif) or clean MP4 loop files ready for download.",
    ],
    urlFormats: [
      "https://www.pinterest.com/pin/PIN_ID/",
      "https://pin.it/SHORT_CODE",
    ],
    formatTable: [
      { format: "Animated GIF (.gif)", quality: "Original GIF", audio: "None", notes: "Extracted when the Pin hosts a native .gif file" },
      { format: "MP4 Loop", quality: "Native MP4", audio: "Optional", notes: "Exposed when Pinterest converted the animation to MP4" },
    ],
    extraSections: [
      {
        heading: "Animated GIF vs MP4 loop Pins on Pinterest",
        paragraphs: [
          "Pinterest serves older animations as genuine .gif files and newer looping animations as lightweight MP4 streams. VidoMate detects whichever format the Pin actually provides so animation stays smooth.",
        ],
      },
    ],
    noun: "Pinterest GIF Pin",
    where: "Open the animated Pin on Pinterest and copy its Share link.",
    supports: [
      "Public animated GIF Pins and MP4 loop Pins",
      "pin.it and global Pinterest domains",
    ],
    tips: [
      "Confirm the Pin actually animates on Pinterest before copying its URL.",
    ],
    limits: [
      "Static image Pins have no animation frames and return JPG only.",
    ],
    troubleshooting: [
      {
        issue: "Pin returns MP4 instead of .gif",
        fix: "Pinterest converted the creator's motion clip to MP4 natively—VidoMate returns the untouched MP4.",
      },
    ],
    permissionsNote: "Credit motion designers and only save authorized GIF references.",
    faqs: [
      {
        q: "Does VidoMate download animated Pinterest GIFs cleanly?",
        a: "Yes—when the Pin hosts a native .gif, VidoMate delivers the full animated .gif file.",
      },
      {
        q: "What if the Pin uses an MP4 loop instead?",
        a: "VidoMate lists the clean MP4 stream automatically.",
      },
      {
        q: "Do pin.it short URLs work?",
        a: "Yes.",
      },
      {
        q: "Are Secret Boards supported?",
        a: "No.",
      },
    ],
    related: ["video-downloader", "image-downloader"],
  },

  // ================= THREADS =================
  {
    platform: "threads",
    slug: "video-downloader",
    name: "Threads Video Downloader",
    seoTitle: "Threads Video Downloader – HD MP4 Posts",
    description:
      "Download public Threads videos in native MP4 with sound directly from threads.net and threads.com post URLs—free and login-free.",
    h1: "Threads Video Downloader",
    lead: "Save public Threads post videos as native MP4 files with synchronized audio.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "Extracting public Threads videos across threads.net & threads.com",
      formats: "Supported Threads post link patterns",
      howTo: "Save a Threads video in 3 steps",
      matrix: "Threads MP4 & photo outputs returned",
      capabilities: "Clean Threads MP4 video & audio saving",
      tips: "Tips for public Threads video & reply posts",
      limits: "Private Threads profiles & text-only posts",
      troubleshooting: "Solving Threads video fetch errors",
      permissions: "Threads creator rights & Meta exports",
    },
    about: [
      "Meta's Threads has become a busy feed for quick product demos, commentary clips, and visual posts hosted across both threads.net and threads.com domains. Because the Threads web and mobile interface hides raw media URLs behind layered elements, saving a clip you published or referencing a public tutorial takes unnecessary workarounds.",
      "Paste any public Threads post URL (threads.net/@user/post/... or threads.com/@user/post/...) into VidoMate. Our Threads adapter verifies official domains, inspects public post metadata, and serves untouched native Video (MP4) with sound plus original JPG photos without asking for your Meta login.",
    ],
    urlFormats: [
      "https://www.threads.net/@username/post/POST_ID",
      "https://www.threads.com/@username/post/POST_ID",
    ],
    formatTable: [
      { format: "Video (MP4)", quality: "Native HD MP4", audio: "Included (AAC)", notes: "Clean untouched MP4 straight from public Threads post" },
      { format: "Photo (JPG)", quality: "Original JPG", audio: "None (Image)", notes: "Exposed for public photo or cover thumbnail posts" },
    ],
    extraSections: [
      {
        heading: "Supporting both threads.net and threads.com links seamlessly",
        paragraphs: [
          "Meta shares Threads links under both threads.net and threads.com. VidoMate normalizes either domain automatically alongside mobile ?xmt= share parameters so pasted links work straight away.",
        ],
      },
    ],
    noun: "Threads video",
    where: "Open the public Threads post, tap Share → Copy link.",
    supports: [
      "Both threads.net and threads.com public /post/ URLs",
      "Automatic stripping of mobile ?xmt= tracking parameters",
      "Native MP4 video with original AAC audio",
    ],
    tips: [
      "Copy the exact /post/ link rather than a user's @profile homepage.",
      "Verify the Threads profile is public before fetching.",
    ],
    limits: [
      "Private Threads accounts and text-only replies without media cannot yield downloads.",
    ],
    troubleshooting: [
      {
        issue: "Threads link fails to return a video",
        fix: "Confirm the post belongs to a public profile and actually contains a native video rather than a text quote or external link card.",
      },
    ],
    permissionsNote: "Only save Threads videos you own, have permission to archive, or use within rights.",
    faqs: [
      {
        q: "Do both threads.net and threads.com links work?",
        a: "Yes. VidoMate parses both domains natively.",
      },
      {
        q: "Does Threads Video Downloader keep audio?",
        a: "Yes—original audio stays inside the MP4 file.",
      },
      {
        q: "Can I download videos from private Threads accounts?",
        a: "No. Private profiles are protected and inaccessible.",
      },
      {
        q: "Is any Meta login needed?",
        a: "No.",
      },
    ],
    related: ["photo-downloader", "media-viewer", "authorized-media-downloader"],
  },
  {
    platform: "threads",
    slug: "photo-downloader",
    name: "Threads Photo Downloader",
    seoTitle: "Threads Photo Downloader – Original JPG",
    description:
      "Save crisp original JPG photos from public Threads posts on threads.net and threads.com without screenshots or account login.",
    h1: "Threads Photo Downloader",
    lead: "Download full-resolution public Threads photos in clean JPG format without mobile UI borders.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Saving crisp original JPG photos from Threads posts",
      formats: "Supported Threads photo post URLs",
      howTo: "Save a Threads photo in 3 steps",
      matrix: "Threads JPG photo output details",
      capabilities: "Clean full-resolution Threads JPG retrieval",
      tips: "Tips for Threads photo threads & backups",
      limits: "Private accounts & text-only posts",
      troubleshooting: "Fixing Threads photo fetch errors",
      permissions: "Photographer credit & Threads ethics",
    },
    about: [
      "Threads posts showcase crisp photography, charts, and design screenshots across threads.net and threads.com—yet mobile apps prevent simple image downloads cleanly. Paste any public Threads photo post URL into VidoMate to retrieve the clean exposed JPG directly without cropping status bars or dark-mode feed borders.",
    ],
    urlFormats: [
      "https://www.threads.net/@username/post/POST_ID",
      "https://www.threads.com/@username/post/POST_ID",
    ],
    formatTable: [
      { format: "Photo (JPG)", quality: "Original Post JPG", audio: "None (Image)", notes: "Clean full-resolution JPG directly from public post metadata" },
    ],
    extraSections: [
      {
        heading: "Clean JPG downloads for iPhone, Android & desktop",
        paragraphs: [
          "Avoid compressed screenshots: direct JPG streaming preserves every sharp line in charts, typography graphics, and camera uploads.",
        ],
      },
    ],
    noun: "Threads photo",
    where: "Open the public Threads photo post, tap Share → Copy link.",
    supports: [
      "Public threads.net and threads.com photo posts",
      "Original JPG resolution without feed UI overlays",
    ],
    tips: [
      "Tap Download on the listed Photo (JPG) option and save to Photos or Files.",
    ],
    limits: [
      "Private Threads accounts and text-only posts aren't supported.",
    ],
    troubleshooting: [
      {
        issue: "Threads link reports no media found",
        fix: "Verify the link points directly to a specific /post/ with an uploaded image.",
      },
    ],
    permissionsNote: "Respect Threads photographers and save only authorized images.",
    faqs: [
      {
        q: "Does Threads Photo Downloader work on threads.com links?",
        a: "Yes—both threads.net and threads.com links work cleanly.",
      },
      {
        q: "What file format do Threads photos save in?",
        a: "Native high-resolution .jpg.",
      },
      {
        q: "Can I download photos from private Threads accounts?",
        a: "No.",
      },
      {
        q: "Is Meta account login required?",
        a: "No.",
      },
    ],
    related: ["video-downloader", "media-viewer", "authorized-media-downloader"],
  },
  {
    platform: "threads",
    slug: "media-viewer",
    name: "Threads Post Preview & Downloader",
    seoTitle: "Threads Media Viewer & Post Downloader",
    description:
      "Inspect public Threads posts from threads.net or threads.com, verify author & media type, and save MP4 videos or JPG photos.",
    h1: "Threads Post Preview & Downloader",
    lead: "Preview public Threads post metadata and choose clean MP4 video or JPG photo downloads.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Inspecting public Threads post media cleanly",
      formats: "Supported Threads post links",
      howTo: "Inspect and save a Threads post in 3 steps",
      matrix: "Threads post formats detected",
      capabilities: "Author verification & media preview",
      tips: "Validating shared Threads links cleanly",
      limits: "Public post & privacy limits",
      troubleshooting: "Fixing Threads preview errors",
      permissions: "Meta content rights",
    },
    about: [
      "Preview any public threads.net or threads.com post link inside VidoMate before downloading—checking post caption, author handle, preview thumbnail, and whether the post exposes native MP4 video or JPG photography.",
    ],
    urlFormats: [
      "https://www.threads.net/@username/post/POST_ID",
      "https://www.threads.com/@username/post/POST_ID",
    ],
    formatTable: [
      { format: "Video (MP4)", quality: "Native HD MP4", audio: "Included", notes: "Exposed for public Threads video posts" },
      { format: "Photo (JPG)", quality: "Original JPG", audio: "None", notes: "Exposed for public Threads image posts" },
    ],
    extraSections: [
      {
        heading: "Safe inspection with 15-minute expiring tokens",
        paragraphs: [
          "All Threads post checks execute server-side with zero visitor login and auto-expiring download tokens.",
        ],
      },
    ],
    noun: "Threads post",
    where: "Copy any public Threads /post/ Share URL.",
    supports: [
      "Public threads.net & threads.com /post/ links",
      "Clean MP4 video and JPG photo downloads",
    ],
    tips: [
      "Paste mobile links directly—query parameters like ?xmt= clean automatically.",
    ],
    limits: [
      "Private profiles and text-only posts are unavailable.",
    ],
    troubleshooting: [
      {
        issue: "Post shows unavailable",
        fix: "Verify the author's Threads account is public and the post wasn't deleted.",
      },
    ],
    permissionsNote: "Save only authorized Threads media and credit creators.",
    faqs: [
      {
        q: "Does VidoMate preview Threads posts before saving?",
        a: "Yes—caption, author, thumbnail, and available formats show before any download starts.",
      },
      {
        q: "Do both threads.net and threads.com work?",
        a: "Yes.",
      },
      {
        q: "Are private Threads posts supported?",
        a: "No.",
      },
      {
        q: "Does VidoMate log downloaded posts?",
        a: "No history is stored.",
      },
    ],
    related: ["video-downloader", "photo-downloader", "authorized-media-downloader"],
  },
  {
    platform: "threads",
    slug: "authorized-media-downloader",
    name: "Threads Data Export & Permissions Guide",
    seoTitle: "Threads Media Export & Permissions Guide",
    description:
      "Learn how to export your own complete Threads archive through Meta Accounts Center safely alongside VidoMate single-post tools.",
    h1: "Threads Data Export & Permissions Guide",
    lead: "Export your complete Threads history safely via Meta Accounts Center or inspect single public posts.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "Informational permissions/Meta archive guide rather than a distinct downloader tool.",
    headings: {
      about: "Backing up your Threads account safely",
      formats: "Supported public Threads post links",
      howTo: "Export your Threads archive via Meta",
      matrix: "Meta export vs single-post downloader",
      capabilities: "Official Threads archive & public tools",
      tips: "Managing Threads backups cleanly",
      limits: "Private account & bulk export rules",
      troubleshooting: "Finding Meta archive downloads",
      permissions: "Respecting Threads privacy",
    },
    about: [
      "Need every photo, video, and reply from your Threads profile at once? Meta Accounts Center manages unified personal data downloads covering both Instagram and Threads without exposing passwords to third-party bulk scrapers.",
    ],
    urlFormats: [
      "https://www.threads.net/@username/post/POST_ID",
      "https://www.threads.com/@username/post/POST_ID",
    ],
    formatTable: [
      { format: "Meta Personal Archive", quality: "Original Account Backup", audio: "Included", notes: "Official full export via Meta Accounts Center" },
      { format: "Single Public Post", quality: "HD MP4 / JPG", audio: "Included", notes: "Available via VidoMate Threads Video/Photo tools" },
    ],
    extraSections: [
      {
        heading: "Official Meta Accounts Center steps",
        paragraphs: [
          "Open Instagram or Threads Settings → Accounts Center → Your information and permissions → Download your information to request a clean ZIP archive of all media you posted.",
        ],
      },
    ],
    noun: "Threads post",
    where: "Use Meta Accounts Center for full exports or paste a single public /post/ link above.",
    supports: [
      "Single public Threads /post/ videos and photos",
    ],
    tips: [
      "Never enter Meta login credentials on third-party websites.",
    ],
    limits: [
      "Bulk profile scraping is unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Need all historical posts at once",
        fix: "Use Meta Accounts Center → Download your information.",
      },
    ],
    permissionsNote: "Protect account security by using official Meta exports for bulk archives.",
    faqs: [
      {
        q: "How do I export all my own Threads posts?",
        a: "Use Meta Accounts Center → Your information and permissions → Download your information.",
      },
      {
        q: "Can VidoMate save single public Threads videos?",
        a: "Yes—use our Threads Video Downloader or Photo Downloader.",
      },
    ],
    related: ["video-downloader", "photo-downloader", "media-viewer"],
  },

  // ================= DAILYMOTION =================
  {
    platform: "dailymotion",
    slug: "video-downloader",
    name: "Dailymotion Video Downloader",
    seoTitle: "Dailymotion Video Downloader – HD MP4",
    description:
      "Download public Dailymotion videos and dai.ly share links in up to 1080p MP4 via clean HLS-to-MP4 packaging—free in browser.",
    h1: "Dailymotion Video Downloader",
    lead: "Save public Dailymotion videos and dai.ly links as portable HD MP4 files via HLS packaging.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "How VidoMate packages Dailymotion HLS playlists into MP4",
      formats: "Supported dailymotion.com/video/ & dai.ly links",
      howTo: "Save a Dailymotion video in 3 steps",
      matrix: "Dailymotion MP4 resolution options",
      capabilities: "Multi-resolution HLS parsing & faststart MP4",
      tips: "Choosing the right Dailymotion resolution",
      limits: "Geo-locked, password-protected & 250 MB bounds",
      troubleshooting: "Solving Dailymotion geo-block & URL errors",
      permissions: "Broadcast partners & creator permissions",
    },
    about: [
      "Dailymotion delivers news broadcasts, independent films, sports recaps, and international shows across dailymotion.com/video/VIDEO_ID and shortened dai.ly share URLs. Because Dailymotion serves video using multi-bitrate HLS (.m3u8) streaming manifests rather than static .mp4 links, normal browser Save dialogs cannot save them cleanly.",
      "Paste any public Dailymotion or dai.ly URL into VidoMate. Our Dailymotion integration queries Dailymotion's player metadata, parses every exposed HLS quality tier (such as 1080p, 720p, 480p, and 380p), and uses server-side FFmpeg to package the selected tier into one clean, faststart MP4 file with synchronized audio.",
    ],
    urlFormats: [
      "https://www.dailymotion.com/video/VIDEO_ID",
      "https://dai.ly/VIDEO_ID",
    ],
    formatTable: [
      { format: "HD Video (MP4)", quality: "720p / 1080p (HLS Muxed)", audio: "Included", notes: "Packaged from exposed HLS stream into faststart MP4 via FFmpeg" },
      { format: "Standard Video (MP4)", quality: "240p – 480p", audio: "Included", notes: "Compact MP4 quality tier for quick downloads" },
    ],
    extraSections: [
      {
        heading: "Why Dailymotion HLS playlists require server FFmpeg remuxing",
        paragraphs: [
          "HLS breaks video into hundreds of tiny .ts segments defined inside a master .m3u8 playlist. Downloading one segment gives you 4 seconds of footage. VidoMate parses the master manifest, displays true heights exposed by Dailymotion, and remuxes segments seamlessly into one standard MP4 without quality loss.",
        ],
      },
    ],
    noun: "Dailymotion video",
    where: "Open the public Dailymotion video and copy the dailymotion.com/video/... or dai.ly URL.",
    supports: [
      "Public dailymotion.com/video/ and shortened dai.ly URLs",
      "Real multi-resolution HLS inspection (380p, 480p, 720p, 1080p)",
      "FFmpeg faststart MP4 packaging with synchronized audio",
      "Works across iPhone, Android, macOS & Windows",
    ],
    tips: [
      "Pick 720p for fast downloads on long documentaries so files stay comfortably below the 250 MB server limit.",
      "Both dai.ly short links and full /video/ links resolve cleanly.",
    ],
    limits: [
      "Private, password-protected, and country geo-restricted videos cannot be fetched.",
      "250 MB single-file transfer safety cap applies; standalone MP3 extraction isn't supported.",
    ],
    troubleshooting: [
      {
        issue: "Video reports geo-restricted or private",
        fix: "Dailymotion publishers can restrict playback to specific countries or require channel passwords—VidoMate respects those controls.",
      },
      {
        issue: "Long 1080p clip hits 250 MB limit",
        fix: "Choose 720p or 480p MP4 from the resolution list to stay cleanly under the 250 MB packaging cap.",
      },
    ],
    permissionsNote: "Only download Dailymotion videos you own, have permission to store, or fall under clear personal rights.",
    faqs: [
      {
        q: "Does VidoMate convert Dailymotion HLS streams to real MP4?",
        a: "Yes. VidoMate packages the selected HLS stream with server FFmpeg into one clean faststart MP4 file.",
      },
      {
        q: "Do shortened dai.ly links work?",
        a: "Yes. Both dai.ly and dailymotion.com/video/ links work.",
      },
      {
        q: "What resolutions are available?",
        a: "VidoMate lists every real tier exposed in Dailymotion's HLS manifest (typically 380p, 480p, 720p, and 1080p).",
      },
      {
        q: "Can I extract Dailymotion MP3 audio only?",
        a: "No—our Dailymotion integration outputs MP4 video files cleanly.",
      },
    ],
    related: ["media-viewer", "to-mp3"],
  },
  {
    platform: "dailymotion",
    slug: "media-viewer",
    name: "Dailymotion Stream & Quality Inspector",
    seoTitle: "Dailymotion Stream Viewer & MP4 Saver",
    description:
      "Inspect public Dailymotion video metadata, genuine exposed HLS resolutions, and preview details before packaging as MP4.",
    h1: "Dailymotion Stream & Quality Inspector",
    lead: "Verify public Dailymotion video resolutions and preview details before packaging into MP4.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Checking exact Dailymotion HLS resolutions beforehand",
      formats: "Accepted Dailymotion & dai.ly URLs",
      howTo: "Inspect and download a Dailymotion video",
      matrix: "Dailymotion MP4 resolutions exposed",
      capabilities: "Genuine HLS manifest resolution parsing",
      tips: "Selecting clean file sizes under 250 MB",
      limits: "Geo-restrictions & password-locked videos",
      troubleshooting: "Solving Dailymotion metadata errors",
      permissions: "Respecting Dailymotion publishers",
    },
    about: [
      "Before waiting on a long broadcast download, VidoMate inspects Dailymotion's public player manifest to verify video title, channel, duration, thumbnail, and real exposed HLS resolutions (from 380p up to 1080p) before starting FFmpeg packaging.",
    ],
    urlFormats: [
      "https://www.dailymotion.com/video/VIDEO_ID",
      "https://dai.ly/VIDEO_ID",
    ],
    formatTable: [
      { format: "MP4 Video (HLS Mux)", quality: "240p – 1080p", audio: "Included", notes: "Exact resolution list parsed from Dailymotion HLS manifest" },
    ],
    extraSections: [
      {
        heading: "Honest resolution reporting without fake 4K buttons",
        paragraphs: [
          "If a Dailymotion upload tops out at 720p, VidoMate lists up to 720p—never inventing phantom 1080p or 4K buttons.",
        ],
      },
    ],
    noun: "Dailymotion video",
    where: "Copy any public dailymotion.com/video/ or dai.ly link.",
    supports: [
      "Public Dailymotion & dai.ly video links",
      "Real resolution listing prior to MP4 packaging",
    ],
    tips: [
      "Choose 480p or 720p on long shows to keep downloads nimble.",
    ],
    limits: [
      "Geo-blocked, private, and password-protected Dailymotion videos are unavailable.",
    ],
    troubleshooting: [
      {
        issue: "Video unavailable error",
        fix: "Verify the video plays publicly without region blocks or channel passwords.",
      },
    ],
    permissionsNote: "Save only authorized Dailymotion broadcasts and creator clips.",
    faqs: [
      {
        q: "Does VidoMate preview Dailymotion metadata first?",
        a: "Yes—title, channel, duration, thumbnail, and available MP4 qualities appear before packaging begins.",
      },
      {
        q: "Do dai.ly links work?",
        a: "Yes.",
      },
      {
        q: "What file format does Dailymotion output?",
        a: "Standard MP4 with audio.",
      },
      {
        q: "Are password-locked videos supported?",
        a: "No.",
      },
    ],
    related: ["video-downloader", "to-mp3"],
  },
  {
    platform: "dailymotion",
    slug: "to-mp3",
    name: "Dailymotion to MP3 Info",
    seoTitle: "Dailymotion to MP3 – Current Support Info",
    description:
      "VidoMate's Dailymotion integration outputs MP4 video files cleanly; learn why standalone Dailymotion MP3 extraction is currently unsupported.",
    h1: "Dailymotion to MP3 Converter",
    lead: "Our Dailymotion adapter delivers MP4 video files; standalone MP3 extraction is on our roadmap.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "lib/platforms/dailymotion.ts returns HLS-to-MP4 video streams only and does not expose standalone MP3 audio extraction.",
    headings: {
      about: "Current Dailymotion MP4 support vs standalone MP3",
      formats: "Supported Dailymotion video URLs",
      howTo: "Save Dailymotion videos as MP4 instead",
      matrix: "Dailymotion current output support",
      capabilities: "Available Dailymotion MP4 tools",
      tips: "Selecting lightweight 380p/480p MP4s",
      limits: "Standalone MP3 audio roadmap status",
      troubleshooting: "Finding MP4 options on Dailymotion links",
      permissions: "Respecting broadcast audio rights",
    },
    about: [
      "VidoMate's Dailymotion adapter inspects Dailymotion HLS playlists and packages complete MP4 video files (with synchronized audio) rather than transcoding standalone MP3 audio files. Rather than making promises we don't fulfill yet, this page is marked noindex while MP3 audio extraction remains in TODO.md.",
      "You can download the complete public Dailymotion video in lightweight 380p or 480p MP4 with audio using our Dailymotion Video Downloader.",
    ],
    urlFormats: [
      "https://www.dailymotion.com/video/VIDEO_ID",
      "https://dai.ly/VIDEO_ID",
    ],
    formatTable: [
      { format: "Dailymotion MP3 Only", quality: "Not Yet Supported", audio: "N/A", notes: "Logged in TODO.md for future audio-only FFmpeg flag" },
      { format: "Dailymotion Video (MP4)", quality: "240p – 1080p MP4", audio: "Included", notes: "Fully supported via Dailymotion Video Downloader" },
    ],
    extraSections: [
      {
        heading: "Closest real alternative right now",
        paragraphs: [
          "Paste your Dailymotion link above and pick the smallest MP4 resolution (such as 380p or 480p) to get the complete broadcast quickly with full audio included.",
        ],
      },
    ],
    noun: "Dailymotion video",
    where: "Paste a public dailymotion.com/video/ or dai.ly link above.",
    supports: [
      "MP4 video with audio across 240p–1080p (alternative)",
    ],
    tips: [
      "Choose 380p or 480p MP4 when you mainly want compact spoken audio playback.",
    ],
    limits: [
      "Standalone MP3 audio output is not yet implemented for Dailymotion.",
    ],
    troubleshooting: [
      {
        issue: "Looking for MP3 button on Dailymotion results",
        fix: "Currently only Video MP4 tiers (with sound) are generated for Dailymotion.",
      },
    ],
    permissionsNote: "Only download Dailymotion content you own or have permission to save.",
    faqs: [
      {
        q: "Does VidoMate extract standalone MP3 from Dailymotion?",
        a: "Not yet. Dailymotion currently outputs MP4 video files with synchronized audio.",
      },
      {
        q: "What is the best alternative on VidoMate?",
        a: "Select 380p or 480p MP4 in our Dailymotion Video Downloader for a fast download with audio.",
      },
    ],
    related: ["video-downloader", "media-viewer"],
  },
];

export const COMING_SOON_TOOLS: ComingSoonToolPage[] = [
  {
    platform: "x",
    platformName: "X (Twitter)",
    slug: "video-downloader",
    name: "X (Twitter) Video Downloader",
    seoTitle: "X Twitter Video Downloader – Coming Soon",
    description:
      "X (Twitter) video downloading is not yet supported in VidoMate; check our adapter roadmap and existing 8 supported platforms.",
    h1: "X (Twitter) Video Downloader (Coming Soon)",
    lead: "X / Twitter adapter support is planned in our roadmap—currently VidoMate focuses on 8 verified platforms.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "No X (Twitter) media adapter exists yet in lib/platforms/.",
    about: [
      "VidoMate has not implemented an X (twitter.com / x.com) media adapter yet. Because our engineering policy forbids faking download capabilities or shipping untested scrapers, X / Twitter video downloading is marked Coming Soon and excluded from search indexing.",
      "Meanwhile, VidoMate actively supports real downloads across YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads, and Dailymotion.",
    ],
    urlFormats: [
      "https://x.com/USERNAME/status/POST_ID (Planned)",
      "https://twitter.com/USERNAME/status/POST_ID (Planned)",
    ],
    limits: [
      "X / Twitter media extraction is not live yet.",
      "Protected / private X accounts will never be bypassed.",
    ],
    faqs: [
      {
        q: "Does VidoMate download X (Twitter) videos right now?",
        a: "Not yet. An X / Twitter adapter is logged on our roadmap in TODO.md.",
      },
      {
        q: "Which platforms work cleanly in VidoMate today?",
        a: "YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads, and Dailymotion.",
      },
    ],
  },
  {
    platform: "x",
    platformName: "X (Twitter)",
    slug: "gif-downloader",
    name: "X (Twitter) GIF Downloader",
    seoTitle: "X Twitter GIF Downloader – Coming Soon",
    description:
      "X (Twitter) GIF downloading is planned for a future adapter update; explore VidoMate's live Reddit and Pinterest GIF downloaders today.",
    h1: "X (Twitter) GIF Downloader (Coming Soon)",
    lead: "X / Twitter GIF support is on our roadmap; use Reddit and Pinterest GIF downloaders today.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "No X (Twitter) GIF adapter exists yet in lib/platforms/.",
    about: [
      "X / Twitter encodes uploaded GIFs as looping MP4 media behind X's syndication and GraphQL APIs, which we have not integrated into lib/platforms/ yet.",
      "If you need real GIF downloads right now, try our Reddit GIF Downloader or Pinterest GIF Downloader.",
    ],
    urlFormats: [
      "https://x.com/USERNAME/status/POST_ID (Planned)",
    ],
    limits: [
      "X / Twitter GIF extraction is not active yet.",
    ],
    faqs: [
      {
        q: "Can I download Twitter / X GIFs on VidoMate today?",
        a: "Not yet—X support is coming in a future update.",
      },
      {
        q: "Where can I download GIFs on VidoMate right now?",
        a: "Our Reddit GIF Downloader and Pinterest GIF Downloader are live and working.",
      },
    ],
  },
];
