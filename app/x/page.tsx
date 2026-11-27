import type { Metadata } from "next";
import Link from "next/link";
import { COMING_SOON_TOOLS } from "@/lib/content/tools";
import { PLATFORM_LIST } from "@/lib/platforms/catalog";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "X (Twitter) Downloader – Coming Soon",
  description:
    "X (Twitter) video and GIF downloader support is planned on VidoMate's roadmap. Explore 8 live supported platforms today.",
  path: "/x",
  noindex: true,
});

export default function XComingSoonPage() {
  return (
    <div className="container-x py-16">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <span className="inline-flex items-center rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
            Adapter Roadmap · Coming Soon
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span className="gradient-text">X (Twitter) Video &amp; GIF Downloader</span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            VidoMate does not have an X (twitter.com / x.com) media extractor yet. Rather than publishing misleading
            download buttons, this page is marked <code className="text-fg">noindex</code> until a tested adapter is
            built.
          </p>
        </div>

        <section className="card p-6">
          <h2 className="text-lg font-bold text-fg">Planned X (Twitter) tools</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {COMING_SOON_TOOLS.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/x/${t.slug}`}
                  className="block rounded-xl border border-fg/10 bg-surface/60 p-4 transition hover:border-primary/40"
                >
                  <span className="block font-semibold text-fg">{t.name}</span>
                  <span className="mt-1 block text-xs text-muted">{t.noindexReason}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">Live platforms working right now</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {PLATFORM_LIST.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/${p.id}`}
                  className="card block p-4 text-sm font-semibold text-fg transition hover:border-primary/50"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
