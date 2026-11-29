"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ADSTERRA_ORIGIN,
  ADSTERRA_UNITS,
  type AdsterraBannerUnit,
  claimAdsterraZone,
  enqueueAtOptionsBanner,
  isAdsterraEnabled,
  releaseAdsterraZone,
  useAdConsent,
} from "@/lib/ads/adsterra";
import { trackEvent } from "@/lib/analytics/events";

type BreakpointMode = "desktop" | "mobile";

function buildUnit(mode: BreakpointMode, desktopKey?: string, mobileKey?: string): AdsterraBannerUnit {
  if (mode === "desktop") {
    const key = (desktopKey || "").trim() || ADSTERRA_UNITS.desktop728x90.key;
    return {
      key,
      width: 728,
      height: 90,
      scriptUrl: `${ADSTERRA_ORIGIN}/22/${key}`,
    };
  }
  const key = (mobileKey || "").trim() || ADSTERRA_UNITS.mobile320x50.key;
  return {
    key,
    width: 320,
    height: 50,
    scriptUrl: `${ADSTERRA_ORIGIN}/22/${key}`,
  };
}

/**
 * Reusable Adsterra Responsive Banner:
 * - Desktop (>= 768px): loads ONLY 728×90 banner (3dc037ff0098c93c35559a279035f978).
 * - Mobile (< 768px): loads ONLY 320×50 banner (f547896457c823692ca0b4824eac1a22).
 * - Uses matchMedia + serialized atOptions queue so desktop/mobile units never load simultaneously or collide.
 */
export function AdsterraResponsiveBanner({
  className = "",
  desktopKey,
  mobileKey,
  placement = "in-content",
}: {
  className?: string;
  desktopKey?: string;
  mobileKey?: string;
  placement?: string;
}) {
  const enabled = isAdsterraEnabled();
  const consented = useAdConsent();
  const ownerId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const slotBodyRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<BreakpointMode | null>(null);
  const [inView, setInView] = useState(false);
  const [blockedDuplicate, setBlockedDuplicate] = useState(false);

  // Detect active breakpoint strictly on client so desktop and mobile scripts never mount together.
  useEffect(() => {
    if (!enabled || !consented || typeof window === "undefined") {
      setMode(null);
      return;
    }

    const mql = window.matchMedia("(min-width: 768px)");
    const syncMode = () => setMode(mql.matches ? "desktop" : "mobile");
    syncMode();

    mql.addEventListener("change", syncMode);
    return () => mql.removeEventListener("change", syncMode);
  }, [enabled, consented]);

  // Reserve active zone immediately upon mode detection so duplicate footer slots stay suppressed.
  useEffect(() => {
    if (!enabled || !consented || !mode) {
      setBlockedDuplicate(false);
      return;
    }
    const unit = buildUnit(mode, desktopKey, mobileKey);
    if (!claimAdsterraZone(unit.key, ownerId)) {
      setBlockedDuplicate(true);
      return;
    }
    setBlockedDuplicate(false);
    return () => {
      releaseAdsterraZone(unit.key, ownerId);
    };
  }, [enabled, consented, mode, desktopKey, mobileKey, ownerId]);

  useEffect(() => {
    if (!enabled || !consented || !mode || blockedDuplicate || inView) return;
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, consented, mode, blockedDuplicate, inView]);

  useEffect(() => {
    if (!enabled || !consented || !mode || blockedDuplicate || !inView) return;
    const hostEl = slotBodyRef.current;
    if (!hostEl) return;

    const unit = buildUnit(mode, desktopKey, mobileKey);
    let cancelled = false;

    void enqueueAtOptionsBanner(hostEl, unit, () => cancelled).then(() => {
      if (!cancelled) {
        trackEvent("ad_impression", { placement, size: `${unit.width}x${unit.height}`, network: "adsterra" });
      }
    });

    return () => {
      cancelled = true;
      hostEl.replaceChildren();
    };
  }, [enabled, consented, mode, blockedDuplicate, inView, desktopKey, mobileKey, placement]);

  if (!enabled || !consented || !mode || blockedDuplicate) return null;

  const boxSizeClass =
    mode === "desktop" ? "h-[90px] w-full max-w-[728px]" : "h-[50px] w-full max-w-[320px]";

  return (
    <aside aria-label="Advertisement" className={`container-x ${className}`}>
      <div ref={wrapperRef} className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <span className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted/75">
          Advertisement
        </span>
        <div
          ref={slotBodyRef}
          className={`flex items-center justify-center overflow-hidden rounded-xl border border-fg/10 bg-surface/55 backdrop-blur-xl ${boxSizeClass}`}
        />
      </div>
    </aside>
  );
}
