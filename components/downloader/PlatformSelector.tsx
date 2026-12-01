import { TrackedLink } from "@/components/analytics/TrackedLink";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { PLATFORM_LIST } from "@/lib/platforms/catalog";
import type { PlatformId } from "@/types/platform";

/** Liquid glass platform quick-access row. */
export function PlatformSelector({
  active,
  localePrefix = "",
  platformNames,
}: {
  active?: PlatformId;
  localePrefix?: string;
  platformNames?: Record<string, string>;
}) {
  return (
    <nav
      aria-label="Supported platforms"
      className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-fg/[0.1] bg-surface/55 p-2 backdrop-blur-2xl"
    >
      {PLATFORM_LIST.map((p) => {
        const isActive = active === p.id;
        return (
          <TrackedLink
            key={p.id}
            href={`${localePrefix}/${p.id}`}
            eventName="platform_selected"
            eventProps={{ platform: p.id }}
            aria-current={isActive ? "page" : undefined}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
              isActive
                ? "bg-primary/20 text-fg ring-1 ring-primary/50"
                : "text-muted hover:bg-fg/[0.06] hover:text-fg"
            }`}
          >
            <PlatformIcon id={p.id} size={20} />
            <span>{platformNames?.[p.id] ?? p.name}</span>
          </TrackedLink>
        );
      })}
    </nav>
  );
}
