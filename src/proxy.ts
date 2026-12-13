import { NextResponse, type NextRequest } from "next/server";

const STUDENT_SESSION_COOKIE = "macs_student_session";
const OPAQUE_TOKEN_PATTERN = /^[a-f0-9]{64}$/;
const PRIVATE_NO_STORE = "private, no-store, no-cache, must-revalidate";

/**
 * Next.js 16 Proxy Guard for `/portal`:
 * Fast-fails unauthenticated or malformed session cookie requests to `/login`
 * before rendering `/portal`, and stamps private no-store headers.
 * Authoritative token validation against Laravel runs inside `/portal/page.tsx`.
 */
export function proxy(request: NextRequest) {
  const token = request.cookies.get(STUDENT_SESSION_COOKIE)?.value ?? "";

  if (!OPAQUE_TOKEN_PATTERN.test(token)) {
    const loginUrl = new URL("/login", request.url);
    const forwardedHost = request.headers
      .get("x-forwarded-host")
      ?.split(",")[0]
      ?.trim();
    const hostHeader = request.headers.get("host")?.trim();
    const targetHost = forwardedHost || hostHeader;
    if (targetHost) {
      loginUrl.host = targetHost;
    }
    const forwardedProto = request.headers
      .get("x-forwarded-proto")
      ?.split(",")[0]
      ?.trim()
      .toLowerCase();
    const cfVisitor = request.headers.get("cf-visitor") ?? "";
    if (forwardedProto === "https" || cfVisitor.includes('"https"')) {
      loginUrl.protocol = "https:";
    }
    const redirectResponse = NextResponse.redirect(loginUrl);
    redirectResponse.headers.set("Cache-Control", PRIVATE_NO_STORE);
    redirectResponse.headers.set("Pragma", "no-cache");
    redirectResponse.headers.set("Vary", "Cookie");
    return redirectResponse;
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", PRIVATE_NO_STORE);
  response.headers.set("Pragma", "no-cache");
  response.headers.set("Vary", "Cookie");
  return response;
}

export const config = {
  matcher: ["/portal", "/portal/:path*"],
};
