import { NextResponse } from "next/server";
import { requestErpJson } from "@/lib/server/erpClient";
import {
  applyPrivateNoStoreHeaders,
  clearStudentSessionCookies,
  extractRequestClientIp,
  getServerStudentSessionToken,
  isSameOriginMutation,
} from "@/lib/server/studentSession";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOriginMutation(request)) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Cross-origin requests are not allowed.",
          code: "CSRF_ORIGIN_MISMATCH",
        },
        { status: 403 },
      ),
    );
  }

  const token = await getServerStudentSessionToken();
  if (token) {
    const clientIp = extractRequestClientIp(request);
    // Best-effort upstream revocation; always clear local cookies even if upstream is unreachable.
    await requestErpJson({
      method: "POST",
      path: "/api/v1/website/student/auth/logout",
      body: {},
      studentToken: token,
      clientIp,
      timeoutMs: 4000,
    });
  }

  const response = NextResponse.json({ authenticated: false }, { status: 200 });
  clearStudentSessionCookies(response);
  return applyPrivateNoStoreHeaders(response);
}
