export type AdNetwork = "none" | "adsterra" | "monetag" | "adsense";

function parseAdNetwork(raw?: string): AdNetwork {
  const v = (raw || "").trim().toLowerCase();
  if (v === "adsterra" || v === "monetag" || v === "adsense") return v;
  return "none";
}

function resolveSiteUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/$/, "");
  const isVercelProd = process.env.VERCEL_ENV === "production";

  if (isVercelProd && !configured) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be set in Vercel production environment variables (e.g. https://vidomate-v2.vercel.app)."
    );
  }

  if (configured) {
    if (process.env.NODE_ENV === "production" && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(configured)) {
      throw new Error("NEXT_PUBLIC_SITE_URL cannot point to localhost in production.");
    }
    return configured;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`.replace(/\/$/, "");
  }

  return "https://vidomate-v2.vercel.app";
}

function parseSameAs(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter((u) => /^https:\/\/[^\s]+$/i.test(u));
}

/**
 * Exact canonical one-sentence entity description used identically in
 * Organization JSON-LD, /about, and Footer.
 */
export const ENTITY_DESCRIPTION =
  "VidoMate is a multi-platform web utility that inspects public links from supported social and video platforms, lists genuinely available resolutions and media formats, and packages downloadable files without bypassing DRM or private-account protections.";

export const STATIC_PAGE_DATES = {
  home: "2026-11-27",
  about: "2026-11-27",
  contact: "2026-11-27",
  dmca: "2026-11-27",
  privacy: "2026-11-27",
  terms: "2026-11-27",
  guides: "2026-11-27",
} as const;

export const SITE = {
  name: "VidoMate",
  tagline: "Your Videos. Your Way. Anywhere.",
  url: resolveSiteUrl(),
  contactEmail: (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim(),
  dmcaEmail: (process.env.NEXT_PUBLIC_DMCA_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim(),
  sameAs: parseSameAs(process.env.NEXT_PUBLIC_SOCIAL_SAME_AS),
  author: "VidoMate Engineering Team",
  updatedAt: "2026-11-27",
  description:
    "Download public videos, Reels, photos, and audio from YouTube, Instagram, TikTok, Facebook, Pinterest, Reddit, Threads, and Dailymotion.",
  adsEnabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
  adNetwork: parseAdNetwork(process.env.NEXT_PUBLIC_AD_NETWORK),
  adsenseClient: (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "").trim(),
  adsterraKeyTop: (process.env.NEXT_PUBLIC_ADSTERRA_KEY_TOP || "").trim(),
  adsterraKeyMid: (process.env.NEXT_PUBLIC_ADSTERRA_KEY_MID || "").trim(),
  adsterraKeyBottom: (process.env.NEXT_PUBLIC_ADSTERRA_KEY_BOTTOM || "").trim(),
  adsterraScriptHost: (process.env.NEXT_PUBLIC_ADSTERRA_HOST || "").trim(),
  monetagZoneTop: (process.env.NEXT_PUBLIC_MONETAG_ZONE_TOP || "").trim(),
  monetagZoneMid: (process.env.NEXT_PUBLIC_MONETAG_ZONE_MID || "").trim(),
  monetagZoneBottom: (process.env.NEXT_PUBLIC_MONETAG_ZONE_BOTTOM || "").trim(),
  gaMeasurementId: (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim(),
  googleVerification: (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "").trim(),
  bingVerification: (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "").trim(),
} as const;

export function absoluteUrl(path = "/"): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function isAdSenseConfigured(): boolean {
  return SITE.adsEnabled && SITE.adNetwork === "adsense" && /^ca-pub-\d{10,20}$/.test(SITE.adsenseClient);
}
