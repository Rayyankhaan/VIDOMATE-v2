"use client";

import { Globe, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import type { LocaleDictionary } from "@/lib/i18n/types";
import { LOCALES } from "@/lib/i18n/types";
import { PLATFORM_LIST } from "@/lib/platforms/catalog";

const LOCALE_LABELS: Record<string, string> = {
  en: "English",
  hi: "हिन्दी",
  es: "Español",
  pt: "Português",
  id: "Indonesia",
  ar: "العربية",
  de: "Deutsch",
};

export function MobileNav({
  localePrefix = "",
  nav,
  platformNames,
}: {
  localePrefix?: string;
  nav?: LocaleDictionary["nav"];
  platformNames?: Record<string, string>;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const homeHref = localePrefix || "/";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-fg/15 bg-surface/65 text-fg backdrop-blur-xl"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-bg/95 backdrop-blur-2xl">
          <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-4">
            <Link
              href={homeHref}
              aria-current={pathname === homeHref ? "page" : undefined}
              className={`rounded-xl px-4 py-3 text-base font-medium ${pathname === homeHref ? "bg-primary/15 text-primary" : "text-fg hover:bg-fg/[0.06]"}`}
            >
              {nav?.home ?? "Home"}
            </Link>
            <Link
              href="/guides"
              aria-current={pathname.startsWith("/guides") ? "page" : undefined}
              className={`rounded-xl px-4 py-3 text-base font-medium ${pathname.startsWith("/guides") ? "bg-primary/15 text-primary" : "text-fg hover:bg-fg/[0.06]"}`}
            >
              {nav?.guides ?? "Guides"}
            </Link>
            {PLATFORM_LIST.map((p) => {
              const target = `${localePrefix}/${p.id}`;
              const active = pathname === target || pathname.startsWith(`${target}/`);
              return (
                <Link
                  key={p.id}
                  href={target}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium ${active ? "bg-primary/15 text-primary" : "text-fg hover:bg-fg/[0.06]"}`}
                >
                  <PlatformIcon id={p.id} size={32} />
                  {platformNames?.[p.id] ?? p.name}
                </Link>
              );
            })}

            <div className="mt-4 border-t border-fg/10 pt-4">
              <p className="mb-2 flex items-center gap-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Language</span>
              </p>
              <div className="flex flex-wrap gap-2 px-4">
                {(["en", ...LOCALES] as const).map((code) => {
                  const href = code === "en" ? "/" : `/${code}`;
                  const active = (code === "en" && !localePrefix) || localePrefix === `/${code}`;
                  return (
                    <Link
                      key={code}
                      href={href}
                      hrefLang={code}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                        active ? "border-primary/50 bg-primary/15 text-fg" : "border-fg/10 text-muted hover:text-fg"
                      }`}
                    >
                      {LOCALE_LABELS[code]}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
