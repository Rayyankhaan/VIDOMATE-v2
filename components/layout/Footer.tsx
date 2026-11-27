import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { Logo } from "@/components/ui/Logo";
import { PLATFORM_LIST } from "@/lib/platforms/catalog";
import { ENTITY_DESCRIPTION, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-fg/10 bg-surface/50 backdrop-blur-xl">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{ENTITY_DESCRIPTION}</p>
          <p className="mt-3 text-xs text-muted">
            Maintained by <span className="text-fg/90">{SITE.author}</span> · Updated <time dateTime={SITE.updatedAt}>{SITE.updatedAt}</time>
          </p>
        </div>

        <nav aria-label="Platforms">
          <h2 className="text-sm font-semibold text-fg">Platforms</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
            {PLATFORM_LIST.map((p) => (
              <li key={p.id}>
                <Link href={`/${p.id}`} className="transition hover:text-fg">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company & Legal">
          <h2 className="text-sm font-semibold text-fg">Company &amp; Legal</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {[
              ["/guides", "Video Guides"],
              ["/about", "About VidoMate"],
              ["/contact", "Contact Us"],
              ["/dmca", "DMCA & Copyright"],
              ["/privacy", "Privacy Policy"],
              ["/terms", "Terms of Service"],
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
          <p>Only download content you own or have permission to save. All trademarks belong to their owners.</p>
        </div>
      </div>
    </footer>
  );
}
