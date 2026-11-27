"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/events";
import type { PlatformId } from "@/types/platform";

export function PlatformViewTracker({ platform, tool }: { platform: PlatformId; tool?: string }) {
  useEffect(() => {
    trackEvent("platform_page_view", { platform, tool: tool ?? "overview" });
  }, [platform, tool]);

  return null;
}
