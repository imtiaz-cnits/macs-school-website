import { NextResponse } from "next/server";
import { requestErpJson } from "@/lib/server/erpClient";
import {
  applyPrivateNoStoreHeaders,
  extractRequestClientIp,
  isSameOriginMutation,
} from "@/lib/server/studentSession";

export const dynamic = "force-dynamic";

const MAX_PHOTO_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_DOCUMENT_BYTES = 4 * 1024 * 1024; // 4 MB

interface EncodedAttachment {
  filename: string;
  contentBase64: string;
}

interface UpstreamAdmissionResponse {
  trackingId: string;
  sessionYear: string;
  targetClass: string;
  targetClassLabel: string;
  preferredShift: string;
  studentNameEn: string;
  studentNameBn: string | null;
  guardianMobileMasked: string;
  hasPhoto: boolean;
  hasDocument: boolean;
  submittedAt: string | null;
}

function detectSafeMagicMime(
  buf: Buffer,
  kind: "photo" | "document",
): string | null {
  if (buf.length < 4) return null;

  const headText = buf.subarray(0, 64).toString("latin1").trimStart().toLowerCase();
  if (
    headText.includes("<svg") ||
    headText.startsWith("<?xml") ||
    headText.startsWith("<html") ||
    headText.startsWith("<!doctype") ||
    headText.startsWith("<?php")
  ) {
    return null;
  }

  // PDF
  if (
    kind === "document" &&
    buf.subarray(0, 5).toString("ascii") === "%PDF-"
  ) {
    return "application/pdf";
  }

  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "image/png";
  }

  // WEBP
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}

async function encodeOptionalFile(
  entry: FormDataEntryValue | null,
  kind: "photo" | "document",
): Promise<{ ok: true; value: EncodedAttachment | null } | { ok: false; error: string }> {
  if (entry === null || typeof entry === "string") {
    return { ok: true, value: null };
  }

  if (entry.size <= 0) {
    return { ok: true, value: null };
  }

  const maxBytes = kind === "photo" ? MAX_PHOTO_BYTES : MAX_DOCUMENT_BYTES;
  if (entry.size > maxBytes) {
    return {
      ok: false,
      error:
        kind === "photo"
          ? "Student photo must be 2 MB or smaller."
          : "Document must be 4 MB or smaller.",
    };
  }

  const arrayBuffer = await entry.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const mime = detectSafeMagicMime(buffer, kind);

  if (mime === null) {
    return {
      ok: false,
      error:
        kind === "photo"
          ? "Student photo must be a valid JPG, PNG, or WebP image."
          : "Document must be a valid PDF, JPG, PNG, or WebP file.",
    };
  }

  const rawName = (entry.name || (kind === "photo" ? "student-photo.jpg" : "document.pdf")).slice(0, 180);

  return {
    ok: true,
    value: {
      filename: rawName,
      contentBase64: buffer.toString("base64"),
    },
  };
}

function readTextField(formData: FormData, key: string, maxLen = 400): string {
  const val = formData.get(key);
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function readOptionalText(formData: FormData, key: string, maxLen = 400): string | null {
  const cleaned = readTextField(formData, key, maxLen);
  return cleaned === "" ? null : cleaned;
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

  const contentType = (request.headers.get("content-type") ?? "").toLowerCase();

  let payload: Record<string, unknown>;

  if (contentType.includes("multipart/form-data")) {
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error: "Invalid form submission payload.",
            code: "INVALID_REQUEST_BODY",
          },
          { status: 400 },
        ),
      );
    }

    // Hidden anti-bot honeypot field — reject silently without calling ERP
    if (readTextField(formData, "website_hp", 100) !== "") {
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

    const photoResult = await encodeOptionalFile(formData.get("photo"), "photo");
    if (!photoResult.ok) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error: photoResult.error,
            code: "ADMISSION_INVALID_ATTACHMENT",
          },
          { status: 422 },
        ),
      );
    }

    const docResult = await encodeOptionalFile(formData.get("document"), "document");
    if (!docResult.ok) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error: docResult.error,
            code: "ADMISSION_INVALID_ATTACHMENT",
          },
          { status: 422 },
        ),
      );
    }

    payload = {
      sessionYear: readTextField(formData, "sessionYear", 20),
      targetClass: readTextField(formData, "targetClass", 40),
      preferredShift: readTextField(formData, "preferredShift", 20) || "any",
      studentNameEn: readTextField(formData, "studentNameEn", 150),
      studentNameBn: readOptionalText(formData, "studentNameBn", 150),
      dateOfBirth: readTextField(formData, "dateOfBirth", 20),
      gender: readTextField(formData, "gender", 20),
      religion: readOptionalText(formData, "religion", 40),
      bloodGroup: readOptionalText(formData, "bloodGroup", 10),
      birthCertificateNo: readOptionalText(formData, "birthCertificateNo", 40),
      previousSchool: readOptionalText(formData, "previousSchool", 180),
      previousClass: readOptionalText(formData, "previousClass", 60),
      fatherName: readTextField(formData, "fatherName", 150),
      fatherOccupation: readOptionalText(formData, "fatherOccupation", 120),
      fatherMobile: readOptionalText(formData, "fatherMobile", 25),
      motherName: readTextField(formData, "motherName", 150),
      motherOccupation: readOptionalText(formData, "motherOccupation", 120),
      motherMobile: readOptionalText(formData, "motherMobile", 25),
      guardianMobile: readTextField(formData, "guardianMobile", 25),
      guardianEmail: readOptionalText(formData, "guardianEmail", 150),
      presentAddress: readTextField(formData, "presentAddress", 400),
      permanentAddress: readOptionalText(formData, "permanentAddress", 400),
      applicantNote: readOptionalText(formData, "applicantNote", 1000),
      locale: readTextField(formData, "locale", 8) === "en" ? "en" : "bn",
      photo: photoResult.value,
      document: docResult.value,
    };
  } else {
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

    payload = { ...raw };
    delete payload.website_hp;
  }

  const clientIp = extractRequestClientIp(request);

  const upstream = await requestErpJson<UpstreamAdmissionResponse>({
    method: "POST",
    path: "/api/v1/website/admissions/submit",
    body: payload,
    clientIp,
    timeoutMs: 15000,
  });

  if (!upstream.ok || !upstream.data) {
    if (upstream.status === 422) {
      return applyPrivateNoStoreHeaders(
        NextResponse.json(
          {
            error:
              upstream.errorMessage ??
              "Please verify all required admission fields and try again.",
            code: upstream.errorCode ?? "ADMISSION_VALIDATION_ERROR",
          },
          { status: 422 },
        ),
      );
    }

    if (upstream.status === 429) {
      const retryAfter = upstream.retryAfterSeconds ?? 600;
      const res = NextResponse.json(
        {
          error: "Too many admission submissions. Please try again later.",
          code: "ADMISSION_RATE_LIMITED",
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
          error:
            "Admission submission service is temporarily unavailable. Please try again or call the school office.",
          code: "ADMISSION_SERVICE_UNAVAILABLE",
        },
        { status: 503 },
      ),
    );
  }

  return applyPrivateNoStoreHeaders(
    NextResponse.json(upstream.data, { status: 201 }),
  );
}
