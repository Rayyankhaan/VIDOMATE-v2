import { NextResponse } from "next/server";
import { getDownloadJob } from "@/lib/download/jobs";
import { isValidUuid } from "@/lib/video/processor";
import { isWorkerEnabled, workerFetch } from "@/lib/video/workerClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json({ error: "Invalid job ID." }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  if (isWorkerEnabled()) {
    try {
      const res = await workerFetch(`/worker/jobs/${id}`, { timeoutMs: 15_000 });
      const data = (await res.json()) as Record<string, unknown>;
      if (res.ok && data.status === "completed") {
        data.downloadUrl = `/api/jobs/${id}/download`;
      }
      return NextResponse.json(data, { status: res.status, headers: { "Cache-Control": "no-store" } });
    } catch {
      return NextResponse.json({ error: "Could not reach processing worker." }, { status: 502, headers: { "Cache-Control": "no-store" } });
    }
  }

  const job = getDownloadJob(id);
  if (!job) {
    return NextResponse.json(
      { error: "Download link expired. Refresh to generate a new link.", expired: true },
      { status: 410, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    {
      id: job.id,
      status: job.status,
      progress: job.progress,
      stage: job.stage,
      filename: job.filename,
      contentType: job.contentType,
      sizeBytes: job.sizeBytes,
      error: job.error,
      downloadUrl: job.status === "completed" ? `/api/jobs/${job.id}/download` : undefined,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
