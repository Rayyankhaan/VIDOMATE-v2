import { GUIDES_PART_1 } from "./part1";
import { GUIDES_PART_2 } from "./part2";
import { GUIDES_PART_3 } from "./part3";
import { GUIDES_PART_4 } from "./part4";
import type { GuideItem } from "./types";

export type { GuideItem, GuideSection } from "./types";

export const GUIDES: GuideItem[] = [
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
  ...GUIDES_PART_3,
  ...GUIDES_PART_4,
];

export const GUIDE_CATEGORIES: GuideItem["category"][] = [
  "Platform How-To",
  "Formats & Quality",
  "Mobile & Privacy",
  "Troubleshooting",
];

export function getGuide(slug: string): GuideItem | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
