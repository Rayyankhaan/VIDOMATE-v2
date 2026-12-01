import "server-only";

export interface WorkerConfig {
  url: string;
  secret: string;
}

export function getWorkerConfig(): WorkerConfig | null {
  const rawUrl = (process.env.PROCESSOR_URL || "").trim().replace(/\/+$/, "");
  const secret = (process.env.PROCESSOR_SECRET || "").trim();
  if (!rawUrl || !secret) return null;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return { url: rawUrl, secret };
  } catch {
    return null;
  }
}

export function isWorkerEnabled(): boolean {
  return getWorkerConfig() !== null;
}

export async function workerFetch(
  workerPath: string,
  init: RequestInit & { timeoutMs?: number } = {}
): Promise<Response> {
  const cfg = getWorkerConfig();
  if (!cfg) {
    throw new Error("Processing worker is not configured.");
  }
  const target = `${cfg.url}${workerPath.startsWith("/") ? workerPath : `/${workerPath}`}`;
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${cfg.secret}`);

  const timeout = AbortSignal.timeout(init.timeoutMs ?? 60_000);
  const signal = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout;

  return fetch(target, {
    ...init,
    headers,
    cache: "no-store",
    signal,
  });
}
