"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ADSTERRA_UNITS,
  claimAdsterraZone,
  isAdsterraEnabled,
  releaseAdsterraZone,
  useAdConsent,
} from "@/lib/ads/adsterra";
import { trackEvent } from "@/lib/analytics/events";

/**
 * Adsterra Native Banner placement.
 * - Client-only script injection targeting #container-dfe70fab9e588a6614b4d47cf173a763.
 * - Guards against React Strict Mode double execution and multiple mounts on the same page.
 */
export function AdsterraNativeBanner({ className = "" }: { className?: string }) {
  const enabled = isAdsterraEnabled();
  const consented = useAdConsent();
  const ownerId = useId();
  const slotRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [blockedDuplicate, setBlockedDuplicate] = useState(false);

  // Claim native zone deterministically on mount while enabled & consented.
  useEffect(() => {
    if (!enabled || !consented) {
      setBlockedDuplicate(false);
      return;
    }
    const { key } = ADSTERRA_UNITS.native;
    if (!claimAdsterraZone(key, ownerId)) {
      setBlockedDuplicate(true);
      return;
    }
    setBlockedDuplicate(false);
    return () => {
      releaseAdsterraZone(key, ownerId);
    };
  }, [enabled, consented, ownerId]);

  useEffect(() => {
    if (!enabled || !consented || blockedDuplicate || inView) return;
    const el = slotRef.current;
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
  }, [enabled, consented, blockedDuplicate, inView]);

  useEffect(() => {
    if (!enabled || !consented || blockedDuplicate || !inView) return;
    const hostEl = slotRef.current;
    const containerEl = containerRef.current;
    if (!hostEl || !containerEl) return;

    containerEl.replaceChildren();

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.src = ADSTERRA_UNITS.native.scriptUrl;

    hostEl.insertBefore(script, containerEl);
    trackEvent("ad_impression", { placement: "native", network: "adsterra" });

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      containerEl.replaceChildren();
    };
  }, [enabled, consented, blockedDuplicate, inView]);

  if (!enabled || !consented || blockedDuplicate) return null;

  return (
    <aside aria-label="Advertisement" className={`container-x ${className}`}>
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <span className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted/75">
          Advertisement
        </span>
        <div
          ref={slotRef}
          className="w-full max-w-full overflow-hidden rounded-2xl border border-fg/10 bg-surface/55 p-3 backdrop-blur-xl sm:p-4"
        >
          <div
            ref={containerRef}
            id={ADSTERRA_UNITS.native.containerId}
            className="min-h-[90px] w-full overflow-hidden text-center"
          />
        </div>
      </div>
    </aside>
  );
}
