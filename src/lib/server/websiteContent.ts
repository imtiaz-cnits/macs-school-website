import { NEWS_EVENTS, NOTICES_DATA } from "@/data/siteData";
import type { LocalizedText, NewsEventItem, NoticeItem } from "@/types";
import { fetchErpJson } from "./erpClient";
import { buildSafeMediaProxyUrl } from "./websiteSecurity";

if (typeof window !== "undefined") {
  throw new Error(
    "websiteContent is server-only and must never be imported in client bundles.",
  );
}

interface RawLocalizedText {
  bn?: unknown;
  en?: unknown;
}

interface RawWebNotice {
  id?: unknown;
  memoNo?: unknown;
  title?: RawLocalizedText;
  category?: unknown;
  catLabel?: RawLocalizedText;
  date?: RawLocalizedText;
  isoDate?: unknown;
  issuedBy?: RawLocalizedText;
  targetAudience?: RawLocalizedText;
  summary?: RawLocalizedText;
  details?: unknown;
  isPinned?: unknown;
  isUrgent?: unknown;
  fileSize?: unknown;
  attachmentName?: unknown;
  mediaKey?: unknown;
}

interface RawWebEvent {
  id?: unknown;
  slug?: unknown;
  eventDate?: unknown;
  day?: RawLocalizedText;
  monthYear?: RawLocalizedText;
  tag?: RawLocalizedText;
  tagTone?: unknown;
  dateBoxTone?: unknown;
  title?: RawLocalizedText;
  subtitle?: RawLocalizedText;
  modalTitle?: RawLocalizedText;
  modalBody?: RawLocalizedText;
  mediaKey?: unknown;
}

interface ApiCollectionEnvelope<T> {
  data?: T[];
  meta?: {
    total?: number;
    generatedAt?: string;
  };
}

const VALID_NOTICE_CATEGORIES = [
  "important",
  "holiday",
  "exam",
  "others",
] as const;

function toLocalizedText(
  value: RawLocalizedText | undefined,
  fallbackBn = "",
  fallbackEn = "",
): LocalizedText {
  const bn = typeof value?.bn === "string" ? value.bn : fallbackBn;
  const en = typeof value?.en === "string" ? value.en : fallbackEn;
  return {
    bn: bn || en,
    en: en || bn,
  };
}

function normalizeNoticeCategory(
  category: unknown,
): NoticeItem["category"] {
  if (
    typeof category === "string" &&
    VALID_NOTICE_CATEGORIES.includes(category as NoticeItem["category"])
  ) {
    return category as NoticeItem["category"];
  }
  return "others";
}

function normalizeEventTagTone(tone: unknown): NewsEventItem["tagTone"] {
  if (tone === "amber" || tone === "emerald" || tone === "blue") {
    return tone;
  }
  if (tone === "rose") {
    return "amber";
  }
  return "emerald";
}

function normalizeEventDateBoxTone(
  tone: unknown,
): NewsEventItem["dateBoxTone"] {
  if (tone === "amber" || tone === "emerald" || tone === "slate") {
    return tone;
  }
  if (tone === "rose") {
    return "amber";
  }
  return "emerald";
}

function mapNoticeItem(raw: RawWebNotice): NoticeItem | null {
  const id = typeof raw.id === "number" ? raw.id : Number(raw.id);
  if (!Number.isFinite(id) || id <= 0) {
    return null;
  }

  const title = toLocalizedText(raw.title);
  if (!title.bn && !title.en) {
    return null;
  }

  const details: LocalizedText[] = Array.isArray(raw.details)
    ? raw.details
        .filter((row): row is RawLocalizedText => Boolean(row && typeof row === "object"))
        .map((row) => toLocalizedText(row))
        .filter((row) => row.bn !== "" || row.en !== "")
    : [];

  const downloadUrl = buildSafeMediaProxyUrl(raw.mediaKey);
  const fileSize =
    typeof raw.fileSize === "string" && raw.fileSize.trim() !== ""
      ? raw.fileSize.trim()
      : "";
  const attachmentName =
    typeof raw.attachmentName === "string" && raw.attachmentName.trim() !== ""
      ? raw.attachmentName.trim()
      : undefined;

  return {
    id,
    memoNo: typeof raw.memoNo === "string" ? raw.memoNo : `MACS-${id}`,
    title,
    category: normalizeNoticeCategory(raw.category),
    catLabel: toLocalizedText(raw.catLabel, "নোটিশ", "Notice"),
    date: toLocalizedText(raw.date),
    isoDate: typeof raw.isoDate === "string" ? raw.isoDate : "",
    issuedBy: toLocalizedText(raw.issuedBy),
    targetAudience: toLocalizedText(raw.targetAudience),
    summary: toLocalizedText(raw.summary),
    details,
    isPinned: Boolean(raw.isPinned),
    isUrgent: Boolean(raw.isUrgent),
    fileSize,
    attachmentName,
    downloadUrl,
  };
}

