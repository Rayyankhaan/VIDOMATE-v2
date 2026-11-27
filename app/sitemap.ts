import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/content/guides";
import { INDEXABLE_TOOLS, toolPath } from "@/lib/content/tools";
import { PLATFORM_LIST } from "@/lib/platforms/catalog";
import { STATIC_PAGE_DATES, absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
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
}
