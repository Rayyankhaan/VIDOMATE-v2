import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/downloader/ToolLayout";
import { TOOLS, getTool, getToolsFor, stepsFor, toolPath } from "@/lib/content/tools";
import {
  LOCALES,
  getDictionary,
  getPlatformNamesMap,
  isLocale,
  localizeToolContent,
  platformAlternates,
  toolAlternates,
} from "@/lib/i18n";
import { PLATFORM_LIST, getPlatform } from "@/lib/platforms/catalog";
import { breadcrumbLd, faqLd, webAppLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  const localizedPlatforms = LOCALES.flatMap((locale) =>
    PLATFORM_LIST.map((p) => ({ segment: locale, second: p.id }))
  );
  const englishTools = TOOLS.map((t) => ({ segment: t.platform, second: t.slug }));
  return [...localizedPlatforms, ...englishTools];
}

type Params = Promise<{ segment: string; second: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { segment, second } = await params;

  if (isLocale(segment)) {
    const dict = getDictionary(segment);
    const p = getPlatform(second);
    if (!p) return {};
    const ov = dict.platformOverrides[p.id];
    const pName = ov?.name ?? p.name;
    return buildMetadata({
      title: ov?.seoTitle ?? p.seoTitle,
      description: ov?.seoDescription ?? p.seoDescription,
      path: `/${dict.meta.code}/${p.id}`,
      locale: dict.meta.code,
      languages: platformAlternates(p.id),
      keywords: [`${pName} downloader`, `${pName} ${dict.toolKeywordPrefixes.videoDownloader}`, "VidoMate"],
    });
  }

  const t = getTool(segment, second);
  const p = getPlatform(segment);
  if (!t || !p) return {};
  return buildMetadata({
    title: t.seoTitle,
    description: t.description,
    path: toolPath(t),
    noindex: t.noindex,
    keywords: [t.name, `${p.name} downloader`, `${p.name} ${t.noun}`, "VidoMate"],
    languages: t.noindex ? undefined : toolAlternates(p.id, t.slug),
  });
}

export default async function SegmentSecondPage({ params }: { params: Params }) {
  const { segment, second } = await params;

  if (isLocale(segment)) {
    const dict = getDictionary(segment);
    const p = getPlatform(second);
    if (!p) notFound();

    const ov = dict.platformOverrides[p.id];
    const pName = ov?.name ?? p.name;
    const prefix = `/${dict.meta.code}`;
    const pagePath = `${prefix}/${p.id}`;
    const tools = getToolsFor(p.id);
    const platformNames = getPlatformNamesMap(dict);

    const crumbs = [
      { name: dict.nav.home, href: prefix },
      { name: pName, href: pagePath },
    ];

    return (
      <ToolLayout
        platform={p.id}
        h1={ov?.h1 ?? p.h1}
        lead={ov?.seoDescription ?? p.seoDescription}
        updatedAt={p.updatedAt}
        headings={p.headings}
        about={ov ? [...ov.intro, ...p.intro.slice(0, 1)] : p.intro}
        urlFormats={p.urlFormats}
        formatTable={p.formatTable}
        steps={dict.homeSeo.howSteps}
        supports={ov?.supports ?? p.supports}
        limits={ov?.limits ?? p.limits}
        tips={ov?.tips ?? p.tips}
        troubleshooting={p.troubleshooting}
        permissionsNote={p.permissionsNote}
        faqs={ov?.faqs ?? p.faqs}
        crumbs={crumbs}
        relatedTitle={`${dict.toolUi.relatedTitlePrefix} ${pName}`}
        related={tools.map((t) => {
          const loc = localizeToolContent(dict, t);
          return { href: `${prefix}${toolPath(t)}`, name: loc.name, desc: loc.lead };
        })}
        localePrefix={prefix}
        ui={dict.toolUi}
        platformNames={platformNames}
        heroCopy={dict.hero}
        jsonLd={[
          breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href }))),
          faqLd(ov?.faqs ?? p.faqs),
          webAppLd(
            ov?.h1 ?? p.h1,
            ov?.seoDescription ?? p.seoDescription,
            pagePath,
            ov?.supports ?? p.capabilities,
            p.updatedAt,
            dict.meta.code
          ),
        ]}
      />
    );
  }

  const t = getTool(segment, second);
  const p = getPlatform(segment);
  if (!t || !p) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: p.name, href: `/${p.id}` },
    { name: t.name, href: toolPath(t) },
  ];

  const siblings = getToolsFor(p.id).filter((x) => x.slug !== t.slug);
  const preferred = t.related
    .map((slug) => siblings.find((s) => s.slug === slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const related = [
    { href: `/${p.id}`, name: `${p.name} overview`, desc: p.blurb },
    ...[...preferred, ...siblings.filter((s) => !preferred.includes(s))]
      .slice(0, 5)
      .map((s) => ({ href: toolPath(s), name: s.name, desc: s.lead })),
  ];

  return (
    <ToolLayout
      platform={p.id}
      toolSlug={t.slug}
      h1={t.h1}
      lead={t.lead}
      updatedAt={t.updatedAt}
      noindexReason={t.noindexReason}
      headings={t.headings}
      about={t.about}
      urlFormats={t.urlFormats}
      formatTable={t.formatTable}
      extraSections={t.extraSections}
      steps={stepsFor(t)}
      supports={t.supports}
      limits={t.limits}
      tips={t.tips}
      troubleshooting={t.troubleshooting}
      permissionsNote={t.permissionsNote}
      faqs={t.faqs}
      crumbs={crumbs}
      relatedTitle={`Related ${p.name} downloaders`}
      related={related}
      jsonLd={[
        breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href }))),
        faqLd(t.faqs),
        webAppLd(t.name, t.description, toolPath(t), t.supports, t.updatedAt, "en"),
      ]}
    />
  );
}
