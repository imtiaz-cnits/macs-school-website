import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";

export const ALLOWED_MEDIA_BUCKETS = ["notices", "events", "teachers"] as const;
export type AllowedMediaBucket = (typeof ALLOWED_MEDIA_BUCKETS)[number];

export const ALLOWED_REVALIDATE_TAGS = [
  "notices",
  "ticker",
  "events",
  "results-filters",
  "teachers",
] as const;
export type AllowedRevalidateTag = (typeof ALLOWED_REVALIDATE_TAGS)[number];

export const ALLOWED_REVALIDATE_PATHS = ["/", "/notices", "/teachers"] as const;
export type AllowedRevalidatePath = (typeof ALLOWED_REVALIDATE_PATHS)[number];

const MEDIA_MIME_ALLOWLIST: Record<AllowedMediaBucket, readonly string[]> = {
  notices: ["application/pdf"],
  events: ["image/jpeg", "image/png", "image/webp"],
  teachers: ["image/jpeg", "image/png", "image/webp"],
};

const SAFE_SEGMENT_PATTERN = /^[A-Za-z0-9._-]+$/;
const SAFE_FULL_MEDIA_PATH_PATTERN =
  /^(notices|events|teachers)\/[A-Za-z0-9._/-]+$/;

export interface ErpSignOptions {
  token: string;
  hmacSecret: string;
  timestamp?: number;
  nonce?: string;
}

export interface SignedErpHeaders {
  Authorization: string;
  "X-MACS-Timestamp": string;
  "X-MACS-Nonce": string;
  "X-MACS-Signature": string;
}

/**
 * Compute canonical HMAC-SHA256 headers strictly matching Phase 1A
 * `App\Http\Middleware\AuthenticateWebsiteApi`:
 *   UPPERCASE_METHOD + "\n" +
 *   "/" + PATH_WITHOUT_QUERY_OR_LEADING_SLASH + "\n" +
 *   TIMESTAMP + "\n" +
 *   NONCE + "\n" +
 *   SHA256_HEX(RAW_BODY)
 */
export function signErpRequest(
  method: string,
  pathWithQuery: string,
  rawBody: string,
  options: ErpSignOptions,
): SignedErpHeaders {
  const pathOnly = pathWithQuery.split("?")[0] ?? "";
  const canonicalPath = "/" + pathOnly.replace(/^\/+/, "");
  const timestamp = String(options.timestamp ?? Math.floor(Date.now() / 1000));
  const nonce = options.nonce ?? randomUUID();
  const bodyHash = createHash("sha256").update(rawBody, "utf8").digest("hex");

  const canonical = [
    method.toUpperCase(),
    canonicalPath,
    timestamp,
    nonce,
    bodyHash,
  ].join("\n");

  const signature = createHmac("sha256", options.hmacSecret)
    .update(canonical, "utf8")
    .digest("hex");

  return {
    Authorization: `Bearer ${options.token}`,
    "X-MACS-Timestamp": timestamp,
    "X-MACS-Nonce": nonce,
    "X-MACS-Signature": signature,
  };
}

export interface ValidatedMediaPath {
  bucket: AllowedMediaBucket;
  relativePath: string;
  fullKey: string;
  fileName: string;
}

/**
 * Strictly validate `/api/media/[...path]` segments against traversal,
 * backslashes, control chars, and unwhitelisted buckets.
 */
