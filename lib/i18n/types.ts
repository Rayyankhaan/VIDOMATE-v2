export const LOCALES = ["hi", "es", "pt", "id", "ar", "de"] as const;
export type Locale = (typeof LOCALES)[number];
export type AnyLocale = "en" | Locale;

export function isLocale(v: string): v is Locale {
  return (LOCALES as readonly string[]).includes(v);
}

export interface LocaleMeta {
  code: Locale;
  name: string;
  nativeName: string;
  dir: "ltr" | "rtl";
  hreflang: string;
  ogLocale: string;
}

export interface LocaleDictionary {
  meta: LocaleMeta;
  nav: {
    home: string;
    platforms: string;
    guides: string;
    faq: string;
    about: string;
    cta: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    titlePart1: string;
    titleHighlight: string;
    subtitle: string;
    placeholder: string;
    pasteBtn: string;
    submitBtn: string;
    fetchingBtn: string;
    disclaimer: string;
    trySample: string;
    detectedPrefix: string;
    fastSimpleMobile: string;
  };
  homeSeo: {
    title: string;
    description: string;
    platformsHeading: string;
    platformsSub: string;
    popularHeading: string;
    popularSub: string;
    howHeading: string;
    howSub: string;
    howSteps: { title: string; body: string }[];
    featuresHeading: string;
    featuresSub: string;
    features: { title: string; body: string }[];
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
  toolUi: {
    updatedLabel: string;
    byLabel: string;
    aboutPrefix: string;
    urlFormatsTitle: string;
    howToTitle: string;
    formatMatrixTitle: string;
    colFormat: string;
    colQuality: string;
    colAudio: string;
    colNotes: string;
    supportsTitle: string;
    tipsTitle: string;
    limitsTitle: string;
    troubleshootingTitle: string;
    permissionsTitle: string;
    relatedTitlePrefix: string;
    otherPlatformsTitle: string;
    guidesCtaTitle: string;
    guidesCtaBody: string;
    guidesCtaLink: string;
    rightsFooterNote: string;
  };
  footer: {
    entitySummary: string;
    platformsHeading: string;
    resourcesHeading: string;
    guidesLink: string;
    aboutLink: string;
    contactLink: string;
    dmcaLink: string;
    privacyLink: string;
    termsLink: string;
    rightsLine: string;
  };
  platformOverrides: Record<
    string,
    {
      name: string;
      short: string;
      blurb: string;
      h1: string;
      seoTitle: string;
      seoDescription: string;
      intro: string[];
      supports: string[];
      tips: string[];
      limits: string[];
      faqs: { q: string; a: string }[];
    }
  >;
  toolKeywordPrefixes: {
    videoDownloader: string;
    reelsDownloader: string;
    shortsDownloader: string;
    noWatermark: string;
    toMp3: string;
    toMp4: string;
    audioDownloader: string;
    photoDownloader: string;
    imageDownloader: string;
    gifDownloader: string;
    musicDownloader: string;
    thumbnailDownloader: string;
    soundDownloader: string;
    carouselDownloader: string;
    igtvDownloader: string;
    mediaViewer: string;
  };
}
