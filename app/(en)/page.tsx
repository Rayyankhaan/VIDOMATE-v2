import type { Metadata } from "next";
import { AdsterraNativeBanner } from "@/components/ads/AdsterraNativeBanner";
import { AdsterraResponsiveBanner } from "@/components/ads/AdsterraResponsiveBanner";
import { FAQ } from "@/components/home/FAQ";
import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PlatformGrid } from "@/components/home/PlatformGrid";
import { PopularTools } from "@/components/home/PopularTools";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOME_FAQS } from "@/lib/content/home";
import { homeAlternates } from "@/lib/i18n";
import { faqLd, siteLd, webAppLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "VidoMate – Multi-Platform Video & Media Downloader",
  absoluteTitle: true,
  description:
    "Paste a public video link from TikTok, Dailymotion, Pinterest, Instagram, Facebook, Reddit, Threads or YouTube to check resolutions and download MP4s.",
  path: "/",
  languages: homeAlternates(),
  keywords: [
    "video downloader",
    "TikTok video downloader",
    "Instagram Reels downloader",
    "Dailymotion MP4 downloader",
    "Reddit video downloader",
    "Pinterest video downloader",
    "VidoMate",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          ...siteLd(),
          webAppLd(SITE.name, SITE.description, "/", [
            "Automatic platform and media-type recognition across 8 platforms",
            "Genuine resolution and container inspection",
            "FFmpeg HLS remuxing and audio+video faststart MP4 packaging",
            "SSRF-protected URL validation and 15-minute temporary tokens",
          ]),
          faqLd(HOME_FAQS),
        ]}
      />
      <Hero />
      <AdsterraNativeBanner className="pt-8" />
      <div className="below-fold">
        <PlatformGrid />
        <PopularTools />
        <AdsterraResponsiveBanner className="pt-16" placement="homepage-mid" />
        <HowItWorks />
        <Features />
        <FAQ faqs={HOME_FAQS} />
      </div>
    </>
  );
}
