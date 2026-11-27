import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { FAQ } from "@/components/home/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { GUIDES, getGuide } from "@/lib/content/guides";
import { articleHowToLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return buildMetadata({
    title: g.seoTitle,
    description: g.description,
    path: `/guides/${g.slug}`,
    keywords: [g.title, g.category, "VidoMate guide", ...(g.platform ? [g.platform] : [])],
  });
}

function labelForToolPath(href: string): string {
  const clean = href.replace(/^\//, "");
  if (!clean.includes("/")) return clean.charAt(0).toUpperCase() + clean.slice(1);
  return clean
    .split("/")
    .map((part) =>
      part
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    )
    .join(" · ");
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Guides", href: "/guides" },
    { name: g.title, href: `/guides/${g.slug}` },
  ];

  const relatedGuides = GUIDES.filter((x) => x.slug !== g.slug && (x.platform === g.platform || x.category === g.category)).slice(0, 3);

  return (
    <>
      <JsonLd
        data={articleHowToLd({
          title: g.title,
          description: g.description,
          path: `/guides/${g.slug}`,
          publishedAt: g.publishedAt,
          updatedAt: g.updatedAt,
          steps: g.steps,
          faqs: g.faqs,
          crumbs: crumbs.map((c) => ({ name: c.name, path: c.href })),
        })}
      />

      <section className="hero-glow studio-grid border-b border-fg/10">
        <div className="container-x py-10 sm:py-14">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs items={crumbs} />

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-2.5 py-1 font-semibold text-primary">
                {g.platform && <PlatformIcon id={g.platform} size={15} />}
                {g.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {g.readingTime}
              </span>
              <span>
                By <strong className="font-medium text-fg">{SITE.author}</strong> · Updated{" "}
                <time dateTime={g.updatedAt}>{g.updatedAt}</time>
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span className="gradient-text">{g.title}</span>
            </h1>

            {/* 40–60 word direct quick answer snippet optimized for featured snippets & GEO */}
            <aside aria-label="Quick summary" className="card mt-6 border-accent/30 bg-surface/75 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">Quick Answer</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg/95">{g.quickAnswer}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <AdSlot placement="below-tool" className="pt-8" />

      <div className="container-x pt-8">
        <article className="prose-vm mx-auto max-w-3xl">
          <p className="text-base leading-relaxed text-fg/90">{g.intro}</p>

          <h2>Step-by-step walkthrough</h2>
          <ol className="not-prose mb-8 space-y-4">
            {g.steps.map((s, idx) => (
              <li key={s.title} className="card flex gap-4 p-4">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient font-mono text-sm font-bold text-[#0b0f1f] tabular-nums"
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="!mb-1 !mt-0 text-base font-semibold text-fg">{s.title}</h3>
                  <p className="!mb-0 text-sm leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {g.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </section>
          ))}

          <div className="not-prose card my-8 p-5">
            <h2 className="text-base font-bold text-fg">Try VidoMate tools mentioned in this guide</h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {g.relatedTools.map((href) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-primary/35 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-fg transition hover:border-primary hover:bg-primary/20"
                >
                  <span>{labelForToolPath(href)}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>

      <AdSlot placement="in-content" className="pt-10" />

      <FAQ faqs={g.faqs} heading="Guide FAQ" id="guide-faq" />

      {relatedGuides.length > 0 && (
        <section aria-labelledby="more-guides-heading" className="container-x pt-16">
          <h2 id="more-guides-heading" className="text-2xl font-bold tracking-tight">
            Related guides
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {relatedGuides.map((rg) => (
              <li key={rg.slug}>
                <Link href={`/guides/${rg.slug}`} className="card block h-full p-5 transition hover:border-primary/50">
                  <span className="block text-xs font-semibold text-accent">{rg.category}</span>
                  <span className="mt-2 block font-semibold text-fg">{rg.title}</span>
                  <span className="mt-1.5 block text-sm text-muted">{rg.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <AdSlot placement="footer" className="pt-14" />
    </>
  );
}
