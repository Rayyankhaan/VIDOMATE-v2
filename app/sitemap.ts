import type { MetadataRoute } from "next";
import { COMPARE_PAGES } from "@/lib/content/compare";
import { GUIDES } from "@/lib/content/guides";
import { INDEXABLE_TOOLS, toolPath } from "@/lib/content/tools";
import { LOCALES } from "@/lib/i18n/types";
import { PLATFORM_LIST } from "@/lib/platforms/catalog";
import { STATIC_PAGE_DATES, absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: new Date(STATIC_PAGE_DATES.home), changeFrequency: "weekly", priority: 1 },
    ...PLATFORM_LIST.map((p) => ({
      url: absoluteUrl(`/${p.id}`),
      lastModified: new Date(p.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...INDEXABLE_TOOLS.map((t) => ({
      url: absoluteUrl(toolPath(t)),
      lastModified: new Date(t.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...LOCALES.flatMap((loc) => [
      {
        url: absoluteUrl(`/${loc}`),
        lastModified: new Date(STATIC_PAGE_DATES.home),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      },
      ...PLATFORM_LIST.map((p) => ({
        url: absoluteUrl(`/${loc}/${p.id}`),
        lastModified: new Date(p.updatedAt),
        changeFrequency: "weekly" as const,
        priority: 0.75,
      })),
      ...INDEXABLE_TOOLS.map((t) => ({
        url: absoluteUrl(`/${loc}${toolPath(t)}`),
        lastModified: new Date(t.updatedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ]),
    ...COMPARE_PAGES.map((c) => ({
      url: absoluteUrl(`/compare/${c.slug}`),
      lastModified: new Date(c.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/guides"), lastModified: new Date(STATIC_PAGE_DATES.guides), changeFrequency: "weekly", priority: 0.8 },
    ...GUIDES.map((g) => ({
      url: absoluteUrl(`/guides/${g.slug}`),
      lastModified: new Date(g.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/about"), lastModified: new Date(STATIC_PAGE_DATES.about), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/contact"), lastModified: new Date(STATIC_PAGE_DATES.contact), changeFrequency: "yearly", priority: 0.4 },
    { url: absoluteUrl("/dmca"), lastModified: new Date(STATIC_PAGE_DATES.dmca), changeFrequency: "yearly", priority: 0.4 },
    { url: absoluteUrl("/privacy"), lastModified: new Date(STATIC_PAGE_DATES.privacy), changeFrequency: "monthly", priority: 0.3 },
    { url: absoluteUrl("/terms"), lastModified: new Date(STATIC_PAGE_DATES.terms), changeFrequency: "monthly", priority: 0.3 },
  ];

  // Current total: ~305 URLs (safely under the 500-URL sitemap split threshold;
  // switch to generateSitemaps() sitemap index when exceeding 500 URLs).
  return entries;
}
