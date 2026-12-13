import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import {
  extractClientIpFromHeaders,
  isSameOriginHeaders,
  isValidOpaqueStudentToken,
} from "./websiteSecurity";

if (typeof window !== "undefined") {
  throw new Error(
    "studentSession is server-only and must never be imported in client bundles.",
  );
}

export const STUDENT_SESSION_COOKIE = "macs_student_session";
export const STUDENT_UI_HINT_COOKIE = "macs_student_logged_in";
export const PRIVATE_NO_STORE_CACHE_CONTROL =
  "private, no-store, no-cache, must-revalidate";

export { isValidOpaqueStudentToken };

export function extractRequestClientIp(request: Request): string | undefined {
  return extractClientIpFromHeaders(request.headers);
}

export function isSameOriginMutation(request: Request): boolean {
  const configuredOrigins = [
    process.env.MACS_PUBLIC_ORIGIN ?? "",
    process.env.WEBSITE_PUBLIC_ORIGIN ?? "",
  ].filter((v) => v.trim() !== "");

  return isSameOriginHeaders(request.headers, request.url, configuredOrigins);
}

export function applyPrivateNoStoreHeaders(
  response: NextResponse,
): NextResponse {
  response.headers.set("Cache-Control", PRIVATE_NO_STORE_CACHE_CONTROL);
  response.headers.set("Pragma", "no-cache");
  response.headers.set("Vary", "Cookie");
  response.headers.set("X-Content-Type-Options", "nosniff");
  return response;
}

export function setStudentSessionCookies(
  response: NextResponse,
  token: string,
  ttlSeconds: number,
): NextResponse {
  const safeMaxAge = Math.max(
    60,
    Math.min(
      Number.isFinite(ttlSeconds) ? Math.floor(ttlSeconds) : 86400,
      60 * 60 * 24 * 7,
    ),
  );
  const secure = process.env.NODE_ENV === "production";

  response.cookies.set(STUDENT_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure,
    maxAge: safeMaxAge,
  });

  // Non-sensitive UI hint only (zero PII) so static navbar can switch Login -> Portal
  response.cookies.set(STUDENT_UI_HINT_COOKIE, "1", {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
    secure,
    maxAge: safeMaxAge,
  });

  return response;
}

export function clearStudentSessionCookies(
  response: NextResponse,
): NextResponse {
  const secure = process.env.NODE_ENV === "production";

  response.cookies.set(STUDENT_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure,
    maxAge: 0,
  });

  response.cookies.set(STUDENT_UI_HINT_COOKIE, "", {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
    secure,
    maxAge: 0,
  });

  return response;
}

export async function getServerStudentSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(STUDENT_SESSION_COOKIE)?.value;
  return isValidOpaqueStudentToken(raw) ? raw : null;
}
