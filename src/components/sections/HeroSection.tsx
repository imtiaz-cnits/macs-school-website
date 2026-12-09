"use client";

import { useCallback, useState } from "react";
import type { StaticImageData } from "next/image";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Users,
} from "lucide-react";
import heroImg1 from "@/assets/hero/hero-1.jpg";
import heroImg2 from "@/assets/hero/hero-2.jpg";
import heroImg3 from "@/assets/hero/hero-3.jpg";
import { Container } from "@/components/ui/Container";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  HERO_SLIDES,
  HERO_STATS,
  UI_LABELS,
  tText,
} from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";
import type { HeroSlide } from "@/types";

const HERO_IMAGE_MAP: Record<HeroSlide["imageKey"], StaticImageData> = {
  "hero-1": heroImg1,
  "hero-2": heroImg2,
  "hero-3": heroImg3,
};

const LIQUID_CTA_SHIMMER =
  "relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 after:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-[45%] after:bg-gradient-to-r after:from-transparent after:via-white/40 after:to-transparent after:-translate-x-[140%] after:-skew-x-12 hover:after:animate-liquid-shimmer";

export function HeroSection() {
  const { openAdmissionModal, language, registerNavSection } = useSiteUI();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [cycleId, setCycleId] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const isBn = language === "bn";
  const totalSlides = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentIdx((index + totalSlides) % totalSlides);
      setCycleId((c) => c + 1);
    },
    [totalSlides],
  );

  const nextSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % totalSlides);
    setCycleId((c) => c + 1);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
    setCycleId((c) => c + 1);
  }, [totalSlides]);

  const activeSlide = HERO_SLIDES[currentIdx];

  const numericCounter = isBn
    ? `${toBengaliDigits(String(currentIdx + 1).padStart(2, "0"))} / ${toBengaliDigits(String(totalSlides).padStart(2, "0"))}`
    : `${String(currentIdx + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;

  return (
    <section
      ref={(el) => registerNavSection("hero", "home", el)}
      className="relative bg-slate-50 pb-5 sm:pb-8 select-none"
    >
      {/* Widescreen Landscape Image Slider Hero (index.html architecture in pure Next.js + Tailwind v4) */}
      <div
        id="hero-slider-section"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full min-h-[430px] sm:h-[465px] lg:h-[505px] overflow-hidden bg-emerald-brand-950 border-b border-emerald-brand-900/40"
      >
        {/* Full-Bleed Crossfade Image Layers with Ken Burns Slow Zoom */}
        <div className="absolute inset-0 w-full h-full">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentIdx;
            const imgSrc = slide.imageUrl ?? HERO_IMAGE_MAP[slide.imageKey];
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-out ${
                  isActive ? "opacity-100 z-0" : "opacity-0 pointer-events-none z-0"
                }`}
              >
                <div
                  key={isActive ? `${slide.id}-${cycleId}` : slide.id}
                  className={`relative w-full h-full ${
                    isActive ? "animate-ken-burns" : ""
                  }`}
                >
                  <OptimizedImage
                    src={imgSrc}
                    alt={tText(slide.imageAlt, language)}
                    fill
                    priority={idx === 0}
                    placeholder={slide.imageUrl ? undefined : "blur"}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Directional Emerald-to-Transparent Scrim for Razor-Sharp Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#022C22]/95 via-[#064E3B]/78 to-[#022C22]/25 z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#022C22]/85 via-[#022C22]/30 to-transparent z-10"
        />

        {/* Subtle Golden Architectural Corner Frame Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3.5 sm:top-4 sm:left-8 w-8 h-8 sm:w-10 sm:h-10 border-t-2 border-l-2 border-amber-brand-400/50 rounded-tl-xl z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-3.5 sm:top-4 sm:right-8 w-8 h-8 sm:w-10 sm:h-10 border-t-2 border-r-2 border-amber-brand-400/40 rounded-tr-xl z-20"
        />

        {/* Main Landscape Content Container (Extra bottom padding leaves room for floating stats bar below) */}
        <Container className="relative z-20 h-full min-h-[430px] sm:min-h-0 flex flex-col justify-between pt-6 pb-11 sm:pt-8 sm:pb-14">
          {/* Left-Aligned Slogan, Subtitle, Liquid CTAs & Inline Trust Strip */}
          <div
            key={`${activeSlide.id}-${cycleId}`}
            className="my-auto max-w-2xl space-y-2.5 sm:space-y-3.5"
          >
            {/* Category Pill + MACS Campus Tag */}
            <div className="animate-caption-reveal [animation-delay:60ms] inline-flex items-center gap-2 bg-white/12 backdrop-blur-md border border-amber-brand-300/40 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold text-amber-brand-300">
              <span className="w-2 h-2 rounded-full bg-amber-brand-400 animate-pulse shrink-0" />
              <span>{tText(activeSlide.badge, language)}</span>
              <span className="text-emerald-300/60">|</span>
              <span className="font-english text-emerald-100 text-[10.5px] sm:text-[11px]">
                MACS Campus
              </span>
            </div>

            {/* Dynamic Slide Slogan Headline */}
            <h1
              className={`animate-caption-reveal [animation-delay:160ms] text-[24px] sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.22] tracking-tight drop-shadow-sm ${
                language === "en" ? "font-english" : "font-heading"
              }`}
            >
              {tText(activeSlide.slogan, language)}
            </h1>

            {/* Concise Supporting Subtitle */}
            <p className="animate-caption-reveal [animation-delay:260ms] text-emerald-50/90 text-xs sm:text-sm lg:text-[15px] leading-relaxed max-w-xl">
              {tText(activeSlide.subtitle, language)}
            </p>

            {/* Compact Inline Liquid CTA Buttons + Single-Line Institution Trust Strip */}
            <div className="animate-caption-reveal [animation-delay:340ms] pt-1 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5">
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="#result-search-section"
                  className={`${LIQUID_CTA_SHIMMER} inline-flex items-center gap-2 bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-extrabold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-lg shadow-amber-brand-500/25`}
                >
                  <Award className="w-4 h-4 shrink-0" />
                  <span>{tText(UI_LABELS.hero.viewResult, language)}</span>
                </a>
                <button
                  type="button"
                  onClick={openAdmissionModal}
                  className={`${LIQUID_CTA_SHIMMER} inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 font-heading font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl cursor-pointer`}
                >
                  <span>{tText(UI_LABELS.hero.onlineAdmission, language)}</span>
                  <ArrowRight className="w-4 h-4 text-amber-brand-300 shrink-0" />
                </button>
              </div>

              {/* Compact Inline Trust Strip */}
              <div className="hidden md:inline-flex items-center gap-2 text-xs font-semibold text-emerald-100/95 bg-emerald-brand-950/60 backdrop-blur-sm border border-emerald-500/30 px-3 py-1.5 rounded-xl w-fit">
                <span className="text-amber-brand-300 font-bold">
                  {tText(HERO_STATS[0].value, language)}
                </span>
                <span className="text-emerald-500">•</span>
                <span>{tText(HERO_STATS[2].value, language)}</span>
                <span className="text-emerald-500">•</span>
                <span>{tText(HERO_STATS[1].value, language)}</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Left Prev/Next Controls (Hidden on Mobile) + 3-Card Thumbnail Filmstrip Dock */}
          <div className="flex items-end justify-between gap-3 pt-4">
            {/* Sleek Prev / Next Arrows & Slide Counter (Desktop & Tablet Only) */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevSlide}
                aria-label={isBn ? "পূর্ববর্তী স্লাইড" : "Previous slide"}
                className="w-9 h-9 rounded-xl bg-white/12 hover:bg-amber-brand-400 text-white hover:text-slate-950 backdrop-blur-md border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label={isBn ? "পরবর্তী স্লাইড" : "Next slide"}
                className="w-9 h-9 rounded-xl bg-white/12 hover:bg-amber-brand-400 text-white hover:text-slate-950 backdrop-blur-md border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span
                className={`inline-block text-xs font-bold text-emerald-200/90 ml-1 tracking-wider ${
                  language === "en" ? "font-english" : "font-heading"
                }`}
              >
                {numericCounter}
              </span>
            </div>

            {/* Floating Glassmorphic 3-Card Interactive Thumbnail Filmstrip Dock (All 3 side-by-side on Mobile) */}
            <div className="grid grid-cols-3 gap-1.5 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === currentIdx;
                const thumbSrc = slide.imageUrl ?? HERO_IMAGE_MAP[slide.imageKey];
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`group relative flex items-center gap-1.5 sm:gap-2.5 p-1.5 sm:p-2 rounded-xl backdrop-blur-md border transition-all duration-300 text-left overflow-hidden min-w-0 sm:shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-emerald-brand-950/85 border-amber-brand-400 shadow-lg shadow-black/30 sm:w-48 lg:w-52"
                        : "bg-slate-950/55 hover:bg-emerald-brand-950/75 border-white/20 sm:w-40 lg:w-44 opacity-85 hover:opacity-100"
                    }`}
                  >
                    <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-md sm:rounded-lg overflow-hidden shrink-0 bg-emerald-brand-900 border border-white/15 relative">
                      <OptimizedImage
                        src={thumbSrc}
                        alt={tText(slide.shortLabel, language)}
                        fill
                        sizes="48px"
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <span className="hidden sm:inline-block absolute bottom-0.5 right-0.5 bg-slate-950/85 text-amber-brand-300 text-[9px] font-bold px-1 rounded leading-tight">
                        {tText(slide.slideNumber, language)}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-[9px] sm:text-[10px] font-bold text-amber-brand-300 leading-none mb-0.5 sm:mb-1 truncate">
                        {isBn ? "স্লাইড" : "Slide"}{" "}
                        {tText(slide.slideNumber, language)}
                      </div>
                      <div className="text-[9.5px] sm:text-xs font-semibold text-white truncate leading-tight">
                        {tText(slide.shortLabel, language)}
                      </div>
                    </div>

                    {/* Animated Golden Progress Bar on Active Card */}
                    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15">
                      {isActive && (
                        <div
                          key={`bar-${slide.id}-${cycleId}`}
                          onAnimationEnd={nextSlide}
                          className={`h-full w-full origin-left bg-amber-brand-400 animate-hero-progress ${
                            isPaused ? "[animation-play-state:paused]" : ""
                          }`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </div>

      {/* 2nd Image Floating Compact Bottom Stats Banner (Fully Responsive Mobile/Tablet/Desktop) */}
      <Container className="relative z-30 -mt-6 sm:-mt-8">
        <div className="max-w-4xl mx-auto rounded-2xl bg-white/95 backdrop-blur-md border border-emerald-brand-100 shadow-soft grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 overflow-hidden">
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className="px-4 py-3 sm:px-5 sm:py-4 flex items-center justify-start sm:justify-center gap-3 text-left"
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  stat.accent === "amber"
                    ? "bg-amber-brand-100 text-amber-brand-700"
                    : "bg-emerald-brand-50 text-emerald-brand-800"
                }`}
              >
                {idx === 0 && <GraduationCap className="w-5 h-5" />}
                {idx === 1 && <Users className="w-5 h-5" />}
                {idx === 2 && <Award className="w-5 h-5" />}
              </span>
              <div className="min-w-0">
                <p
                  className={`font-heading text-base sm:text-lg font-extrabold leading-tight ${
                    stat.accent === "amber"
                      ? "text-amber-brand-600"
                      : "text-emerald-brand-900"
                  }`}
                >
                  {tText(stat.value, language)}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 truncate">
                  {tText(stat.label, language)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
