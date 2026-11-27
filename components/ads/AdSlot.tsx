"use client";

import { useEffect, useRef, useState } from "react";
import { CONSENT_UPDATED_EVENT, readConsent, trackEvent } from "@/lib/analytics/events";

export type AdPlacement = "below-tool" | "in-content" | "footer";

type Network = "adsterra" | "monetag" | "adsense" | "none";

function getNetwork(): Network {
  if (process.env.NEXT_PUBLIC_ADS_ENABLED !== "true") return "none";
  const n = (process.env.NEXT_PUBLIC_AD_NETWORK || "").trim().toLowerCase();
  if (n === "adsterra" || n === "monetag" || n === "adsense") return n;
  return "none";
}

function getSlotConfig(network: Network, placement: AdPlacement): { valid: boolean; key: string; host?: string; client?: string } {
  if (network === "adsterra") {
    const host = (process.env.NEXT_PUBLIC_ADSTERRA_HOST || "").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    const key = (
      placement === "below-tool"
        ? process.env.NEXT_PUBLIC_ADSTERRA_KEY_TOP
        : placement === "in-content"
          ? process.env.NEXT_PUBLIC_ADSTERRA_KEY_MID
          : process.env.NEXT_PUBLIC_ADSTERRA_KEY_BOTTOM
    )?.trim() ?? "";
    const safeHost = /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(host) ? host : "";
    const safeKey = /^[a-f0-9]{16,40}$/i.test(key) ? key : "";
    return { valid: Boolean(safeHost && safeKey), key: safeKey, host: safeHost };
  }

  if (network === "monetag") {
    const key = (
      placement === "below-tool"
        ? process.env.NEXT_PUBLIC_MONETAG_ZONE_TOP
        : placement === "in-content"
          ? process.env.NEXT_PUBLIC_MONETAG_ZONE_MID
          : process.env.NEXT_PUBLIC_MONETAG_ZONE_BOTTOM
    )?.trim() ?? "";
    return { valid: /^\d{5,12}$/.test(key), key };
  }

  if (network === "adsense") {
    const client = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "").trim();
    const key = (
      placement === "below-tool"
        ? process.env.NEXT_PUBLIC_AD_SLOT_TOP
        : placement === "in-content"
          ? process.env.NEXT_PUBLIC_AD_SLOT_MID
          : process.env.NEXT_PUBLIC_AD_SLOT_BOTTOM
    )?.trim() ?? "";
    return { valid: /^ca-pub-\d{10,20}$/.test(client) && /^\d{6,16}$/.test(key), key, client };
  }

  return { valid: false, key: "" };
}

/**
 * Reusable banner-only ad slot:
 * - Gated by NEXT_PUBLIC_ADS_ENABLED=true, valid provider config, and user ad consent (no empty placeholders).
 * - Fixed dimensions (728x90 desktop, 320x50 below-tool / 300x250 in-content & footer on mobile) to prevent CLS.
 * - Lazy-loaded via IntersectionObserver.
 * - Strictly display banners only (zero popups, auto-redirects, or download-mimicking buttons).
 */
export function AdSlot({ placement, className = "" }: { placement: AdPlacement; className?: string }) {
  const network = getNetwork();
  const cfg = getSlotConfig(network, placement);

  const [consented, setConsented] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const slotBodyRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    if (!cfg.valid) return;
    const sync = () => setConsented(Boolean(readConsent()?.ads));
    sync();
    window.addEventListener(CONSENT_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CONSENT_UPDATED_EVENT, sync);
  }, [cfg.valid]);

  useEffect(() => {
    if (!cfg.valid || !consented || inView) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [cfg.valid, consented, inView]);

  useEffect(() => {
    if (!cfg.valid || !consented || !inView || mountedRef.current) return;
    mountedRef.current = true;
    trackEvent("ad_impression", { placement, network });

    if (network === "adsense") {
      try {
        const w = window as Window & { adsbygoogle?: unknown[] };
        w.adsbygoogle = w.adsbygoogle || [];
        w.adsbygoogle.push({});
      } catch {
        /* ignore blocked ad scripts */
      }
      return;
    }

    const hostEl = slotBodyRef.current;
    if (!hostEl) return;

    if (network === "adsterra" && cfg.host) {
      const isMobile = window.innerWidth < 640;
      const width = isMobile ? (placement === "below-tool" ? 320 : 300) : 728;
      const height = isMobile ? (placement === "below-tool" ? 50 : 250) : 90;

      const w = window as Window & { atOptions?: Record<string, unknown> };
      w.atOptions = {
        key: cfg.key,
        format: "iframe",
        height,
        width,
        params: {},
      };
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://${cfg.host}/${cfg.key}/invoke.js`;
      hostEl.appendChild(script);
    } else if (network === "monetag") {
      const script = document.createElement("script");
      script.async = true;
      script.dataset.cfasync = "false";
      script.src = `https://alwingulla.com/88/tag.min.js`;
      script.dataset.zone = cfg.key;
      hostEl.appendChild(script);
    }
  }, [cfg.valid, cfg.host, cfg.key, consented, inView, network, placement]);

  if (!cfg.valid || !consented) return null;

  const mobileSizeClass =
    placement === "below-tool" ? "min-h-[50px] max-w-[320px] sm:min-h-[90px] sm:max-w-[728px]" : "min-h-[250px] max-w-[300px] sm:min-h-[90px] sm:max-w-[728px]";

  return (
    <aside aria-label="Advertisement" className={`container-x ${className}`}>
      <div ref={containerRef} className="mx-auto flex w-full max-w-[760px] flex-col items-center">
        <span className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted/75">Advertisement</span>
        <div
          ref={slotBodyRef}
          className={`flex w-full items-center justify-center overflow-hidden rounded-xl border border-fg/10 bg-surface/60 backdrop-blur-xl ${mobileSizeClass}`}
        >
          {network === "adsense" && cfg.client && (
            <ins
              className="adsbygoogle block w-full"
              style={{ display: "block", minHeight: "90px" }}
              data-ad-client={cfg.client}
              data-ad-slot={cfg.key}
              data-ad-format="horizontal"
              data-full-width-responsive="true"
            />
          )}
        </div>
      </div>
    </aside>
  );
}
