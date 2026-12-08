"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Atom,
  BookOpenCheck,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Image as ImageIcon,
  MapPin,
  Play,
  PlayCircle,
  Video,
  X,
} from "lucide-react";
import { useSiteUI } from "@/context/SiteUIContext";
import { GALLERY_ITEMS, tText } from "@/data/siteData";
import type { GalleryItem } from "@/types";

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

export function GalleryLightboxModal() {
  const { galleryModalIndex, openGalleryModal, closeGalleryModal, language } =
    useSiteUI();
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const isOpen = galleryModalIndex !== null;
  const total = GALLERY_ITEMS.length;
  const currentIndex = galleryModalIndex ?? 0;
  const currentItem = GALLERY_ITEMS[currentIndex];
  const isBn = language === "bn";

  const goPrev = useCallback(() => {
    setIsPlayingVideo(false);
    openGalleryModal((currentIndex - 1 + total) % total);
  }, [currentIndex, openGalleryModal, total]);

  const goNext = useCallback(() => {
    setIsPlayingVideo(false);
    openGalleryModal((currentIndex + 1) % total);
  }, [currentIndex, openGalleryModal, total]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPlayingVideo(false);
        closeGalleryModal();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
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
  }, [isOpen, closeGalleryModal, goPrev, goNext]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tText(currentItem.title, language)}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setIsPlayingVideo(false);
          closeGalleryModal();
        }
      }}
      className="print:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-hidden animate-fade-in"
    >
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-scale-in">
        {/* Top Bar */}
        <div className="bg-emerald-brand-950 text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-amber-brand-300 text-xs font-bold shrink-0">
              {currentItem.category === "video" ? (
                <Video className="w-3.5 h-3.5" />
              ) : (
                <ImageIcon className="w-3.5 h-3.5" />
              )}
              <span>{tText(currentItem.catName, language)}</span>
            </span>
            <span className="font-english text-xs text-emerald-200 font-semibold">
              {currentIndex + 1} / {total}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPlayingVideo(false);
              closeGalleryModal();
            }}
            aria-label={isBn ? "বন্ধ করুন" : "Close"}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Stage with Prev / Next Navigation */}
        <div
          key={currentItem.id}
          className={`relative bg-gradient-to-br ${currentItem.bg} aspect-[16/9] sm:aspect-[16/8.5] flex flex-col items-center justify-center p-6 text-white text-center overflow-hidden animate-fade-in`}
        >
          {/* Decorative Grid Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.14),transparent_65%)] pointer-events-none" />

          {currentItem.category === "video" && isPlayingVideo ? (
            <div className="relative z-10 w-full max-w-md rounded-2xl bg-slate-950/75 border border-white/20 p-5 space-y-3 backdrop-blur-md animate-scale-in">
              <div className="flex items-center justify-between text-xs text-emerald-300">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-amber-brand-400 animate-pulse" />
                  {isBn ? "ভিডিও প্রিভিউ চালু আছে" : "Video Preview Playing"}
                </span>
                {currentItem.duration && (
                  <span className="font-english">
                    {tText(currentItem.duration, language)}
                  </span>
                )}
              </div>
              <p className="font-heading text-base font-bold text-white">
                {tText(currentItem.title, language)}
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
          ) : (
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-2xl">
                <StageIcon icon={currentItem.icon} />
              </div>
              <span className="px-3 py-1 rounded-full bg-black/30 text-amber-brand-300 text-xs font-semibold">
                {tText(currentItem.eventTag, language)}
              </span>
              {currentItem.category === "video" && (
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs sm:text-sm shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {isBn ? "ভিডিও প্লে করুন" : "Play Video"}
                    {currentItem.duration
                      ? ` (${tText(currentItem.duration, language)})`
                      : ""}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Previous Button */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={isBn ? "পূর্ববর্তী" : "Previous"}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={goNext}
            aria-label={isBn ? "পরবর্তী" : "Next"}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Details Panel: Title, Description, Date, Time, Location */}
        <div className="p-5 sm:p-6 space-y-3 bg-white">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-brand-50 text-emerald-brand-800 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>{tText(currentItem.date, language)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-brand-50 text-amber-brand-800 font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>{tText(currentItem.time, language)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-brand-700" />
              <span>{tText(currentItem.location, language)}</span>
            </span>
          </div>

          <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900">
            {tText(currentItem.title, language)}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {tText(currentItem.description, language)}
          </p>

          {/* Bottom Navigation Strip */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setIsPlayingVideo(false);
                    openGalleryModal(idx);
                  }}
                  aria-label={`Item ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === currentIndex
                      ? "w-7 bg-emerald-brand-800"
                      : "w-2 bg-slate-300 hover:bg-emerald-brand-500"
                  }`}
                />
              ))}
            </div>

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
          </div>
        </div>
      </div>
    </div>
  );
}
