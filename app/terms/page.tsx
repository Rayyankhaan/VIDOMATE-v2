import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service – Usage Rules",
  description:
    "Read VidoMate's Terms of Service covering permitted public media downloads, copyright compliance, upstream platform rules, and liability limits.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PageShell title="Terms of Service" intro={`Last updated: ${SITE.updatedAt}`} crumbs={[{ name: "Home", href: "/" }, { name: "Terms of Service", href: "/terms" }]}>
      <p>By accessing or using VidoMate, you agree to these Terms of Service. If you do not agree, do not use the service.</p>

      <h2>1. Scope of service</h2>
      <p>
        VidoMate is a web utility that inspects public media links from supported platforms, displays verified metadata, and prepares compatible media files when publicly exposed and legally permitted. Service availability depends on upstream platforms and network conditions outside our control.
      </p>

      <h2>2. Acceptable and lawful use</h2>
      <ul>
        <li>Only inspect or save media that you own, have explicit permission from the rights holder to download, or that carries an open license permitting saving.</li>
        <li>Comply with the terms of service of each source platform and all applicable copyright, trademark, and privacy laws.</li>
        <li>Do not attempt to use VidoMate to bypass DRM, paywalls, age gates, private accounts, or login-protected content.</li>
        <li>Do not automate bulk scraping, circumvent rate limits, or probe internal infrastructure.</li>
      </ul>

      <h2>3. Copyright &amp; DMCA takedown requests</h2>
      <p>
        VidoMate does not permanently host or archive third-party media; temporary processing buffers expire automatically after 15 minutes. If you are a copyright owner or authorized agent and wish to report a concern, review our{" "}
        <Link href="/dmca">DMCA &amp; Copyright Policy</Link> or contact us via the <Link href="/contact">Contact page</Link>
        {SITE.dmcaEmail ? (
          <>
            {" "}
            or email <a href={`mailto:${SITE.dmcaEmail}`}>{SITE.dmcaEmail}</a>
          </>
        ) : null}{" "}
        with the relevant link and proof of authorization.
      </p>

      <h2>4. Third-party trademarks</h2>
      <p>
        VidoMate is an independent tool and is not affiliated with, sponsored by, or endorsed by YouTube, Google, Instagram, Facebook, Meta, TikTok, Pinterest, Reddit, Threads, or Dailymotion. All trademarks belong to their respective owners.
      </p>

      <h2>5. Disclaimers &amp; limitation of liability</h2>
      <p>
        VidoMate is provided &ldquo;as is&rdquo; without warranties of uninterrupted availability or completeness. To the maximum extent permitted by law, VidoMate is not liable for damages arising from use of the service or from third-party content. Nothing on this site constitutes legal advice.
      </p>

      <h2>6. Privacy &amp; updates</h2>
      <p>
        Your use of VidoMate is also governed by our <Link href="/privacy">Privacy Policy</Link>. We may update these terms at any time by revising the date at the top of this page.
      </p>
    </PageShell>
  );
}
