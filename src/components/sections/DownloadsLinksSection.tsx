"use client";

import Image, { type StaticImageData } from "next/image";
import {
  ChevronRight,
  Download,
  DownloadCloud,
  ExternalLink,
  Globe,
  PlayCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  DOWNLOAD_CATEGORIES,
  EXTERNAL_PORTAL_LINKS,
  UI_LABELS,
  tText,
} from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";

import a2iLogo from "@/assets/portals/a2i.png";
import bdGovtLogo from "@/assets/portals/bd-govt.png";
import dhakaBoardLogo from "@/assets/portals/dhaka-board.png";
import dsheLogo from "@/assets/portals/dshe.png";
import nctbLogo from "@/assets/portals/nctb.png";
import nuLogo from "@/assets/portals/nu.png";
import rajshahiBoardLogo from "@/assets/portals/rajshahi-board.png";
import teachersLogo from "@/assets/portals/teachers.png";

const PORTAL_LOGOS: Record<string, StaticImageData> = {
  "link-mmc": a2iLogo,
  "link-dshe": dsheLogo,
  "link-nctb": nctbLogo,
  "link-teachers": teachersLogo,
  "link-banbeis": bdGovtLogo,
  "link-rajshahi": rajshahiBoardLogo,
  "link-moedu": bdGovtLogo,
  "link-dhaka": dhakaBoardLogo,
  "link-bmeb": bdGovtLogo,
  "link-nu": nuLogo,
  "link-nu-notice": nuLogo,
  "link-nu-result": nuLogo,
};

// Temporarily hidden per client request; set to `true` to restore the Download Corner card.
const SHOW_DOWNLOAD_CORNER = false;

export function DownloadsLinksSection() {
  const { openDownloadCategoryModal, language, registerNavSection } =
    useSiteUI();
  const isBn = language === "bn";

  return (
    <section
      ref={(el) => registerNavSection("downloads-links", "links", el)}
      id="downloads-links-hub"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 bg-white border-t border-slate-200/70"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8">
          {/* Left (6 Cols): ডাউনলোড কর্নার (৯টি বিভাগ) — Temporarily Hidden */}
          {SHOW_DOWNLOAD_CORNER && (
            <ScrollReveal variant="left" className="lg:col-span-6">
              <div className="h-full bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-200/80 p-3.5 sm:p-6 space-y-3 sm:space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-3 border-b border-slate-200">
                  <h3 className="font-heading text-base sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                    <DownloadCloud className="w-5 h-5 text-emerald-brand-700 shrink-0" />
                    <span>{tText(UI_LABELS.downloads.heading, language)}</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 text-xs sm:text-sm">
                  {DOWNLOAD_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => openDownloadCategoryModal(category)}
                      className={`${
                        category.fullSpan ? "sm:col-span-2" : ""
                      } group flex items-center justify-between gap-2 p-2.5 sm:p-3 rounded-xl bg-white hover:bg-emerald-brand-50 border border-slate-200/80 hover:border-emerald-brand-300 text-left font-medium text-slate-800 transition-all duration-200 cursor-pointer`}
                    >
                      <span className="truncate font-semibold">
                        {tText(category.label, language)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 shrink-0">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-brand-50 text-emerald-brand-800 text-[10px] font-bold">
                          {isBn
                            ? `${toBengaliDigits(category.items.length)}${tText(UI_LABELS.downloads.itemUnit, language)}`
                            : `${category.items.length} ${tText(UI_LABELS.downloads.itemUnit, language)}`}
                        </span>
                        {category.icon === "play-circle" ? (
                          <PlayCircle className="w-4 h-4 text-amber-brand-600 shrink-0" />
                        ) : (
                          <Download className="w-4 h-4 text-emerald-brand-700 shrink-0" />
                        )}
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-brand-700 group-hover:translate-x-0.5 transition-all" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* গুরুত্বপূর্ণ লিংকসমূহ (১২টি পোর্টাল) */}
          <ScrollReveal
            variant={SHOW_DOWNLOAD_CORNER ? "right" : "up"}
            delay={SHOW_DOWNLOAD_CORNER ? 75 : 0}
            className={SHOW_DOWNLOAD_CORNER ? "lg:col-span-6" : "lg:col-span-12"}
          >
            <div className="h-full bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-200/80 p-3.5 sm:p-6 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-slate-200">
                <h3 className="font-heading text-base sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-emerald-brand-700 shrink-0" />
                  <span>
                    {tText(UI_LABELS.downloads.linksHeading, language)}
                  </span>
                </h3>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  SHOW_DOWNLOAD_CORNER ? "" : "lg:grid-cols-3"
                } gap-2.5 sm:gap-3 text-xs sm:text-sm`}
              >
                {EXTERNAL_PORTAL_LINKS.map((link) => {
                  const logo = PORTAL_LOGOS[link.id] ?? bdGovtLogo;
                  const labelText = tText(link.label, language);
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2.5 p-2.5 sm:p-3 rounded-xl bg-white hover:bg-emerald-brand-50 border border-slate-200/80 hover:border-emerald-brand-300 font-semibold text-slate-800 hover:text-emerald-brand-900 shadow-2xs hover:shadow-sm transition-all duration-200"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-slate-50 group-hover:bg-white border border-slate-200/80 p-1 flex items-center justify-center shrink-0 transition-colors">
                          <Image
                            src={logo}
                            alt={labelText}
                            width={32}
                            height={32}
                            className="w-7 h-7 object-contain"
                          />
                        </span>
                        <span className="truncate">{labelText}</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-brand-700 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
