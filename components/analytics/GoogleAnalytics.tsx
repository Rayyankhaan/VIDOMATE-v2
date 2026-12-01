"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_UPDATED_EVENT, readConsent, syncGoogleConsentMode } from "@/lib/analytics/events";

export function GoogleAnalytics({ measurementId, hasGoogleTag = false }: { measurementId: string; hasGoogleTag?: boolean }) {
  const validId = /^G-[A-Z0-9]{6,16}$/i.test(measurementId);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!validId) return;
    const sync = () => {
      const c = readConsent();
      if (c?.analytics) {
        setEnabled(true);
        syncGoogleConsentMode(c);
      } else {
        setEnabled(false);
      }
    };
    sync();
    window.addEventListener(CONSENT_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CONSENT_UPDATED_EVENT, sync);
  }, [validId]);

  if (!validId || !enabled) return null;

  return (
    <>
      {!hasGoogleTag && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`} strategy="afterInteractive" />
      )}
      <Script id="vidomate-ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            'analytics_storage': 'granted',
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied'
          });
          gtag('js', new Date());
          gtag('config', '${measurementId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
