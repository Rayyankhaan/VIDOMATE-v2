import type { PlatformId } from "@/types/platform";
import { INSTAGRAM_TOOLS } from "./instagram";
import { SOCIAL_TOOLS, COMING_SOON_TOOLS } from "./social";
import { TIKTOK_TOOLS } from "./tiktok";
import type { ComingSoonToolPage, ToolPage } from "./types";
import { YOUTUBE_TOOLS } from "./youtube";

export { COMING_SOON_TOOLS } from "./social";
export { toolPath, stepsFor } from "./types";
export type { ComingSoonToolPage, ToolExtraSection, ToolPage } from "./types";

export const TOOLS: ToolPage[] = [...YOUTUBE_TOOLS, ...INSTAGRAM_TOOLS, ...TIKTOK_TOOLS, ...SOCIAL_TOOLS];

export const INDEXABLE_TOOLS: ToolPage[] = TOOLS.filter((t) => !t.noindex);

export const NOINDEX_TOOLS: ToolPage[] = TOOLS.filter((t) => Boolean(t.noindex));

export const POPULAR_TOOLS: ToolPage[] = INDEXABLE_TOOLS.filter((t) => Boolean(t.popular));

export function getTool(platform: string, slug: string): ToolPage | undefined {
  return TOOLS.find((t) => t.platform === platform && t.slug === slug);
}

export function getToolsFor(platform: PlatformId, opts?: { includeNoindex?: boolean }): ToolPage[] {
  const list = TOOLS.filter((t) => t.platform === platform);
  if (opts?.includeNoindex) return list;
  return list.filter((t) => !t.noindex);
}

export function getComingSoonTool(platform: string, slug: string): ComingSoonToolPage | undefined {
  return COMING_SOON_TOOLS.find((t) => t.platform === platform && t.slug === slug);
}
