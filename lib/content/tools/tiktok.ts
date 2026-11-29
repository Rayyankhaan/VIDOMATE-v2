import type { ToolPage } from "./types";

export const TIKTOK_TOOLS: ToolPage[] = [
  {
    platform: "tiktok",
    slug: "video-downloader",
    name: "TikTok Video Downloader",
    seoTitle: "TikTok Video Downloader – HD MP4 & Audio",
    description:
      "Download public TikTok videos in clean HD MP4 without watermark when exposed, grab photo slideshows, or save MP3 audio—free in your browser.",
    h1: "TikTok Video Downloader",
    lead: "Save public TikTok videos in HD MP4, clean Standard MP4, photo slideshows, or MP3 audio.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "How VidoMate extracts public TikTok videos & slideshows",
      formats: "Supported TikTok watch, vt.tiktok & vm.tiktok links",
      howTo: "Download a TikTok video in 3 quick steps",
      matrix: "Real TikTok video, photo & MP3 outputs",
      capabilities: "Clean HD MP4, slideshow & MP3 features",
      tips: "Choosing clean HD MP4 vs original TikTok files",
      limits: "Private TikToks, Stories & region limits",
      troubleshooting: "Fixing TikTok short links & slideshow errors",
      permissions: "Creator attribution & TikTok reuse respect",
    },
    about: [
      "TikTok spreads short clips, tutorials, and multi-photo carousels across desktop tiktok.com/@user/video/ links and mobile shortened vt.tiktok.com or vm.tiktok.com redirects. Copying a link from the TikTok app works anywhere, yet saving clean clips for offline reference or creator backups often leaves heavy bouncing watermarks unless you pick the clean stream.",
      "Paste any public TikTok video or /photo/ link into VidoMate. Our server safely resolves shortened vt/vm redirects (blocking any suspicious non-TikTok targets), verifies the post metadata, and surfaces every genuinely exposed media stream: HD Video MP4, clean Standard Video MP4, Original watermarked MP4, Photo JPGs for /photo/ posts, and MP3 Audio Only.",
      "Zero watermarks are ever added by VidoMate, and zero apps or TikTok logins are needed across iPhone, Android, macOS, or Windows.",
    ],
    urlFormats: [
      "https://www.tiktok.com/@username/video/VIDEO_ID",
      "https://www.tiktok.com/@username/photo/PHOTO_ID",
      "https://vm.tiktok.com/SHORT_CODE/",
      "https://vt.tiktok.com/SHORT_CODE/",
    ],
    formatTable: [
      { format: "HD Video (MP4)", quality: "1080p HD (when exposed)", audio: "Included", notes: "Clean high-bitrate MP4 stream without TikTok corner watermark" },
      { format: "Standard Video (MP4)", quality: "540p – 720p MP4", audio: "Included", notes: "Clean unwatermarked stream for fast mobile downloads" },
      { format: "Original Video (MP4)", quality: "Original MP4", audio: "Included", notes: "TikTok's watermarked fallback if clean stream isn't listed" },
      { format: "Photo Slideshow (JPG)", quality: "Original JPG (up to 10)", audio: "Audio MP3 separate", notes: "Individual JPG slides extracted for /photo/ posts" },
      { format: "Audio Only (MP3)", quality: "Original Track MP3", audio: "Audio Only", notes: "Soundtrack MP3 exposed from video or photo posts" },
    ],
    extraSections: [
      {
        heading: "How clean HD MP4 streams differ from TikTok's built-in Save",
        paragraphs: [
          "Tapping Save video inside the TikTok mobile app saves an Original MP4 stamped with a bouncing @username watermark at the corners (and creators can disable in-app saving completely). When TikTok exposes an unwatermarked play stream publicly, VidoMate labels it transparently as HD Video (MP4) or Standard Video (MP4).",
          "We also keep Original Video (MP4) listed honestly whenever available so you see exact file sizes and options clearly.",
        ],
      },
      {
        heading: "Supporting TikTok /photo/ slideshow carousels natively",
        paragraphs: [
          "Modern TikTok posts often use /photo/ swipeable carousels instead of video frames. VidoMate parses /photo/ URLs natively, listing up to 10 individual JPG images alongside the background MP3 audio track so you can save exactly the slides you need.",
        ],
      },
    ],
    noun: "TikTok video",
    where: "Open the public TikTok post, tap the Share arrow, and tap Copy link.",
    supports: [
      "Public @user/video/ and @user/photo/ TikTok posts",
      "Mobile short links (vm.tiktok.com and vt.tiktok.com)",
      "Clean HD MP4 & Standard MP4 when exposed, plus Original MP4",
      "Slideshow JPG images (up to 10) and Audio Only MP3",
    ],
    tips: [
      "Pick HD Video (MP4) first when available for clean high-bitrate footage without corner watermarks.",
      "Shortened vm.tiktok.com mobile links resolve cleanly inside VidoMate without opening extra browser tabs.",
      "For /photo/ slideshows, save individual JPGs and the companion MP3 soundtrack.",
      "Always credit the original creator handle when referencing permitted clips.",
    ],
    limits: [
      "Private accounts, Friends-only clips, and under-16 restricted accounts cannot be downloaded.",
      "TikTok Stories and /music/ catalog pages are unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Only Original or Standard MP4 appears instead of HD Video",
        fix: "Some older or low-resolution TikToks were only uploaded below 1080p; VidoMate shows only genuine resolutions exposed by TikTok.",
      },
      {
        issue: "Shortened vt.tiktok.com link returns private or removed",
        fix: "Open the link once in a browser to confirm the creator hasn't deleted the TikTok or locked it to Followers only.",
      },
    ],
    permissionsNote: "Save only your own TikTok uploads, openly licensed clips, or videos with creator authorization.",
    faqs: [
      {
        q: "Does VidoMate save TikTok videos without watermark?",
        a: "Yes—when TikTok exposes clean play streams publicly, VidoMate lists HD Video (MP4) and Standard Video (MP4) without the bouncing @username watermark.",
      },
      {
        q: "Do mobile vm.tiktok.com and vt.tiktok.com links work?",
        a: "Yes. VidoMate validates and resolves official TikTok short redirects automatically.",
      },
      {
        q: "Can I download TikTok photo slideshows?",
        a: "Yes. Public /photo/ posts extract individual JPG images plus the companion MP3 audio.",
      },
      {
        q: "Are private TikTok videos supported?",
        a: "No. Private and Friends-only TikToks are strictly blocked.",
      },
      {
        q: "How do I save TikTok videos on iPhone Safari?",
        a: "Download the MP4 in Safari, then open Files → Downloads → tap the video → Share → Save Video to add it to Photos.",
      },
    ],
    related: ["no-watermark", "to-mp3", "sound-downloader", "media-viewer"],
  },
  {
    platform: "tiktok",
    slug: "no-watermark",
    name: "TikTok No Watermark Downloader",
    seoTitle: "TikTok Downloader No Watermark – Clean MP4",
    description:
      "Save public TikTok videos cleanly without the bouncing corner watermark in native HD or Standard MP4—fast, free, and browser-based.",
    h1: "TikTok No Watermark Downloader",
    lead: "Download clean, unwatermarked HD and Standard MP4 streams from public TikTok posts.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "How clean unwatermarked TikTok MP4 extraction works",
      formats: "Accepted TikTok URLs for clean MP4 downloads",
      howTo: "Save a TikTok without watermark in 3 steps",
      matrix: "Clean MP4 vs original watermarked TikTok streams",
      capabilities: "Clean HD MP4 benefits for creators & backups",
      tips: "Archiving clean TikTok edits properly",
      limits: "When only standard or original streams exist",
      troubleshooting: "Troubleshooting missing HD no-watermark options",
      permissions: "Creator credit & ethical clean-copy rules",
    },
    about: [
      "When you download a clip straight inside the TikTok app, TikTok burns a bouncing logo and handle stamp over top-left and bottom-right footage—ruining clean framing if you're a creator trying to re-export your own edit for YouTube Shorts, Instagram Reels, or a design portfolio.",
      "VidoMate resolves public TikTok video metadata directly and surfaces TikTok's unwatermarked HD Video (MP4) and Standard Video (MP4) CDN streams whenever exposed—plus Original Video (MP4) as a clear, honest fallback.",
      "Every file keeps full original audio sync and native 9:16 vertical resolution with zero artificial compression or extra VidoMate logos.",
    ],
    urlFormats: [
      "https://www.tiktok.com/@username/video/VIDEO_ID",
      "https://vm.tiktok.com/SHORT_CODE/",
      "https://vt.tiktok.com/SHORT_CODE/",
    ],
    formatTable: [
      { format: "HD Video (MP4)", quality: "1080p Clean MP4", audio: "Included", notes: "Clean HD stream with no TikTok corner logo when exposed" },
      { format: "Standard Video (MP4)", quality: "540p – 720p Clean", audio: "Included", notes: "Clean standard-bitrate MP4 stream without watermark" },
      { format: "Original Video (MP4)", quality: "Native Watermarked", audio: "Included", notes: "TikTok's native watermarked file shown honestly for comparison" },
    ],
    extraSections: [
      {
        heading: "Recovering your own clean TikTok edits for cross-posting",
        paragraphs: [
          "Lost your master phone edit after posting a TikTok? Pulling your own clean HD MP4 stream avoids double watermarks when uploading your video natively to YouTube Shorts or Instagram Reels—platforms whose feeds actively downrank visible competing logos.",
          "Whenever reusing any clip created by someone else, keep attribution prominent and obtain creator permission.",
        ],
      },
      {
        heading: "Why clean stream availability varies by upload resolution",
        paragraphs: [
          "If a creator uploaded in 720p or 540p, TikTok serves clean Standard Video (MP4) without generating a separate 1080p stream. VidoMate never fakes HD labels onto lower-res files.",
        ],
      },
    ],
    noun: "TikTok video",
    where: "Open the public TikTok video, tap Share → Copy link.",
    supports: [
      "Clean HD MP4 and Standard MP4 streams without TikTok corner watermark",
      "Native @user/video/, vm.tiktok.com, and vt.tiktok.com links",
      "Honest Original MP4 listing alongside clean options",
      "Zero VidoMate watermarks or popups",
    ],
    tips: [
      "Select HD Video (MP4) at the top of the result list for maximum crispness without corner branding.",
      "Save your own raw CapCut/camera exports whenever editing multi-platform content.",
      "Always respect creator ownership—clean downloads aren't an excuse to remove credit on someone else's work.",
    ],
    limits: [
      "Private and Friends-only TikTok videos are never accessible.",
      "TikTok Stories (/stories/) are unsupported.",
    ],
    troubleshooting: [
      {
        issue: "HD Video button isn't shown, only Standard Video",
        fix: "The clip was uploaded below 1080p; choose Standard Video (MP4) for the clean unwatermarked file at native resolution.",
      },
      {
        issue: "Video fails to analyze",
        fix: "Verify the video is public and not region-locked or deleted by opening the copied link in an incognito browser tab.",
      },
    ],
    permissionsNote: "Removing watermarks does not remove copyright—save only your own TikToks or clips you have permission to archive.",
    faqs: [
      {
        q: "Does VidoMate remove the bouncing TikTok logo cleanly?",
        a: "Yes. VidoMate fetches TikTok's unwatermarked HD and Standard MP4 streams directly when exposed, without blurring or cropping corners.",
      },
      {
        q: "Is audio still included in the no-watermark MP4?",
        a: "Yes—original audio remains cleanly synchronized inside the MP4.",
      },
      {
        q: "Why does VidoMate also show 'Original Video (MP4)'?",
        a: "For transparency: Original Video is TikTok's native watermarked stream, while HD and Standard MP4 are the clean streams.",
      },
      {
        q: "Does this work on iPhone and Android?",
        a: "Yes. It runs completely inside Safari, Chrome, and any modern mobile browser.",
      },
      {
        q: "Can I use it on private TikToks?",
        a: "No. Private videos are protected and unsupported.",
      },
    ],
    related: ["video-downloader", "to-mp3", "sound-downloader", "media-viewer"],
  },
  {
    platform: "tiktok",
    slug: "to-mp3",
    name: "TikTok to MP3 Converter",
    seoTitle: "TikTok to MP3 Converter – Audio Download",
    description:
      "Extract clean MP3 audio tracks directly from public TikTok video and /photo/ posts in seconds with no app installation required.",
    h1: "TikTok to MP3 Converter",
    lead: "Save the MP3 audio track directly from public TikTok videos and photo slideshows.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "Extracting MP3 audio tracks from TikTok video & photo posts",
      formats: "Supported TikTok post URLs for MP3 extraction",
      howTo: "Convert a TikTok link to MP3 in 3 steps",
      matrix: "TikTok MP3 & companion media formats",
      capabilities: "Clean TikTok MP3 extraction advantages",
      tips: "Organizing & using downloaded TikTok MP3 tracks",
      limits: "Post URLs vs /music/ catalog restrictions",
      troubleshooting: "Solving TikTok MP3 audio fetch issues",
      permissions: "Original creator audio & music licensing",
    },
    about: [
      "Whether it's a spoken motivational voiceover, a sound effect from a comedy skit, or background audio paired with a TikTok slideshow, grabbing just the audio track saves storage compared to downloading full MP4 video.",
      "Paste any public TikTok @user/video/, @user/photo/, vm.tiktok.com, or vt.tiktok.com link into VidoMate. Our TikTok integration inspects the post metadata and extracts the native Audio Only (MP3) stream alongside clean video/photo options.",
      "Note that our extractor works directly on specific TikTok video or photo posts—not TikTok /music/ artist catalog index URLs. Copy the link of a post playing the sound and VidoMate returns the MP3 immediately.",
    ],
    urlFormats: [
      "https://www.tiktok.com/@username/video/VIDEO_ID",
      "https://www.tiktok.com/@username/photo/PHOTO_ID",
      "https://vm.tiktok.com/SHORT_CODE/",
    ],
    formatTable: [
      { format: "Audio Only (MP3)", quality: "Native Post Audio", audio: "MP3 Track", notes: "Extracted directly from public TikTok video or /photo/ posts" },
      { format: "HD / Standard MP4", quality: "540p – 1080p", audio: "Included", notes: "Video formats remain available on the same result card" },
    ],
    extraSections: [
      {
        heading: "Why TikTok /photo/ slideshows also export clean MP3 audio",
        paragraphs: [
          "Photo carousels on TikTok attach an underlying audio track just like videos. Pasting a /photo/ URL into VidoMate exposes Audio Only (MP3) right alongside the individual JPG slides.",
        ],
      },
      {
        heading: "Converting TikTok post links vs /music/ catalog pages",
        paragraphs: [
          "If you copied a TikTok sound library page URL (/music/...), switch to any single public video using that audio and copy its Share link instead so our adapter resolves the exact MP3 track.",
        ],
      },
    ],
    noun: "TikTok post",
    where: "Open a TikTok video or photo post playing the audio you want, tap Share → Copy link.",
    supports: [
      "Public TikTok /video/ and /photo/ posts",
      "Shortened mobile vm.tiktok.com and vt.tiktok.com links",
      "Direct native Audio Only (MP3) download",
      "Plays natively on iPhone, Android, macOS, Windows & car stereos",
    ],
    tips: [
      "Copy a specific TikTok video or photo post URL rather than a /music/ catalog page.",
      "Rename saved .mp3 files cleanly right after downloading on mobile.",
      "Respect recording artists and voice creators—use saved audio only for authorized projects or personal listening.",
    ],
    limits: [
      "TikTok /music/ sound index URLs and private posts are unsupported.",
      "Clips with muted or copyright-removed soundtracks won't produce playable audio.",
    ],
    troubleshooting: [
      {
        issue: "URL from /music/ catalog rejected",
        fix: "Open any public video listed under that sound and copy its Share link (/video/...) instead.",
      },
      {
        issue: "MP3 is missing for a specific post",
        fix: "The post may have been muted by TikTok due to copyright or deleted by the creator.",
      },
    ],
    permissionsNote: "Respect musicians and voice creators—only download TikTok audio you own, hold permission for, or use personally within rights.",
    faqs: [
      {
        q: "Does VidoMate download genuine MP3 files from TikTok?",
        a: "Yes. VidoMate surfaces the real Audio Only (MP3) stream exposed for public TikTok video and photo posts.",
      },
      {
        q: "Can I extract MP3 audio from a TikTok /photo/ slideshow?",
        a: "Yes. Both /video/ and /photo/ TikTok posts return Audio Only (MP3) alongside media.",
      },
      {
        q: "Do /music/ sound library links work directly?",
        a: "No—paste a specific video or photo post URL using that audio instead.",
      },
      {
        q: "Does TikTok MP3 downloading require an app?",
        a: "No. Everything runs inside your web browser on phone or desktop.",
      },
      {
        q: "How long do MP3 download links stay active?",
        a: "Download tokens expire automatically after 15 minutes for privacy.",
      },
    ],
    related: ["sound-downloader", "video-downloader", "no-watermark", "media-viewer"],
  },
  {
    platform: "tiktok",
    slug: "sound-downloader",
    name: "TikTok Sound Downloader",
    seoTitle: "TikTok Sound Downloader – MP3 from Posts",
    description:
      "Save original sounds and voiceovers from public TikTok video and /photo/ posts as MP3 audio—just paste the post Share link.",
    h1: "TikTok Sound Downloader",
    lead: "Grab original TikTok sounds and voice tracks as MP3 directly from public video or photo post URLs.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Saving original TikTok sounds from individual posts",
      formats: "Accepted TikTok post links for sound downloads",
      howTo: "Download a TikTok sound as MP3 in 3 steps",
      matrix: "TikTok sound & post media outputs",
      capabilities: "Original sound preservation & MP3 quality",
      tips: "Using original TikTok sounds responsibly",
      limits: "Sound catalog (/music/) & muted audio limits",
      troubleshooting: "Fixing TikTok sound URL errors",
      permissions: "Audio creator attribution & rights",
    },
    about: [
      "Original voiceovers, meme audio snippets, and acoustic covers drive TikTok trends—yet the TikTok app restricts direct audio exports even on public posts. While standalone /music/ index pages only aggregate lists of clips, every individual TikTok video or /photo/ post carries the actual audio stream.",
      "Paste the Share link of any public TikTok video or photo slideshow into VidoMate to extract its Audio Only (MP3) file cleanly without downloading bloated video files.",
      "Need to find a sound inside TikTok first? Tap the spinning sound disc on any video, pick a public clip using that sound, copy its Share link, and paste it here.",
    ],
    urlFormats: [
      "https://www.tiktok.com/@username/video/VIDEO_ID",
      "https://www.tiktok.com/@username/photo/PHOTO_ID",
      "https://vt.tiktok.com/SHORT_CODE/",
    ],
    formatTable: [
      { format: "Audio Only (MP3)", quality: "Native MP3", audio: "Audio Only", notes: "Direct MP3 stream from public /video/ or /photo/ post" },
      { format: "Clean Video (MP4)", quality: "540p – 1080p", audio: "Included", notes: "Video option stays available if you need visuals too" },
    ],
    extraSections: [
      {
        heading: "How to convert a TikTok /music/ link to an extractable post link",
        paragraphs: [
          "If you copied a URL containing /music/, open that sound page inside TikTok, tap the very first public video shown in the grid, and tap Share → Copy link. Pasting that post URL lets VidoMate resolve the MP3 cleanly.",
        ],
      },
      {
        heading: "Using saved TikTok sounds safely in creative projects",
        paragraphs: [
          "Always distinguish between someone's original voice/SFX (which belongs to that creator) and commercial label tracks licensed only inside TikTok's app library. Obtain permission before publishing commercial projects with external audio.",
        ],
      },
    ],
    noun: "TikTok post",
    where: "Tap Share → Copy link on any public TikTok video or photo post carrying the sound.",
    supports: [
      "Public TikTok /video/ and /photo/ Share links",
      "Shortened vm.tiktok.com and vt.tiktok.com URLs",
      "Direct Audio Only (MP3) output",
    ],
    tips: [
      "Always copy the video post link (/video/...), not the /music/ hub page.",
      "Bookmark sounds in-app via 'Add to Favorites' if you just want to film a TikTok with them later.",
    ],
    limits: [
      "TikTok /music/ catalog links and private posts are unsupported.",
      "Copyright-muted posts carry no audio track.",
    ],
    troubleshooting: [
      {
        issue: "Copied /music/ URL doesn't parse",
        fix: "Tap a specific video under that sound and paste its /video/ Share URL instead.",
      },
    ],
    permissionsNote: "Respect sound creators and musicians—only save TikTok sounds for personal backups or authorized projects.",
    faqs: [
      {
        q: "Can I download original TikTok sounds as MP3?",
        a: "Yes. Paste any public TikTok video or /photo/ post link and select Audio Only (MP3).",
      },
      {
        q: "Why don't /music/ sound pages work directly?",
        a: "TikTok /music/ URLs list multiple posts without exposing a direct audio file; pasting a post using that sound resolves the MP3 directly.",
      },
      {
        q: "Are voiceovers and spoken clips supported?",
        a: "Yes, every public post with active audio exposes its MP3 track.",
      },
      {
        q: "Does it work on iPhone Safari and Android?",
        a: "Yes—no app install required.",
      },
    ],
    related: ["to-mp3", "video-downloader", "no-watermark", "media-viewer"],
  },
  {
    platform: "tiktok",
    slug: "media-viewer",
    name: "TikTok Media & Photo Downloader",
    seoTitle: "TikTok Slideshow & Photo Downloader – JPG",
    description:
      "Save public TikTok /photo/ carousel slides in original JPG alongside clean HD MP4 video and MP3 audio—free in any browser.",
    h1: "TikTok Media & Photo Downloader",
    lead: "Inspect public TikTok /photo/ slideshows and video posts to save JPG slides, clean MP4, or MP3.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Saving TikTok /photo/ slideshows and post metadata cleanly",
      formats: "Supported TikTok /photo/ & /video/ link formats",
      howTo: "Save TikTok slideshow photos in 3 steps",
      matrix: "TikTok slideshow JPG, MP4 & MP3 outputs",
      capabilities: "Multi-slide photo carousel & preview inspection",
      tips: "Saving multi-image TikTok carousels on mobile",
      limits: "10-photo slide display & private account bounds",
      troubleshooting: "Solving TikTok /photo/ slideshow errors",
      permissions: "Photo creator rights & attribution",
    },
    about: [
      "TikTok has grown well beyond looping clips—creators regularly publish multi-slide photo dumps, skincare routines, travel itineraries, and study guides using TikTok's /photo/ carousel format.",
      "Paste any public tiktok.com/@user/photo/ or mobile vm/vt redirect link into VidoMate. Our detector recognizes /photo/ URLs natively, previews verified creator metadata and thumbnail artwork, and lists up to 10 individual Photo JPG slides right next to the post's Audio Only (MP3) track.",
      "You can download only the exact slide images you need—keeping original crisp JPG quality without cropping mobile navigation bars.",
    ],
    urlFormats: [
      "https://www.tiktok.com/@username/photo/PHOTO_ID",
      "https://www.tiktok.com/@username/video/VIDEO_ID",
      "https://vm.tiktok.com/SHORT_CODE/",
    ],
    formatTable: [
      { format: "Photo 1–10 (JPG)", quality: "Original JPG", audio: "None (Images)", notes: "Up to 10 individual slideshow photos exported cleanly" },
      { format: "Audio Only (MP3)", quality: "Native MP3", audio: "Audio Only", notes: "Companion soundtrack MP3 from the slideshow" },
      { format: "Clean Video (MP4)", quality: "540p – 1080p", audio: "Included", notes: "Shown for standard TikTok video posts" },
    ],
    extraSections: [
      {
        heading: "How VidoMate handles TikTok /photo/ carousels cleanly",
        paragraphs: [
          "Unlike screenshot cropping—which flattens slide captions and drops pixel crispness—our TikTok adapter iterates through the exposed image array on public /photo/ posts and maps each slide to Photo 1, Photo 2, and so on in native JPG format.",
        ],
      },
      {
        heading: "Previewing creator info & duration before saving",
        paragraphs: [
          "Before downloading a byte, VidoMate displays the verified caption, creator handle, and thumbnail preview so you confirm it's the exact TikTok post you intended.",
        ],
      },
    ],
    noun: "TikTok post",
    where: "Open the TikTok photo slideshow or video, tap Share → Copy link.",
    supports: [
      "Public TikTok /photo/ carousels (up to 10 JPG slides)",
      "Companion MP3 soundtrack extraction",
      "Clean HD & Standard MP4 for video posts",
      "Verified caption & creator handle preview",
    ],
    tips: [
      "On iPhone, tap each Photo JPG link to save crisp slides straight into Photos or Files.",
      "Grab the Audio Only (MP3) file underneath if you also want the slideshow's soundtrack.",
    ],
    limits: [
      "Private and Friends-only TikTok posts cannot be inspected.",
      "Image carousels list up to 10 slides per request.",
    ],
    troubleshooting: [
      {
        issue: "Short vm.tiktok.com slideshow URL not returning photos",
        fix: "Verify the carousel is public in an incognito browser tab and retry.",
      },
    ],
    permissionsNote: "Save only your own TikTok slideshows or creator photos you have permission to reference.",
    faqs: [
      {
        q: "Can VidoMate download TikTok photo slideshows?",
        a: "Yes. Public /photo/ posts extract individual JPG slides plus the companion MP3 track.",
      },
      {
        q: "How many slides are supported per TikTok carousel?",
        a: "Up to 10 individual JPG photos are listed per public slideshow post.",
      },
      {
        q: "Do vm.tiktok.com short links work for photo posts?",
        a: "Yes. Shortened mobile redirects resolve cleanly to /photo/ and /video/ posts.",
      },
      {
        q: "Does VidoMate require a TikTok login?",
        a: "No—everything works on public links with zero account login.",
      },
    ],
    related: ["video-downloader", "no-watermark", "to-mp3", "sound-downloader"],
  },
  {
    platform: "tiktok",
    slug: "story-downloader",
    name: "TikTok Story Downloader",
    seoTitle: "TikTok Story Downloader – Info & Limits",
    description:
      "Learn why ephemeral TikTok Stories aren't supported reliably without login and how to save regular public TikTok /video/ posts instead.",
    h1: "TikTok Story Downloader",
    lead: "TikTok Stories require account visibility rules; save your own Stories in TikTok or paste public /video/ posts.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "TikTok Stories are not reliably exposed on unauthenticated public endpoints.",
    headings: {
      about: "Why TikTok Stories differ from public /video/ posts",
      formats: "Supported TikTok /video/ & /photo/ URLs",
      howTo: "Save regular public TikTok videos cleanly",
      matrix: "TikTok Stories vs public posts",
      capabilities: "Supported TikTok post tools",
      tips: "Saving your own TikTok Stories in-app",
      limits: "TikTok Story expiration & visibility bounds",
      troubleshooting: "Handling rejected TikTok Story links",
      permissions: "Creator Story privacy",
    },
    about: [
      "TikTok Stories expire after 24 hours and often restrict visibility to followers or require app-session headers that public web endpoints reject. VidoMate marks TikTok Story downloading as unsupported rather than promising inconsistent results.",
      "You can save your own TikTok Stories directly inside the TikTok app before they expire, or paste any regular public @user/video/ or /photo/ URL into our TikTok Video Downloader.",
    ],
    urlFormats: [
      "https://www.tiktok.com/@username/video/VIDEO_ID (Supported)",
      "https://www.tiktok.com/@username/photo/PHOTO_ID (Supported)",
    ],
    formatTable: [
      { format: "TikTok Stories (24h)", quality: "Unsupported", audio: "N/A", notes: "Use TikTok in-app Save for your own Stories" },
      { format: "Public TikTok Video", quality: "540p – 1080p MP4", audio: "Included", notes: "Clean HD/Standard MP4 fully supported" },
    ],
    extraSections: [
      {
        heading: "Saving your own TikTok Story before it expires",
        paragraphs: [
          "Open your active Story inside TikTok, tap the three-dot menu, and tap Save video to store it to your phone camera roll.",
        ],
      },
    ],
    noun: "TikTok post",
    where: "Copy a public /video/ or /photo/ link from TikTok's Share menu.",
    supports: [
      "Public /video/ and /photo/ TikTok posts (alternative)",
      "Clean HD MP4 and MP3 audio extraction",
    ],
    tips: [
      "Save your own Stories inside TikTok before the 24-hour window ends.",
    ],
    limits: [
      "24-hour TikTok Stories are unsupported here.",
    ],
    troubleshooting: [
      {
        issue: "Story link doesn't return video options",
        fix: "Paste a regular public /video/ or /photo/ TikTok post URL instead.",
      },
    ],
    permissionsNote: "Respect ephemeral Story settings and save only authorized content.",
    faqs: [
      {
        q: "Can VidoMate download 24-hour TikTok Stories?",
        a: "No. Ephemeral TikTok Stories aren't reliably exposed publicly—use TikTok's in-app Save button on your own Stories.",
      },
      {
        q: "What TikTok posts work cleanly in VidoMate?",
        a: "Public @user/video/ posts, @user/photo/ slideshows, and vm/vt short links.",
      },
      {
        q: "Can I download clean TikTok MP4s without watermark?",
        a: "Yes—via our TikTok Video Downloader and No Watermark pages.",
      },
      {
        q: "Does VidoMate require logging into TikTok?",
        a: "Never.",
      },
    ],
    related: ["video-downloader", "no-watermark", "to-mp3"],
  },
];
