import { AR_DICTIONARY } from "./locales/ar";
import { DE_DICTIONARY } from "./locales/de";
import { ES_DICTIONARY } from "./locales/es";
import { HI_DICTIONARY } from "./locales/hi";
import { ID_DICTIONARY } from "./locales/id";
import { PT_DICTIONARY } from "./locales/pt";
import type { Locale, LocaleDictionary } from "./types";
import { LOCALES } from "./types";
import type { ToolPage } from "@/lib/content/tools";
import { PLATFORMS } from "@/lib/platforms/catalog";
import type { PlatformId } from "@/types/platform";

export { LOCALES, isLocale } from "./types";
export type { AnyLocale, Locale, LocaleDictionary, LocaleMeta } from "./types";

const DICTIONARIES: Record<Locale, LocaleDictionary> = {
  hi: HI_DICTIONARY,
  es: ES_DICTIONARY,
  pt: PT_DICTIONARY,
  id: ID_DICTIONARY,
  ar: AR_DICTIONARY,
  de: DE_DICTIONARY,
};

export const LOCALE_LIST: LocaleDictionary[] = LOCALES.map((code) => DICTIONARIES[code]);

export function getDictionary(locale: Locale): LocaleDictionary {
  return DICTIONARIES[locale];
}

export function homeAlternates(): Record<string, string> {
  const languages: Record<string, string> = {
    en: "/",
    "x-default": "/",
  };
  for (const loc of LOCALES) {
    languages[loc] = `/${loc}`;
  }
  return languages;
}

export function platformAlternates(platformId: string): Record<string, string> {
  const languages: Record<string, string> = {
    en: `/${platformId}`,
    "x-default": `/${platformId}`,
  };
  for (const loc of LOCALES) {
    languages[loc] = `/${loc}/${platformId}`;
  }
  return languages;
}

export function toolAlternates(platformId: string, slug: string): Record<string, string> {
  const languages: Record<string, string> = {
    en: `/${platformId}/${slug}`,
    "x-default": `/${platformId}/${slug}`,
  };
  for (const loc of LOCALES) {
    languages[loc] = `/${loc}/${platformId}/${slug}`;
  }
  return languages;
}

function getToolPrefix(dict: LocaleDictionary, slug: string): string | null {
  const map: Record<string, keyof LocaleDictionary["toolKeywordPrefixes"]> = {
    "video-downloader": "videoDownloader",
    "reels-downloader": "reelsDownloader",
    "shorts-downloader": "shortsDownloader",
    "no-watermark": "noWatermark",
    "to-mp3": "toMp3",
    "to-mp4": "toMp4",
    "audio-downloader": "audioDownloader",
    "photo-downloader": "photoDownloader",
    "image-downloader": "imageDownloader",
    "gif-downloader": "gifDownloader",
    "music-downloader": "musicDownloader",
    "thumbnail-downloader": "thumbnailDownloader",
    "sound-downloader": "soundDownloader",
    "carousel-downloader": "carouselDownloader",
    "igtv-downloader": "igtvDownloader",
    "media-viewer": "mediaViewer",
  };
  const key = map[slug];
  return key ? dict.toolKeywordPrefixes[key] : null;
}

const LOCALE_TOOL_DESC_TAIL: Record<
  Locale,
  { lead: string; mid: string; end: string }
