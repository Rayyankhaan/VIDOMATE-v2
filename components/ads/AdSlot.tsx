"use client";

import { useEffect, useRef, useState } from "react";
import { isAdsterraEnabled } from "@/lib/ads/adsterra";
import { CONSENT_UPDATED_EVENT, readConsent, trackEvent } from "@/lib/analytics/events";
import { AdsterraNativeBanner } from "./AdsterraNativeBanner";
import { AdsterraResponsiveBanner } from "./AdsterraResponsiveBanner";

export type AdPlacement = "below-tool" | "in-content" | "footer";

type NonAdsterraNetwork = "monetag" | "adsense" | "none";

function getLegacyNetwork(): NonAdsterraNetwork {
  if (process.env.NEXT_PUBLIC_ADS_ENABLED !== "true") return "none";
  const n = (process.env.NEXT_PUBLIC_AD_NETWORK || "").trim().toLowerCase();
  if (n === "monetag" || n === "adsense") return n;
  return "none";
}

function getLegacySlotConfig(
  network: NonAdsterraNetwork,
  placement: AdPlacement
): { valid: boolean; key: string; client?: string } {
  if (network === "monetag") {
    const key =
      (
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
    const key =
      (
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
 * Unified banner-only AdSlot router:
 * - Uses reusable Adsterra components by default (Native below tool, Responsive 728x90/320x50 in-content).
 * - Suppresses footer placement for Adsterra to avoid duplicate footer ad requests.
 * - Preserves optional Monetag / AdSense fallback when configured via NEXT_PUBLIC_AD_NETWORK.
 */
export function AdSlot({ placement, className = "" }: { placement: AdPlacement; className?: string }) {
  if (isAdsterraEnabled()) {
    if (placement === "below-tool") {
      return <AdsterraNativeBanner className={className} />;
    }
    if (placement === "in-content") {
      return <AdsterraResponsiveBanner className={className} placement="in-content" />;
    }
    return null;
  }

  return <LegacyAdSlot placement={placement} className={className} />;
}

function LegacyAdSlot({ placement, className = "" }: { placement: AdPlacement; className?: string }) {
  const network = getLegacyNetwork();
  const cfg = getLegacySlotConfig(network, placement);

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

    if (network === "monetag") {
      const script = document.createElement("script");
      script.async = true;
      script.dataset.cfasync = "false";
      script.src = "https://alwingulla.com/88/tag.min.js";
      script.dataset.zone = cfg.key;
      hostEl.appendChild(script);
    }
  }, [cfg.valid, cfg.key, consented, inView, network, placement]);

  if (!cfg.valid || !consented) return null;

  const mobileSizeClass =
    placement === "below-tool"
      ? "min-h-[50px] max-w-[320px] sm:min-h-[90px] sm:max-w-[728px]"
      : "min-h-[250px] max-w-[300px] sm:min-h-[90px] sm:max-w-[728px]";

  return (
    <aside aria-label="Advertisement" className={`container-x ${className}`}>
      <div ref={containerRef} className="mx-auto flex w-full max-w-[760px] flex-col items-center">
        <span className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted/75">
          Advertisement
        </span>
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
