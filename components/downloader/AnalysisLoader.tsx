import { Loader2 } from "lucide-react";
import { PLATFORMS } from "@/lib/platforms/catalog";
import type { PlatformId } from "@/types/platform";

export function AnalysisLoader({
  platform,
  mode = "url",
}: {
  platform: PlatformId | null;
  mode?: "url" | "upload";
}) {
  const label =
    mode === "upload"
      ? "Inspecting video streams and resolution with FFprobe…"
      : platform
        ? `Checking your link with ${PLATFORMS[platform].name}…`
        : "Inspecting direct video stream with FFprobe…";

  return (
    <div role="status" aria-live="polite" className="card animate-rise p-5 sm:p-6">
      <div className="flex items-center gap-2.5 text-sm text-muted">
        <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row">
        <div className="skeleton h-24 w-full shrink-0 animate-shimmer rounded-xl sm:w-40" />
        <div className="flex-1 space-y-3">
          <div className="skeleton h-4 w-3/4 animate-shimmer rounded" />
          <div className="skeleton h-3 w-1/2 animate-shimmer rounded" />
          <div className="skeleton h-3 w-1/3 animate-shimmer rounded" />
        </div>
      </div>
    </div>
  );
}
