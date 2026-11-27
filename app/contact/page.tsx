import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { PageShell } from "@/components/ui/PageShell";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact VidoMate – Support & DMCA",
  description:
    "Reach the VidoMate engineering team for technical bug reports, platform compatibility feedback, privacy inquiries, or DMCA copyright requests.",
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
    </PageShell>
  );
}
