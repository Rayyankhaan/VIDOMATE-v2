import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { ENTITY_DESCRIPTION, SITE, STATIC_PAGE_DATES } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About VidoMate – Architecture & Privacy",
  description:
    "Learn how VidoMate verifies public video links, packages real resolutions with FFmpeg, and enforces strict DRM, privacy, and copyright rules.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell
      title="About VidoMate"
      intro={`Maintained by ${SITE.author} · Updated ${STATIC_PAGE_DATES.about}`}
      crumbs={[
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
      ]}
    >
      <h2>Who maintains VidoMate</h2>
      <p>{ENTITY_DESCRIPTION}</p>
      <p>
        Built and maintained by the <strong>{SITE.author}</strong>, VidoMate focuses on technical accuracy, transparent
        media stream detection, and zero-bloat web performance across mobile and desktop browsers.
      </p>

      <h2>How VidoMate processes public links</h2>
      <p>
        When you submit a public URL from YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads, or
        Dailymotion, VidoMate validates the host against a strict domain allowlist and verifies public IP DNS resolution
        to block SSRF abuse. Our server-side adapters then inspect verified metadata and genuinely available stream
        containers, invoking FFmpeg only when HLS playlists or separated DASH audio/video tracks need lossless
        faststart MP4 muxing.
      </p>

      <h2>Strict technical &amp; legal boundaries</h2>
      <p>
        VidoMate never bypasses DRM, private accounts, paywalls, or authentication walls, and never fabricates
        unavailable resolutions or upscales low-resolution video. When a platform restricts unauthenticated requests or
        exposes metadata without direct media streams, VidoMate reports that status transparently and links to official
        creator or offline options.
      </p>

      <h2>Security &amp; data minimization</h2>
      <ul>
        <li>Domain allowlist validation and public-IP DNS checks on every request and redirect hop.</li>
        <li>250 MB processing cap and 15-minute automatic expiry for temporary download tokens and buffers.</li>
        <li>Zero permanent storage of submitted URLs or downloaded files on VidoMate servers.</li>
      </ul>

      <h2>Contact &amp; policies</h2>
      <p>
        Have feedback, integration questions, or a copyright concern? Visit our{" "}
        <Link href="/contact">Contact page</Link>
        {SITE.contactEmail ? (
          <>
            {" "}
            or email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          </>
        ) : null}
        , submit a takedown via our <Link href="/dmca">DMCA &amp; Copyright Policy</Link>, or review our{" "}
        <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>.
      </p>
    </PageShell>
  );
}
