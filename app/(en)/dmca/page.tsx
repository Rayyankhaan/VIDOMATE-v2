import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "DMCA & Copyright Takedown Policy",
  description:
    "Submit a formal DMCA copyright takedown notice or report unauthorized links on VidoMate with our clear, fast review and blocking procedure.",
  path: "/dmca",
});

export default function DmcaPage() {
  return (
    <PageShell
      title="DMCA & Copyright Policy"
      intro={`Last updated: ${SITE.updatedAt}`}
      crumbs={[
        { name: "Home", href: "/" },
        { name: "DMCA & Copyright", href: "/dmca" },
      ]}
    >
      <p>
        VidoMate respects the intellectual property rights of creators, publishers, and rights holders. VidoMate is a technical link-analysis utility: we do not permanently host, archive, index, or redistribute third-party videos or audio files on our servers. Temporary processing tokens and server buffers expire automatically after 15 minutes.
      </p>

      <h2>1. Reporting copyright infringement</h2>
      <p>
        If you are a copyright owner or an authorized agent and believe that VidoMate is being used in a manner that infringes your copyright, please submit a written notice containing the following details under 17 U.S.C. § 512(c)(3):
      </p>
      <ul>
        <li>Your full legal name, organization (if applicable), and contact details (email address and phone number).</li>
        <li>A clear description of the copyrighted work you claim has been infringed.</li>
        <li>The exact source URL(s) or VidoMate page URL(s) at issue so we can identify and review the concern promptly.</li>
        <li>A statement that you have a good-faith belief that the disputed use is not authorized by the copyright owner, its agent, or the law.</li>
        <li>A statement, under penalty of perjury, that the information in your notice is accurate and that you are the copyright owner or authorized to act on the owner&apos;s behalf.</li>
        <li>Your physical or electronic signature.</li>
      </ul>

      <h2>2. Where to send takedown requests</h2>
      <p>
        Submit DMCA notices and copyright inquiries directly through our{" "}
        <Link href="/contact">Contact &amp; DMCA Form</Link>
        {SITE.dmcaEmail ? (
          <>
            {" "}
            or by email to <a href={`mailto:${SITE.dmcaEmail}`}>{SITE.dmcaEmail}</a>
          </>
        ) : null}
        . Because VidoMate does not store user-submitted media permanently, blocking a source URL or domain pattern takes effect immediately once reviewed.
      </p>

      <h2>3. Note on third-party platforms</h2>
      <p>
        VidoMate retrieves metadata and publicly exposed media streams live from upstream platforms (YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads, and Dailymotion). To remove the underlying media permanently from the internet, please also submit a copyright claim directly to the hosting platform where the file is stored.
      </p>

      <h2>4. Related policies</h2>
      <p>
        Review our <Link href="/terms">Terms of Service</Link>, <Link href="/privacy">Privacy Policy</Link>, and{" "}
        <Link href="/about">About VidoMate</Link> pages for full service boundaries.
      </p>
    </PageShell>
  );
}
