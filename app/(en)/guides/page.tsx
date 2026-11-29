import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { FAQ } from "@/components/home/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { GUIDES, GUIDE_CATEGORIES } from "@/lib/content/guides";
import { breadcrumbLd, faqLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_PAGE_DATES } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Video Downloading Guides & Tutorials",
  description:
    "Step-by-step video saving tutorials, MP4 vs HLS/DASH codec explainers, mobile Camera Roll walkthroughs, and troubleshooting guides.",
  path: "/guides",
  keywords: ["video downloader guides", "save instagram reels", "mp4 vs hls", "faststart mp4", "VidoMate guides"],
});

const HUB_FAQS = [
  {
    q: "What do VidoMate's guides cover?",
    a: "Practical step-by-step tutorials across YouTube, Instagram, TikTok, Facebook, Reddit, Pinterest, Threads, and Dailymotion, plus format, codec, mobile browser, and privacy guides.",
  },
  {
    q: "Do these tutorials match what VidoMate actually downloads?",
    a: "Yes. Every guide reflects exact adapter behavior—such as Reddit FFmpeg audio muxing, TikTok clean vs watermarked streams, and verified YouTube JPG thumbnails.",
  },
  {
    q: "How do I save MP4 downloads into iPhone Photos?",
    a: "In Safari, download the MP4 to Files → Downloads, tap the video inside Files, tap Share, and select Save Video.",
  },
];

export default function GuidesIndexPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Guides", href: "/guides" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href }))), faqLd(HUB_FAQS)]} />

      <section className="hero-glow studio-grid border-b border-fg/10">
        <div className="container-x py-12 text-center sm:py-16">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{GUIDES.length} Technical &amp; How-To Guides</span>
          </div>
          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            <span className="gradient-text">Video Downloading Guides &amp; Format Tutorials</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Clear walkthroughs on saving clean MP4 videos, understanding HLS and DASH muxing, fixing mobile Safari and
            Android downloads, and navigating creator permissions safely.
          </p>
        </div>
      </section>

      <AdSlot placement="below-tool" className="pt-8" />

      <div className="container-x space-y-16 pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-fg/10 pb-6 text-xs text-muted">
          <span>
            Updated <time dateTime={STATIC_PAGE_DATES.guides}>{STATIC_PAGE_DATES.guides}</time>
          </span>
          <nav aria-label="Guide categories" className="flex flex-wrap gap-2">
            {GUIDE_CATEGORIES.map((cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="rounded-lg border border-fg/10 bg-surface/60 px-3 py-1.5 font-medium text-fg/90 transition hover:border-primary/40"
              >
                {cat}
              </a>
            ))}
          </nav>
        </div>

        {GUIDE_CATEGORIES.map((cat) => {
          const items = GUIDES.filter((g) => g.category === cat);
          const id = cat.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          return (
            <section key={cat} id={id} aria-labelledby={`${id}-heading`}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 id={`${id}-heading`} className="text-2xl font-bold tracking-tight text-fg">
                  {cat}
                </h2>
                <span className="text-xs font-medium text-muted">{items.length} guides</span>
              </div>

              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/guides/${g.slug}`}
                      className="card group flex h-full flex-col justify-between gap-4 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-primary/50"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-muted">
                          <span className="inline-flex items-center gap-1.5 font-medium text-accent">
                            {g.platform && <PlatformIcon id={g.platform} size={16} />}
                            {g.category}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {g.readingTime}
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-bold leading-snug text-fg group-hover:text-primary">
                          {g.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{g.description}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                        Read guide
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <AdSlot placement="in-content" className="pt-14" />

      <FAQ faqs={HUB_FAQS} heading="Guides Hub FAQ" id="guides-faq" />

      <AdSlot placement="footer" className="pt-14" />
    </>
  );
}
