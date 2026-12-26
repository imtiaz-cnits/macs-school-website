"use client";

import { useMemo, useState, type KeyboardEvent, type MouseEvent } from "react";
import {
  Atom,
  BookOpenCheck,
  Building2,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Layers,
  Maximize2,
  PlayCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TabList, type TabOption } from "@/components/ui/TabList";
import { useSiteUI } from "@/context/SiteUIContext";
import { GALLERY_ITEMS, UI_LABELS, tText } from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";
import {
  isSafeGalleryMediaUrl,
  resolveGallerySlides,
} from "@/lib/galleryUtils";
import type { GalleryCategory, GalleryItem, Language } from "@/types";

function GalleryWaterMarkIcon({ icon }: { icon: GalleryItem["icon"] }) {
  const iconClass =
    "w-24 h-24 text-white/10 absolute -right-3 -bottom-3 pointer-events-none group-hover:scale-110 transition-transform duration-300";

  switch (icon) {
    case "atom":
      return <Atom className={iconClass} />;
    case "book-open-check":
      return <BookOpenCheck className={iconClass} />;
    case "building-2":
      return <Building2 className={iconClass} />;
    case "play-circle":
      return <PlayCircle className={iconClass} />;
  }
}

interface GalleryAlbumCardProps {
  item: GalleryItem;
  globalIndex: number;
  initialSlideIndex: number;
  language: Language;
  onOpen: (globalIndex: number, slideIndex: number) => void;
}

