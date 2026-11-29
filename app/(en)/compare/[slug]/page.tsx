import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { FAQ } from "@/components/home/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPARE_PAGES, getComparePage } from "@/lib/content/compare";
import { breadcrumbLd, faqLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE, absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARE_PAGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparePage(slug);
  if (!c) return {};
  return buildMetadata({
    title: c.seoTitle,
    description: c.description,
    path: `/compare/${c.slug}`,
    keywords: [c.name, `${c.competitor} alternative`, "video downloader alternative", "VidoMate"],
  });
}

export default async function CompareAlternativePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getComparePage(slug);
  if (!c) notFound();

  const path = `/compare/${c.slug}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: c.name, href: path },
  ];
  const others = COMPARE_PAGES.filter((x) => x.slug !== c.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(crumbs.map((cr) => ({ name: cr.name, path: cr.href }))),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: c.h1,
            description: c.description,
            mainEntityOfPage: absoluteUrl(path),
            url: absoluteUrl(path),
            datePublished: c.updatedAt,
            dateModified: c.updatedAt,
            inLanguage: "en",
            image: absoluteUrl("/opengraph-image"),
            author: { "@type": "Organization", name: SITE.author, url: absoluteUrl("/about") },
            publisher: {
              "@type": "Organization",
              "@id": absoluteUrl("/#organization"),
              name: SITE.name,
              url: SITE.url,
            },
          },
          faqLd(c.faqs),
        ]}
      />

      <section className="hero-glow studio-grid border-b border-fg/10">
        <div className="container-x py-10 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <Breadcrumbs items={crumbs} />
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              <span className="gradient-text">{c.h1}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{c.lead}</p>
            <p className="mt-4 text-xs text-muted">
              By <strong className="font-medium text-fg">{SITE.author}</strong> · Updated{" "}
              <time dateTime={c.updatedAt}>{c.updatedAt}</time>
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/" className="btn-primary !px-5 !py-2.5 !text-sm">
                Open VidoMate Downloader
              </Link>
              <Link href="/about" className="btn-ghost !px-5 !py-2.5 !text-sm">
                How VidoMate Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AdSlot placement="below-tool" className="pt-8" />

      <div className="container-x">
        <article className="prose-vm max-w-3xl pt-8">
          <div className="not-prose card mb-8 border-primary/35 bg-primary/[0.06] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Quick Summary</p>
            <p className="mt-2 text-sm leading-relaxed text-fg/95">{c.quickAnswer}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted">{c.disclosure}</p>
          </div>

          <h2>Side-by-side comparison: {c.name}</h2>
          <div className="not-prose mb-8 overflow-x-auto rounded-2xl border border-fg/10 bg-surface/60">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-fg/10 bg-fg/[0.03] text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3">Criterion</th>
                  <th className="px-4 py-3">VidoMate</th>
                  <th className="px-4 py-3">{c.competitor}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-fg/10">
                {c.rows.map((r) => (
                  <tr key={r.criterion} className="align-top">
                    <td className="px-4 py-3 font-medium text-fg">{r.criterion}</td>
                    <td className="px-4 py-3 text-fg/90">{r.vidomate}</td>
                    <td className="px-4 py-3 text-muted">{r.alternative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {c.whyVidomate.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </section>
          ))}

          <h2>When to choose {c.competitor} or an official option instead</h2>
          <ul>
            {c.whenChooseAlternative.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Try VidoMate downloaders directly</h2>
          <div className="not-prose mb-6 flex flex-wrap gap-3">
            {c.relatedTools.map((rt) => (
              <Link
                key={rt.href}
                href={rt.href}
                className="rounded-xl border border-fg/15 bg-surface/65 px-4 py-2.5 text-sm font-medium text-fg transition hover:border-primary/50"
              >
                {rt.name}
              </Link>
            ))}
          </div>

          <h2>Other VidoMate comparisons</h2>
          <div className="not-prose flex flex-wrap gap-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/compare/${o.slug}`}
                className="rounded-xl border border-fg/10 bg-surface/50 px-4 py-2 text-sm text-muted transition hover:border-primary/40 hover:text-fg"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </article>
      </div>

      <AdSlot placement="in-content" className="pt-10" />
      <FAQ faqs={c.faqs} heading={`${c.name} FAQ`} id="compare-faq" />
    </>
  );
}
