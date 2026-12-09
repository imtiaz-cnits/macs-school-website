"use client";

import {
  GraduationCap,
  MonitorPlay,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSiteUI } from "@/context/SiteUIContext";
import { ABOUT_FEATURES, UI_LABELS, tText } from "@/data/siteData";
import type { AboutFeature } from "@/types";

const FEATURE_TONES: Record<AboutFeature["tone"], string> = {
  emerald: "bg-emerald-brand-100 text-emerald-brand-800",
  amber: "bg-amber-brand-100 text-amber-brand-700",
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
};

function FeatureIcon({ icon }: { icon: AboutFeature["icon"] }) {
  switch (icon) {
    case "shield-check":
      return <ShieldCheck className="w-5 h-5" />;
    case "monitor-play":
      return <MonitorPlay className="w-5 h-5" />;
    case "graduation-cap":
      return <GraduationCap className="w-5 h-5" />;
    case "trophy":
      return <Trophy className="w-5 h-5" />;
  }
}

export function AboutSection() {
  const { language, registerNavSection } = useSiteUI();

  return (
    <section
      ref={(el) => registerNavSection("about", "activities", el)}
      id="about-history-section"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 bg-white border-y border-slate-200/70"
    >
      <Container>
        <ScrollReveal variant="up">
          <div className="bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-200/80 p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] sm:text-xs font-bold text-emerald-brand-800 bg-emerald-brand-100 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
                  {tText(UI_LABELS.about.badge, language)}
                </span>
              </div>
              <h2 className="font-heading text-xl sm:text-3xl font-bold text-slate-900">
                {tText(UI_LABELS.about.heading, language)}
              </h2>
              <p
                className={`text-slate-700 text-xs sm:text-base leading-relaxed ${
                  language === "en" ? "font-english" : ""
                }`}
              >
                {tText(UI_LABELS.about.quote, language)}
              </p>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {tText(UI_LABELS.about.paragraph, language)}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
              {ABOUT_FEATURES.map((feature, index) => (
                <ScrollReveal
                  key={feature.id}
                  variant="up"
                  delay={index === 0 ? 0 : index === 1 ? 75 : index === 2 ? 150 : 225}
                >
                  <div className="h-full bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200 space-y-1 sm:space-y-1.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${FEATURE_TONES[feature.tone]}`}
                    >
                      <FeatureIcon icon={feature.icon} />
                    </div>
                    <h3 className="font-heading font-bold text-slate-900 text-base">
                      {tText(feature.title, language)}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {tText(feature.description, language)}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
