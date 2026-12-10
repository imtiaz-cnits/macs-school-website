import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";

export const ALLOWED_MEDIA_BUCKETS = ["notices", "events"] as const;
export type AllowedMediaBucket = (typeof ALLOWED_MEDIA_BUCKETS)[number];

export const ALLOWED_REVALIDATE_TAGS = ["notices", "ticker", "events"] as const;
export type AllowedRevalidateTag = (typeof ALLOWED_REVALIDATE_TAGS)[number];

export const ALLOWED_REVALIDATE_PATHS = ["/", "/notices"] as const;
export type AllowedRevalidatePath = (typeof ALLOWED_REVALIDATE_PATHS)[number];

const MEDIA_MIME_ALLOWLIST: Record<AllowedMediaBucket, readonly string[]> = {
  notices: ["application/pdf"],
  events: ["image/jpeg", "image/png", "image/webp"],
};

const SAFE_SEGMENT_PATTERN = /^[A-Za-z0-9._-]+$/;
const SAFE_FULL_MEDIA_PATH_PATTERN = /^(notices|events)\/[A-Za-z0-9._/-]+$/;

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
