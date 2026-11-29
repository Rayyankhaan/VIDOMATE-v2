import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/downloader/ToolLayout";
import { INDEXABLE_TOOLS, getTool, getToolsFor, toolPath } from "@/lib/content/tools";
import {
  LOCALES,
  getDictionary,
  getPlatformNamesMap,
  isLocale,
  localizeToolContent,
  toolAlternates,
} from "@/lib/i18n";
import { getPlatform } from "@/lib/platforms/catalog";
import { breadcrumbLd, faqLd, webAppLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    INDEXABLE_TOOLS.map((t) => ({ segment: locale, second: t.platform, tool: t.slug }))
  );
}

type Params = Promise<{ segment: string; second: string; tool: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { segment, second, tool } = await params;
  if (!isLocale(segment)) return {};

  const dict = getDictionary(segment);
  const p = getPlatform(second);
  const t = getTool(second, tool);
  if (!p || !t || t.noindex) return {};

  const loc = localizeToolContent(dict, t);
  return buildMetadata({
    title: loc.seoTitle,
    description: loc.description,
    path: `/${dict.meta.code}${toolPath(t)}`,
    locale: dict.meta.code,
    languages: toolAlternates(p.id, t.slug),
    keywords: [loc.name, `${loc.platformName} ${t.noun}`, "VidoMate"],
  });
}

export default async function LocalizedToolPage({ params }: { params: Params }) {
  const { segment, second, tool } = await params;
  if (!isLocale(segment)) notFound();

  const dict = getDictionary(segment);
  const p = getPlatform(second);
  const t = getTool(second, tool);
  if (!p || !t || t.noindex) notFound();

  const prefix = `/${dict.meta.code}`;
  const pagePath = `${prefix}${toolPath(t)}`;
  const loc = localizeToolContent(dict, t);
  const platformNames = getPlatformNamesMap(dict);

  const crumbs = [
    { name: dict.nav.home, href: prefix },
    { name: loc.platformName, href: `${prefix}/${p.id}` },
    { name: loc.name, href: pagePath },
  ];

  const siblings = getToolsFor(p.id).filter((x) => x.slug !== t.slug);
  const preferred = t.related
    .map((slug) => siblings.find((s) => s.slug === slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const related = [
    { href: `${prefix}/${p.id}`, name: loc.platformName, desc: dict.platformOverrides[p.id]?.blurb ?? p.blurb },
    ...[...preferred, ...siblings.filter((s) => !preferred.includes(s))]
      .slice(0, 5)
      .map((s) => {
        const sLoc = localizeToolContent(dict, s);
        return { href: `${prefix}${toolPath(s)}`, name: sLoc.name, desc: sLoc.lead };
      }),
  ];

  return (
    <ToolLayout
      platform={p.id}
      toolSlug={t.slug}
      h1={loc.h1}
      lead={loc.lead}
      updatedAt={t.updatedAt}
      headings={t.headings}
      about={loc.about}
      urlFormats={t.urlFormats}
      formatTable={t.formatTable}
      extraSections={t.extraSections}
      steps={dict.homeSeo.howSteps}
      supports={loc.supports}
      limits={loc.limits}
      tips={loc.tips}
      troubleshooting={t.troubleshooting}
      permissionsNote={t.permissionsNote}
      faqs={loc.faqs}
      crumbs={crumbs}
      relatedTitle={`${dict.toolUi.relatedTitlePrefix} ${loc.platformName}`}
      related={related}
      localePrefix={prefix}
      ui={dict.toolUi}
      platformNames={platformNames}
      heroCopy={dict.hero}
      jsonLd={[
        breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href }))),
        faqLd(loc.faqs),
        webAppLd(loc.name, loc.description, pagePath, loc.supports, t.updatedAt, dict.meta.code),
      ]}
    />
  );
}
