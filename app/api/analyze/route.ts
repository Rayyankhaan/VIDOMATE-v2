import { NextResponse } from "next/server";
import { detectPlatform } from "@/lib/platforms/detector";
import { getAdapter } from "@/lib/platforms";
import { failed } from "@/lib/platforms/result";
import { recordAnalysis } from "@/lib/supabase/server";
import { logEvent } from "@/lib/utils/logger";
import { clientKey, rateLimit } from "@/lib/utils/rateLimit";
import { isSameOrigin, readJson } from "@/lib/utils/request";
import { assertPublicUrl } from "@/lib/validation/ssrf";
import { parseUserUrl } from "@/lib/validation/url";
import { analyzeDirectVideoUrl } from "@/lib/video/directUrl";
import { isWorkerEnabled, workerFetch } from "@/lib/video/workerClient";
import type { AnalysisResult } from "@/types/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 45;

const HEADERS = { "Cache-Control": "no-store" };

function respond(result: AnalysisResult, status = 200, extra: Record<string, string> = {}) {
  return NextResponse.json(result, { status, headers: { ...HEADERS, ...extra } });
}

export async function POST(req: Request) {
  const started = Date.now();

  if (!isSameOrigin(req)) {
    return respond({ status: "error", platform: null, message: "Cross-site requests are not allowed.", actions: [], downloadSupport: "unknown" }, 403);
  }

  const rl = await rateLimit(clientKey(req.headers, "analyze"), 15, 60);
  if (!rl.allowed) {
    return respond(
      { status: "rate_limited", platform: null, message: `Too many requests. Please wait ${rl.retryAfterSec}s and try again.`, actions: [], downloadSupport: "unknown" },
      429,
      { "Retry-After": String(rl.retryAfterSec) }
    );
  }

  const body = await readJson<{ url?: unknown }>(req);
  if (!body || typeof body.url !== "string") {
    return respond({ status: "invalid_url", platform: null, message: "Send a JSON body like { \"url\": \"https://…\" }.", actions: [], downloadSupport: "unknown" }, 400);
  }

  const parsed = parseUserUrl(body.url);
  if (!parsed.ok) {
    return respond({ status: "invalid_url", platform: null, message: parsed.reason, actions: [], downloadSupport: "unknown" }, 400);
  }

  const platform = detectPlatform(parsed.url);

  if (!platform) {
    try {
      await assertPublicUrl(parsed.url);
    } catch (err) {
      return respond(
        {
          status: "invalid_url",
          platform: null,
          message: err instanceof Error ? err.message : "This link points to a restricted or non-public address.",
          actions: [],
          downloadSupport: "not_offered",
        },
        400
      );
    }

    let directResult: AnalysisResult;
    try {
      if (isWorkerEnabled()) {
        const res = await workerFetch("/worker/analyze-direct", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: parsed.url.toString() }),
          timeoutMs: 40_000,
        });
        directResult = (await res.json()) as AnalysisResult;
      } else {
        directResult = await analyzeDirectVideoUrl(parsed.url, AbortSignal.timeout(35_000));
      }
    } catch {
      directResult = {
        status: "error",
        platform: null,
        message: "Could not inspect the direct video URL. Please verify it is a public MP4, MOV, or WebM video link.",
        actions: [],
        downloadSupport: "unknown",
      };
    }

    logEvent("analyze", { platform: "direct_url", status: directResult.status, ms: Date.now() - started });
    return respond(directResult, directResult.status === "invalid_url" ? 400 : directResult.status === "error" ? 502 : 200);
  }

  let result: AnalysisResult;
  try {
    result = await getAdapter(platform).analyze(parsed.url, { signal: AbortSignal.timeout(12_000) });
  } catch {
    result = failed(platform);
  }

  logEvent("analyze", { platform, status: result.status, ms: Date.now() - started });
  void recordAnalysis(platform, result.status);

  return respond(result, result.status === "error" ? 502 : 200);
}
