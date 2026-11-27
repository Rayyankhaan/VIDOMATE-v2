import type { FormatMatrixRow, SectionHeadings } from "@/lib/platforms/catalog";
import type { PlatformId } from "@/types/platform";

export interface ToolExtraSection {
  heading: string;
  paragraphs: string[];
}

export interface ToolPage {
  platform: PlatformId;
  slug: string;
  name: string;
  /** Must be <= 48 chars so rendered "<title> | VidoMate" stays under 60 chars. */
  seoTitle: string;
  /** Must be 120–155 chars and contain the target keyword. */
  description: string;
  h1: string;
  lead: string;
  updatedAt: string;
  noindex?: boolean;
  noindexReason?: string;
  headings: SectionHeadings;
  about: string[];
  urlFormats: string[];
  formatTable: FormatMatrixRow[];
  extraSections: ToolExtraSection[];
  noun: string;
  where: string;
  supports: string[];
  tips: string[];
  limits: string[];
  troubleshooting: { issue: string; fix: string }[];
  permissionsNote: string;
  faqs: { q: string; a: string }[];
  related: string[];
  popular?: boolean;
}

export interface ComingSoonToolPage {
  platform: "x";
  platformName: string;
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  h1: string;
  lead: string;
  updatedAt: string;
  noindex: true;
  noindexReason: string;
  about: string[];
  urlFormats: string[];
  limits: string[];
  faqs: { q: string; a: string }[];
}

export function toolPath(t: Pick<ToolPage, "platform" | "slug">): string {
  return `/${t.platform}/${t.slug}`;
}

export function stepsFor(t: Pick<ToolPage, "noun" | "where">): { title: string; body: string }[] {
  return [
    { title: `Copy the ${t.noun} URL`, body: t.where },
    {
      title: `Paste the ${t.noun} link into VidoMate`,
      body: `Drop the URL into the VidoMate input box above (or click Paste) and press Download video. VidoMate validates the host and checks exposed streams automatically.`,
    },
    {
      title: `Pick a genuine quality and save`,
      body: `Review the real MP4 resolutions, audio containers, or JPG images detected for your ${t.noun}, preview if available, and download straight to your device.`,
    },
  ];
}
