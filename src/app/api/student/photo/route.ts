import { NextResponse } from "next/server";
import { fetchErpStudentPhoto } from "@/lib/server/erpClient";
import {
  applyPrivateNoStoreHeaders,
  clearStudentSessionCookies,
  extractRequestClientIp,
  getServerStudentSessionToken,
  PRIVATE_NO_STORE_CACHE_CONTROL,
} from "@/lib/server/studentSession";
import { normalizeAllowedStudentPhotoMime } from "@/lib/server/websiteSecurity";

export const dynamic = "force-dynamic";

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function GET(request: Request) {
  const token = await getServerStudentSessionToken();
  if (!token) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Student authentication required.",
          code: "STUDENT_SESSION_INVALID",
        },
        { status: 401 },
      ),
    );
  }

  const clientIp = extractRequestClientIp(request);
  const upstream = await fetchErpStudentPhoto(token, clientIp);

  if (!upstream) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Student photo service unavailable.",
          code: "STUDENT_PORTAL_UNAVAILABLE",
        },
        { status: 503 },
      ),
    );
  }

  if (upstream.status === 401) {
    try {
      await upstream.body?.cancel();
    } catch {
      // Ignore stream cancellation error
    }
    const response = NextResponse.json(
      {
        error: "Student session expired or invalid.",
        code: "STUDENT_SESSION_INVALID",
      },
      { status: 401 },
    );
    clearStudentSessionCookies(response);
    return applyPrivateNoStoreHeaders(response);
  }

  if (!upstream.ok || !upstream.body) {
    try {
      await upstream.body?.cancel();
    } catch {
      // Ignore stream cancellation error
    }
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Student photo not found.",
          code: "STUDENT_PHOTO_NOT_FOUND",
        },
        { status: 404 },
      ),
    );
  }

  const mimeType = normalizeAllowedStudentPhotoMime(
    upstream.headers.get("content-type"),
  );
  if (!mimeType) {
    try {
      await upstream.body.cancel();
    } catch {
      // Ignore stream cancellation error
    }
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Student photo not found.",
          code: "STUDENT_PHOTO_NOT_FOUND",
        },
        { status: 404 },
      ),
    );
  }

  const ext = MIME_TO_EXT[mimeType] ?? "jpg";
  const headers = new Headers({
    "Content-Type": mimeType,
    "Content-Disposition": `inline; filename="student-photo.${ext}"`,
    "Cache-Control": PRIVATE_NO_STORE_CACHE_CONTROL,
    Pragma: "no-cache",
    Vary: "Cookie",
    "X-Content-Type-Options": "nosniff",
  });

  const contentLength = upstream.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength)) {
    headers.set("Content-Length", contentLength);
  }

  return new NextResponse(upstream.body, {
    status: 200,
    headers,
  });
}
