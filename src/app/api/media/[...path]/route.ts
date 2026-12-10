import { NextRequest, NextResponse } from "next/server";
import { fetchErpMedia } from "@/lib/server/erpClient";
import {
  normalizeAllowedMediaMime,
  validateMediaRequestPath,
} from "@/lib/server/websiteSecurity";

export const dynamic = "force-dynamic";

function notFoundJson() {
  return NextResponse.json(
    { error: "Media file not found." },
    {
      status: 404,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const validated = validateMediaRequestPath(path);

  if (!validated) {
    return notFoundJson();
  }

  const upstream = await fetchErpMedia(validated.bucket, validated.relativePath);
  if (!upstream || !upstream.ok || !upstream.body) {
    return notFoundJson();
  }

  const mimeType = normalizeAllowedMediaMime(
    validated.bucket,
    upstream.headers.get("content-type"),
  );
  if (!mimeType) {
    try {
      await upstream.body.cancel();
    } catch {
      // Ignore stream cancellation error
    }
    return notFoundJson();
  }

  const headers = new Headers({
    "Content-Type": mimeType,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "public, max-age=31536000, immutable",
  });

  const safeFilename = validated.fileName.replace(/[^A-Za-z0-9._-]/g, "_");
  if (mimeType === "application/pdf") {
    const forceDownload = request.nextUrl.searchParams.get("download") === "1";
    headers.set(
      "Content-Disposition",
      `${forceDownload ? "attachment" : "inline"}; filename="${safeFilename}"`,
    );
  } else {
    headers.set("Content-Disposition", `inline; filename="${safeFilename}"`);
  }

  const contentLength = upstream.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength)) {
    headers.set("Content-Length", contentLength);
  }

  return new NextResponse(upstream.body, {
    status: 200,
    headers,
  });
}
