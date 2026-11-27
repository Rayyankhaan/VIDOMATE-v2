import type { PlatformId } from "@/types/platform";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
}

export interface GuideItem {
  slug: string;
  title: string;
  /** Must be <= 48 chars so rendered "<title> | VidoMate" stays < 60 chars. */
  seoTitle: string;
  /** Must be 120–155 chars. */
  description: string;
  category: "Platform How-To" | "Formats & Quality" | "Mobile & Privacy" | "Troubleshooting";
  platform?: PlatformId;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  /** 40–60 word direct answer snippet placed directly under the H1 for AEO/GEO. */
  quickAnswer: string;
  intro: string;
  steps: { title: string; body: string }[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  relatedTools: string[];
}