function mapEventItem(raw: RawWebEvent): NewsEventItem | null {
  const rawId =
    typeof raw.slug === "string" && raw.slug.trim() !== ""
      ? raw.slug.trim()
      : raw.id !== undefined
        ? String(raw.id)
        : "";
  if (!rawId) {
    return null;
  }

  const title = toLocalizedText(raw.title);
  if (!title.bn && !title.en) {
    return null;
  }

  return {
    id: rawId,
    day: toLocalizedText(raw.day),
    monthYear: toLocalizedText(raw.monthYear),
    tag: toLocalizedText(raw.tag),
    tagTone: normalizeEventTagTone(raw.tagTone),
    dateBoxTone: normalizeEventDateBoxTone(raw.dateBoxTone),
    title,
    subtitle: toLocalizedText(raw.subtitle),
    modalTitle: toLocalizedText(raw.modalTitle, title.bn, title.en),
    modalBody: toLocalizedText(raw.modalBody),
    mediaUrl: buildSafeMediaProxyUrl(raw.mediaKey),
  };
}

/**
 * Fetch published notices from Laravel `/api/v1/website/notices` with ISR tag `["notices"]`.
 * Falls back to static `NOTICES_DATA` only when the ERP is unconfigured or unreachable;
 * respects an authoritative live empty list (`data: []`).
 */
export async function getPublicNotices(options?: {
  category?: string;
  limit?: number;
}): Promise<NoticeItem[]> {
  const params = new URLSearchParams();
  if (options?.category) {
    params.set("category", options.category);
  }
  if (typeof options?.limit === "number" && options.limit > 0) {
    params.set("limit", String(Math.min(100, Math.floor(options.limit))));
  }

  const query = params.toString();
  const path = `/api/v1/website/notices${query ? `?${query}` : ""}`;

  const payload = await fetchErpJson<ApiCollectionEnvelope<RawWebNotice>>(path, {
    tags: ["notices"],
    revalidate: 300,
  });

  if (!payload || !Array.isArray(payload.data)) {
    return NOTICES_DATA;
  }

  return payload.data
    .map(mapNoticeItem)
    .filter((item): item is NoticeItem => item !== null);
}

/**
 * Fetch published news & events from Laravel `/api/v1/website/events` with ISR tag `["events"]`.
 * Falls back to static `NEWS_EVENTS` only when the ERP is unconfigured or unreachable;
 * respects an authoritative live empty list (`data: []`).
 */
export async function getPublicEvents(options?: {
  limit?: number;
}): Promise<NewsEventItem[]> {
  const params = new URLSearchParams();
  if (typeof options?.limit === "number" && options.limit > 0) {
    params.set("limit", String(Math.min(100, Math.floor(options.limit))));
  }

  const query = params.toString();
  const path = `/api/v1/website/events${query ? `?${query}` : ""}`;

  const payload = await fetchErpJson<ApiCollectionEnvelope<RawWebEvent>>(path, {
    tags: ["events"],
    revalidate: 300,
  });

  if (!payload || !Array.isArray(payload.data)) {
    return NEWS_EVENTS;
  }

  return payload.data
    .map(mapEventItem)
    .filter((item): item is NewsEventItem => item !== null);
}