export function validateMediaRequestPath(
  segments: readonly string[],
): ValidatedMediaPath | null {
  if (!Array.isArray(segments) || segments.length < 2) {
    return null;
  }

  const decodedSegments: string[] = [];

  for (const rawSeg of segments) {
    if (typeof rawSeg !== "string" || rawSeg.length === 0) {
      return null;
    }

    let decoded: string;
    try {
      decoded = decodeURIComponent(rawSeg);
    } catch {
      return null;
    }

    for (const candidate of [rawSeg, decoded]) {
      if (
        candidate === "." ||
        candidate === ".." ||
        candidate.includes("..") ||
        candidate.includes("\\") ||
        candidate.includes("/") ||
        candidate.includes("\0") ||
        !SAFE_SEGMENT_PATTERN.test(candidate)
      ) {
        return null;
      }
    }

    decodedSegments.push(decoded);
  }

  const [bucketCandidate, ...rest] = decodedSegments;
  if (
    !ALLOWED_MEDIA_BUCKETS.includes(bucketCandidate as AllowedMediaBucket) ||
    rest.length === 0
  ) {
    return null;
  }

  const bucket = bucketCandidate as AllowedMediaBucket;
  const relativePath = rest.join("/");
  const fullKey = `${bucket}/${relativePath}`;

  if (
    !SAFE_FULL_MEDIA_PATH_PATTERN.test(fullKey) ||
    fullKey.includes("..") ||
    fullKey.includes("//")
  ) {
    return null;
  }

  const fileName = rest[rest.length - 1] ?? "file";

  return {
    bucket,
    relativePath,
    fullKey,
    fileName,
  };
}

/**
 * Validate upstream Content-Type against strict per-bucket allowlist
 * (strips optional `; charset=...` parameters; blocks SVG completely).
 */
export function normalizeAllowedMediaMime(
  bucket: AllowedMediaBucket,
  rawContentType: string | null,
): string | null {
  if (!rawContentType) {
    return null;
  }

  const normalized = rawContentType.split(";")[0]?.trim().toLowerCase() ?? "";
  if (normalized === "" || normalized.includes("svg")) {
    return null;
  }

  return MEDIA_MIME_ALLOWLIST[bucket].includes(normalized) ? normalized : null;
}

/**
 * Build a guaranteed same-origin `/api/media/...` path from a Laravel `mediaKey`.
 * Rejects any ERP URL, protocol, or unsafe path.
 */
export function buildSafeMediaProxyUrl(mediaKey: unknown): string | undefined {
  if (typeof mediaKey !== "string") {
    return undefined;
  }

  const trimmed = mediaKey.trim();
  if (
    trimmed === "" ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("/")
  ) {
    return undefined;
  }

  const validated = validateMediaRequestPath(trimmed.split("/"));
  if (!validated) {
    return undefined;
  }

  return `/api/media/${validated.fullKey}`;
}

export interface WebhookVerifyResult {
  valid: boolean;
  code?:
    | "MISSING_TIMESTAMP"
    | "EXPIRED_TIMESTAMP"
    | "MISSING_SIGNATURE"
    | "INVALID_SIGNATURE";
}

/**
 * Verify incoming Laravel -> Next.js `POST /api/revalidate` HMAC-SHA256 webhook:
 *   HMAC-SHA256(timestamp + "." + rawBody, secret)
 * Timestamp must be within ±120 seconds (default).
 */
export function verifyRevalidateWebhook(params: {
  timestampHeader: string | null;
  signatureHeader: string | null;
  rawBody: string;
  secret: string;
  nowSeconds?: number;
  toleranceSeconds?: number;
}): WebhookVerifyResult {
  const tsRaw = (params.timestampHeader ?? "").trim();
  if (tsRaw === "" || !/^\d+$/.test(tsRaw)) {
    return { valid: false, code: "MISSING_TIMESTAMP" };
  }

  const timestamp = Number.parseInt(tsRaw, 10);
  const now = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const tolerance = params.toleranceSeconds ?? 120;

  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > tolerance) {
    return { valid: false, code: "EXPIRED_TIMESTAMP" };
  }

  const providedSig = (params.signatureHeader ?? "").trim().toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(providedSig)) {
    return { valid: false, code: "MISSING_SIGNATURE" };
  }

  const expectedSig = createHmac("sha256", params.secret)
    .update(`${tsRaw}.${params.rawBody}`, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expectedSig, "utf8");
  const providedBuf = Buffer.from(providedSig, "utf8");

  if (
    expectedBuf.length !== providedBuf.length ||
    !timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return { valid: false, code: "INVALID_SIGNATURE" };
  }

  return { valid: true };
}

