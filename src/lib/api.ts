const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

interface ApiFetchOptions {
  tags?: string[];
  revalidate?: number | false;
}

/**
 * Unified API helper ready for PHP Laravel REST API + Next.js On-Demand ISR.
 * When NEXT_PUBLIC_API_BASE_URL is configured, fetches live data from Laravel;
 * otherwise safely returns the provided fallback dataset so UI stays instant.
 */
export async function fetchFromApi<T>(
  endpoint: string,
  fallback: T,
  options: ApiFetchOptions = {},
): Promise<T> {
  if (!API_BASE_URL) {
    return fallback;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { Accept: "application/json" },
      next: {
        revalidate: options.revalidate ?? 300,
        tags: options.tags,
      },
    });

    if (!response.ok) {
      return fallback;
    }

    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

/**
 * Triggers a clean download for a real Laravel file URL or creates a local
 * downloadable document preview when running with demo data.
 */
export function triggerResourceDownload(params: {
  fileName: string;
  title: string;
  categoryLabel: string;
  date: string;
  downloadUrl?: string;
}) {
  if (params.downloadUrl && params.downloadUrl.startsWith("http")) {
    window.open(params.downloadUrl, "_blank", "noopener,noreferrer");
    return;
  }

  const content = [
    "MACS SCHOOL AND COLLEGE",
    "Jalalpur, Pabna Sadar, Pabna | Institute Code: T374I1S1000",
    "================================================================",
    `Category : ${params.categoryLabel}`,
    `Document : ${params.title}`,
    `Published: ${params.date}`,
    "",
    "Note: Connect NEXT_PUBLIC_API_BASE_URL to your Laravel backend to",
    "stream the official signed PDF attachment directly from storage.",
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = params.fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
