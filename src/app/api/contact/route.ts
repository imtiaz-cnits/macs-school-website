import { NextResponse } from "next/server";
import { requestErpJson } from "@/lib/server/erpClient";
import {
  applyPrivateNoStoreHeaders,
  extractRequestClientIp,
  isSameOriginMutation,
} from "@/lib/server/studentSession";

export const dynamic = "force-dynamic";

interface UpstreamContactResponse {
  referenceId: string;
  fullName: string;
  department: string;
  departmentLabel: string;
  mobileMasked: string;
  preferredVisitDate: string | null;
  submittedAt: string | null;
}

function readCleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Invalid request payload.",
          code: "INVALID_REQUEST_BODY",
        },
        { status: 400 },
      ),
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Invalid request payload.",
          code: "INVALID_REQUEST_BODY",
        },
        { status: 400 },
      ),
    );
  }

  const raw = body as Record<string, unknown>;

  // Hidden anti-bot honeypot — reject silently without hitting ERP
  if (typeof raw.website_hp === "string" && raw.website_hp.trim() !== "") {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Invalid submission.",
          code: "INVALID_REQUEST",
        },
        { status: 400 },
      ),
    );
  }

  const fullName = readCleanString(raw.fullName, 150);
  const mobile = readCleanString(raw.mobile, 25);
  const emailRaw = readCleanString(raw.email, 150);
  const department = readCleanString(raw.department, 40);
  const visitDateRaw = readCleanString(raw.preferredVisitDate, 20);
  const message = readCleanString(raw.message, 2500);
  const locale = raw.locale === "en" ? "en" : "bn";

  if (fullName.length < 2 || mobile === "" || department === "" || message.length < 5) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Please fill out your full name, mobile number, department, and message.",
          code: "CONTACT_VALIDATION_ERROR",
        },
        { status: 422 },
      ),
    );
  }

  const clientIp = extractRequestClientIp(request);

  const upstream = await requestErpJson<UpstreamContactResponse>({
    method: "POST",
    path: "/api/v1/website/contact/submit",
    body: {
      fullName,
      mobile,
      email: emailRaw === "" ? null : emailRaw,
      department,
      preferredVisitDate: visitDateRaw === "" ? null : visitDateRaw,
      message,
      locale,
    },
    clientIp,
    timeoutMs: 10000,
  });

  if (!upstream.ok || !upstream.data) {
    if (upstream.status === 422) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error:
              upstream.errorMessage ??
              "Please verify your mobile number and message details and try again.",
            code: upstream.errorCode ?? "CONTACT_VALIDATION_ERROR",
          },
          { status: 422 },
        ),
      );
    }

    if (upstream.status === 429) {
      const retryAfter = upstream.retryAfterSeconds ?? 600;
      const res = NextResponse.json(
        {
          error: "Too many messages submitted. Please try again shortly.",
          code: "CONTACT_RATE_LIMITED",
          retryAfterSeconds: retryAfter,
        },
        { status: 429 },
      );
      res.headers.set("Retry-After", String(retryAfter));
      return applyPrivateNoStoreHeaders(res);
    }

    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Contact service is temporarily unavailable. Please try again or call the school office.",
          code: "CONTACT_SERVICE_UNAVAILABLE",
        },
        { status: 503 },
      ),
    );
  }

  return applyPrivateNoStoreHeaders(
    NextResponse.json(upstream.data, { status: 201 }),
  );
}
