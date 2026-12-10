"use client";

import { useCallback, useEffect, useState } from "react";
import type { StaticImageData } from "next/image";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Users,
} from "lucide-react";
import heroImg1 from "@/assets/hero/hero-slider-1.jpeg";
import heroImg2 from "@/assets/hero/hero-slider-2.jpeg";
import heroImg3 from "@/assets/hero/hero-slider-3.jpeg";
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

const HERO_IMAGE_POSITION_MAP: Record<HeroSlide["imageKey"], string> = {
  "hero-1": "object-[50%_22%]",
  "hero-2": "object-[50%_45%]",
  "hero-3": "object-[50%_45%]",
};

const LIQUID_CTA_SHIMMER =
  "relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 after:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-[45%] after:bg-gradient-to-r after:from-transparent after:via-white/40 after:to-transparent after:-translate-x-[140%] after:-skew-x-12 hover:after:animate-liquid-shimmer";

const TARGET_EST_YEAR = 2007;
const TARGET_STUDENTS = 1200;
const TARGET_PASS_RATE = 98;

export function HeroSection() {
  const {
    openAdmissionModal,
    language,
    registerNavSection,
    isPreloaderDone,
  } = useSiteUI();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [cycleId, setCycleId] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Smooth animated counter values triggered right after preloader finishes
  const [counts, setCounts] = useState({
    estYear: 0,
    students: 0,
    passRate: 0,
  });

  const isBn = language === "bn";
  const totalSlides = HERO_SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % totalSlides);
    setCycleId((c) => c + 1);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
    setCycleId((c) => c + 1);
  }, [totalSlides]);

  // Smooth auto-play carousel (paused on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  // Smooth easeOutCubic counter animation starting immediately once Preloader ends
  useEffect(() => {
    if (!isPreloaderDone) return;

    let rafId = 0;
    const duration = 1650;
    let startTime = 0;

    const tick = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts({
        estYear: Math.round(eased * TARGET_EST_YEAR),
        students: Math.round(eased * TARGET_STUDENTS),
        passRate: Math.round(eased * TARGET_PASS_RATE),
      });

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPreloaderDone]);

  const activeSlide = HERO_SLIDES[currentIdx];

  const estDisplay = isBn
    ? `স্থাপিত: ${toBengaliDigits(counts.estYear)}`
    : `Est. ${counts.estYear}`;

  const studentsFormatted = counts.students.toLocaleString("en-US");
  const studentsDisplay = isBn
    ? `${toBengaliDigits(studentsFormatted)}+ শিক্ষার্থী`
    : `${studentsFormatted}+ Students`;

  const passRateDisplay = isBn
    ? `${toBengaliDigits(counts.passRate)}% পাসের হার`
    : `${counts.passRate}% Pass Rate`;

  const animatedStatValues = [estDisplay, studentsDisplay, passRateDisplay];

  return (
    <section
      ref={(el) => registerNavSection("hero", "home", el)}
      className="relative bg-white pb-4 sm:pb-6 select-none"
    >
      {/* Widescreen Landscape Image Slider Hero */}
      <div
        id="hero-slider-section"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full min-h-[390px] sm:h-[445px] lg:h-[490px] overflow-hidden bg-emerald-brand-950"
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
                    className={`object-cover ${HERO_IMAGE_POSITION_MAP[slide.imageKey]}`}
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

        {/* Main Landscape Content Container */}
        <Container className="relative z-20 h-full min-h-[390px] sm:min-h-0 flex flex-col justify-between pt-6 pb-11 sm:pt-8 sm:pb-14">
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

              {/* Compact Inline Trust Strip (Live Synced Counter Values) */}
              <div className="hidden md:inline-flex items-center gap-2 text-xs font-semibold text-emerald-100/95 bg-emerald-brand-950/60 backdrop-blur-sm border border-emerald-500/30 px-3 py-1.5 rounded-xl w-fit tabular-nums">
                <span className="text-amber-brand-300 font-bold">
                  {estDisplay}
                </span>
                <span className="text-emerald-500">•</span>
                <span>{passRateDisplay}</span>
                <span className="text-emerald-500">•</span>
                <span>{studentsDisplay}</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Clean Prev / Next Arrows Only (Visible on Mobile, Tablet & Desktop) */}
          <div className="flex items-center justify-between pt-3">
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevSlide}
                aria-label={isBn ? "পূর্ববর্তী স্লাইড" : "Previous slide"}
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-amber-brand-400 text-white hover:text-slate-950 backdrop-blur-md border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label={isBn ? "পরবর্তী স্লাইড" : "Next slide"}
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-amber-brand-400 text-white hover:text-slate-950 backdrop-blur-md border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Floating Compact Bottom Stats Banner with Animated Post-Preloader Counters on Pure White Backdrop */}
      <Container className="relative z-30 -mt-6 sm:-mt-8">
        <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-emerald-brand-100 shadow-soft grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 overflow-hidden">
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
                  className={`font-heading text-base sm:text-lg font-extrabold leading-tight tabular-nums ${
                    stat.accent === "amber"
                      ? "text-amber-brand-600"
                      : "text-emerald-brand-900"
                  }`}
                >
                  {animatedStatValues[idx]}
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
