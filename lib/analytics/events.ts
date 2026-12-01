"use client";

import { track } from "@vercel/analytics";

export interface ConsentPreferences {
  analytics: boolean;
  ads: boolean;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = "vm-consent";
export const CONSENT_UPDATED_EVENT = "vm-consent-updated";
export const CONSENT_OPEN_EVENT = "vm-open-consent";

export function readConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.analytics !== "boolean" || typeof parsed.ads !== "boolean") return null;
    return {
      analytics: parsed.analytics,
      ads: parsed.ads,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsent(prefs: { analytics: boolean; ads: boolean }): ConsentPreferences {
  const full: ConsentPreferences = {
    analytics: prefs.analytics,
    ads: prefs.ads,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(full));
  } catch {
    /* ignore storage failures */
  }
  syncGoogleConsentMode(full);
  window.dispatchEvent(new CustomEvent(CONSENT_UPDATED_EVENT, { detail: full }));
  return full;
}

export function syncGoogleConsentMode(prefs: ConsentPreferences) {
  if (typeof window === "undefined") return;
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", {
      analytics_storage: prefs.analytics ? "granted" : "denied",
      ad_storage: prefs.ads ? "granted" : "denied",
      ad_user_data: prefs.ads ? "granted" : "denied",
      ad_personalization: prefs.ads ? "granted" : "denied",
    });
  }
}

type EventValue = string | number | boolean | null | undefined;

export type VidoMateEventName =
  | "platform_page_view"
  | "platform_selected"
  | "search"
  | "paste"
  | "url_submit"
  | "analyze_success"
  | "analyze_error"
  | "video_download_attempt"
  | "video_download_success"
  | "file_download"
  | "download_error"
  | "outbound_click"
  | "ad_impression";

const SENSITIVE_KEY_RE = /(url|href|token|password|passwd|secret|email|cookie|query)/i;

export function safeHost(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname;
  } catch {
    return "";
  }
}

/**
 * Privacy-safe client event tracker for GA4 (via GTM dataLayer/gtag) and Vercel Analytics.
 * Sends only coarse platform/status/format properties, never submitted URLs, tokens, or PII.
 */
export function trackEvent(name: VidoMateEventName, props: Record<string, EventValue> = {}) {
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(props)) {
    if (SENSITIVE_KEY_RE.test(k)) continue;
    if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
      clean[k] = v;
    }
  }

  if (typeof window !== "undefined" && typeof clean.page_path !== "string") {
    clean.page_path = window.location.pathname;
  }

  const consent = readConsent();
  if (consent && !consent.analytics) return;

  try {
    track(name, clean);
  } catch {
    /* ignore analytics errors */
  }

  if (typeof window !== "undefined") {
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag === "function") {
      w.gtag("event", name, clean);
    }
  }
}
