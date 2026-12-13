import { NextResponse } from "next/server";
import { requestErpJson } from "@/lib/server/erpClient";
import {
  applyPrivateNoStoreHeaders,
  extractRequestClientIp,
  isSameOriginMutation,
  isValidOpaqueStudentToken,
  setStudentSessionCookies,
} from "@/lib/server/studentSession";

export const dynamic = "force-dynamic";

interface LaravelStudentLoginResponse {
  session?: {
    token?: unknown;
    expiresAt?: unknown;
    ttlSeconds?: unknown;
  };
}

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

  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const record =
    body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;

  const studentId =
    typeof record?.studentId === "string" ? record.studentId.trim() : "";
  const password =
    typeof record?.password === "string" ? record.password.trim() : "";

  if (
    studentId.length < 4 ||
    studentId.length > 32 ||
    password.length < 6 ||
    password.length > 32
  ) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Please enter a valid Student ID and password.",
          code: "STUDENT_AUTH_VALIDATION_ERROR",
        },
        { status: 422 },
      ),
    );
  }

  const clientIp = extractRequestClientIp(request);
  const upstream = await requestErpJson<LaravelStudentLoginResponse>({
    method: "POST",
    path: "/api/v1/website/student/auth/login",
    body: {
      studentId,
      password,
    },
    clientIp,
    timeoutMs: 6000,
  });

  if (upstream.ok) {
    const token = upstream.data?.session?.token;
    const ttlRaw = upstream.data?.session?.ttlSeconds;
    const ttlSeconds =
      typeof ttlRaw === "number" && Number.isFinite(ttlRaw) && ttlRaw > 0
        ? Math.floor(ttlRaw)
        : 86400;

    if (!isValidOpaqueStudentToken(token)) {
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

    // NEVER forward `session.token` in browser JSON; store strictly in HttpOnly cookie.
    const response = NextResponse.json(
      {
        authenticated: true,
        redirectTo: "/portal",
      },
      { status: 200 },
    );

    setStudentSessionCookies(response, token, ttlSeconds);
    return applyPrivateNoStoreHeaders(response);
  }

  if (upstream.status === 401) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Invalid Student ID or password.",
          code: "STUDENT_AUTH_INVALID_CREDENTIALS",
        },
        { status: 401 },
      ),
    );
  }

  if (upstream.status === 422) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Please enter a valid Student ID and password.",
          code: "STUDENT_AUTH_VALIDATION_ERROR",
        },
        { status: 422 },
      ),
    );
  }

  if (upstream.status === 429) {
    const code =
      upstream.errorCode === "STUDENT_AUTH_LOCKED"
        ? "STUDENT_AUTH_LOCKED"
        : "STUDENT_AUTH_RATE_LIMITED";
    const retryAfterSeconds = upstream.retryAfterSeconds ?? 60;

    const response = NextResponse.json(
      {
        error:
          code === "STUDENT_AUTH_LOCKED"
            ? "Too many failed login attempts. Please try again later."
            : "Too many login requests. Please wait a moment and try again.",
        code,
        retryAfterSeconds,
      },
      { status: 429 },
    );
    response.headers.set("Retry-After", String(retryAfterSeconds));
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
