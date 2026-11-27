"use client";

import { AdSlot, type AdPlacement } from "./AdSlot";

const MAP: Record<"top" | "mid" | "bottom", AdPlacement> = {
  top: "below-tool",
  mid: "in-content",
  bottom: "footer",
};

export function AdBanner({ placement, className = "" }: { placement: "top" | "mid" | "bottom"; className?: string }) {
  return <AdSlot placement={MAP[placement]} className={className} />;
}
