import { NextResponse } from "next/server";
import { getAuthenticatedStudentProfile } from "@/lib/server/studentPortal";
import {
  applyPrivateNoStoreHeaders,
  clearStudentSessionCookies,
  extractRequestClientIp,
  getServerStudentSessionToken,
} from "@/lib/server/studentSession";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const token = await getServerStudentSessionToken();
  if (!token) {
    const response = NextResponse.json(
      {
        error: "Student authentication required.",
        code: "STUDENT_SESSION_INVALID",
      },
      { status: 401 },
    );
    clearStudentSessionCookies(response);
    return applyPrivateNoStoreHeaders(response);
  }

  const clientIp = extractRequestClientIp(request);
  const result = await getAuthenticatedStudentProfile(token, clientIp);

  if (result.status === "authenticated") {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          data: result.profile,
          meta: result.meta,
        },
        { status: 200 },
      ),
    );
  }

  if (result.status === "unauthenticated") {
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

  return applyPrivateNoStoreHeaders(
    NextResponse.json(
      {
        error: "Student portal service is temporarily unavailable.",
        code: "STUDENT_PORTAL_UNAVAILABLE",
      },
      { status: 503 },
    ),
  );
}
