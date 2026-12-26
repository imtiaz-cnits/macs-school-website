import type { GalleryItem, GalleryMediaSlide } from "@/types";

const SAFE_MEDIA_PROXY_PATTERN =
  /^\/api\/media\/(notices|events|teachers)\/[A-Za-z0-9._/-]+$/;

/**
 * Validates that an image/video URL is either a safe same-origin `/api/media/...`
 * proxy path or an explicit HTTPS URL (blocks javascript:, data:, http:, traversal).
 */
export function isSafeGalleryMediaUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  if (
    SAFE_MEDIA_PROXY_PATTERN.test(trimmed) &&
    !trimmed.includes("..") &&
    !trimmed.includes("\\")
  ) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Normalizes a gallery/event card into a non-empty list of slides,
 * inheriting card-level defaults (date, time, location, bg, icon, eventTag)
 * whenever an individual slide omits them.
 */
export function resolveGallerySlides(item: GalleryItem): GalleryMediaSlide[] {
  if (item.slides && item.slides.length > 0) {
    return item.slides.map((slide) => ({
      ...slide,
      date: slide.date ?? item.date,
      time: slide.time ?? item.time,
      location: slide.location ?? item.location,
      bg: slide.bg ?? item.bg,
      icon: slide.icon ?? (slide.type === "video" ? "play-circle" : item.icon),
      duration: slide.duration ?? (slide.type === "video" ? item.duration : undefined),
    }));
  }

  return [
    {
      id: `${item.id}-slide-1`,
      type: item.category,
      title: item.title,
      description: item.description,
      eventTag: item.eventTag,
      date: item.date,
      time: item.time,
      location: item.location,
      duration: item.duration,
      bg: item.bg,
      icon: item.icon,
      mediaUrl: item.mediaUrl,
      videoUrl: item.videoUrl,
    },
  ];
}
