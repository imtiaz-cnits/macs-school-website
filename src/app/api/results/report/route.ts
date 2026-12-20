import { NextResponse } from "next/server";
import { requestErpBinary } from "@/lib/server/erpClient";
import {
  applyPrivateNoStoreHeaders,
  extractRequestClientIp,
  isSameOriginMutation,
  PRIVATE_NO_STORE_CACHE_CONTROL,
} from "@/lib/server/studentSession";
import {
  normalizeResultIdentifier,
  sanitizePdfFilename,
} from "@/lib/server/websiteSecurity";

export const dynamic = "force-dynamic";

function parsePositiveInt(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value >= 1) {
    return value;
  }
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    const parsed = Number.parseInt(value.trim(), 10);
    return Number.isSafeInteger(parsed) && parsed >= 1 ? parsed : null;
  }
  return null;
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

  // Hidden anti-bot honeypot field — reject silently without touching ERP
  if (typeof raw.website_hp === "string" && raw.website_hp.trim() !== "") {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error: "Invalid request.",
          code: "INVALID_REQUEST",
        },
        { status: 400 },
      ),
    );
  }

  let branchId: number | null = null;
  if (raw.branchId !== undefined && raw.branchId !== null && raw.branchId !== "") {
    const parsedBranch = parsePositiveInt(raw.branchId);
    if (parsedBranch === null) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error: "Please select a valid branch.",
            code: "WEBSITE_API_VALIDATION_ERROR",
          },
          { status: 422 },
        ),
      );
    }
    branchId = parsedBranch;
  }

  const sessionYearId = parsePositiveInt(raw.sessionYearId);
  const examId = parsePositiveInt(raw.examId);
  const classId = parsePositiveInt(raw.classId);

  let sectionId: number | null = null;
  if (raw.sectionId !== undefined && raw.sectionId !== null && raw.sectionId !== "") {
    const parsedSection = parsePositiveInt(raw.sectionId);
    if (parsedSection === null) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error: "Please select a valid section.",
            code: "WEBSITE_API_VALIDATION_ERROR",
          },
          { status: 422 },
        ),
      );
    }
    sectionId = parsedSection;
  }

  const identifier = normalizeResultIdentifier(raw.identifier);
  const disposition: "inline" | "attachment" =
    raw.disposition === "attachment" ? "attachment" : "inline";

  if (
    sessionYearId === null ||
    examId === null ||
    classId === null ||
    identifier === ""
  ) {
    return applyPrivateNoStoreHeaders(
      NextResponse.json(
        {
          error:
            "Please select exam, class, and enter a valid Roll Number or Student ID.",
          code: "WEBSITE_API_VALIDATION_ERROR",
        },
        { status: 422 },
      ),
    );
  }

  const clientIp = extractRequestClientIp(request);

  const upstream = await requestErpBinary({
    method: "POST",
    path: "/api/v1/website/results/report-pdf",
    body: {
      ...(branchId !== null ? { branchId } : {}),
      sessionYearId,
      examId,
      classId,
      sectionId,
      identifier,
      disposition,
    },
    clientIp,
    timeoutMs: 20000,
  });

  if (!upstream.ok || !upstream.response) {
    if (upstream.status === 404) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error: "No published result found for the provided details.",
            code: "RESULT_NOT_FOUND",
          },
          { status: 404 },
        ),
      );
    }

    if (upstream.status === 409) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error:
              "Multiple students share this roll number. Please select the Section or enter the Student ID.",
            code: "RESULT_AMBIGUOUS_ROLL",
          },
          { status: 409 },
        ),
      );
    }

    if (upstream.status === 422) {
      if (upstream.errorCode === "RESULT_BRANCH_REQUIRED") {
        return applyPrivateNoStoreHeaders(
          NextResponse.json(
            {
              error: "Please select a branch to view this result.",
              code: "RESULT_BRANCH_REQUIRED",
            },
            { status: 422 },
          ),
        );
      }

      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error: "Please check your search details and try again.",
            code: "WEBSITE_API_VALIDATION_ERROR",
          },
          { status: 422 },
        ),
      );
    }

    if (upstream.status === 429) {
      const retryAfter = upstream.retryAfterSeconds ?? 60;
      const res = NextResponse.json(
        {
          error: "Too many result lookups. Please try again shortly.",
          code: "PUBLIC_RESULT_RATE_LIMITED",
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
          error: "Result service is temporarily unavailable. Please try again later.",
          code: "PUBLIC_RESULT_UNAVAILABLE",
        },
        { status: 503 },
      ),
    );
  }

  const rawResultMode = (upstream.response.headers.get("x-result-mode") ?? "")
    .trim()
    .toLowerCase();
  const resultMode: "single" | "combined" =
    rawResultMode === "combined" ? "combined" : "single";

  const fallbackFilename =
    resultMode === "combined"
      ? `progress-report-combined-3terms-${identifier}.pdf`
      : `MACS_Progress_Report_${identifier}.pdf`;

  const safeFilename = sanitizePdfFilename(
    upstream.response.headers.get("content-disposition"),
    fallbackFilename,
  );

  const responseHeaders = new Headers({
    "Content-Type": "application/pdf",
    "Content-Disposition": `${disposition}; filename="${safeFilename}"`,
    "Cache-Control": PRIVATE_NO_STORE_CACHE_CONTROL,
    Pragma: "no-cache",
    "X-Content-Type-Options": "nosniff",
    "X-Result-Mode": resultMode,
  });

  const contentLength = upstream.response.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength.trim())) {
    responseHeaders.set("Content-Length", contentLength.trim());
  }

  return new NextResponse(upstream.response.body, {
    status: 200,
    headers: responseHeaders,
  });
}
