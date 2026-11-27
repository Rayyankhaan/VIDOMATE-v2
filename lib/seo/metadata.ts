import type { Metadata } from "next";
import { SITE, absoluteUrl } from "@/lib/site";

const OG_LOCALES: Record<string, string> = {
  en: "en_US",
  hi: "hi_IN",
  es: "es_ES",
  pt: "pt_BR",
  id: "id_ID",
  ar: "ar_SA",
  de: "de_DE",
};

export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  keywords?: string[];
  absoluteTitle?: boolean;
  locale?: string;
  languages?: Record<string, string>;
}): Metadata {
  const url = absoluteUrl(opts.path);
  const ogImage = absoluteUrl("/opengraph-image");
  const ogLocale = OG_LOCALES[opts.locale ?? "en"] ?? "en_US";

  const alternates: Metadata["alternates"] = { canonical: url };
  if (opts.languages && !opts.noindex) {
    const mapped: Record<string, string> = {};
    for (const [lang, path] of Object.entries(opts.languages)) {
      mapped[lang] = absoluteUrl(path);
    }
    alternates.languages = mapped;
  }

  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    keywords: opts.keywords,
    authors: [{ name: SITE.author, url: absoluteUrl("/about") }],
    creator: SITE.name,
    publisher: SITE.name,
    alternates,
    robots: opts.noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: ogLocale,
      title: opts.title,
      description: opts.description,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${opts.title} – ${SITE.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [ogImage],
    },
  };
}
