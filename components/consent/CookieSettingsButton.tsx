"use client";

import { CONSENT_OPEN_EVENT } from "@/lib/analytics/events";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT))}
      className="text-left text-sm text-muted transition hover:text-fg"
    >
      Privacy &amp; Cookie Settings
    </button>
  );
}
