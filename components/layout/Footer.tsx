import { Globe } from "lucide-react";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { Logo } from "@/components/ui/Logo";
import type { LocaleDictionary } from "@/lib/i18n/types";
import { LOCALES } from "@/lib/i18n/types";
import { PLATFORM_LIST } from "@/lib/platforms/catalog";
import { ENTITY_DESCRIPTION, SITE } from "@/lib/site";

const LANG_OPTIONS: { code: string; href: string; label: string }[] = [
  { code: "en", href: "/", label: "English" },
  { code: "hi", href: "/hi", label: "हिन्दी" },
  { code: "es", href: "/es", label: "Español" },
  { code: "pt", href: "/pt", label: "Português" },
  { code: "id", href: "/id", label: "Indonesia" },
  { code: "ar", href: "/ar", label: "العربية" },
  { code: "de", href: "/de", label: "Deutsch" },
];

export function Footer({
  localePrefix = "",
  activeLocale = "en",
  copy,
  platformNames,
}: {
  localePrefix?: string;
  activeLocale?: "en" | (typeof LOCALES)[number];
  copy?: LocaleDictionary["footer"];
  platformNames?: Record<string, string>;
}) {
  const homeHref = localePrefix || "/";

  return (
    <footer className="mt-24 border-t border-fg/10 bg-surface/50 backdrop-blur-xl">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo href={homeHref} />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{copy?.entitySummary ?? ENTITY_DESCRIPTION}</p>
          <p className="mt-3 text-xs text-muted">
            Maintained by <span className="text-fg/90">{SITE.author}</span> · Updated <time dateTime={SITE.updatedAt}>{SITE.updatedAt}</time>
          </p>

          <nav aria-label="Language switcher" className="mt-5">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted">
              <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Language</span>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {LANG_OPTIONS.map((lang) => {
                const isCurrent = activeLocale === lang.code;
                return (
                  <li key={lang.code}>
                    <Link
                      href={lang.href}
                      hrefLang={lang.code}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-block rounded-lg border px-2 py-1 text-xs transition ${
                        isCurrent
                          ? "border-primary/50 bg-primary/15 font-semibold text-fg"
                          : "border-fg/10 bg-bg/40 text-muted hover:border-fg/25 hover:text-fg"
                      }`}
                    >
                      {lang.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <nav aria-label="Platforms">
          <h2 className="text-sm font-semibold text-fg">{copy?.platformsHeading ?? "Platforms"}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
            {PLATFORM_LIST.map((p) => (
              <li key={p.id}>
                <Link href={`${localePrefix}/${p.id}`} className="transition hover:text-fg">
                  {platformNames?.[p.id] ?? p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company & Legal">
          <h2 className="text-sm font-semibold text-fg">{copy?.resourcesHeading ?? "Company & Legal"}</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {[
              ["/guides", copy?.guidesLink ?? "Video Guides"],
              ["/compare/y2mate-alternative", "Compare Alternatives"],
              ["/about", copy?.aboutLink ?? "About VidoMate"],
              ["/contact", copy?.contactLink ?? "Contact Us"],
              ["/dmca", copy?.dmcaLink ?? "DMCA & Copyright"],
              ["/privacy", copy?.privacyLink ?? "Privacy Policy"],
              ["/terms", copy?.termsLink ?? "Terms of Service"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-fg">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-fg/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VidoMate. All rights reserved.</p>
          <p>{copy?.rightsLine ?? "Only download content you own or have permission to save. All trademarks belong to their owners."}</p>
        </div>
      </div>
    </footer>
  );
}