function GalleryAlbumCard({
  item,
  globalIndex,
  initialSlideIndex,
  language,
  onOpen,
}: GalleryAlbumCardProps) {
  const isBn = language === "bn";
  const slides = useMemo(() => resolveGallerySlides(item), [item]);
  const totalSlides = slides.length;
  const safeInitial =
    initialSlideIndex >= 0 && initialSlideIndex < totalSlides
      ? initialSlideIndex
      : 0;
  const [slideIdx, setSlideIdx] = useState(safeInitial);
  const activeSlide = slides[slideIdx % totalSlides] ?? slides[0];
  const hasMultiple = totalSlides > 1;
  const safeImageUrl = isSafeGalleryMediaUrl(activeSlide.mediaUrl)
    ? activeSlide.mediaUrl
    : undefined;

  const handlePrev = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  };

  const handleDotClick = (
    e: MouseEvent<HTMLButtonElement>,
    targetIdx: number,
  ) => {
    e.stopPropagation();
    setSlideIdx(targetIdx);
  };

  const handleCardKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(globalIndex, slideIdx);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(globalIndex, slideIdx)}
      onKeyDown={handleCardKeyDown}
      aria-label={tText(activeSlide.title, language)}
      className={`w-full text-left cursor-pointer group rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${
        activeSlide.bg ?? item.bg
      } p-4 sm:p-6 text-white aspect-[16/10] sm:aspect-[16/11] flex flex-col justify-between relative shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-brand-600 focus:ring-offset-2`}
    >
      {/* Background Cover Photo (when provided) */}
      {safeImageUrl && (
        <div
          key={activeSlide.id}
          className="absolute inset-0 z-0 animate-fade-in"
        >
          <OptimizedImage
            src={safeImageUrl}
            alt={tText(activeSlide.title, language)}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/20" />
        </div>
      )}

      {/* Top Action Row: Subtle Multi-Media Count (left) + Maximize/Play (right) */}
      <div className="flex items-center justify-between w-full z-10">
        {hasMultiple ? (
          <span
            aria-label={
              isBn
                ? `${toBengaliDigits(totalSlides)}টি ছবি ও ভিডিও`
                : `${totalSlides} media items`
            }
            className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/25 backdrop-blur-xs border border-white/15 text-[11px] font-bold text-white/95 tabular-nums"
          >
            <Layers className="w-3 h-3 text-amber-brand-300" />
            <span>
              {isBn ? toBengaliDigits(totalSlides) : totalSlides}
            </span>
          </span>
        ) : (
          <span />
        )}

        <span className="w-9 h-9 rounded-full bg-white/15 group-hover:bg-amber-brand-500 group-hover:text-slate-950 flex items-center justify-center transition-colors">
          {activeSlide.type === "video" ? (
            <PlayCircle className="w-4 h-4" />
          ) : (
            <Maximize2 className="w-4 h-4" />
          )}
        </span>
      </div>

      {/* Inline Hover Prev/Next Slide Controls (Only when card has multiple media) */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={isBn ? "আগের স্লাইড" : "Previous slide"}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-slate-950/45 hover:bg-white text-white hover:text-slate-950 border border-white/20 flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={isBn ? "পরের স্লাইড" : "Next slide"}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-slate-950/45 hover:bg-white text-white hover:text-slate-950 border border-white/20 flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Bottom Content (Updates dynamically when sliding) */}
      <div key={`txt-${activeSlide.id}`} className="z-10 space-y-1.5 animate-fade-in">
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-emerald-200/95">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3 h-3 text-amber-brand-300" />
            <span>{tText(activeSlide.date ?? item.date, language)}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-brand-300" />
            <span>{tText(activeSlide.time ?? item.time, language)}</span>
          </span>
        </div>
        <h3 className="font-heading text-base sm:text-lg font-bold leading-snug line-clamp-2">
          {tText(activeSlide.title, language)}
        </h3>

        {hasMultiple && (
          <div className="flex items-center gap-1 pt-0.5">
            {slides.map((slide, dotIdx) => (
              <button
                key={slide.id}
                type="button"
                onClick={(e) => handleDotClick(e, dotIdx)}
                aria-label={
                  isBn
                    ? `স্লাইড ${toBengaliDigits(dotIdx + 1)}`
                    : `Slide ${dotIdx + 1}`
                }
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  dotIdx === slideIdx
                    ? "w-5 bg-amber-brand-400"
                    : "w-1.5 bg-white/45 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {!safeImageUrl && (
        <GalleryWaterMarkIcon icon={activeSlide.icon ?? item.icon} />
      )}
    </div>
  );
}

/**
 * Returns responsive visibility classes so at most 3 rows show initially:
 * - Mobile (1 col): 3 cards
 * - Tablet (sm 2 cols): 6 cards
 * - Desktop (lg 4 cols): 12 cards
 */
function getRowLimitVisibilityClass(index: number, showAll: boolean): string {
  if (showAll) return "block";
  if (index < 3) return "block";
  if (index < 6) return "hidden sm:block";
  if (index < 12) return "hidden lg:block";
  return "hidden";
}

function getViewAllButtonVisibilityClass(total: number): string | null {
  if (total > 12) return "flex";
  if (total > 6) return "flex lg:hidden";
  if (total > 3) return "flex sm:hidden";
  return null;
}

export function GallerySection() {
  const {
    activeGalleryCat,
    setActiveGalleryCat,
    openGalleryModal,
    language,
    registerNavSection,
  } = useSiteUI();
  const [showAll, setShowAll] = useState(false);
  const isBn = language === "bn";

  const galleryTabs: TabOption<GalleryCategory>[] = useMemo(
    () => [
      { key: "all", label: tText(UI_LABELS.gallery.tabAll, language) },
      { key: "photo", label: tText(UI_LABELS.gallery.tabPhoto, language) },
      { key: "video", label: tText(UI_LABELS.gallery.tabVideo, language) },
    ],
    [language],
  );

  const filteredItems = useMemo(() => {
    const withMeta = GALLERY_ITEMS.map((item, globalIndex) => {
      const slides = resolveGallerySlides(item);
      const matchingSlideIndex =
        activeGalleryCat === "all"
          ? 0
          : slides.findIndex((s) => s.type === activeGalleryCat);
      return {
        item,
        globalIndex,
        matchingSlideIndex,
      };
    });

    if (activeGalleryCat === "all") return withMeta;
    return withMeta.filter(({ matchingSlideIndex }) => matchingSlideIndex >= 0);
  }, [activeGalleryCat]);

  const handleCategoryChange = (nextCat: GalleryCategory) => {
    setShowAll(false);
    setActiveGalleryCat(nextCat);
  };

  const viewAllVisibility = showAll
    ? "flex"
    : getViewAllButtonVisibilityClass(filteredItems.length);

  return (
    <section
      ref={(el) => registerNavSection("gallery", "gallery", el)}
      id="gallery-section"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 lg:py-16"
    >
      <Container>
        <ScrollReveal variant="up">
          <SectionHeader
            badge={tText(UI_LABELS.gallery.badge, language)}
            title={tText(UI_LABELS.gallery.heading, language)}
            className="mb-5 sm:mb-8"
            action={
              <TabList
                tabs={galleryTabs}
                activeTab={activeGalleryCat}
                onChange={handleCategoryChange}
                inactiveVariant="white"
              />
            }
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredItems.map(
            ({ item, globalIndex, matchingSlideIndex }, cardIdx) => (
              <div
                key={`${activeGalleryCat}-${item.id}`}
                className={getRowLimitVisibilityClass(cardIdx, showAll)}
              >
                <ScrollReveal
                  variant="up"
                  delay={
                    ((cardIdx % 4) * 75) as 0 | 75 | 150 | 225
                  }
                >
                  <GalleryAlbumCard
                    item={item}
                    globalIndex={globalIndex}
                    initialSlideIndex={
                      matchingSlideIndex >= 0 ? matchingSlideIndex : 0
                    }
                    language={language}
                    onOpen={openGalleryModal}
                  />
                </ScrollReveal>
              </div>
            ),
          )}
        </div>

        {viewAllVisibility && filteredItems.length > 3 && (
          <div className={`${viewAllVisibility} justify-center mt-6 sm:mt-8`}>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-white hover:bg-emerald-brand-800 text-emerald-brand-900 hover:text-white border border-emerald-brand-200 hover:border-emerald-brand-800 font-heading text-xs sm:text-sm font-bold shadow-card hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <span>
                {showAll
                  ? tText(UI_LABELS.gallery.showLess, language)
                  : `${tText(UI_LABELS.gallery.viewAll, language)} (${
                      isBn
                        ? toBengaliDigits(filteredItems.length)
                        : filteredItems.length
                    })`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
