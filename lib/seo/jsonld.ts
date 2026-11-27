import { ENTITY_DESCRIPTION, SITE, absoluteUrl } from "@/lib/site";

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function webAppLd(
  name: string,
  description: string,
  path: string,
  featureList?: string[],
  dateModified: string = SITE.updatedAt,
  inLanguage: string = "en"
) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web, Windows, macOS, iOS, Android",
    dateModified,
    ...(featureList && featureList.length > 0 ? { featureList } : {}),
    author: {
      "@type": "Organization",
      name: SITE.author,
      url: absoluteUrl("/about"),
    },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: SITE.name,
      url: SITE.url,
    },
  };
}

export function articleHowToLd(opts: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  crumbs: { name: string; path: string }[];
}) {
  const url = absoluteUrl(opts.path);
  return [
    breadcrumbLd(opts.crumbs),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: opts.title,
      description: opts.description,
      mainEntityOfPage: url,
      url,
      datePublished: opts.publishedAt,
      dateModified: opts.updatedAt,
      inLanguage: "en",
      image: absoluteUrl("/opengraph-image"),
      author: {
        "@type": "Organization",
        name: SITE.author,
        url: absoluteUrl("/about"),
      },
      publisher: {
        "@type": "Organization",
        "@id": absoluteUrl("/#organization"),
        name: SITE.name,
        url: SITE.url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: opts.title,
      description: opts.description,
      step: opts.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: s.body,
      })),
    },
    faqLd(opts.faqs),
  ];
}

export function siteLd(inLanguage = "en-US") {
  const orgId = absoluteUrl("/#organization");
  const websiteId = absoluteUrl("/#website");
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: SITE.name,
      url: SITE.url,
      description: ENTITY_DESCRIPTION,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.svg"),
      },
      ...(SITE.sameAs.length > 0 ? { sameAs: SITE.sameAs } : {}),
      publishingPrinciples: absoluteUrl("/terms"),
      ...(SITE.contactEmail
        ? {
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer support",
              email: SITE.contactEmail,
              url: absoluteUrl("/contact"),
            },
          }
        : {
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer support",
              url: absoluteUrl("/contact"),
            },
          }),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE.name,
      url: SITE.url,
      description: ENTITY_DESCRIPTION,
      inLanguage,
      publisher: { "@id": orgId },
    },
  ];
}
