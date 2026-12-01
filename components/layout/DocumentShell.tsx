import { Analytics } from "@vercel/analytics/next";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getPlatformNamesMap } from "@/lib/i18n";
import type { LocaleDictionary } from "@/lib/i18n/types";
import { SITE } from "@/lib/site";

const THEME_SCRIPT = `try{var t=localStorage.getItem('vm-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export function DocumentShell({
  children,
  dict,
}: {
  children: React.ReactNode;
  dict?: LocaleDictionary;
}) {
  const lang = dict?.meta.code ?? "en";
  const dir = dict?.meta.dir ?? "ltr";
  const localePrefix = dict ? `/${dict.meta.code}` : "";
  const platformNames = dict ? getPlatformNamesMap(dict) : undefined;

  const hasGtm = /^GTM-[A-Z0-9]+$/i.test(SITE.gtmId);
  const gtmSnippet = hasGtm
    ? `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\nwindow.gtag = gtag;\ngtag('js', new Date());`
    : "";

  return (
    <html lang={lang} dir={dir} data-theme="dark" suppressHydrationWarning>
      <head>
        {hasGtm && (
          <>
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(SITE.gtmId)}`} />
            <script dangerouslySetInnerHTML={{ __html: gtmSnippet }} />
          </>
        )}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {hasGtm && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(SITE.gtmId)}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-[#0b0f1f]"
        >
          {dict?.nav.skipToContent ?? "Skip to content"}
        </a>
        <Header localePrefix={localePrefix} nav={dict?.nav} platformNames={platformNames} />
        <main id="main">{children}</main>
        <Footer
          localePrefix={localePrefix}
          activeLocale={dict?.meta.code ?? "en"}
          copy={dict?.footer}
          platformNames={platformNames}
        />
        <ConsentBanner />
        <Analytics />
        {!hasGtm && SITE.gaMeasurementId && <GoogleAnalytics measurementId={SITE.gaMeasurementId} />}
        {SITE.adsenseClient && <AdSenseScript client={SITE.adsenseClient} />}
      </body>
    </html>
  );
}
