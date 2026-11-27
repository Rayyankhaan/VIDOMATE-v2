import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMING_SOON_TOOLS, getComingSoonTool } from "@/lib/content/tools";
import { PLATFORM_LIST } from "@/lib/platforms/catalog";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMING_SOON_TOOLS.map((t) => ({ tool: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const { tool } = await params;
  const item = getComingSoonTool("x", tool);
  if (!item) return {};
  return buildMetadata({
    title: item.seoTitle,
    description: item.description,
    path: `/x/${item.slug}`,
    noindex: true,
  });
}

export default async function XToolComingSoonPage({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  const item = getComingSoonTool("x", tool);
  if (!item) notFound();

  return (
    <div className="container-x py-16">
      <article className="prose-vm mx-auto max-w-3xl">
        <span className="not-prose inline-flex items-center rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
          Not Yet Implemented · Noindex Roadmap Page
        </span>
        <h1 className="mt-4">{item.h1}</h1>
        <p className="lead text-muted">{item.lead}</p>

        <h2>Current Adapter Status</h2>
        <p>{item.noindexReason}</p>
        {item.about.map((para) => (
          <p key={para.slice(0, 40)}>{para}</p>
        ))}

        <h2>Planned URL Formats</h2>
        <ul>
          {item.urlFormats.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>

        <h2>Boundaries &amp; Limitations</h2>
        <ul>
          {item.limits.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          {item.faqs.map((f) => (
            <div key={f.q} className="card p-4">
              <h3 className="text-sm font-semibold text-fg">{f.q}</h3>
              <p className="mt-1 text-sm text-muted">{f.a}</p>
            </div>
          ))}
        </div>

        <p className="mt-8">
          Explore live downloaders:{" "}
          {PLATFORM_LIST.map((p, idx) => (
            <span key={p.id}>
              {idx > 0 ? " · " : ""}
              <Link href={`/${p.id}`}>{p.name}</Link>
            </span>
          ))}
        </p>
      </article>
    </div>
  );
}
