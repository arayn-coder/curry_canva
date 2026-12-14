import fs from "node:fs";
import { NextResponse } from "next/server";
import { resolveLogoAsset } from "@/lib/videos";

export const runtime = "nodejs";

export async function GET() {
  const logo = resolveLogoAsset();
  if (!logo) {
    return NextResponse.json(
      { error: "Brand logo asset not found in assest/logo" },
      { status: 404 }
    );
  }

  try {
    const buffer = fs.readFileSync(/*turbopackIgnore: true*/ logo.fullPath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": logo.mimeType,
        "Content-Length": String(buffer.length),
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to read brand logo asset" },
      { status: 500 }
    );
  }
}
