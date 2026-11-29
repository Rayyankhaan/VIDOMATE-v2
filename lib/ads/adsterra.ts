"use client";

import { useEffect, useState } from "react";
import { CONSENT_UPDATED_EVENT, readConsent } from "@/lib/analytics/events";

export interface AdsterraBannerUnit {
  key: string;
  width: number;
  height: number;
  scriptUrl: string;
}

export const ADSTERRA_ORIGIN = "https://bellnewyork.org";

export const ADSTERRA_UNITS = {
  native: {
    key: "dfe70fab9e588a6614b4d47cf173a763",
    containerId: "container-dfe70fab9e588a6614b4d47cf173a763",
    scriptUrl: `${ADSTERRA_ORIGIN}/21/dfe70fab9e588a6614b4d47cf173a763`,
  },
  desktop728x90: {
    key: (process.env.NEXT_PUBLIC_ADSTERRA_KEY_MID || "").trim() || "3dc037ff0098c93c35559a279035f978",
    width: 728,
    height: 90,
    scriptUrl: `${ADSTERRA_ORIGIN}/22/${
      (process.env.NEXT_PUBLIC_ADSTERRA_KEY_MID || "").trim() || "3dc037ff0098c93c35559a279035f978"
    }`,
  },
  mobile320x50: {
    key: (process.env.NEXT_PUBLIC_ADSTERRA_KEY_MOBILE || "").trim() || "f547896457c823692ca0b4824eac1a22",
    width: 320,
    height: 50,
    scriptUrl: `${ADSTERRA_ORIGIN}/22/${
      (process.env.NEXT_PUBLIC_ADSTERRA_KEY_MOBILE || "").trim() || "f547896457c823692ca0b4824eac1a22"
    }`,
  },
} as const;

/**
 * Adsterra approved units run unless explicitly disabled via NEXT_PUBLIC_ADS_ENABLED=false
 * or overridden by another selected network (e.g., adsense / monetag).
 */
export function isAdsterraEnabled(): boolean {
  if (process.env.NEXT_PUBLIC_ADS_ENABLED === "false") return false;
  const net = (process.env.NEXT_PUBLIC_AD_NETWORK || "").trim().toLowerCase();
  if (net && net !== "adsterra" && net !== "none") return false;
  return true;
}

/** React hook syncing with VidoMate's GDPR/CCPA/DPDP Consent Mode v2 storage. */
export function useAdConsent(): boolean {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const sync = () => setConsented(Boolean(readConsent()?.ads));
    sync();
    window.addEventListener(CONSENT_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CONSENT_UPDATED_EVENT, sync);
  }, []);

  return consented;
}

// Module-level active zone registry prevents duplicate Adsterra requests for the same zone key on one page.
const activeZoneOwners = new Map<string, string>();
const zoneListeners = new Set<() => void>();

function notifyZoneListeners() {
  for (const fn of zoneListeners) {
    try {
      fn();
    } catch {
      /* ignore subscriber errors */
    }
  }
}

export function claimAdsterraZone(zoneKey: string, ownerId: string): boolean {
  const current = activeZoneOwners.get(zoneKey);
  if (current && current !== ownerId) {
    return false;
  }
  activeZoneOwners.set(zoneKey, ownerId);
  notifyZoneListeners();
  return true;
}

export function releaseAdsterraZone(zoneKey: string, ownerId: string) {
  if (activeZoneOwners.get(zoneKey) === ownerId) {
    activeZoneOwners.delete(zoneKey);
    notifyZoneListeners();
  }
}

export function hasActiveAdsterraZone(zoneKey: string): boolean {
  return activeZoneOwners.has(zoneKey);
}

export function subscribeActiveAdsterraZones(cb: () => void): () => void {
  zoneListeners.add(cb);
  return () => {
    zoneListeners.delete(cb);
  };
}

// Serializes window.atOptions assignments so concurrent banners never overwrite each other's config.
let atOptionsQueue: Promise<void> = Promise.resolve();

export function enqueueAtOptionsBanner(
  hostEl: HTMLElement,
  unit: AdsterraBannerUnit,
  isCancelled: () => boolean
): Promise<void> {
  const task = atOptionsQueue.then(
    () =>
      new Promise<void>((resolve) => {
        if (isCancelled() || !hostEl.isConnected) {
          resolve();
          return;
        }

        hostEl.replaceChildren();

        const w = window as Window & { atOptions?: Record<string, unknown> };
        w.atOptions = {
          key: unit.key,
          format: "iframe",
          height: unit.height,
          width: unit.width,
          params: {},
        };

        const script = document.createElement("script");
        script.setAttribute("data-cfasync", "false");
        script.async = true;
        script.src = unit.scriptUrl;

        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (isCancelled()) {
            hostEl.replaceChildren();
          }
          resolve();
        };

        const timer = window.setTimeout(finish, 6000);
        script.addEventListener("load", finish, { once: true });
        script.addEventListener("error", finish, { once: true });

        hostEl.appendChild(script);
      })
  );

  atOptionsQueue = task.catch(() => undefined);
  return task;
}
