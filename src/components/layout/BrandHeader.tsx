"use client";

import Link from "next/link";
import { Download, FilePenLine } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandEmblem } from "./BrandEmblem";
import { RuralHeaderScene } from "./RuralHeaderScene";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, UI_LABELS, tText } from "@/data/siteData";

export function BrandHeader() {
  const { openAdmissionModal, language } = useSiteUI();

  return (
    <div className="print:hidden relative h-[124px] sm:h-[185px] md:h-[215px] overflow-hidden border-b border-emerald-brand-200/80 bg-gradient-to-b from-amber-brand-50 via-emerald-brand-50/40 to-emerald-brand-100/40">
      {/* Full-Width Animated Rural Bangladeshi Landscape Background */}
      <RuralHeaderScene />

      {/* Top-Aligned Frosted School Identity Card & Compact Action Buttons */}
      <Container className="relative z-10 pt-2 sm:pt-3 flex items-start justify-center md:justify-between gap-2.5">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 sm:gap-3 bg-white/75 sm:bg-white/85 backdrop-blur-xs border border-emerald-brand-200/80 shadow-sm hover:shadow-md rounded-2xl px-3 py-1.5 sm:px-4 sm:py-2 transition-all duration-200 group max-w-full sm:max-w-none"
        >
          <BrandEmblem sizeClass="w-9 h-9 sm:w-12 sm:h-12" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span
                className={`font-extrabold text-[14px] sm:text-lg md:text-xl tracking-tight text-emerald-brand-900 group-hover:text-emerald-brand-700 transition-colors leading-tight truncate ${
                  language === "en" ? "font-english" : "font-heading"
                }`}
              >
                {tText(SITE_INFO.name, language)}
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-brand-100/90 border border-emerald-brand-200 text-emerald-brand-800 text-[9.5px] sm:text-[10.5px] font-bold leading-none shrink-0 ${
                  language === "en" ? "font-english" : "font-heading"
                }`}
              >
                {tText(SITE_INFO.establishedBadge, language)}
              </span>
            </div>
            <p
              className={`text-[10.5px] sm:text-xs font-medium text-slate-700 mt-0.5 leading-tight truncate ${
                language === "en" ? "font-english-secondary" : "font-heading"
              }`}
            >
              {tText(SITE_INFO.location, language)}
            </p>
          </div>
        </Link>

        {/* Right: Compact Top-Aligned Action Buttons (Hidden on Mobile; visible in Sidebar Drawer) */}
        <div className="hidden md:flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={openAdmissionModal}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs lg:text-sm shadow-sm shadow-amber-brand-500/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <FilePenLine className="w-3.5 h-3.5 shrink-0" />
            <span>{tText(UI_LABELS.nav.onlineForm, language)}</span>
          </button>

          <Link
            href="/#downloads-links-hub"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 hover:bg-emerald-brand-50 border border-emerald-brand-700 text-emerald-brand-800 font-heading font-bold text-xs lg:text-sm shadow-sm hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>{tText(UI_LABELS.nav.formDownload, language)}</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}
