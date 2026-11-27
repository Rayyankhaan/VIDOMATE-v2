"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_UPDATED_EVENT, readConsent } from "@/lib/analytics/events";

export function AdSenseScript({ client }: { client: string }) {
  const validClient = /^ca-pub-\d{10,20}$/.test(client);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!validClient) return;
    const check = () => {
      const c = readConsent();
      setAllowed(Boolean(c?.ads));
    };
    check();
    window.addEventListener(CONSENT_UPDATED_EVENT, check);
    return () => window.removeEventListener(CONSENT_UPDATED_EVENT, check);
  }, [validClient]);

  if (!validClient || !allowed) return null;

  return (
    <Script
      id="vidomate-adsense"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`}
    />
  );
}
