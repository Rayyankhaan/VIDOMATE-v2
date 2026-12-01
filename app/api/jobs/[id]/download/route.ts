import { createReadStream } from "node:fs";
import fs from "node:fs/promises";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { getDownloadJob } from "@/lib/download/jobs";
import { isValidUuid } from "@/lib/video/processor";
import { isWorkerEnabled, workerFetch } from "@/lib/video/workerClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function contentDisposition(filename: string): string {
  const ascii = filename.replace(/[^\x20-\x7E]+/g, "_").replace(/["\\]/g, "_");
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(filename)}`;
}

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json({ error: "Invalid job ID." }, { status: 400 });
  }

  if (isWorkerEnabled()) {
    try {
      const upstream = await workerFetch(`/worker/jobs/${id}/download`, { timeoutMs: 120_000 });
      if (!upstream.ok || !upstream.body) {
        const text = await upstream.text().catch(() => "");
        return new NextResponse(text || JSON.stringify({ error: "Processed file is unavailable." }), {
          status: upstream.status || 410,
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        });
      }
      const headers = new Headers({
        "Content-Type": upstream.headers.get("content-type") || "video/mp4",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      const len = upstream.headers.get("content-length");
      if (len) headers.set("Content-Length", len);
      const disp = upstream.headers.get("content-disposition");
      if (disp) headers.set("Content-Disposition", disp);
      return new Response(upstream.body, { status: 200, headers });
    } catch {
      return NextResponse.json({ error: "Could not download file from processing worker." }, { status: 502 });
    }
  }

  const job = getDownloadJob(id);
  if (!job) {
    return NextResponse.json(
      { error: "Download link expired. Refresh to generate a new link.", expired: true },
      { status: 410, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (job.status !== "completed") {
    return NextResponse.json({ error: "Download job is not ready yet." }, { status: 409 });
  }

  try {
    const stat = await fs.stat(job.filePath);
    const stream = Readable.toWeb(createReadStream(job.filePath)) as ReadableStream<Uint8Array>;
    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": job.contentType || "video/mp4",
        "Content-Length": String(stat.size),
        "Content-Disposition": contentDisposition(job.filename),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Processed file is no longer available." }, { status: 410 });
  }
}
