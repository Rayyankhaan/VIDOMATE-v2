import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy – Cookies & Consent",
  description:
    "Learn what VidoMate processes when checking links, how 15-minute tokens expire, and how analytics and GDPR, CCPA, and DPDP consent settings work.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell title="Privacy Policy" intro={`Last updated: ${SITE.updatedAt}`} crumbs={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy" }]}>
      <p>
        This Privacy Policy explains how VidoMate collects, processes, and protects information when you use{" "}
        <a href={SITE.url}>{SITE.url}</a>. We design VidoMate to collect as little data as possible.
      </p>

      <h2>1. Links and media you process</h2>
      <p>
        When you submit a URL, our server validates the domain and public IP address to prevent abuse, then queries the target platform for public metadata and compatible media streams. Submitted links are used only to fulfill that request and are not saved to permanent user histories.
      </p>
      <p>
        Temporary download tokens and FFmpeg-packaged media buffers in server memory or <code>/tmp</code> expire automatically after 15 minutes (up to a 250 MB safety cap per file). Because upstream platforms receive the lookup request, their respective privacy policies apply to their servers.
      </p>

      <h2>2. Server logs and rate limiting</h2>
      <p>
        Application logs record only coarse diagnostic metrics (platform name, status code, and processing duration) without storing raw user URLs or full IP addresses. Abuse-prevention rate limiting uses a salted SHA-256 hash of the request IP held temporarily in memory or Redis.
      </p>

      <h2>3. Browser storage, analytics, and advertising partners</h2>
      <p>VidoMate separates essential browser storage from optional measurement and advertising services:</p>
      <ul>
        <li>
          <strong>Essential storage:</strong> Stores your light/dark theme choice (<code>vm-theme</code>), optional recent links saved strictly inside your own browser (<code>vm-recent-links</code>, clearable anytime), and your consent choice (<code>vm-consent</code>).
        </li>
        <li>
          <strong>Analytics (consent-aware):</strong> Uses Vercel Analytics (and, when configured and consented, Google Analytics 4 with IP anonymization) to measure aggregate platform page views, paste interactions, link analysis outcomes, and download error rates without recording submitted URLs.
        </li>
        <li>
          <strong>Display advertising (when enabled &amp; consented):</strong> Banner-only ad slots remain disabled until configured with a publisher ID and you grant consent via our Consent Mode v2 banner. Depending on configuration, third-party ad networks—including{" "}
          <strong>Adsterra</strong>, <strong>Monetag</strong>, or <strong>Google AdSense</strong>—may use cookies or device identifiers solely after ad consent is granted to serve non-intrusive display banners. See{" "}
          <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">
            Google Advertising Policies
          </a>{" "}
          for Google vendor details. VidoMate never runs popups, popunders, or deceptive download ads.
        </li>
      </ul>
      <p>You can update or withdraw your consent at any time using the Privacy &amp; Cookie Settings button in the footer.</p>

      <h2>4. Contact messages &amp; DMCA notices</h2>
      <p>If you submit a message through our contact form or send a copyright takedown request, your name, email address, and message details are used solely to respond to your inquiry or legal request.</p>

      <h2>5. Your rights (GDPR, CCPA &amp; India DPDP Act)</h2>
      <p>
        Depending on your jurisdiction—including the EEA/UK General Data Protection Regulation (GDPR), California Consumer Privacy Act (CCPA/CPRA), and India&apos;s Digital Personal Data Protection (DPDP) Act—you have the right to withdraw consent, request access, correction, or deletion of personal contact records we hold, and opt out of non-essential cookies. Reach us via the{" "}
        <Link href="/contact">Contact page</Link> or review our <Link href="/dmca">DMCA &amp; Copyright Policy</Link>
        {SITE.contactEmail ? (
          <>
            {" "}
            or email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          </>
        ) : null}
        .
      </p>

      <h2>6. Policy updates</h2>
      <p>We review and update this policy as platform integrations, analytics, or advertising settings evolve, updating the revision date at the top of this page.</p>
    </PageShell>
  );
}
