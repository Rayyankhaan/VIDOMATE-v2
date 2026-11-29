import type { ToolPage } from "./types";

export const INSTAGRAM_TOOLS: ToolPage[] = [
  {
    platform: "instagram",
    slug: "video-downloader",
    name: "Instagram Video Downloader",
    seoTitle: "Instagram Video Downloader – Save HD MP4",
    description:
      "Download public Instagram videos, Reels, and IGTV posts in native MP4 with original audio—free, fast, and no login required.",
    h1: "Instagram Video Downloader",
    lead: "Save public Instagram feed videos, Reels, and IGTV uploads in native MP4 with sound.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "How VidoMate extracts public Instagram video MP4s",
      formats: "Supported Instagram video post & Reel URLs",
      howTo: "Save an Instagram video in 3 steps",
      matrix: "Instagram video & thumbnail formats returned",
      capabilities: "Instagram video download capabilities",
      tips: "Getting crisp MP4 video & audio from Instagram",
      limits: "Private accounts, Stories & login boundaries",
      troubleshooting: "Fixing Instagram video URL & fetch errors",
      permissions: "Instagram creator rights & official save tools",
    },
    about: [
      "Instagram shares video across /p/ feed posts, /reel/ short clips, and legacy /tv/ uploads. Copying a browser link or tapping Share inside the mobile app often wraps tracking parameters (?igsh=...) around the post shortcode, making it tedious to save your own published clips or openly shared tutorials onto desktop or mobile storage.",
      "Paste any public Instagram video link into VidoMate and our server cleans tracking queries, verifies the official instagram.com domain, and reads publicly exposed video and thumbnail streams without asking for your Instagram login or installing shady browser extensions.",
      "Because Instagram serves videos natively in standard H.264 MP4 with AAC audio, VidoMate delivers untouched native Video MP4 files plus JPG cover thumbnails—keeping captions, edits, and frame rates sharp.",
    ],
    urlFormats: [
      "https://www.instagram.com/p/SHORTCODE/",
      "https://www.instagram.com/reel/SHORTCODE/",
      "https://www.instagram.com/tv/SHORTCODE/",
    ],
    formatTable: [
      { format: "Video (MP4)", quality: "Native HD MP4 (up to 1080p)", audio: "Included (AAC)", notes: "Untouched H.264 MP4 stream directly from public post metadata" },
      { format: "Cover Photo (JPG)", quality: "Original JPG", audio: "None (Image)", notes: "Lead preview frame or cover poster when exposed" },
    ],
    extraSections: [
      {
        heading: "Why native MP4 downloads stay sharper than screen recordings",
        paragraphs: [
          "Screen-recording an Instagram feed post compresses the video a second time, adds home-bar overlays, and drops frame pacing. Saving the exposed MP4 file directly preserves the crisp H.264 bitrate Instagram encoded when the creator uploaded the clip.",
          "Every MP4 file plays seamlessly across iPhone Photos, Android Gallery, macOS QuickTime, CapCut, and Premiere Pro without transcoding.",
        ],
      },
      {
        heading: "Backing up your full Instagram video archive cleanly",
        paragraphs: [
          "If you manage a brand or creator page and want every archived video, draft asset, and caption history in one zip file, Meta Accounts Center includes a full Download Your Information export tool directly inside Instagram settings.",
          "For quick single-post backups of your own public posts or authorized creator media, VidoMate fetches the link on demand in seconds.",
        ],
      },
    ],
    noun: "Instagram video",
    where: "Open the public Instagram post, tap Share (paper plane) → Copy link.",
    supports: [
      "Public Instagram /p/ video posts, /reel/ clips, and /tv/ videos",
      "Automatic stripping of ?igsh= and mobile tracking query tokens",
      "Direct native MP4 stream with synchronized AAC audio",
      "JPG cover thumbnail download alongside video",
    ],
    tips: [
      "Always verify the account is public—private profiles block external fetches completely.",
      "Remove nothing manually: VidoMate cleans ?igsh= mobile tracking suffixes for you.",
      "On iPhone Safari, tap Share → Save Video inside Files → Downloads to move MP4s into Camera Roll.",
      "Keep your own creator archives backed up via Meta Accounts Center regularly.",
    ],
    limits: [
      "Private accounts, Close Friends clips, and login-gated posts cannot be downloaded.",
      "24-hour Instagram Stories and Profile DPs are unsupported.",
      "Carousel posts expose the lead public media item cleanly.",
    ],
    troubleshooting: [
      {
        issue: "Public link fails with a login or access warning",
        fix: "Instagram periodically rotates guest rate limits by IP or age-gates branded posts. Wait briefly, confirm the post loads in an incognito browser tab, and try again.",
      },
      {
        issue: "URL rejected as an Instagram Story or Profile link",
        fix: "VidoMate downloads individual public /p/, /reel/, or /tv/ posts only; /stories/ and profile pages require login.",
      },
      {
        issue: "Copied carousel post shows one primary clip",
        fix: "Instagram's public unauthenticated response exposes the primary lead media item cleanly.",
      },
    ],
    permissionsNote: "Only save Instagram videos you uploaded yourself, hold explicit creator permission for, or use under authorized licensing.",
    faqs: [
      {
        q: "Do I need to sign into my Instagram account to use VidoMate?",
        a: "No. VidoMate works only on publicly visible posts and never requests your Instagram password or cookies.",
      },
      {
        q: "Does the downloaded Instagram MP4 include audio?",
        a: "Yes. Public Instagram MP4 streams include original AAC audio automatically.",
      },
      {
        q: "Can I download videos from private Instagram accounts?",
        a: "No. Private profiles require follower authorization and are strictly respected.",
      },
      {
        q: "Are ?igsh= share links from mobile supported?",
        a: "Yes. Paste mobile Share links directly and VidoMate normalizes the shortcode automatically.",
      },
      {
        q: "Does VidoMate save downloaded videos on its servers?",
        a: "No. Download tokens expire after 15 minutes and zero user media archives are kept.",
      },
    ],
    related: ["reels-downloader", "photo-downloader", "carousel-downloader", "igtv-downloader"],
  },
  {
    platform: "instagram",
    slug: "reels-downloader",
    name: "Instagram Reels Downloader",
    seoTitle: "Instagram Reels Downloader – HD MP4 Audio",
    description:
      "Save public Instagram Reels in clean vertical HD MP4 with synchronized original audio and cover JPGs—no app or watermark.",
    h1: "Instagram Reels Downloader",
    lead: "Download vertical Instagram Reels in native MP4 with sound and zero VidoMate watermarks.",
    updatedAt: "2026-11-27",
    popular: true,
    headings: {
      about: "Downloading public Instagram Reels in full vertical MP4",
      formats: "Supported Instagram Reels URL patterns",
      howTo: "Save an Instagram Reel in 3 easy steps",
      matrix: "Instagram Reels MP4 & cover outputs",
      capabilities: "Clean Reels MP4 extraction without UI overlays",
      tips: "Best practices for vertical Reels MP4 files",
      limits: "Reels privacy, remix & guest limit boundaries",
      troubleshooting: "Solving Instagram Reels fetch issues",
      permissions: "Using Instagram Reels cleanly & ethically",
    },
    about: [
      "Instagram Reels pack tutorials, recipes, fitness routines, and creative edits into fast 9:16 vertical videos. When creators download their own Reels from inside the Instagram draft editor after posting, licensed audio tracks are sometimes stripped—or screen recordings clutter the frame with captions, like buttons, and battery icons.",
      "Paste any public instagram.com/reel/SHORTCODE or /reels/ link into VidoMate to inspect the Reel cleanly without logging in. Our server fetches the publicly exposed H.264 MP4 stream and cover JPG directly from the post metadata.",
      "Every returned MP4 keeps true vertical 9:16 proportions (often 1080×1920 or 720×1280 as uploaded) with synchronized AAC audio and zero added VidoMate logos.",
    ],
    urlFormats: [
      "https://www.instagram.com/reel/SHORTCODE/",
      "https://www.instagram.com/reels/SHORTCODE/",
      "https://www.instagram.com/p/SHORTCODE/",
    ],
    formatTable: [
      { format: "Reels Video (MP4)", quality: "Native HD (720p – 1080p)", audio: "Included (AAC)", notes: "Clean vertical 9:16 MP4 without UI buttons or captions" },
      { format: "Reels Cover (JPG)", quality: "Original JPG", audio: "None (Image)", notes: "Poster thumbnail frame exposed for the Reel" },
    ],
    extraSections: [
      {
        heading: "Preserving clean 9:16 vertical framing without UI clutter",
        paragraphs: [
          "Screen-recording a Reel overlays account handles, heart icons, and scrolled caption text right on top of the footage. Pulling the native MP4 stream directly gives creators clean edge-to-edge video suitable for portfolio case studies or personal archive folders.",
          "If the video was published on /reels/ instead of /reel/, VidoMate automatically recognizes both URL forms cleanly.",
        ],
      },
      {
        heading: "Saving audio & collaborations responsibly",
        paragraphs: [
          "Want to reuse a trending sound inside Instagram? Tap the audio bar at the bottom of the Reel inside the app and hit Save audio—that keeps creator credit intact and avoids external licensing headaches.",
          "For your own published Reels, you can also download drafts or original camera-roll renders inside Instagram before adding licensed in-app music.",
        ],
      },
    ],
    noun: "Instagram Reel",
    where: "Open the public Reel in Instagram, tap the Share paper-plane icon, and tap Copy link.",
    supports: [
      "Both /reel/ and /reels/ public vertical video URLs",
      "Full native 9:16 MP4 with original AAC audio",
      "Downloadable JPG Reel cover frame",
      "Mobile Safari, Chrome Android, Windows & macOS browsers",
    ],
    tips: [
      "Check that the creator's profile is public—private Reels cannot be fetched.",
      "Use iOS Files → Downloads → Share → Save Video to move Reels straight into your iPhone Photos app.",
      "Tap 'Save audio' inside Instagram when remixing trending sounds.",
      "Keep Reels captions and creator handles credited whenever sharing permitted study clips.",
    ],
    limits: [
      "Private, age-restricted, and Close Friends Reels are blocked.",
      "Stories (/stories/) and audio catalog pages (/reels/audio/) are unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Reel says login required or rate limited",
        fix: "Verify the Reel opens in a logged-out private browser tab. Instagram occasionally throttles cloud IP guest requests briefly.",
      },
      {
        issue: "Copied /reels/audio/ link gives an invalid URL error",
        fix: "Paste a specific Reel post URL (/reel/SHORTCODE), not a music catalog page.",
      },
    ],
    permissionsNote: "Save only your own Reels or Reels where you hold permission from the creator.",
    faqs: [
      {
        q: "Does VidoMate download Instagram Reels with sound?",
        a: "Yes. Public Reels include the native AAC audio track muxed directly inside the MP4 file.",
      },
      {
        q: "Does VidoMate add a watermark to downloaded Reels?",
        a: "No. VidoMate never stamps logos or watermarks onto downloaded Instagram Reels.",
      },
      {
        q: "What resolution are downloaded Instagram Reels?",
        a: "VidoMate returns the exact native resolution exposed by Instagram (typically 720p or 1080p vertical MP4).",
      },
      {
        q: "Can I download Reels from private Instagram accounts?",
        a: "No. Private profiles are protected and inaccessible without account login.",
      },
      {
        q: "How do I save an Instagram Reel to iPhone Camera Roll?",
        a: "Download the MP4 in Safari, tap the downloads icon → open Files → Downloads → tap the video → Share → Save Video.",
      },
    ],
    related: ["video-downloader", "photo-downloader", "carousel-downloader", "igtv-downloader"],
  },
  {
    platform: "instagram",
    slug: "photo-downloader",
    name: "Instagram Photo Downloader",
    seoTitle: "Instagram Photo Downloader – Original JPG",
    description:
      "Save public Instagram photos in crisp original JPG resolution directly from /p/ post URLs—no blurry screenshots or login required.",
    h1: "Instagram Photo Downloader",
    lead: "Download full-resolution public Instagram photos as crisp JPG files without cropping or screenshots.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Saving clean original JPG photos from Instagram posts",
      formats: "Supported Instagram photo post link formats",
      howTo: "Save an Instagram photo in 3 steps",
      matrix: "Instagram photo formats & resolution",
      capabilities: "Direct JPG image retrieval vs screenshots",
      tips: "Tips for clean Instagram photography backups",
      limits: "Public post & carousel lead-image limits",
      troubleshooting: "Troubleshooting Instagram photo downloads",
      permissions: "Photography copyright & proper attribution",
    },
    about: [
      "Instagram prevents simple right-click 'Save Image As' inside browsers and apps, nudging users toward low-resolution phone screenshots that pick up screen notches, battery bars, and downscaled pixel grids.",
      "Paste any public instagram.com/p/SHORTCODE photo post into VidoMate. Our server resolves the exposed high-resolution CDN image URL directly and streams a clean JPG file ready for wallpaper sets, personal archives, or creator backups.",
      "No Instagram credentials are requested, and short-lived download tokens auto-expire after 15 minutes so nothing lingers on our servers.",
    ],
    urlFormats: [
      "https://www.instagram.com/p/SHORTCODE/",
    ],
    formatTable: [
      { format: "Photo (JPG)", quality: "Original Post Resolution", audio: "None (Image)", notes: "Clean untouched JPG without mobile UI borders" },
    ],
    extraSections: [
      {
        heading: "Why direct JPG extraction beats phone screenshots",
        paragraphs: [
          "Taking a screenshot of an Instagram feed post shrinks a 1080px wide upload onto your display DPI, bakes compression artifacts into sharp typography, and requires manual cropping afterward.",
          "Fetching the native CDN image yields the clean full-width JPG exactly as Instagram compressed it upon upload.",
        ],
      },
      {
        heading: "What happens with multi-photo carousel posts",
        paragraphs: [
          "Without authenticated API tokens, Instagram's public page metadata reliably exposes the first lead image of a multi-slide post. VidoMate serves that genuine high-res lead JPG honestly instead of failing unpredictably.",
          "For full multi-photo archives of your own Instagram profile, use Meta Accounts Center → Download Your Information.",
        ],
      },
    ],
    noun: "Instagram photo",
    where: "Open the public photo post on Instagram, tap Share → Copy link.",
    supports: [
      "Single public /p/ photo posts on Instagram",
      "Original full-width CDN JPG quality",
      "Works on iPhone Safari, Android Chrome & desktop",
      "Zero Instagram login or browser extensions needed",
    ],
    tips: [
      "Wait a second on iPhone Safari for 'Download' prompt, then tap 'Save Image' inside Files if needed.",
      "Always verify the post isn't from a private profile before pasting.",
      "Use native Instagram Collections (Bookmark icon) to organize inspirational photos privately in-app.",
      "Credit photographers clearly whenever sharing licensed or approved images.",
    ],
    limits: [
      "Private profiles and deleted posts cannot be accessed.",
      "Multi-image carousels return the lead public JPG cleanly; full multi-slide export requires official archive download.",
      "Profile pictures (/username/) and Stories (/stories/) are unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Photo URL shows access blocked or login required",
        fix: "Confirm the account is public by opening the URL in a logged-out private window; occasional guest rate limits clear after a short pause.",
      },
      {
        issue: "Carousel post only returns the first photo",
        fix: "Public unauthenticated responses expose the lead post slide reliably. Use Meta Accounts Center for full multi-slide personal exports.",
      },
    ],
    permissionsNote: "Photographers hold copyright over their Instagram photos—download only your own photos or images you have permission to save.",
    faqs: [
      {
        q: "Are Instagram photos saved as JPG or WebP?",
        a: "VidoMate delivers clean native JPG images directly from public post metadata.",
      },
      {
        q: "Is quality better than taking a phone screenshot?",
        a: "Yes. You get the full uploaded JPG resolution with zero UI borders or screen-scaling artifacts.",
      },
      {
        q: "Can I download photos from private Instagram profiles?",
        a: "No. Private posts require logged-in follower permissions and are never bypassed.",
      },
      {
        q: "Why does a multi-photo post return one image?",
        a: "Instagram exposes the primary lead slide cleanly to unauthenticated requests without login.",
      },
      {
        q: "Does VidoMate support Instagram profile picture downloads?",
        a: "No. Profile pages without a /p/ or /reel/ post path are unsupported.",
      },
    ],
    related: ["carousel-downloader", "video-downloader", "reels-downloader", "igtv-downloader"],
  },
  {
    platform: "instagram",
    slug: "carousel-downloader",
    name: "Instagram Carousel Downloader",
    seoTitle: "Instagram Carousel Downloader – Lead Slide",
    description:
      "Inspect public Instagram carousel /p/ posts and save the exposed lead HD photo JPG or MP4 video cleanly without account login.",
    h1: "Instagram Carousel Downloader",
    lead: "Save the exposed lead photo or video slide from public Instagram carousel posts cleanly.",
    updatedAt: "2026-11-27",
    headings: {
      about: "How Instagram multi-slide carousel posts work publicly",
      formats: "Supported Instagram carousel /p/ URLs",
      howTo: "Inspect an Instagram carousel post cleanly",
      matrix: "Carousel slide output exposed without login",
      capabilities: "Honest carousel handling & metadata inspection",
      tips: "Saving multi-slide carousels & own backups",
      limits: "Unauthenticated single-slide carousel limitation",
      troubleshooting: "Solving carousel & Instagram post errors",
      permissions: "Creator slide deck rights & permissions",
    },
    about: [
      "Instagram carousel posts pack up to 20 swipeable photos or clips under one /p/SHORTCODE URL—popular for design breakdowns, infographics, and photo dumps. Because full multi-slide GraphQL pagination is locked behind logged-in session cookies on Instagram's servers, tools vary widely in what works reliably.",
      "VidoMate takes a strictly honest approach: paste any public Instagram carousel /p/ link and our server extracts the exposed primary lead media asset—delivering an HD MP4 video if the cover slide is a video or a crisp JPG photo if the cover slide is an image.",
      "Rather than faking broken ZIP archives or asking for your Instagram password (which risks account suspension), VidoMate states clearly that unauthenticated checks expose the lead slide, while pointing creators to Meta Accounts Center for full personal post exports.",
    ],
    urlFormats: [
      "https://www.instagram.com/p/SHORTCODE/",
    ],
    formatTable: [
      { format: "Lead Slide MP4 or JPG", quality: "Original Post HD", audio: "Included if MP4", notes: "Unauthenticated public response returns primary lead slide cleanly" },
    ],
    extraSections: [
      {
        heading: "Why we never ask for your Instagram cookies or password",
        paragraphs: [
          "Some sites scrape hidden multi-slide carousel frames by prompting visitors to log into Instagram or paste browser session cookies. Sharing session cookies violates Instagram terms and can trigger security locks on personal accounts.",
          "VidoMate keeps lookups 100% cookie-free for visitors, retrieving only what Instagram exposes openly on public /p/ pages.",
        ],
      },
      {
        heading: "Exporting all slides from your own Instagram posts",
        paragraphs: [
          "Need every slide from a carousel you published months ago? Open Instagram Settings → Accounts Center → Your information and permissions → Download your information to pull your original high-res files cleanly.",
          "For quick access to a public cover video or lead graphic, VidoMate resolves the /p/ URL immediately.",
        ],
      },
    ],
    noun: "Instagram carousel",
    where: "Open the public carousel post on Instagram and tap Share → Copy link.",
    supports: [
      "Public /p/SHORTCODE carousel posts",
      "Extracts exposed lead HD MP4 video or JPG photo",
      "100% cookie-free—never prompts for your Instagram password",
    ],
    tips: [
      "Bookmark multi-slide infographics inside Instagram Collections for offline browsing inside the app.",
      "Use Meta Accounts Center to back up full carousels you created yourself.",
      "Strip nothing manually from Share URLs—?igsh= query parameters clean automatically.",
    ],
    limits: [
      "Unauthenticated fetches expose the primary lead slide rather than all 2–20 slides.",
      "Private accounts and login-gated posts cannot be read.",
    ],
    troubleshooting: [
      {
        issue: "Only the first slide downloads from a 10-slide carousel",
        fix: "Instagram locks full child-slide arrays behind authenticated user sessions; VidoMate stays cookie-free and exposes the lead slide honestly.",
      },
      {
        issue: "Post reports temporary access limit",
        fix: "Wait a moment and retry—Instagram rotates guest rate limits periodically.",
      },
    ],
    permissionsNote: "Save only your own posts or slides you hold creator permission to reuse.",
    faqs: [
      {
        q: "Does VidoMate download all 10 slides of an Instagram carousel?",
        a: "No—without logged-in session cookies, Instagram exposes the primary lead slide publicly. VidoMate extracts that lead MP4 or JPG honestly without asking for your login.",
      },
      {
        q: "Is it safe to paste Instagram carousel links here?",
        a: "Yes. VidoMate never asks for your Instagram credentials and tokens expire in 15 minutes.",
      },
      {
        q: "Can I get my own multi-slide carousels in full?",
        a: "Yes, via Meta Accounts Center → Download your information inside your Instagram settings.",
      },
      {
        q: "Does the lead slide keep HD resolution?",
        a: "Yes—original CDN JPG or MP4 resolution is preserved.",
      },
      {
        q: "Are private carousel posts supported?",
        a: "No. Only public posts can be inspected.",
      },
    ],
    related: ["photo-downloader", "video-downloader", "reels-downloader", "igtv-downloader"],
  },
  {
    platform: "instagram",
    slug: "igtv-downloader",
    name: "Instagram IGTV Downloader",
    seoTitle: "Instagram IGTV Downloader – Long Video MP4",
    description:
      "Download legacy public Instagram /tv/ (IGTV) long-form videos in native HD MP4 with synchronized audio directly without login.",
    h1: "Instagram IGTV Downloader",
    lead: "Save legacy public Instagram IGTV (/tv/) long-form videos as standard MP4 files with sound.",
    updatedAt: "2026-11-27",
    headings: {
      about: "Downloading legacy Instagram /tv/ long-form videos",
      formats: "Supported Instagram /tv/ URL patterns",
      howTo: "Save an IGTV video in 3 quick steps",
      matrix: "IGTV MP4 & cover thumbnail formats",
      capabilities: "Legacy IGTV compatibility & MP4 preservation",
      tips: "Saving longer Instagram videos cleanly",
      limits: "File size, privacy & guest access limits",
      troubleshooting: "Fixing IGTV /tv/ link errors",
      permissions: "Long-form creator video rights",
    },
    about: [
      "Although Instagram folded standalone IGTV branding into standard Instagram Video and Reels, millions of interviews, podcasts, comedy sketches, and tutorials remain live under legacy instagram.com/tv/SHORTCODE URLs.",
      "VidoMate natively accepts both /tv/ and modern /p/ paths, resolving the exposed H.264 MP4 stream with synchronized AAC audio alongside a downloadable JPG cover image—up to our 250 MB single-file transfer safety cap.",
      "Because /tv/ episodes often run 10 to 30 minutes, direct MP4 streaming lets creators archive old long-form episodes reliably before reorganizing channel highlights.",
    ],
    urlFormats: [
      "https://www.instagram.com/tv/SHORTCODE/",
      "https://www.instagram.com/p/SHORTCODE/",
    ],
    formatTable: [
      { format: "IGTV Video (MP4)", quality: "Native HD MP4", audio: "Included (AAC)", notes: "Supports legacy /tv/ and migrated /p/ long-form posts" },
      { format: "Cover Artwork (JPG)", quality: "Original JPG", audio: "None (Image)", notes: "Cover thumbnail poster for the long-form post" },
    ],
    extraSections: [
      {
        heading: "Migrating legacy IGTV uploads into modern video archives",
        paragraphs: [
          "Creators who published multi-minute tutorials during the IGTV era often discover those source files are missing from newer phones. Pasting your public /tv/ post link checks the CDN stream directly without altering original audio sync.",
          "Very long hour-long IGTV streams may exceed our 250 MB streaming ceiling—in that case, Meta Accounts Center's personal data export delivers the complete raw archive.",
        ],
      },
      {
        heading: "Compatible playback across desktop and mobile editors",
        paragraphs: [
          "Downloaded /tv/ MP4 files use standard H.264 video and AAC audio, allowing instant import into Premiere Pro, Final Cut Pro, DaVinci Resolve, or CapCut for re-editing into modern 9:16 Reels.",
        ],
      },
    ],
    noun: "IGTV video",
    where: "Open the public IGTV video on Instagram, tap Share, and choose Copy link.",
    supports: [
      "Legacy /tv/SHORTCODE and migrated /p/ long-form Instagram videos",
      "Original MP4 stream with AAC audio up to 250 MB",
      "Downloadable JPG poster thumbnail",
    ],
    tips: [
      "Paste legacy /tv/ URLs as-is—no need to rename them to /p/.",
      "Use Wi-Fi when saving multi-minute IGTV episodes over 50 MB.",
      "Very long recordings above 250 MB are best retrieved via Meta Accounts Center archive export.",
    ],
    limits: [
      "Private accounts and deleted /tv/ videos are inaccessible.",
      "250 MB safety cap applies per server transfer.",
    ],
    troubleshooting: [
      {
        issue: "Legacy /tv/ link fails to fetch",
        fix: "Confirm the video still plays in an incognito browser tab—creators occasionally archive or delete older IGTV posts.",
      },
      {
        issue: "Large 45-minute IGTV hits transfer limit",
        fix: "Exports above 250 MB exceed proxy limits; export your own uploads via Meta Accounts Center.",
      },
    ],
    permissionsNote: "Save only your own IGTV uploads or videos with creator authorization.",
    faqs: [
      {
        q: "Do legacy /tv/ Instagram links still work in VidoMate?",
        a: "Yes. VidoMate parses instagram.com/tv/SHORTCODE URLs directly.",
      },
      {
        q: "Is audio preserved in downloaded IGTV MP4s?",
        a: "Yes. AAC audio stays synced inside the native MP4 container.",
      },
      {
        q: "What is the maximum file size for IGTV downloads?",
        a: "Single-file transfers are capped at 250 MB.",
      },
      {
        q: "Can I download private IGTV videos?",
        a: "No. Private profiles require follower access and are never bypassed.",
      },
      {
        q: "Can I re-edit downloaded IGTV clips?",
        a: "For your own channel archives, the standard H.264 MP4 imports cleanly into any editor.",
      },
    ],
    related: ["video-downloader", "reels-downloader", "photo-downloader", "carousel-downloader"],
  },
  {
    platform: "instagram",
    slug: "story-downloader",
    name: "Instagram Story Downloader",
    seoTitle: "Instagram Story Downloader – Info & Backup",
    description:
      "Learn why public unauthenticated tools cannot fetch Instagram Stories and how to back up your own Stories natively in-app.",
    h1: "Instagram Story Downloader",
    lead: "Instagram Stories require authenticated login sessions—save your own Stories directly in Instagram Archive.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "Instagram Stories (/stories/) are explicitly rejected by lib/platforms/instagram.ts as requiring user authentication.",
    headings: {
      about: "Why Instagram Stories cannot be saved without login",
      formats: "What Instagram links work vs Stories",
      howTo: "Save your own Instagram Stories officially",
      matrix: "Instagram Story vs public post support",
      capabilities: "Honest Story authentication transparency",
      tips: "Using Instagram Story Archive & Highlights",
      limits: "Story login & 24-hour expiration limits",
      troubleshooting: "When a link is rejected as a Story",
      permissions: "Protecting ephemeral Story privacy",
    },
    about: [
      "Instagram restricts /stories/USERNAME/ links behind active logged-in account sessions and viewer tracking—making unauthenticated Story scraping unreliable and contrary to user privacy expectations.",
      "VidoMate refuses to ask for your Instagram password or cookies. If you paste an Instagram Story URL into VidoMate, our detector explains clearly why Stories are unsupported and guides you toward public /p/ or /reel/ posts instead.",
      "To recover your own 24-hour Stories, open your Instagram profile → Menu (☰) → Archive → Stories Archive and tap More → Save Video/Photo.",
    ],
    urlFormats: [
      "https://www.instagram.com/p/SHORTCODE/ (Supported)",
      "https://www.instagram.com/reel/SHORTCODE/ (Supported)",
    ],
    formatTable: [
      { format: "Instagram Stories", quality: "Unsupported (Login Wall)", audio: "N/A", notes: "Rejected cleanly; use Instagram Archive for own Stories" },
      { format: "Public Posts & Reels", quality: "Native HD MP4 / JPG", audio: "Included", notes: "Fully supported via /p/ and /reel/ links" },
    ],
    extraSections: [
      {
        heading: "How to turn on automatic Story Archive inside Instagram",
        paragraphs: [
          "Open Instagram Settings → Archiving and downloading and toggle Save story to archive ON so every Story you publish stays backed up privately inside your account forever.",
        ],
      },
    ],
    noun: "Instagram Story",
    where: "Stories require login; use Instagram Archive for your own Stories or paste a public /p/ or /reel/ URL instead.",
    supports: [
      "Public Instagram /p/ posts and /reel/ videos (alternative)",
      "Clear explanation when a /stories/ URL is submitted",
    ],
    tips: [
      "Turn on 'Save story to archive' in Instagram settings to keep your own Stories backed up automatically.",
      "If a creator saved a Story clip as a Reel or feed post, paste that public /reel/ or /p/ link instead.",
    ],
    limits: [
      "Instagram Stories (/stories/...) are unsupported without authentication.",
      "Close Friends Stories are strictly private.",
    ],
    troubleshooting: [
      {
        issue: "Pasted URL rejected as an Instagram Story",
        fix: "VidoMate only fetches public /p/, /reel/, or /tv/ posts. Save your own Stories directly from your Instagram Archive.",
      },
    ],
    permissionsNote: "Respect ephemeral Story privacy and never upload Instagram credentials to third-party sites.",
    faqs: [
      {
        q: "Why can't VidoMate download Instagram Stories?",
        a: "Instagram requires an active logged-in session to view Stories, and VidoMate never asks for your password or cookies.",
      },
      {
        q: "How can I save my own published Instagram Story?",
        a: "Open your Story → tap More (⋯) → Save → Save video/photo, or check Profile → Menu → Archive.",
      },
      {
        q: "What Instagram links does VidoMate support?",
        a: "Public /p/ photo or video posts, /reel/ vertical videos, and /tv/ IGTV posts.",
      },
      {
        q: "Should I log into third-party sites to download Stories?",
        a: "No—entering Instagram credentials on third-party sites risks account locks or hijacking.",
      },
      {
        q: "Do Story Highlights work?",
        a: "No—Story Highlights use the same /stories/highlights/ endpoint and require login.",
      },
    ],
    related: ["reels-downloader", "video-downloader", "photo-downloader"],
  },
  {
    platform: "instagram",
    slug: "story-viewer",
    name: "Instagram Story Viewer",
    seoTitle: "Instagram Story Viewer – Official Guide",
    description:
      "Understand Instagram Story authentication limits and official Story Archive options—VidoMate does not support anonymous Story viewing.",
    h1: "Instagram Story Viewer",
    lead: "Instagram Stories enforce logged-in viewer rules; learn official Story Archive and public post alternatives.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "Anonymous Instagram Story viewing requires account sessions and is unsupported by lib/platforms/instagram.ts.",
    headings: {
      about: "Why anonymous Story viewers fail or ask for logins",
      formats: "Supported public Instagram post paths",
      howTo: "Check your own Story history inside Instagram",
      matrix: "Instagram Story vs public feed support",
      capabilities: "Transparent login & privacy boundaries",
      tips: "Official Story Archive tips",
      limits: "Story session & privacy limits",
      troubleshooting: "Why /stories/ links are declined",
      permissions: "Respecting Story creator privacy",
    },
    about: [
      "Instagram intentionally limits Stories (/stories/) to authenticated accounts so creators can see who viewed temporary 24-hour updates. Tools promising anonymous Story viewing typically scrape via pools of compromised accounts or prompt users for logins.",
      "VidoMate keeps things safe and honest: our Instagram integration supports public /p/, /reel/, and /tv/ posts only and explicitly declines /stories/ URLs.",
    ],
    urlFormats: [
      "https://www.instagram.com/p/SHORTCODE/ (Supported)",
      "https://www.instagram.com/reel/SHORTCODE/ (Supported)",
    ],
    formatTable: [
      { format: "Instagram Stories", quality: "Unsupported", audio: "N/A", notes: "Login required by Instagram; declined cleanly" },
      { format: "Public Posts & Reels", quality: "HD MP4 / JPG", audio: "Included", notes: "Fully supported via /p/ and /reel/" },
    ],
    extraSections: [
      {
        heading: "Checking public Reels & feed posts without logging in",
        paragraphs: [
          "If a creator shared a video as a public Reel instead of an ephemeral Story, paste its /reel/ URL into our Instagram Reels Downloader to view metadata and save permitted MP4 video.",
        ],
      },
    ],
    noun: "Instagram post",
    where: "Use public /p/ or /reel/ post links instead of /stories/ links.",
    supports: [
      "Honest authentication policy with zero cookie harvesting",
      "Full support for public /p/ and /reel/ posts",
    ],
    tips: [
      "Use Instagram Archive inside your own account to review Stories you shared.",
      "Ask creators for a public Reel or link if you want to reference their tutorial later.",
    ],
    limits: [
      "Story viewing (/stories/) is unsupported without login.",
    ],
    troubleshooting: [
      {
        issue: "Submitted Story URL returns unsupported error",
        fix: "Instagram requires login for Stories. Paste a public /p/, /reel/, or /tv/ post URL instead.",
      },
    ],
    permissionsNote: "Respect creator Story visibility and never share your Instagram login externally.",
    faqs: [
      {
        q: "Does VidoMate offer an anonymous Instagram Story viewer?",
        a: "No. VidoMate never scrapes Stories behind login walls and only supports public /p/, /reel/, and /tv/ links.",
      },
      {
        q: "What can I download on Instagram with VidoMate?",
        a: "Public Instagram videos, Reels, photos, and legacy IGTV posts.",
      },
      {
        q: "How do I archive my own Stories?",
        a: "Enable 'Save story to archive' in Instagram settings.",
      },
      {
        q: "Does VidoMate ever store my Instagram username?",
        a: "No—VidoMate does not log in or collect Instagram account credentials.",
      },
    ],
    related: ["reels-downloader", "video-downloader", "photo-downloader"],
  },
  {
    platform: "instagram",
    slug: "profile-media-downloader",
    name: "Instagram Profile Media Downloader",
    seoTitle: "Instagram Profile Downloader – Info",
    description:
      "Learn why whole-profile scraping is unsupported and how to export your own Instagram archive or inspect individual posts.",
    h1: "Instagram Profile Media Downloader",
    lead: "Bulk profile scraping is unsupported; paste a single /p/ or /reel/ post link or export your own Meta archive.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "Profile URLs without a post shortcode are rejected by lib/platforms/instagram.ts.",
    headings: {
      about: "Single-post inspection vs whole-profile scraping",
      formats: "Accepted single Instagram post links",
      howTo: "Export your own profile archive officially",
      matrix: "Single post vs bulk profile support",
      capabilities: "Official Meta export & single-post tools",
      tips: "Backing up an entire profile properly",
      limits: "Why profile handles aren't scraped in bulk",
      troubleshooting: "Fixing profile URL errors",
      permissions: "Respecting creator catalogs",
    },
    about: [
      "Pasting an Instagram profile handle (instagram.com/username/) asks a server to crawl dozens or thousands of posts at once—which Instagram blocks immediately without login tokens and violates reasonable server rate limits.",
      "VidoMate validates single post shortcodes (/p/, /reel/, /tv/) rather than crawling user profiles. To archive your entire own Instagram history, Meta Accounts Center includes a built-in full ZIP download.",
    ],
    urlFormats: [
      "https://www.instagram.com/p/SHORTCODE/ (Supported)",
      "https://www.instagram.com/reel/SHORTCODE/ (Supported)",
    ],
    formatTable: [
      { format: "Profile Crawling", quality: "Unsupported", audio: "N/A", notes: "Use Meta Accounts Center for full account backups" },
      { format: "Single Post / Reel", quality: "HD MP4 / JPG", audio: "Included", notes: "Supported cleanly via individual post links" },
    ],
    extraSections: [
      {
        heading: "Steps to download all of your own Instagram media",
        paragraphs: [
          "Inside Instagram, go to Settings → Accounts Center → Your information and permissions → Download your information to request a complete archive of all your photos, Reels, and captions.",
        ],
      },
    ],
    noun: "Instagram post",
    where: "Open a single post or Reel on Instagram and tap Share → Copy link.",
    supports: [
      "Individual public /p/, /reel/, and /tv/ post downloads",
      "Guidance to Meta Accounts Center full personal export",
    ],
    tips: [
      "Open the exact post or Reel you want before tapping Copy link.",
    ],
    limits: [
      "Profile handles (/username/) and bulk grid scraping are unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Profile URL rejected by VidoMate",
        fix: "Copy the specific post or Reel link (/p/... or /reel/...) rather than the profile homepage.",
      },
    ],
    permissionsNote: "Only back up your own Instagram archive or save individual authorized posts.",
    faqs: [
      {
        q: "Can I download every post on an Instagram profile at once?",
        a: "No. VidoMate processes one public /p/, /reel/, or /tv/ post URL at a time.",
      },
      {
        q: "How do I back up all my own Instagram photos and Reels?",
        a: "Use Meta Accounts Center → Download your information inside your Instagram account settings.",
      },
      {
        q: "Why did VidoMate reject instagram.com/username?",
        a: "Our adapter requires a specific post shortcode (/p/, /reel/, or /tv/) and does not crawl profile pages.",
      },
      {
        q: "Is bulk scraping safe?",
        a: "No—automated profile scrapers trigger Instagram IP blocks and account suspensions.",
      },
    ],
    related: ["video-downloader", "reels-downloader", "photo-downloader"],
  },
  {
    platform: "instagram",
    slug: "profile-picture",
    name: "Instagram Profile Picture Downloader",
    seoTitle: "Instagram Profile Picture – Info & Limits",
    description:
      "Instagram profile DP links without a post shortcode are unsupported; save individual public /p/ photos or manage your avatar via Meta.",
    h1: "Instagram Profile Picture Downloader",
    lead: "Profile avatar scraping is unsupported without post shortcodes—use /p/ photo posts instead.",
    updatedAt: "2026-11-27",
    noindex: true,
    noindexReason: "Profile picture /DP extraction is not supported by lib/platforms/instagram.ts.",
    headings: {
      about: "Why Instagram profile URLs are declined",
      formats: "Supported Instagram /p/ photo links",
      howTo: "Save a public Instagram photo post",
      matrix: "Profile DP vs /p/ post photo support",
      capabilities: "Supported Instagram photo tools",
      tips: "Recovering your own profile avatar",
      limits: "Profile DP endpoint restrictions",
      troubleshooting: "Handling rejected profile links",
      permissions: "Personal avatar privacy",
    },
    about: [
      "Instagram restricts profile-level metadata endpoints behind authenticated sessions, so VidoMate's Instagram adapter only accepts individual public /p/, /reel/, and /tv/ post shortcodes and declines profile URLs.",
      "If you uploaded your profile avatar as a regular /p/ photo post or still have it in Meta Accounts Center's personal data export, use that route cleanly.",
    ],
    urlFormats: [
      "https://www.instagram.com/p/SHORTCODE/ (Supported)",
    ],
    formatTable: [
      { format: "Profile Picture URL", quality: "Unsupported", audio: "N/A", notes: "Adapter supports post shortcodes only" },
      { format: "Feed Photo (/p/)", quality: "Original JPG", audio: "None", notes: "Supported cleanly for public photo posts" },
    ],
    extraSections: [
      {
        heading: "Saving public /p/ photos instead",
        paragraphs: [
          "To save a public Instagram photo post in original JPG resolution, paste its /p/SHORTCODE URL into our Instagram Photo Downloader.",
        ],
      },
    ],
    noun: "Instagram photo post",
    where: "Open a public /p/ photo post and copy its Share link.",
    supports: [
      "Public /p/ photo post downloads in native JPG",
    ],
    tips: [
      "Keep master copies of your own profile photos in cloud drive or Meta Accounts Center archive.",
    ],
    limits: [
      "Profile picture (DP) extraction from /username/ links is unsupported.",
    ],
    troubleshooting: [
      {
        issue: "Profile link shows unsupported path error",
        fix: "VidoMate requires a /p/, /reel/, or /tv/ post shortcode rather than a user profile URL.",
      },
    ],
    permissionsNote: "Respect personal profile privacy and use official account exports for your own avatar backups.",
    faqs: [
      {
        q: "Can VidoMate download Instagram profile pictures (DP)?",
        a: "No. Our Instagram adapter only inspects individual /p/, /reel/, and /tv/ post URLs.",
      },
      {
        q: "Can I download regular public Instagram photos?",
        a: "Yes—use our Instagram Photo Downloader with any public /p/ post URL.",
      },
      {
        q: "How can I download my own old Instagram profile photos?",
        a: "Request your personal archive inside Meta Accounts Center → Download your information.",
      },
      {
        q: "Does VidoMate require Instagram login?",
        a: "Never.",
      },
    ],
    related: ["photo-downloader", "video-downloader", "reels-downloader"],
  },
];
