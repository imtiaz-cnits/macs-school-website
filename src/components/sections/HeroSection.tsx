"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  SearchCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  HERO_SLIDES,
  HERO_STATS,
  SITE_INFO,
  UI_LABELS,
  tText,
} from "@/data/siteData";

export function HeroSection() {
  const { openAdmissionModal, language, registerNavSection } = useSiteUI();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIdx(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const activeSlide = HERO_SLIDES[currentIdx];

  return (
    <section
      ref={(el) => registerNavSection("hero", "home", el)}
      className="relative overflow-hidden bg-gradient-to-b from-emerald-brand-50/80 via-white to-slate-50 pt-4 pb-7 sm:pt-8 sm:pb-12 lg:pt-12 lg:pb-16"
    >
      <Container className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-3.5 sm:space-y-6">
            <ScrollReveal variant="up" delay={0}>
              <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white border border-emerald-brand-200 shadow-sm px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-brand-600 shrink-0" />
                <span
                  className={`text-[11px] sm:text-sm font-semibold text-emerald-brand-800 ${
                    language === "en" ? "font-english" : ""
                  }`}
                >
                  {tText(UI_LABELS.hero.pillPrefix, language)}{" "}
                  <span className="font-english">{SITE_INFO.instituteCode}</span>
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="up" delay={75}>
              <h1 className="font-heading text-[26px] sm:text-4xl lg:text-[42px] font-bold text-slate-900 leading-[1.24]">
                {tText(UI_LABELS.hero.titleStart, language)}
                <span className="text-emerald-brand-700">
                  {tText(UI_LABELS.hero.titleHighlight, language)}
                </span>
                {tText(UI_LABELS.hero.titleEnd, language)}
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="up" delay={150}>
              <p className="text-slate-600 text-sm sm:text-lg leading-relaxed">
                <strong>{tText(SITE_INFO.shortName, language)}</strong>{" "}
                {tText(UI_LABELS.hero.description, language)}
              </p>
            </ScrollReveal>

            {/* Dual CTAs */}
            <ScrollReveal variant="up" delay={225}>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-0.5 sm:pt-1">
                <a
                  href="#result-search-section"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-sm sm:text-base shadow-lg shadow-emerald-brand-900/20 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <SearchCheck className="w-4 h-4 text-amber-brand-400" />
                  <span>{tText(UI_LABELS.hero.viewResult, language)}</span>
                </a>
                <button
                  type="button"
                  onClick={openAdmissionModal}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-sm sm:text-base shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>{tText(UI_LABELS.hero.onlineAdmission, language)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </ScrollReveal>

            {/* 3 Key Stat Cards */}
            <ScrollReveal variant="up" delay={300}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 pt-1 sm:pt-2">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.id}
                    className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-slate-200/80 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <p
                      className={`font-heading text-lg sm:text-xl font-bold ${
                        stat.accent === "amber"
                          ? "text-amber-brand-600"
                          : "text-emerald-brand-800"
                      }`}
                    >
                      {tText(stat.value, language)}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      {tText(stat.label, language)}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Campus Showcase Slider */}
          <ScrollReveal variant="right" delay={150} className="lg:col-span-6">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-emerald-brand-950 shadow-2xl border-2 sm:border-4 border-white aspect-[4/3] sm:aspect-[16/11]"
            >
              <div
                key={activeSlide.id}
                className={`w-full h-full bg-gradient-to-br ${activeSlide.gradient} p-4 sm:p-10 flex flex-col justify-between text-white relative animate-fade-in`}
              >
                <svg
                  className="absolute right-0 bottom-0 w-56 h-56 sm:w-72 sm:h-72 opacity-15 pointer-events-none"
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="20"
                    y="60"
                    width="160"
                    height="120"
                    rx="8"
                    stroke="white"
                    strokeWidth="4"
                  />
                  <path
                    d="M10 60L100 15L190 60"
                    stroke="#FBBF24"
                    strokeWidth="5"
                  />
                  <rect x="45" y="90" width="25" height="30" fill="white" />
                  <rect x="88" y="90" width="25" height="30" fill="white" />
                  <rect x="130" y="90" width="25" height="30" fill="white" />
                  <rect x="85" y="135" width="30" height="45" fill="#FBBF24" />
                </svg>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-semibold text-amber-brand-300">
                    {tText(activeSlide.badge, language)}
                  </span>
                  <span
                    className={`text-xs text-emerald-200/80 bg-black/25 px-2.5 py-1 rounded-lg ${
                      language === "en" ? "font-english" : ""
                    }`}
                  >
                    {tText(activeSlide.accent, language)}
                  </span>
                </div>

                <div className="max-w-md space-y-2 sm:space-y-2.5 z-10 my-auto pt-4 sm:pt-6 px-6 sm:px-4">
                  <h3 className="font-heading text-xl sm:text-3xl font-bold leading-snug text-white">
                    {tText(activeSlide.title, language)}
                  </h3>
                  <p className="text-xs sm:text-base text-emerald-100/90 leading-relaxed">
                    {tText(activeSlide.subtitle, language)}
                  </p>
                </div>

                <div
                  className={`flex items-center gap-2 text-xs text-emerald-200 z-10 pr-16 ${
                    language === "en" ? "font-english" : ""
                  }`}
                >
                  <MapPin className="w-4 h-4 text-amber-brand-400 shrink-0" />
                  <span className="truncate">
                    {tText(SITE_INFO.shortName, language)},{" "}
                    {tText(SITE_INFO.location, language)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={prevSlide}
                aria-label="পূর্ববর্তী স্লাইড"
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-20"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="পরবর্তী স্লাইড"
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-20"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="absolute bottom-4 right-5 flex items-center gap-2 z-20">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`স্লাইড ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === currentIdx
                        ? "w-7 bg-amber-brand-400"
                        : "w-2.5 bg-white/50 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
