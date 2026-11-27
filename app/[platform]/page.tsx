import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/downloader/ToolLayout";
import { getToolsFor, stepsFor, toolPath } from "@/lib/content/tools";
import { LOCALES } from "@/lib/i18n/types";
import { PLATFORM_LIST, getPlatform } from "@/lib/platforms/catalog";
import { breadcrumbLd, faqLd, webAppLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return PLATFORM_LIST.map((p) => ({ platform: p.id }));
}

function platformAlternates(platformId: string) {
  const languages: Record<string, string> = {
    en: `/${platformId}`,
    "x-default": `/${platformId}`,
  };
  for (const loc of LOCALES) {
    languages[loc] = `/${loc}/${platformId}`;
  }
  return languages;
}

export async function generateMetadata({ params }: { params: Promise<{ platform: string }> }): Promise<Metadata> {
  const { platform } = await params;
  const p = getPlatform(platform);
  if (!p) return {};
  return buildMetadata({
    title: p.seoTitle,
    description: p.seoDescription,
    path: `/${p.id}`,
    keywords: [`${p.name} downloader`, `${p.name} video downloader`, `save ${p.name} video`, "VidoMate"],
    languages: platformAlternates(p.id),
  });
}

export default async function PlatformPage({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const p = getPlatform(platform);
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
