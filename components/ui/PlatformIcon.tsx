import { PLATFORMS } from "@/lib/platforms/catalog";
import type { PlatformId } from "@/types/platform";

const PLATFORM_LOGOS: Record<
  PlatformId,
  { src: string; invertDark?: boolean }
> = {
  youtube: { src: "/assets/aistudio/youtube_7f515644.svg" },
  instagram: { src: "/assets/aistudio/instagram_10605268.svg" },
  facebook: { src: "/assets/aistudio/facebook_daf5a4ff.svg" },
  tiktok: { src: "/assets/aistudio/tiktok_474e542d.svg", invertDark: true },
  pinterest: { src: "/assets/aistudio/pinterest_3ddfb8bd.svg" },
  reddit: { src: "/assets/aistudio/reddit_cc158155.svg" },
  threads: { src: "/assets/aistudio/threads_1f91bc9a.svg", invertDark: true },
  dailymotion: { src: "/assets/aistudio/dailymotion_9639a37e.svg", invertDark: true },
};

/** Platform logo icon rendered inside a liquid-glass tile using uploaded brand SVGs. */
export function PlatformIcon({
  id,
  size = 40,
  decorative = true,
}: {
  id: PlatformId | "x";
  size?: number;
  decorative?: boolean;
}) {
  if (id === "x") {
    return (
      <span
        aria-hidden={decorative ? "true" : undefined}
        className="inline-flex shrink-0 items-center justify-center rounded-xl border border-fg/15 bg-fg/[0.06] font-bold text-fg"
        style={{ width: size, height: size, fontSize: Math.round(size * 0.44) }}
      >
        X
      </span>
    );
  }

  const p = PLATFORMS[id];
  const logo = PLATFORM_LOGOS[id];
  const iconSize = Math.max(10, Math.round(size * 0.58));

  return (
    <span
      aria-hidden={decorative ? "true" : undefined}
      className="inline-flex shrink-0 items-center justify-center rounded-xl"
      style={{
        width: size,
        height: size,
        backgroundColor: `${p.tint}1f`,
        boxShadow: `inset 0 0 0 1px ${p.tint}3d`,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.src}
        alt={decorative ? "" : `${p.name} logo`}
        width={iconSize}
        height={iconSize}
        decoding="async"
        className={`object-contain ${logo.invertDark ? "vm-logo-invert" : ""}`}
        style={{ width: iconSize, height: iconSize }}
      />
    </span>
  );
}