> = {
  hi: {
    lead: "का इस्तेमाल करें और",
    mid: "के पब्लिक लिंक से असली फॉर्मेट व क्वालिटी सीधे ब्राउज़र में बिना लॉगिन के जाँचें और सेव करें।",
    end: "तेज़ व सुरक्षित ऑनलाइन टूल।",
  },
  es: {
    lead: "para analizar enlaces públicos de",
    mid: "y ver resoluciones reales al instante en el navegador, sin registros ni aplicaciones externas.",
    end: "Rápido y seguro.",
  },
  pt: {
    lead: "para verificar links públicos do",
    mid: "e salvar formatos reais diretamente no navegador, sem login nem instalação de aplicativos.",
    end: "Rápido e gratuito.",
  },
  id: {
    lead: "untuk memeriksa tautan publik",
    mid: "dan mengunduh kualitas asli langsung lewat browser secara gratis tanpa perlu login atau aplikasi.",
    end: "Cepat dan aman.",
  },
  ar: {
    lead: "لفحص الروابط العامة من",
    mid: "ومعاينة الصيغ والجودات الحقيقية المتوفرة ثم الحفظ مباشرة عبر المتصفح مجانًا دون تسجيل دخول.",
    end: "سريع وآمن تمامًا.",
  },
  de: {
    lead: "für öffentliche Links von",
    mid: "und echte verfügbare Qualitäten direkt im Browser prüfen und speichern—kostenlos und ohne Login.",
    end: "Schnell und sicher.",
  },
};

function buildLocalizedToolDescription(
  dict: LocaleDictionary,
  toolName: string,
  platformName: string,
  fallbackEnglish: string
): string {
  const parts = LOCALE_TOOL_DESC_TAIL[dict.meta.code];
  const candidate = `${toolName} ${parts.lead} ${platformName} ${parts.mid} ${parts.end}`;
  if (candidate.length >= 120 && candidate.length <= 155) {
    return candidate;
  }
  if (candidate.length > 155) {
    const shorter = `${toolName} ${parts.lead} ${platformName} ${parts.mid}`;
    if (shorter.length >= 120 && shorter.length <= 155) return shorter;
    return shorter.slice(0, 152).trimEnd() + "…";
  }
  // If under 120 chars, combine with platform blurb
  const pBlurb = dict.platformOverrides[platformName.toLowerCase()]?.blurb ?? "";
  const padded = `${candidate} ${pBlurb}`.trim();
  if (padded.length <= 155 && padded.length >= 120) return padded;
  return fallbackEnglish;
}

/**
 * Produces localized metadata and copy for a tool page while preserving strictly
 * accurate adapter details and keeping seoTitle <= 49 chars (+ " | VidoMate" <= 60)
 * and description within 120-155 chars.
 */
export function localizeToolContent(dict: LocaleDictionary, t: ToolPage) {
  const p = PLATFORMS[t.platform];
  const pOverride = dict.platformOverrides[t.platform];
  const pName = pOverride?.name ?? p.name;
  const prefix = getToolPrefix(dict, t.slug);

  const localizedTitle = prefix ? `${pName} ${prefix}` : t.seoTitle;
  const seoTitle =
    localizedTitle.length <= 49
      ? localizedTitle
      : t.seoTitle.length <= 49
        ? t.seoTitle
        : localizedTitle.slice(0, 48).trimEnd();

  const seoDescription = buildLocalizedToolDescription(dict, localizedTitle, pName, t.description);
  const localizedLead =
    prefix && pOverride?.blurb ? `${localizedTitle} — ${pOverride.blurb}` : t.lead;

  return {
    name: localizedTitle,
    h1: localizedTitle,
    seoTitle,
    description: seoDescription,
    lead: localizedLead,
    about: pOverride ? [...pOverride.intro, ...t.about.slice(0, 1)] : t.about,
    supports: pOverride?.supports?.length ? pOverride.supports : t.supports,
    tips: pOverride?.tips?.length ? pOverride.tips : t.tips,
    limits: pOverride?.limits?.length ? pOverride.limits : t.limits,
    faqs: pOverride?.faqs?.length ? pOverride.faqs : t.faqs,
    platformName: pName,
  };
}

export function getPlatformNamesMap(dict: LocaleDictionary): Record<string, string> {
  const names: Record<string, string> = {};
  for (const id of Object.keys(PLATFORMS) as PlatformId[]) {
    names[id] = dict.platformOverrides[id]?.name ?? PLATFORMS[id].name;
  }
  return names;
}
