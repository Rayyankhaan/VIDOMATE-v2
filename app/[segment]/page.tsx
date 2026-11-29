import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdsterraNativeBanner } from "@/components/ads/AdsterraNativeBanner";
import { AdsterraResponsiveBanner } from "@/components/ads/AdsterraResponsiveBanner";
import { ToolLayout } from "@/components/downloader/ToolLayout";
import { FAQ } from "@/components/home/FAQ";
import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PlatformGrid } from "@/components/home/PlatformGrid";
import { PopularTools, type LocalizedToolCardLabel } from "@/components/home/PopularTools";
import { JsonLd } from "@/components/seo/JsonLd";
import { TOOLS, getToolsFor, stepsFor, toolPath } from "@/lib/content/tools";
import {
  LOCALES,
  getDictionary,
  getPlatformNamesMap,
  homeAlternates,
  isLocale,
  localizeToolContent,
  platformAlternates,
} from "@/lib/i18n";
import { PLATFORM_LIST, getPlatform } from "@/lib/platforms/catalog";
import { breadcrumbLd, faqLd, siteLd, webAppLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...LOCALES.map((segment) => ({ segment })), ...PLATFORM_LIST.map((p) => ({ segment: p.id }))];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string }>;
}): Promise<Metadata> {
  const { segment } = await params;

  if (isLocale(segment)) {
    const dict = getDictionary(segment);
    return buildMetadata({
      title: dict.homeSeo.title,
      absoluteTitle: true,
      description: dict.homeSeo.description,
      path: `/${dict.meta.code}`,
      locale: dict.meta.code,
      languages: homeAlternates(),
      keywords: [
        "VidoMate",
        `${dict.meta.name} video downloader`,
        "TikTok downloader",
        "Instagram Reels downloader",
      ],
    });
  }

  const p = getPlatform(segment);
  if (!p) return {};
  return buildMetadata({
    title: p.seoTitle,
    description: p.seoDescription,
    path: `/${p.id}`,
    keywords: [`${p.name} downloader`, `${p.name} video downloader`, `save ${p.name} video`, "VidoMate"],
    languages: platformAlternates(p.id),
  });
}

export default async function SegmentPage({
  params,
}: {
  params: Promise<{ segment: string }>;
}) {
  const { segment } = await params;

  if (isLocale(segment)) {
    const dict = getDictionary(segment);
    const prefix = `/${dict.meta.code}`;
    const platformNames = getPlatformNamesMap(dict);
    const toolLabels: Record<string, LocalizedToolCardLabel> = {};
    for (const t of TOOLS) {
      const loc = localizeToolContent(dict, t);
      toolLabels[toolPath(t)] = { name: loc.name, lead: loc.lead };
    }

    return (
      <>
        <JsonLd
          data={[
            ...siteLd(dict.meta.hreflang),
            webAppLd(
              `${SITE.name} (${dict.meta.nativeName})`,
              dict.homeSeo.description,
              prefix,
              [
                "YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads, Dailymotion",
                "FFmpeg HLS remuxing & Reddit DASH audio+video merging",
                "SSRF DNS/IP validation & 15-minute expiring tokens",
              ],
              SITE.updatedAt,
              dict.meta.code
            ),
            faqLd(dict.homeSeo.faqs),
          ]}
        />
        <Hero copy={dict.hero} localePrefix={prefix} platformNames={platformNames} />
        <AdsterraNativeBanner className="pt-8" />
        <div className="below-fold">
          <PlatformGrid
            heading={dict.homeSeo.platformsHeading}
            subheading={dict.homeSeo.platformsSub}
            localePrefix={prefix}
            platformOverrides={dict.platformOverrides}
          />
          <PopularTools
            heading={dict.homeSeo.popularHeading}
            subheading={dict.homeSeo.popularSub}
            localePrefix={prefix}
            toolLabels={toolLabels}
          />
          <AdsterraResponsiveBanner className="pt-16" placement="homepage-mid" />
          <HowItWorks
            heading={dict.homeSeo.howHeading}
            subheading={dict.homeSeo.howSub}
            steps={dict.homeSeo.howSteps}
          />
          <Features
            heading={dict.homeSeo.featuresHeading}
            subheading={dict.homeSeo.featuresSub}
            features={dict.homeSeo.features}
          />
          <FAQ faqs={dict.homeSeo.faqs} heading={dict.homeSeo.faqHeading} />
        </div>
      </>
    );
  }

  const p = getPlatform(segment);
  if (!p) notFound();

  const tools = getToolsFor(p.id);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: p.name, href: `/${p.id}` },
  ];

  return (
    <ToolLayout
      platform={p.id}
      h1={p.h1}
      lead={p.seoDescription}
      updatedAt={p.updatedAt}
      headings={p.headings}
      about={p.intro}
      urlFormats={p.urlFormats}
      formatTable={p.formatTable}
      steps={stepsFor({
        noun: `${p.name} media`,
        where: `Open the media in ${p.name}, use Share, then Copy link — or copy the address from your browser.`,
      })}
      supports={p.supports}
      limits={p.limits}
      tips={p.tips}
      troubleshooting={p.troubleshooting}
      permissionsNote={p.permissionsNote}
      faqs={p.faqs}
      crumbs={crumbs}
      relatedTitle={`Specialized ${p.name} downloaders`}
      related={tools.map((t) => ({ href: toolPath(t), name: t.name, desc: t.lead }))}
      jsonLd={[
        breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href }))),
        faqLd(p.faqs),
        webAppLd(p.h1, p.seoDescription, `/${p.id}`, p.capabilities, p.updatedAt, "en"),
      ]}
    />
  );
}
