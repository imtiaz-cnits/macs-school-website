const SAFE_MEDIA_PROXY_PATTERN =
  /^\/api\/media\/(notices|events)\/[A-Za-z0-9._/-]+$/;

function isSafeDownloadTarget(url: string): boolean {
  if (
    SAFE_MEDIA_PROXY_PATTERN.test(url) &&
    !url.includes("..") &&
    !url.includes("\\")
  ) {
    return true;
  }

  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Triggers a clean download for a same-origin proxied media file (`/api/media/...`)
 * or validated HTTPS URL, falling back to a local demo text document when running
 * with static placeholder entries.
 */
export function triggerResourceDownload(params: {
  fileName: string;
  title: string;
  categoryLabel: string;
  date: string;
  downloadUrl?: string;
}) {
  if (params.downloadUrl && isSafeDownloadTarget(params.downloadUrl)) {
    const targetUrl = params.downloadUrl.startsWith("/api/media/")
      ? `${params.downloadUrl}${params.downloadUrl.includes("?") ? "&" : "?"}download=1`
      : params.downloadUrl;
    window.open(targetUrl, "_blank", "noopener,noreferrer");
    return;
  }

  const content = [
    "MACS SCHOOL & COLLEGE",
    "Jalalpur, Pabna Sadar, Pabna | Institute Code: T374I1S1000",
    "================================================================",
    `Category : ${params.categoryLabel}`,
    `Document : ${params.title}`,
    `Published: ${params.date}`,
    "",
    "No PDF file is attached to this notice.",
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
