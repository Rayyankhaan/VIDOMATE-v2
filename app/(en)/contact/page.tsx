import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ui/ContactForm";
import { PageShell } from "@/components/ui/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact VidoMate – Support, Bugs & DMCA",
  description:
    "Contact the VidoMate team to report broken video links, format bugs, privacy inquiries, or DMCA copyright requests across supported platforms.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell
      title="Contact us"
      intro="Questions, bug reports, privacy inquiries, or copyright takedowns? Send a message below."
      crumbs={[
        { name: "Home", href: "/" },
        { name: "Contact", href: "/contact" },
      ]}
    >
      {(SITE.contactEmail || SITE.dmcaEmail) && (
        <div className="mb-6 text-center text-sm text-muted">
          {SITE.contactEmail && (
            <p>
              General &amp; privacy support:{" "}
              <a href={`mailto:${SITE.contactEmail}`} className="font-medium text-accent hover:underline">
                {SITE.contactEmail}
              </a>
            </p>
          )}
          {SITE.dmcaEmail && SITE.dmcaEmail !== SITE.contactEmail && (
            <p className="mt-1">
              Copyright &amp; DMCA notices:{" "}
              <a href={`mailto:${SITE.dmcaEmail}`} className="font-medium text-accent hover:underline">
                {SITE.dmcaEmail}
              </a>
            </p>
          )}
        </div>
      )}

      <ContactForm fallbackEmail={SITE.contactEmail || undefined} />

      <section aria-labelledby="what-vidomate-does">
        <h2 id="what-vidomate-does">What VidoMate does &amp; supported platforms</h2>
        <p>
          VidoMate is a web-based media link analyzer and downloader utility that inspects public URLs, surfaces
          genuinely available streams and resolutions, and packages compatible MP4 or audio files directly in your
          browser. Where platforms serve segmented HLS playlists or separate DASH video and audio tracks, VidoMate
          remuxes or merges them into a standard playable file without browser extensions or desktop installs. We never
          invent unavailable resolutions or upscale video quality.
        </p>
        <p>
          VidoMate currently supports public media links from eight platforms:{" "}
          <Link href="/youtube">YouTube</Link>, <Link href="/instagram">Instagram</Link>,{" "}
          <Link href="/facebook">Facebook</Link>, <Link href="/tiktok">TikTok</Link>,{" "}
          <Link href="/pinterest">Pinterest</Link>, <Link href="/reddit">Reddit</Link>,{" "}
          <Link href="/threads">Threads</Link>, and <Link href="/dailymotion">Dailymotion</Link>. Private accounts,
          login-gated stories, paywalls, and DRM-protected streams are never bypassed; when an upstream platform blocks
          unauthenticated requests, VidoMate reports that limitation transparently.
        </p>
      </section>

      <section aria-labelledby="report-bugs">
        <h2 id="report-bugs">How to report download errors and bugs</h2>
        <p>
          Platforms regularly change stream headers, URL formats, and rate limits. If a public link fails to inspect,
          stops during processing, or produces a playback error, submit a report through the form above. Before
          writing, confirm the post loads in a logged-out browser window and check our{" "}
          <Link href="/guides">Guides hub</Link> for format and mobile browser tips.
        </p>

        <h3>What details to include when contacting support</h3>
        <ul>
          <li>The VidoMate platform or tool page where the issue occurred (for example, TikTok or Reddit).</li>
          <li>The public URL or link pattern tested (such as a short link or post format).</li>
          <li>The exact error message shown on screen and the quality or container option you selected.</li>
          <li>Your browser, operating system, and device type (for instance, iOS Safari or Android Chrome).</li>
        </ul>
      </section>

      <section aria-labelledby="privacy-security">
        <h2 id="privacy-security">Privacy &amp; account-security precautions</h2>
        <p>
          Never share passwords, session cookies, access tokens, or private links when contacting us. VidoMate never
          requires account sign-in or platform credentials. Submitted links are not saved to permanent histories, and
          temporary processing buffers and download links expire automatically within 15 minutes. For data inquiries or
          consent settings, read our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>

      <section aria-labelledby="copyright-responsibility">
        <h2 id="copyright-responsibility">Copyright &amp; content ownership responsibilities</h2>
        <p>
          Only inspect or save content that you own, license, or have explicit permission from the rights holder to
          download, in line with source platform rules. Rights holders can submit formal takedown or URL-blocking
          notices via our <Link href="/dmca">DMCA &amp; Copyright Policy</Link> and review our{" "}
          <Link href="/terms">Terms of Service</Link> and <Link href="/about">About VidoMate</Link> pages for full
          service boundaries.
        </p>
      </section>
    </PageShell>
  );
}
