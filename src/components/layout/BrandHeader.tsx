"use client";

import Link from "next/link";
import { Download, FilePenLine } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandEmblem } from "./BrandEmblem";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, UI_LABELS, tText } from "@/data/siteData";

export function BrandHeader() {
  const { openAdmissionModal, language } = useSiteUI();

  return (
    <div className="bg-white/95 backdrop-blur-md border-b border-emerald-brand-100">
      <Container className="py-1.5 sm:py-3.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-4 group">
          <BrandEmblem />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span
                className={`font-extrabold text-[15px] sm:text-2xl lg:text-[26px] tracking-tight text-emerald-brand-900 leading-none ${
                  language === "en" ? "font-english" : "font-heading"
                }`}
              >
                {tText(SITE_INFO.name, language)}
              </span>
              <span
                className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full bg-emerald-brand-50 border border-emerald-brand-200 text-emerald-brand-800 text-[10px] sm:text-[11px] font-bold ${
                  language === "en" ? "font-english" : "font-heading"
                }`}
              >
                {tText(SITE_INFO.establishedBadge, language)}
              </span>
            </div>
            <p className="font-heading text-[11px] sm:text-base font-bold text-emerald-brand-700 mt-0.5 sm:mt-1 leading-tight">
              {language === "bn" ? SITE_INFO.name.en : SITE_INFO.name.bn}{" "}
              <span className="text-slate-500 font-normal text-[10.5px] sm:text-sm">
                • {tText(SITE_INFO.location, language)}
              </span>
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-2.5 lg:gap-3">
          <button
            type="button"
            onClick={openAdmissionModal}
            className="inline-flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-brand-500 via-amber-brand-400 to-amber-brand-500 hover:from-amber-brand-600 hover:to-amber-brand-500 text-slate-950 font-heading font-bold text-sm lg:text-[15px] shadow-md shadow-amber-brand-500/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <FilePenLine className="w-4 h-4 shrink-0" />
            <span>{tText(UI_LABELS.nav.onlineForm, language)}</span>
          </button>

          <a
            href="#downloads-links-hub"
            className="inline-flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl border-2 border-emerald-brand-700 text-emerald-brand-800 hover:bg-emerald-brand-50 font-heading font-bold text-sm lg:text-[15px] hover:-translate-y-0.5 transition-all duration-200"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{tText(UI_LABELS.nav.formDownload, language)}</span>
          </a>
        </div>
      </Container>
    </div>
  );
}
