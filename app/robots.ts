import type { MetadataRoute } from "next";
import { NOINDEX_TOOLS, toolPath } from "@/lib/content/tools";
import { LOCALES } from "@/lib/i18n/types";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const openSeoDisallow = [
    "/api/",
    "/x",
    ...LOCALES.map((loc) => `/${loc}`),
    "/guides/",
    ...NOINDEX_TOOLS.map((t) => toolPath(t)),
  ];

  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: "OpenSEO-Audit",
        allow: ["/", "/guides"],
        disallow: openSeoDisallow,
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