export interface FilteredRevalidatePayload {
  mode: "max" | "expire";
  tags: AllowedRevalidateTag[];
  paths: AllowedRevalidatePath[];
}

export function filterRevalidatePayload(
  raw: unknown,
): FilteredRevalidatePayload | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return null;
  }

  const obj = raw as Record<string, unknown>;
  const mode: "max" | "expire" = obj.mode === "expire" ? "expire" : "max";

  const rawTags = Array.isArray(obj.tags) ? obj.tags : [];
  const tags = Array.from(
    new Set(
      rawTags.filter(
        (t): t is AllowedRevalidateTag =>
          typeof t === "string" &&
          ALLOWED_REVALIDATE_TAGS.includes(t as AllowedRevalidateTag),
      ),
    ),
  );

  const rawPaths = Array.isArray(obj.paths) ? obj.paths : [];
  const paths = Array.from(
    new Set(
      rawPaths.filter(
        (p): p is AllowedRevalidatePath =>
          typeof p === "string" &&
          ALLOWED_REVALIDATE_PATHS.includes(p as AllowedRevalidatePath),
      ),
    ),
  );

  return { mode, tags, paths };
}

export const ALLOWED_STUDENT_PHOTO_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

const OPAQUE_STUDENT_TOKEN_PATTERN = /^[a-f0-9]{64}$/;
const ATTENDANCE_MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

/**
 * Validate 64-character lowercase hex opaque student portal session token.
 */
export function isValidOpaqueStudentToken(value: unknown): value is string {
  return typeof value === "string" && OPAQUE_STUDENT_TOKEN_PATTERN.test(value);
}

/**
 * Validate optional attendance month filter strictly as `YYYY-MM` (`01`..`12`).
 */
export function isValidAttendanceMonth(value: unknown): value is string {
  return typeof value === "string" && ATTENDANCE_MONTH_PATTERN.test(value);
}

/**
 * Strictly allow JPEG, PNG, or WebP for authenticated student photos.
 * Strips optional `; charset=...` parameters and rejects SVG completely.
 */
export function normalizeAllowedStudentPhotoMime(
  rawContentType: string | null,
): string | null {
  if (!rawContentType) {
    return null;
  }

  const normalized = rawContentType.split(";")[0]?.trim().toLowerCase() ?? "";
  if (normalized === "" || normalized.includes("svg")) {
    return null;
  }

  return (ALLOWED_STUDENT_PHOTO_MIMES as readonly string[]).includes(normalized)
    ? normalized
    : null;
}

/**
 * Safely extract and validate a client IPv4/IPv6 address from incoming headers.
 * Prefers Cloudflare `cf-connecting-ip`, then `x-forwarded-for`, then `x-real-ip`.
 */
export function extractClientIpFromHeaders(
  headers: Pick<Headers, "get">,
): string | undefined {
  const cfIp = (headers.get("cf-connecting-ip") ?? "").trim();
  if (cfIp !== "" && isIP(cfIp) !== 0) {
    return cfIp;
  }

  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstHop = forwardedFor.split(",")[0]?.trim() ?? "";
    if (firstHop !== "" && isIP(firstHop) !== 0) {
      return firstHop;
    }
  }

  const realIp = (headers.get("x-real-ip") ?? "").trim();
  if (realIp !== "" && isIP(realIp) !== 0) {
    return realIp;
  }

  return undefined;
}

function parseCfVisitorProto(raw: string | null): "http:" | "https:" | "" {
  if (!raw) {
    return "";
  }

  try {
    const parsed = JSON.parse(raw) as { scheme?: unknown };
    if (parsed?.scheme === "https") return "https:";
    if (parsed?.scheme === "http") return "http:";
  } catch {
    // Ignore malformed cf-visitor header
  }

  return "";
}

