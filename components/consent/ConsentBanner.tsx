"use client";

import { Cookie, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_OPEN_EVENT, readConsent, saveConsent, syncGoogleConsentMode } from "@/lib/analytics/events";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [ads, setAds] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setAds(existing.ads);
      syncGoogleConsentMode(existing);
    } else {
      setVisible(true);
    }

    const onOpen = () => {
      const current = readConsent();
      if (current) {
        setAnalytics(current.analytics);
        setAds(current.ads);
      }
      setCustomize(true);
      setVisible(true);
    };

    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, []);

  if (!visible) return null;

  function acceptAll() {
    saveConsent({ analytics: true, ads: true });
    setVisible(false);
    setCustomize(false);
  }

  function essentialOnly() {
    saveConsent({ analytics: false, ads: false });
    setVisible(false);
    setCustomize(false);
  }

  function saveCustom() {
    saveConsent({ analytics, ads });
    setVisible(false);
    setCustomize(false);
  }

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent and privacy preferences"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md rounded-2xl border border-fg/15 bg-surface/95 p-4 shadow-2xl backdrop-blur-2xl sm:left-auto sm:right-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-fg">
          <Cookie className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>Cookie &amp; Privacy Consent</span>
        </div>
        <button
          type="button"
          onClick={essentialOnly}
          aria-label="Use essential storage only and close"
          className="rounded-lg p-1 text-muted transition hover:bg-fg/10 hover:text-fg"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-muted">
        We use essential browser storage for your theme choice and optional cookies for analytics and banner ads (GDPR, CCPA &amp; India DPDP consent mode). Read our{" "}
        <Link href="/privacy" className="text-accent underline-offset-4 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>

      {customize && (
        <div className="mt-3 space-y-2 rounded-xl border border-fg/10 bg-bg/70 p-3 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-fg">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Essential preferences
            </span>
            <span className="font-mono text-[11px] text-muted">Always on</span>
          </div>
          <label className="flex cursor-pointer items-center justify-between gap-3 pt-1">
            <span className="text-fg/90">Analytics (GA4 &amp; usage events)</span>
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="h-4 w-4 accent-primary" />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-3 pt-1">
            <span className="text-fg/90">Advertising partners (banner ads)</span>
            <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} className="h-4 w-4 accent-primary" />
          </label>
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button type="button" onClick={acceptAll} className="btn-primary !px-3.5 !py-2 !text-xs">
          Accept all
        </button>
        {customize ? (
          <button type="button" onClick={saveCustom} className="btn-ghost !px-3.5 !py-2 !text-xs">
            Save choices
          </button>
        ) : (
          <button type="button" onClick={() => setCustomize(true)} className="btn-ghost !px-3.5 !py-2 !text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Customize
          </button>
        )}
        <button type="button" onClick={essentialOnly} className="ml-auto text-xs font-medium text-muted transition hover:text-fg">
          Reject optional
        </button>
      </div>
    </aside>
  );
}
