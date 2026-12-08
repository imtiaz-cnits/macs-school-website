"use client";

import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LiveVisitorCounter } from "./LiveVisitorCounter";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, UI_LABELS, tText } from "@/data/siteData";
import { getCurrentYear } from "@/lib/dateUtils";

export function SiteFooter() {
  const { openInfoModal, language } = useSiteUI();
  const currentYear = getCurrentYear();
  const isBn = language === "bn";

  return (
    <footer
      id="footer-contact"
      className="print:hidden scroll-mt-[120px] sm:scroll-mt-[166px] bg-slate-950 text-slate-300 pt-8 pb-6 sm:pt-14 sm:pb-8 border-t border-slate-800"
    >
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-7 sm:pb-10 border-b border-slate-800">
          {/* Col 1: Campus Address & Live Google Map Embed */}
          <div className="space-y-3">
            <h4 className="font-heading text-white font-bold text-base">
              {tText(UI_LABELS.footer.locationHeading, language)}
            </h4>
            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 p-3 space-y-3">
              <div className="h-36 rounded-xl overflow-hidden border border-emerald-brand-800/50 bg-slate-800">
                <iframe
                  title="MACS School and College, Jalalpur, Pabna Map"
                  src={SITE_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <a
                href={SITE_INFO.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{tText(UI_LABELS.footer.openMapBtn, language)}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 2: যোগাযোগ / Contact */}
          <div className="space-y-3">
            <h4 className="font-heading text-white font-bold text-base">
              {tText(UI_LABELS.footer.contactHeading, language)}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-brand-400 shrink-0 mt-1" />
                <span className={language === "en" ? "font-english" : ""}>
                  {tText(SITE_INFO.location, language)}
                </span>
              </li>
              <li
                className={`flex items-center gap-2.5 ${
                  language === "en" ? "font-english" : ""
                }`}
              >
                <Phone className="w-4 h-4 text-amber-brand-400 shrink-0" />
                <a
                  href={SITE_INFO.primaryPhoneHref}
                  className="hover:text-amber-brand-400 transition-colors"
                >
                  {tText(SITE_INFO.phones, language)}
                </a>
              </li>
              <li className="flex items-center gap-2.5 font-english">
                <Mail className="w-4 h-4 text-amber-brand-400 shrink-0" />
                <a
                  href={SITE_INFO.emailHref}
                  className="hover:text-amber-brand-400 transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
            <div className="pt-1 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  openInfoModal({
                    title: isBn ? "অভিযোগ নিষ্পত্তি ডেস্ক" : "Grievance Redress Desk",
                    description: isBn
                      ? "শিক্ষার্থী, অভিভাবক ও দর্শনার্থীদের যেকোনো পরামর্শ বা অভিযোগ জানাতে সরাসরি ০১৮৯৬-২২০২৯৯ নম্বরে যোগাযোগ করুন অথবা macsinfo17@gmail.com ঠিকানায় ইমেইল করুন।"
                      : "For any suggestion or grievance, please contact 01896-220299 directly or email macsinfo17@gmail.com.",
                  })
                }
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-900 text-amber-brand-400 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {tText(UI_LABELS.footer.complaintBtn, language)}
              </button>
              <button
                type="button"
                onClick={() =>
                  openInfoModal({
                    title: isBn ? "তথ্য সেবা ডেস্ক" : "Information Service Desk",
                    description: isBn
                      ? "ভর্তি, ফলাফল, প্রত্যয়নপত্র ও প্রশাসনিক তথ্য সহায়তার জন্য অফিস চলাকালীন সকাল ৯টা থেকে বিকাল ৪টা পর্যন্ত তথ্য সেবা ডেস্ক খোলা থাকে।"
                      : "The information service desk is open from 9:00 AM to 4:00 PM on working days for admission, result, and administrative inquiries.",
                  })
                }
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-900 text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {tText(UI_LABELS.footer.infoDeskBtn, language)}
              </button>
            </div>
          </div>

          {/* Col 3: প্রতিষ্ঠানের তথ্য / Institution Details */}
          <div className="space-y-3">
            <h4 className="font-heading text-white font-bold text-base">
              {tText(UI_LABELS.footer.instInfoHeading, language)}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg">
                <span>{tText(UI_LABELS.footer.estLabel, language)}</span>
                <span className="font-semibold text-white">
                  {tText(SITE_INFO.establishedYear, language)}
                </span>
              </li>
              <li className="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg">
                <span>{tText(UI_LABELS.footer.codeLabel, language)}</span>
                <span className="font-english font-bold text-emerald-400">
                  {SITE_INFO.instituteCode}
                </span>
              </li>
              <li className="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg">
                <span>{tText(UI_LABELS.footer.eiinLabel, language)}</span>
                <span className="font-english text-slate-300">-</span>
              </li>
              <li className="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg">
                <span>
                  {tText(UI_LABELS.footer.schoolCollegeCodeLabel, language)}
                </span>
                <span className="font-english text-slate-300">- / -</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Live Dynamic Cross-Device Visitor Counter */}
          <div className="space-y-3">
            <h4
              className={`font-heading text-white font-bold text-base ${
                language === "en" ? "font-english" : ""
              }`}
            >
              {tText(UI_LABELS.footer.visitorHeading, language)}
            </h4>
            <LiveVisitorCounter />
          </div>
        </div>

        {/* Bottom Copyright (Dynamic Year) & Highlighted Developer Credit */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-xs text-slate-400 text-center sm:text-left">
          <p className="font-english text-center sm:text-left">
            Copyright © {currentYear} MACS School And College. All Rights
            Reserved
          </p>
          <p className="font-english text-slate-400 text-center sm:text-right">
            Developed by{" "}
            <a
              href={SITE_INFO.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-amber-brand-400 hover:text-amber-brand-300 underline decoration-amber-brand-400/60 underline-offset-4 transition-colors"
            >
              {SITE_INFO.developerName}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