function normalizeHostForProtocol(rawHost: string, protocol: string): string {
  const lower = rawHost.trim().toLowerCase();
  if (protocol === "https:" && lower.endsWith(":443")) {
    return lower.slice(0, -4);
  }
  if (protocol === "http:" && lower.endsWith(":80")) {
    return lower.slice(0, -3);
  }
  return lower;
}

function parseConfiguredOrigins(rawOrigins?: readonly string[]): Set<string> {
  const allowed = new Set<string>();
  if (!rawOrigins) return allowed;

  for (const item of rawOrigins) {
    for (const part of item.split(",")) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
          allowed.add(
            `${parsed.protocol}//${normalizeHostForProtocol(parsed.host, parsed.protocol)}`,
          );
        }
      } catch {
        // Ignore unparseable env origin entries
      }
    }
  }

  return allowed;
}

function isMatchingSameOriginUrl(
  parsedCandidate: URL,
  expectedHost: string,
  expectedProto: string,
  configuredOrigins: Set<string>,
): boolean {
  const proto = parsedCandidate.protocol.toLowerCase();
  if (proto !== "http:" && proto !== "https:") {
    return false;
  }

  const normalizedCandidateHost = normalizeHostForProtocol(
    parsedCandidate.host,
    proto,
  );
  const normalizedCandidateOrigin = `${proto}//${normalizedCandidateHost}`;

  if (configuredOrigins.has(normalizedCandidateOrigin)) {
    return true;
  }

  const normalizedExpectedHost = normalizeHostForProtocol(expectedHost, proto);
  if (normalizedCandidateHost !== normalizedExpectedHost) {
    return false;
  }

  // Strictly block HTTPS -> HTTP protocol downgrades when proxy reports HTTPS.
  if (expectedProto === "https:" && proto !== "https:") {
    return false;
  }

  // Allow HTTPS origin when TLS terminates at a reverse proxy (Nginx/aaPanel/Cloudflare)
  // that forwards internal loopback traffic to Next.js over HTTP without X-Forwarded-Proto.
  return true;
}

/**
 * Strict same-origin CSRF check for state-changing BFF routes (login/logout).
 * Requires a matching Origin (preferred) or Referer host, rejects cross-site
 * fetch metadata, sandboxed `Origin: null`, and HTTPS -> HTTP downgrades, while
 * remaining compatible with TLS-terminating reverse proxies (Nginx/aaPanel/Cloudflare).
 */
export function isSameOriginHeaders(
  headers: Pick<Headers, "get">,
  requestUrl?: string,
  allowedOrigins?: readonly string[],
): boolean {
  const secFetchSite = (headers.get("sec-fetch-site") ?? "")
    .trim()
    .toLowerCase();
  if (secFetchSite === "cross-site") {
    return false;
  }

  const forwardedHost = (headers.get("x-forwarded-host") ?? "")
    .split(",")[0]
    ?.trim();
  const hostHeader = (headers.get("host") ?? "").trim();

  let fallbackHost = "";
  let fallbackProto = "";
  if (requestUrl) {
    try {
      const parsedRequest = new URL(requestUrl);
      fallbackHost = parsedRequest.host;
      fallbackProto = parsedRequest.protocol;
    } catch {
      // Ignore unparseable requestUrl
    }
  }

  const expectedHost = (forwardedHost || hostHeader || fallbackHost).toLowerCase();
  const configuredOrigins = parseConfiguredOrigins(allowedOrigins);
  if (expectedHost === "" && configuredOrigins.size === 0) {
    return false;
  }

  const cfProto = parseCfVisitorProto(headers.get("cf-visitor"));
  const forwardedProtoRaw = (headers.get("x-forwarded-proto") ?? "")
    .split(",")[0]
    ?.trim()
    .toLowerCase();
  const forwardedProto =
    forwardedProtoRaw === "http" || forwardedProtoRaw === "https"
      ? `${forwardedProtoRaw}:`
      : "";
  const expectedProto =
    cfProto === "https:" || forwardedProto === "https:"
      ? "https:"
      : cfProto || forwardedProto || fallbackProto;

  const originHeader = (headers.get("origin") ?? "").trim();
  if (originHeader !== "") {
    if (originHeader.toLowerCase() === "null") {
      return false;
    }

    try {
      const parsedOrigin = new URL(originHeader);
      return isMatchingSameOriginUrl(
        parsedOrigin,
        expectedHost,
        expectedProto,
        configuredOrigins,
      );
    } catch {
      return false;
    }
  }

  const refererHeader = (headers.get("referer") ?? "").trim();
  if (refererHeader !== "") {
    try {
      const parsedReferer = new URL(refererHeader);
      return isMatchingSameOriginUrl(
        parsedReferer,
        expectedHost,
        expectedProto,
        configuredOrigins,
      );
    } catch {
      return false;
    }
  }

  return false;
}

