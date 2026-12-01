import { createReadStream } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { isValidUuid } from "@/lib/video/processor";
import { getVideoSource } from "@/lib/video/sources";
import { isWorkerEnabled, workerFetch } from "@/lib/video/workerClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EXT_TO_MIME: Record<string, string> = {
  ".mp4": "video/mp4",
  ".m4v": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".mkv": "video/x-matroska",
};

export async function GET(req: Request, context: { params: Promise<{ id: string; asset: string }> }) {
  const { id, asset } = await context.params;
  if (!isValidUuid(id) || (asset !== "thumbnail" && asset !== "preview")) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  if (isWorkerEnabled()) {
    try {
      const headers: Record<string, string> = {};
      const range = req.headers.get("range");
      if (range) headers.Range = range;
      const upstream = await workerFetch(`/worker/sources/${id}/${asset}`, { headers, timeoutMs: 30_000 });
      if (!upstream.ok || !upstream.body) {
        return NextResponse.json({ error: "Media preview unavailable." }, { status: upstream.status || 404 });
      }
      const resHeaders = new Headers({
        "Content-Type": upstream.headers.get("content-type") || (asset === "thumbnail" ? "image/jpeg" : "video/mp4"),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      for (const h of ["content-length", "accept-ranges", "content-range"]) {
        const val = upstream.headers.get(h);
        if (val) resHeaders.set(h, val);
      }
      return new Response(upstream.body, { status: upstream.status, headers: resHeaders });
    } catch {
      return NextResponse.json({ error: "Preview unavailable." }, { status: 502 });
    }
  }

  const source = getVideoSource(id);
  if (!source) {
    return NextResponse.json({ error: "Video source not found or expired." }, { status: 404 });
  }

  if (asset === "thumbnail") {
    if (!source.thumbPath) {
      return NextResponse.json({ error: "Thumbnail unavailable." }, { status: 404 });
    }
    try {
      const stat = await fs.stat(source.thumbPath);
      const stream = Readable.toWeb(createReadStream(source.thumbPath)) as ReadableStream<Uint8Array>;
      return new Response(stream, {
        status: 200,
        headers: {
          "Content-Type": "image/jpeg",
          "Content-Length": String(stat.size),
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch {
      return NextResponse.json({ error: "Thumbnail unavailable." }, { status: 404 });
    }
  }

  // Video preview with HTTP Range support
  try {
    const stat = await fs.stat(source.filePath);
    const ext = path.extname(source.filePath).toLowerCase();
    const contentType = EXT_TO_MIME[ext] || "video/mp4";
    const rangeHeader = req.headers.get("range");

    if (rangeHeader) {
      const match = rangeHeader.match(/^bytes=(\d*)-(\d*)$/);
      if (match) {
        const start = match[1] ? Number(match[1]) : 0;
        const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
        if (start <= end && start < stat.size) {
          const chunkSize = end - start + 1;
          const stream = Readable.toWeb(createReadStream(source.filePath, { start, end })) as ReadableStream<Uint8Array>;
          return new Response(stream, {
            status: 206,
            headers: {
              "Content-Type": contentType,
              "Content-Length": String(chunkSize),
              "Content-Range": `bytes ${start}-${end}/${stat.size}`,
              "Accept-Ranges": "bytes",
              "Cache-Control": "no-store",
              "X-Content-Type-Options": "nosniff",
            },
          });
        }
      }
    }

    const stream = Readable.toWeb(createReadStream(source.filePath)) as ReadableStream<Uint8Array>;
    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(stat.size),
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Video preview unavailable." }, { status: 404 });
  }
}
