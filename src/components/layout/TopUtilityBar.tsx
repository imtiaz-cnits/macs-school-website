"use client";

import { Mail, MapPin, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, UI_LABELS, tText } from "@/data/siteData";
import { getAcademicSession } from "@/lib/dateUtils";

export function TopUtilityBar() {
  const { openAdmissionModal, language } = useSiteUI();
  const session = getAcademicSession();
  const sessionText = language === "bn" ? session.bn : session.en;

  return (
    <div className="print:hidden bg-emerald-brand-950 text-emerald-50 text-[10px] sm:text-[13px] border-b border-emerald-brand-800/80">
      <Container className="px-2.5 sm:px-6 lg:px-8 py-1 sm:py-2 flex flex-col sm:flex-row sm:flex-wrap items-center sm:justify-between gap-1 sm:gap-2">
        {/* Line 1 on Mobile: Location & Phone side-by-side centered */}
        <div className="w-full sm:w-auto flex flex-wrap items-center justify-center sm:justify-start gap-x-2 sm:gap-x-4 gap-y-0.5 text-center sm:text-left">
          <span
            className={`inline-flex items-center gap-1 sm:gap-1.5 text-emerald-100 ${
              language === "en" ? "font-english" : ""
            }`}
          >
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-brand-400 shrink-0" />
            <span>{tText(SITE_INFO.location, language)}</span>
          </span>
          <span className="text-emerald-700">|</span>
          <a
            href={SITE_INFO.primaryPhoneHref}
            className={`inline-flex items-center gap-1 sm:gap-1.5 hover:text-amber-brand-400 transition-colors ${
              language === "en" ? "font-english" : ""
            }`}
          >
            <PhoneCall className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-brand-400 shrink-0" />
            <span>{tText(SITE_INFO.phones, language)}</span>
          </a>
          <span className="hidden md:inline text-emerald-700">|</span>
          <a
            href={SITE_INFO.emailHref}
            className="hidden md:inline-flex items-center gap-1.5 hover:text-amber-brand-400 transition-colors font-english"
          >
            <Mail className="w-3.5 h-3.5 text-amber-brand-400 shrink-0" />
            <span>{SITE_INFO.email}</span>
          </a>
        </div>

        {/* Line 2 on Mobile: Admission Going On Pill centered */}
        <div className="flex items-center justify-center sm:justify-end">
          <button
            type="button"
            onClick={openAdmissionModal}
            className={`inline-flex items-center gap-1.5 sm:gap-2 bg-emerald-brand-800/90 hover:bg-emerald-brand-700 border border-amber-brand-400/50 text-amber-brand-300 px-3 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[10.5px] sm:text-xs font-bold shadow-sm transition-colors cursor-pointer ${
              language === "en" ? "font-english" : "font-heading"
            }`}
          >
            <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-brand-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-amber-brand-400" />
            </span>
            <span>
              {tText(UI_LABELS.nav.admissionGoingOn, language)} ({sessionText})
            </span>
          </button>
        </div>
      </Container>
    </div>
  );
}