const BANGLA_DIGIT_MAP: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

const SAFE_RESULT_IDENTIFIER_PATTERN = /^[A-Z0-9-]{1,32}$/;

/**
 * Normalize a public result lookup identifier (Roll Number or Student ID):
 * converts Bangla digits (০–৯ -> 0–9), trims, uppercases, and strictly validates
 * length 1..32 with `[A-Z0-9-]` only. Returns `""` when invalid.
 */
export function normalizeResultIdentifier(raw: unknown): string {
  if (typeof raw !== "string") {
    return "";
  }

  const converted = raw.replace(/[০-৯]/g, (digit) => BANGLA_DIGIT_MAP[digit] ?? digit);
  const normalized = converted.trim().toUpperCase();

  if (!SAFE_RESULT_IDENTIFIER_PATTERN.test(normalized)) {
    return "";
  }

  return normalized;
}

/**
 * Extract and sanitize a safe ASCII `.pdf` filename from an upstream
 * `Content-Disposition` header, blocking path separators, traversal (`..`),
 * quotes, semicolons, and control characters (header injection).
 */
export function sanitizePdfFilename(
  contentDisposition: string | null,
  fallback = "MACS_Academic_Progress_Report.pdf",
): string {
  const safeFallback = /^[A-Za-z0-9._-]+\.pdf$/i.test(fallback)
    ? fallback
    : "MACS_Academic_Progress_Report.pdf";

  if (!contentDisposition || typeof contentDisposition !== "string") {
    return safeFallback;
  }

  // Reject header-splitting control characters anywhere in the raw header
  if (/[\r\n\0]/.test(contentDisposition)) {
    return safeFallback;
  }

  const match =
    /filename\s*=\s*"([^"]+)"/i.exec(contentDisposition) ??
    /filename\s*=\s*([^;\s]+)/i.exec(contentDisposition);

  const rawCandidate = (match?.[1] ?? "").trim();
  if (rawCandidate === "") {
    return safeFallback;
  }

  // Reject path traversal or directory separators outright
  if (
    rawCandidate.includes("..") ||
    rawCandidate.includes("/") ||
    rawCandidate.includes("\\") ||
    /[\x00-\x1f\x7f"';]/.test(rawCandidate)
  ) {
    return safeFallback;
  }

  const cleaned = rawCandidate
    .replace(/[^A-Za-z0-9._-]/g, "_")
    .replace(/^\.+/, "")
    .slice(0, 120);

  if (cleaned === "" || cleaned === ".pdf") {
    return safeFallback;
  }

  const withExt = cleaned.toLowerCase().endsWith(".pdf")
    ? cleaned
    : `${cleaned}.pdf`;

  return /^[A-Za-z0-9._-]{1,124}\.pdf$/i.test(withExt) ? withExt : safeFallback;
}
