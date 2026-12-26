"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Atom,
  BookOpenCheck,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Play,
  PlayCircle,
  Tag,
  X,
} from "lucide-react";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { useSiteUI } from "@/context/SiteUIContext";
import { GALLERY_ITEMS, tText } from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";
import {
  isSafeGalleryMediaUrl,
  resolveGallerySlides,
} from "@/lib/galleryUtils";
import type { GalleryItem, Language } from "@/types";

function StageIcon({ icon }: { icon: GalleryItem["icon"] }) {
  const cls = "w-20 h-20 sm:w-24 sm:h-24 text-white/90 drop-shadow-lg";
  switch (icon) {
    case "atom":
      return <Atom className={cls} />;
    case "book-open-check":
      return <BookOpenCheck className={cls} />;
    case "building-2":
      return <Building2 className={cls} />;
    case "play-circle":
      return <PlayCircle className={cls} />;
  }
}

interface GalleryLightboxContentProps {
  item: GalleryItem;
  initialSlide: number;
  language: Language;
  onClose: () => void;
}

function GalleryLightboxContent({
  item,
  initialSlide,
  language,
  onClose,
}: GalleryLightboxContentProps) {
  const isBn = language === "bn";
  const slides = useMemo(() => resolveGallerySlides(item), [item]);
  const totalSlides = slides.length;
  const safeInitial =
    initialSlide >= 0 && initialSlide < totalSlides ? initialSlide : 0;

  const [slideIndex, setSlideIndex] = useState(safeInitial);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const currentSlide = slides[slideIndex % totalSlides] ?? slides[0];
  const hasMultiple = totalSlides > 1;
  const safeImageUrl = isSafeGalleryMediaUrl(currentSlide.mediaUrl)
    ? currentSlide.mediaUrl
    : undefined;
  const safeVideoUrl = isSafeGalleryMediaUrl(currentSlide.videoUrl)
    ? currentSlide.videoUrl
    : undefined;

  const goPrev = useCallback(() => {
    setIsPlayingVideo(false);
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goNext = useCallback(() => {
    setIsPlayingVideo(false);
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPlayingVideo(false);
        onClose();
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        goPrev();
      } else if (e.key === "ArrowRight" && hasMultiple) {
        goNext();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, goPrev, goNext, hasMultiple]);

  const fmtNum = (n: number) => (isBn ? toBengaliDigits(n) : String(n));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tText(currentSlide.title, language)}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setIsPlayingVideo(false);
          onClose();
        }
      }}
      className="print:hidden fixed inset-0 z-[70] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-hidden animate-fade-in"
    >
      <div className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-scale-in">
        {/* Floating Close Button Only (No Modal Header Bar) */}
        <button
          type="button"
          onClick={() => {
            setIsPlayingVideo(false);
            onClose();
          }}
          aria-label={isBn ? "বন্ধ করুন" : "Close"}
          className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950/85 backdrop-blur-md text-white border border-white/25 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media Stage with Per-Card Slide Navigation */}
        <div
          key={currentSlide.id}
          className={`relative bg-gradient-to-br ${
            currentSlide.bg ?? item.bg
          } aspect-[16/9] sm:aspect-[16/8.5] flex flex-col items-center justify-center p-6 text-white text-center overflow-hidden animate-fade-in`}
        >
          {/* Real Image Background (when supplied via mediaUrl) */}
          {safeImageUrl && !(currentSlide.type === "video" && isPlayingVideo) && (
            <>
              <OptimizedImage
                src={safeImageUrl}
                alt={tText(currentSlide.title, language)}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-slate-950/35 pointer-events-none" />
            </>
          )}

          {/* Decorative Grid Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.14),transparent_65%)] pointer-events-none" />

          {currentSlide.type === "video" && isPlayingVideo ? (
            safeVideoUrl ? (
              <video
                key={safeVideoUrl}
                controls
                autoPlay
                playsInline
                poster={safeImageUrl}
                src={safeVideoUrl}
                className="absolute inset-0 w-full h-full object-contain bg-black z-10"
              />
            ) : (
              <div className="relative z-10 w-full max-w-md rounded-2xl bg-slate-950/75 border border-white/20 p-5 space-y-3 backdrop-blur-md animate-scale-in">
                <div className="flex items-center justify-between text-xs text-emerald-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-amber-brand-400 animate-pulse" />
                    {isBn ? "ভিডিও প্রিভিউ চালু আছে" : "Video Preview Playing"}
                  </span>
                  {currentSlide.duration && (
                    <span className="font-english">
                      {tText(currentSlide.duration, language)}
                    </span>
                  )}
                </div>
                <p className="font-heading text-base font-bold text-white">
                  {tText(currentSlide.title, language)}
                </p>
                <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-amber-brand-400 animate-pulse" />
                </div>
                <p className="text-[11px] text-slate-300">
                  {isBn
                    ? "লারাভেল এপিআই থেকে এইচডি ভিডিও স্ট্রিম যুক্ত করলে এখানে সরাসরি প্লে হবে।"
                    : "Connect your Laravel media stream URL to play the full HD campus video directly here."}
                </p>
              </div>
            )
          ) : (
            <div className="relative z-10 flex flex-col items-center gap-3">
              {!safeImageUrl && (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-2xl">
                  <StageIcon icon={currentSlide.icon ?? item.icon} />
                </div>
              )}
              {currentSlide.type === "video" && (
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs sm:text-sm shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {isBn ? "ভিডিও প্লে করুন" : "Play Video"}
                    {currentSlide.duration
                      ? ` (${tText(currentSlide.duration, language)})`
                      : ""}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Previous Slide Button */}
          {hasMultiple && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={isBn ? "পূর্ববর্তী" : "Previous"}
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Next Slide Button */}
          {hasMultiple && (
            <button
              type="button"
              onClick={goNext}
              aria-label={isBn ? "পরবর্তী" : "Next"}
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Dynamic Details Panel: Updates Image, Tag, Title, Description, Date, Time, Location per Slide */}
        <div
          key={`details-${currentSlide.id}`}
          className="p-5 sm:p-6 space-y-3 bg-white animate-fade-in"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-brand-50 text-emerald-brand-800 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>{tText(currentSlide.date ?? item.date, language)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-brand-50 text-amber-brand-800 font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>{tText(currentSlide.time ?? item.time, language)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-brand-700" />
              <span>
                {tText(currentSlide.location ?? item.location, language)}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-brand-800/10 text-emerald-brand-900 font-semibold">
              <Tag className="w-3.5 h-3.5 text-emerald-brand-700" />
              <span>{tText(currentSlide.eventTag, language)}</span>
            </span>
          </div>

          <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900">
            {tText(currentSlide.title, language)}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {tText(currentSlide.description, language)}
          </p>

          {/* Bottom Navigation Strip with Per-Card Slide Counter */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setIsPlayingVideo(false);
                      setSlideIndex(idx);
                    }}
                    aria-label={
                      isBn
                        ? `স্লাইড ${toBengaliDigits(idx + 1)}`
                        : `Slide ${idx + 1}`
                    }
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === slideIndex
                        ? "w-7 bg-emerald-brand-800"
                        : "w-2 bg-slate-300 hover:bg-emerald-brand-500"
                    }`}
                  />
                ))}
              </div>
              <span className="font-english text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full tabular-nums">
                {fmtNum(slideIndex + 1)} / {fmtNum(totalSlides)}
              </span>
            </div>

            {hasMultiple && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{isBn ? "পূর্ববর্তী" : "Prev"}</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="px-3 py-1.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>{isBn ? "পরবর্তী" : "Next"}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function GalleryLightboxModal() {
  const {
    galleryModalIndex,
    galleryInitialSlide,
    closeGalleryModal,
    language,
  } = useSiteUI();

  if (galleryModalIndex === null) return null;
  const currentItem = GALLERY_ITEMS[galleryModalIndex];
  if (!currentItem) return null;

  return (
    <GalleryLightboxContent
      key={`${currentItem.id}-${galleryInitialSlide}`}
      item={currentItem}
      initialSlide={galleryInitialSlide}
      language={language}
      onClose={closeGalleryModal}
    />
  );
}
