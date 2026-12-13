import {
  signErpRequest,
  type AllowedMediaBucket,
} from "./websiteSecurity";

if (typeof window !== "undefined") {
  throw new Error(
    "erpClient is server-only and must never be imported in client bundles.",
  );
}

interface ErpConfig {
  baseUrl: string;
  apiToken: string;
  hmacSecret: string;
}

function getErpConfig(): ErpConfig | null {
  const baseUrl = (process.env.MACS_ERP_API_URL ?? "").trim().replace(/\/+$/, "");
  const apiToken = (process.env.MACS_ERP_API_TOKEN ?? "").trim();
  const hmacSecret = (process.env.MACS_ERP_HMAC_SECRET ?? "").trim();

  if (!baseUrl || !apiToken || !hmacSecret) {
    return null;
  }

  return { baseUrl, apiToken, hmacSecret };
}

export interface ErpFetchOptions {
  tags: string[];
  revalidate?: number;
}

/**
 * Perform a signed Server-to-Server GET request to Laravel `/api/v1/website/*`.
 * Returns `null` when unconfigured or on transport/non-200 failure so callers
 * can gracefully fall back to static institutional data.
 */
export async function fetchErpJson<T>(
  pathWithQuery: string,
  options: ErpFetchOptions,
): Promise<T | null> {
  const cfg = getErpConfig();
  if (!cfg) {
    return null;
  }

  const normalizedPath = "/" + pathWithQuery.replace(/^\/+/, "");
  const signedHeaders = signErpRequest("GET", normalizedPath, "", {
    token: cfg.apiToken,
    hmacSecret: cfg.hmacSecret,
  });

  try {
    const response = await fetch(`${cfg.baseUrl}${normalizedPath}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...signedHeaders,
      },
      signal: AbortSignal.timeout(5000),
      next: {
        revalidate: options.revalidate ?? 300,
        tags: options.tags,
      },
    });

    if (!response.ok) {
      console.warn(
        `[website-erp] Upstream request failed (${response.status}) for ${normalizedPath.split("?")[0]}`,
      );
      return null;
    }

    return (await response.json()) as T;
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    console.warn(
      `[website-erp] Upstream fetch unavailable for ${normalizedPath.split("?")[0]}: ${message}`,
    );
    return null;
  }
}

/**
 * Fetch an isolated public website media asset binary from Laravel
 * `/api/v1/website/media/{bucket}/{relativePath}` using signed headers.
 */
export async function fetchErpMedia(
  bucket: AllowedMediaBucket,
  relativePath: string,
): Promise<Response | null> {
  const cfg = getErpConfig();
  if (!cfg) {
    return null;
  }

  const normalizedPath = `/api/v1/website/media/${bucket}/${relativePath}`;
  const signedHeaders = signErpRequest("GET", normalizedPath, "", {
    token: cfg.apiToken,
    hmacSecret: cfg.hmacSecret,
  });

  try {
    return await fetch(`${cfg.baseUrl}${normalizedPath}`, {
      method: "GET",
      headers: {
        ...signedHeaders,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    console.warn(
      `[website-erp] Media upstream unavailable for ${bucket}: ${message}`,
    );
    return null;
  }
}

export interface ErpJsonRequestOptions {
  method: "GET" | "POST";
  path: string;
  body?: unknown;
  studentToken?: string;
  clientIp?: string;
  timeoutMs?: number;
}

export interface ErpJsonResponse<T> {
  ok: boolean;
  status: number;
  data: T | null;
  errorCode: string | null;
  errorMessage: string | null;
  retryAfterSeconds: number | null;
  networkError: boolean;
}

/**
 * Perform an uncached (`cache: "no-store"`), HMAC-signed Server-to-Server
 * JSON request to Laravel `/api/v1/website/*` (used by Student Portal BFF).
 * Never logs tokens, passwords, or secrets.
 */
export async function requestErpJson<T>(
  options: ErpJsonRequestOptions,
): Promise<ErpJsonResponse<T>> {
  const cfg = getErpConfig();
  if (!cfg) {
    return {
      ok: false,
      status: 503,
      data: null,
      errorCode: "ERP_UNCONFIGURED",
      errorMessage: null,
      retryAfterSeconds: null,
      networkError: true,
    };
  }

  const normalizedPath = "/" + options.path.replace(/^\/+/, "");
  const rawBody =
    options.method === "POST" ? JSON.stringify(options.body ?? {}) : "";
  const signedHeaders = signErpRequest(options.method, normalizedPath, rawBody, {
    token: cfg.apiToken,
    hmacSecret: cfg.hmacSecret,
  });

  const headers: Record<string, string> = {
    Accept: "application/json",
    ...signedHeaders,
  };

  if (options.method === "POST") {
    headers["Content-Type"] = "application/json";
  }

  if (options.studentToken) {
    headers["X-MACS-Student-Token"] = options.studentToken;
  }

  if (options.clientIp) {
    headers["X-Forwarded-Client-IP"] = options.clientIp;
  }

  try {
    const response = await fetch(`${cfg.baseUrl}${normalizedPath}`, {
      method: options.method,
      headers,
      body: options.method === "POST" ? rawBody : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(options.timeoutMs ?? 6000),
    });

    let parsed: unknown = null;
    try {
      parsed = await response.json();
    } catch {
      parsed = null;
    }

    const parsedObj =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null;

    const retryFromBody =
      typeof parsedObj?.retryAfterSeconds === "number" &&
      Number.isFinite(parsedObj.retryAfterSeconds) &&
      parsedObj.retryAfterSeconds > 0
        ? Math.ceil(parsedObj.retryAfterSeconds)
        : null;

    const retryHeaderRaw = response.headers.get("retry-after");
    const retryFromHeader =
      retryHeaderRaw && /^\d+$/.test(retryHeaderRaw.trim())
        ? Number.parseInt(retryHeaderRaw.trim(), 10)
        : null;

    const retryAfterSeconds = retryFromBody ?? retryFromHeader;

    if (!response.ok) {
      if (response.status >= 500) {
        console.warn(
          `[website-erp] Student portal upstream failed (${response.status}) for ${normalizedPath.split("?")[0]}`,
        );
      }

      return {
        ok: false,
        status: response.status,
        data: null,
        errorCode:
          typeof parsedObj?.code === "string" ? parsedObj.code : null,
        errorMessage:
          typeof parsedObj?.error === "string" ? parsedObj.error : null,
        retryAfterSeconds,
        networkError: false,
      };
    }

    return {
      ok: true,
      status: response.status,
      data: parsed as T,
      errorCode: null,
      errorMessage: null,
      retryAfterSeconds: null,
      networkError: false,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    console.warn(
      `[website-erp] Student portal upstream unavailable for ${normalizedPath.split("?")[0]}: ${message}`,
    );

    return {
      ok: false,
      status: 503,
      data: null,
      errorCode: "ERP_UNAVAILABLE",
      errorMessage: null,
      retryAfterSeconds: null,
      networkError: true,
    };
  }
}

/**
 * Fetch the authenticated student's own photo binary from Laravel
 * `/api/v1/website/student/photo` (`cache: "no-store"`).
 */
export async function fetchErpStudentPhoto(
  studentToken: string,
  clientIp?: string,
): Promise<Response | null> {
  const cfg = getErpConfig();
  if (!cfg) {
    return null;
  }

  const normalizedPath = "/api/v1/website/student/photo";
  const signedHeaders = signErpRequest("GET", normalizedPath, "", {
    token: cfg.apiToken,
    hmacSecret: cfg.hmacSecret,
  });

  const headers: Record<string, string> = {
    ...signedHeaders,
    "X-MACS-Student-Token": studentToken,
  };

  if (clientIp) {
    headers["X-Forwarded-Client-IP"] = clientIp;
  }

  try {
    return await fetch(`${cfg.baseUrl}${normalizedPath}`, {
      method: "GET",
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    console.warn(
      `[website-erp] Student photo upstream unavailable: ${message}`,
    );
    return null;
  }
}

export interface ErpBinaryRequestOptions {
  method: "POST";
  path: string;
  body: unknown;
  clientIp?: string;
  timeoutMs?: number;
}

export interface ErpBinaryResponse {
  ok: boolean;
  status: number;
  response: Response | null;
  errorCode: string | null;
  errorMessage: string | null;
  retryAfterSeconds: number | null;
  networkError: boolean;
}

/**
 * Perform an uncached (`cache: "no-store"`), HMAC-signed Server-to-Server POST
 * expecting an `application/pdf` binary stream on `200 OK` or sanitized JSON on error.
 */
export async function requestErpBinary(
  options: ErpBinaryRequestOptions,
): Promise<ErpBinaryResponse> {
  const cfg = getErpConfig();
  if (!cfg) {
    return {
      ok: false,
      status: 503,
      response: null,
      errorCode: "ERP_UNCONFIGURED",
      errorMessage: null,
      retryAfterSeconds: null,
      networkError: true,
    };
  }

  const normalizedPath = "/" + options.path.replace(/^\/+/, "");
  const rawBody = JSON.stringify(options.body ?? {});
  const signedHeaders = signErpRequest(options.method, normalizedPath, rawBody, {
    token: cfg.apiToken,
    hmacSecret: cfg.hmacSecret,
  });

  const headers: Record<string, string> = {
    Accept: "application/pdf, application/json",
    "Content-Type": "application/json",
    ...signedHeaders,
  };

  if (options.clientIp) {
    headers["X-Forwarded-Client-IP"] = options.clientIp;
  }

  try {
    const response = await fetch(`${cfg.baseUrl}${normalizedPath}`, {
      method: options.method,
      headers,
      body: rawBody,
      cache: "no-store",
      signal: AbortSignal.timeout(options.timeoutMs ?? 20000),
    });

    if (response.ok) {
      const contentType = (response.headers.get("content-type") ?? "")
        .split(";")[0]
        ?.trim()
        .toLowerCase();

      if (contentType !== "application/pdf") {
        try {
          await response.body?.cancel();
        } catch {
          // Ignore stream cancellation error
        }
        return {
          ok: false,
          status: 502,
          response: null,
          errorCode: "UPSTREAM_INVALID_MEDIA",
          errorMessage: null,
          retryAfterSeconds: null,
          networkError: false,
        };
      }

      return {
        ok: true,
        status: response.status,
        response,
        errorCode: null,
        errorMessage: null,
        retryAfterSeconds: null,
        networkError: false,
      };
    }

    let parsed: unknown = null;
    try {
      parsed = await response.json();
    } catch {
      parsed = null;
    }

    const parsedObj =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null;

    const retryFromBody =
      typeof parsedObj?.retryAfterSeconds === "number" &&
      Number.isFinite(parsedObj.retryAfterSeconds) &&
      parsedObj.retryAfterSeconds > 0
        ? Math.ceil(parsedObj.retryAfterSeconds)
        : null;

    const retryHeaderRaw = response.headers.get("retry-after");
    const retryFromHeader =
      retryHeaderRaw && /^\d+$/.test(retryHeaderRaw.trim())
        ? Number.parseInt(retryHeaderRaw.trim(), 10)
        : null;

    if (response.status >= 500) {
      console.warn(
        `[website-erp] Binary upstream failed (${response.status}) for ${normalizedPath.split("?")[0]}`,
      );
    }

    return {
      ok: false,
      status: response.status,
      response: null,
      errorCode: typeof parsedObj?.code === "string" ? parsedObj.code : null,
      errorMessage:
        typeof parsedObj?.error === "string" ? parsedObj.error : null,
      retryAfterSeconds: retryFromBody ?? retryFromHeader,
      networkError: false,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    console.warn(
      `[website-erp] Binary upstream unavailable for ${normalizedPath.split("?")[0]}: ${message}`,
    );

    return {
      ok: false,
      status: 503,
      response: null,
      errorCode: "ERP_UNAVAILABLE",
      errorMessage: null,
      retryAfterSeconds: null,
      networkError: true,
    };
  }
}
