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
