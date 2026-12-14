import fs from "node:fs";
import { Readable } from "node:stream";
import { NextRequest, NextResponse } from "next/server";
import { resolveVideoFilePath } from "@/lib/videos";

export const runtime = "nodejs";

function decodeFilename(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function createWebStream(
  fullPath: string,
  options?: { start?: number; end?: number }
): ReadableStream<Uint8Array> {
  const nodeStream = fs.createReadStream(
    /*turbopackIgnore: true*/ fullPath,
    options
  );
  const webStream = Readable.toWeb(nodeStream);
  return webStream as unknown as ReadableStream<Uint8Array>;
}

export async function HEAD(
  _request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  const decoded = decodeFilename(filename);
  const resolved = resolveVideoFilePath(decoded);

  if (!resolved) {
    return new NextResponse(null, { status: 404 });
  }

  const stat = fs.statSync(/*turbopackIgnore: true*/ resolved.fullPath);
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Content-Type": resolved.mimeType,
      "Content-Length": String(stat.size),
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  const decoded = decodeFilename(filename);
  const resolved = resolveVideoFilePath(decoded);

  if (!resolved) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
  }

  const stat = fs.statSync(/*turbopackIgnore: true*/ resolved.fullPath);
  const fileSize = stat.size;
  const rangeHeader = request.headers.get("range");

  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (!match) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const startStr = match[1];
    const endStr = match[2];
    let start = startStr ? Number.parseInt(startStr, 10) : 0;
    let end = endStr ? Number.parseInt(endStr, 10) : fileSize - 1;

    if (!startStr && endStr) {
      // Suffix byte range: bytes=-500
      const suffixLength = Number.parseInt(endStr, 10);
      start = Math.max(0, fileSize - suffixLength);
      end = fileSize - 1;
    }

    if (
      Number.isNaN(start) ||
      Number.isNaN(end) ||
      start < 0 ||
      end >= fileSize ||
      start > end
    ) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const chunkSize = end - start + 1;
    const stream = createWebStream(resolved.fullPath, { start, end });

    return new NextResponse(stream, {
      status: 206,
      headers: {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": String(chunkSize),
        "Content-Type": resolved.mimeType,
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  const stream = createWebStream(resolved.fullPath);
  return new NextResponse(stream, {
    status: 200,
    headers: {
      "Accept-Ranges": "bytes",
      "Content-Length": String(fileSize),
      "Content-Type": resolved.mimeType,
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
