import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedStudentAttendance } from "@/lib/server/studentPortal";
import {
  applyPrivateNoStoreHeaders,
  clearStudentSessionCookies,
  extractRequestClientIp,
  getServerStudentSessionToken,
} from "@/lib/server/studentSession";
import { isValidAttendanceMonth } from "@/lib/server/websiteSecurity";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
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

  const rawMonth = request.nextUrl.searchParams.get("month");
  let month: string | undefined;
  if (rawMonth !== null && rawMonth.trim() !== "") {
    const trimmed = rawMonth.trim();
    if (!isValidAttendanceMonth(trimmed)) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error: "Invalid month parameter. Expected YYYY-MM.",
            code: "STUDENT_ATTENDANCE_INVALID_MONTH",
          },
          { status: 422 },
        ),
      );
    }
    month = trimmed;
  }

  const clientIp = extractRequestClientIp(request);
  const result = await getAuthenticatedStudentAttendance({
    token,
    month,
    clientIp,
  });

  if (result.status === "ok") {
    return applyPrivateNoStoreHeaders(
      NextResponse.json({ data: result.data }, { status: 200 }),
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

  if (result.status === "invalid") {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: result.error,
          code: "STUDENT_ATTENDANCE_INVALID_MONTH",
        },
        { status: 422 },
      ),
    );
  }

  return applyPrivateNoStoreHeaders(
    NextResponse.json(
      {
        error: "Attendance service is temporarily unavailable.",
        code: "STUDENT_PORTAL_UNAVAILABLE",
      },
      { status: 503 },
    ),
  );
}
