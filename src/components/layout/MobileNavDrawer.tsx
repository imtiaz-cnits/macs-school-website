"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Download,
  ExternalLink,
  FilePenLine,
  Home,
  LogIn,
  Megaphone,
  PhoneCall,
  UserCheck,
  X,
} from "lucide-react";
import { BrandEmblem } from "./BrandEmblem";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  EXTERNAL_PORTAL_LINKS,
  SITE_INFO,
  UI_LABELS,
  tText,
} from "@/data/siteData";
import { getAcademicSession } from "@/lib/dateUtils";

type AccordionKey =
  | "activities"
  | "info"
  | "gallery"
  | "results"
  | "links"
  | null;

export function MobileNavDrawer() {
  const {
    language,
    activeNavKey,
    selectNavKey,
    isMobileMenuOpen,
    closeMobileMenu,
    openAdmissionModal,
    openInfoModal,
    isStudentLoggedIn,
    setActiveMessageTab,
    setActiveRecordTab,
    setActiveGalleryCat,
    setActiveResultCat,
  } = useSiteUI();

  const [openGroup, setOpenGroup] = useState<AccordionKey>(null);
  const isBn = language === "bn";
  const session = getAcademicSession();

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobileMenu();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  const toggleGroup = (key: Exclude<AccordionKey, null>) => {
    setOpenGroup((prev) => (prev === key ? null : key));
  };

  return (
    <div
      aria-hidden={!isMobileMenuOpen}
      className={`lg:hidden print:hidden fixed inset-0 z-[60] transition-all duration-300 ${
        isMobileMenuOpen
          ? "pointer-events-auto visible"
          : "pointer-events-none invisible"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={closeMobileMenu}
        className={`fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Left-to-Right Off-Canvas Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={isBn ? "মোবাইল নেভিগেশন মেনু" : "Mobile Navigation Menu"}
        className={`fixed inset-y-0 left-0 w-[86%] max-w-sm bg-white shadow-2xl border-r border-emerald-brand-100 flex flex-col transform transition-transform duration-300 ease-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Brand Header */}
        <div className="bg-gradient-to-r from-emerald-brand-950 via-emerald-brand-900 to-emerald-brand-800 text-white px-4 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <BrandEmblem sizeClass="w-11 h-11" />
            <div className="min-w-0">
              <p className="font-heading font-extrabold text-sm leading-tight truncate">
                {tText(SITE_INFO.name, language)}
              </p>
              <p className="text-xs text-amber-brand-300 truncate mt-0.5">
                {tText(SITE_INFO.location, language)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label={isBn ? "মেনু বন্ধ করুন" : "Close menu"}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation Links */}
        <nav className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] px-3 py-4 space-y-2">
          {/* Language Switcher */}
          <LanguageSwitcher variant="drawer" />

          {/* 1. সূচনা / Home */}
          <Link
            href="/"
            onClick={() => {
              selectNavKey("home");
              closeMobileMenu();
            }}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-heading text-sm border transition-colors ${
              activeNavKey === "home"
                ? "bg-emerald-brand-50 text-emerald-brand-900 font-bold border-emerald-brand-200/70"
                : "bg-white hover:bg-emerald-brand-50 text-slate-800 font-semibold border-slate-200/80"
            }`}
          >
            <Home className="w-4 h-4 text-emerald-brand-700" />
            <span>{tText(UI_LABELS.nav.home, language)}</span>
          </Link>

          {/* 2. কার্যাবলী Accordion */}
          <div
            className={`rounded-xl border overflow-hidden ${
              activeNavKey === "activities"
                ? "border-emerald-brand-300 bg-emerald-brand-50/40"
                : "border-slate-200/80 bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleGroup("activities")}
              aria-expanded={openGroup === "activities"}
              className={`w-full px-3.5 py-2.5 flex items-center justify-between font-heading text-sm hover:bg-slate-50 transition-colors cursor-pointer ${
                activeNavKey === "activities"
                  ? "font-bold text-emerald-brand-900"
                  : "font-semibold text-slate-800"
              }`}
            >
              <span>{tText(UI_LABELS.nav.activities, language)}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                  openGroup === "activities"
                    ? "rotate-180 text-emerald-brand-700"
                    : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                openGroup === "activities" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-1 space-y-1 bg-slate-50/70 text-xs text-slate-700 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn
                          ? `ভর্তির তথ্য (${session.bn} শিক্ষাবর্ষ)`
                          : `Admission Info (${session.en} Session)`,
                        description: isBn
                          ? "প্রথম থেকে পঞ্চম শ্রেণি পর্যন্ত ভর্তি সংক্রান্ত যোগ্যতা, আসন সংখ্যা, প্রয়োজনীয় কাগজপত্র ও ভর্তি পরীক্ষার সময়সূচি।"
                          : "Eligibility, seats, documents, and test schedule for Class 1 to Class 5.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "ভর্তির তথ্য" : "Admission Info"}
                  </button>
                  <Link
                    href="/#downloads-links-hub"
                    onClick={closeMobileMenu}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "ভর্তির আবেদন ফর্ম" : "Admission Form"}
                  </Link>
                  <button
                    type="button"
                    onClick={openAdmissionModal}
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg font-bold text-amber-brand-700 hover:bg-white"
                  >
                    • {isBn ? "অনলাইন ভর্তি (অ্যাপ্লাই নাউ)" : "Online Admission (Apply Now)"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn ? "বিএনসিসি" : "BNCC",
                        description: isBn
                          ? "ক্যাডেটদের শৃঙ্খলা, নেতৃত্ব ও দেশপ্রেম গঠনে নিয়মিত বিএনসিসি প্রশিক্ষণ।"
                          : "Regular BNCC training cultivating discipline, leadership, and patriotism.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "বিএনসিসি" : "BNCC"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn ? "মোবাইল ব্যাংকিং" : "Mobile Banking",
                        description: isBn
                          ? "বিকাশ, নগদ ও রকেটের মাধ্যমে ঘরে বসেই বেতন ও ফি পরিশোধ করা যায়।"
                          : "Pay tuition fees online via bKash, Nagad, and Rocket.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "মোবাইল ব্যাংকিং" : "Mobile Banking"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3. তথ্যাবলি Accordion */}
          <div
            className={`rounded-xl border overflow-hidden ${
              activeNavKey === "info"
                ? "border-emerald-brand-300 bg-emerald-brand-50/40"
                : "border-slate-200/80 bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleGroup("info")}
              aria-expanded={openGroup === "info"}
              className={`w-full px-3.5 py-2.5 flex items-center justify-between font-heading text-sm hover:bg-slate-50 transition-colors cursor-pointer ${
                activeNavKey === "info"
                  ? "font-bold text-emerald-brand-900"
                  : "font-semibold text-slate-800"
              }`}
            >
              <span>{tText(UI_LABELS.nav.info, language)}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                  openGroup === "info" ? "rotate-180 text-emerald-brand-700" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                openGroup === "info" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-1 space-y-1 bg-slate-50/70 text-xs text-slate-700 border-t border-slate-100">
                  <Link
                    href="/#about-history-section"
                    onClick={closeMobileMenu}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "আমাদের কথা ও পরিচিতি" : "About Institution"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      setActiveMessageTab("principal");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "প্রতিষ্ঠান প্রধানের বাণী" : "Principal's Message"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      setActiveMessageTab("president");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "সভাপতির বাণী" : "President's Message"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      setActiveMessageTab("ict");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "আই সি টি এর বাণী" : "ICT Cell Message"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      setActiveRecordTab("staff");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "শিক্ষক-কর্মচারী পরিচিতি" : "Teachers & Staff"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      setActiveRecordTab("codes");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "অনুমোদন সংক্রান্ত তথ্য" : "Approval & Codes"}
                  </Link>
                  <Link
                    href="/#ssc-success"
                    onClick={closeMobileMenu}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "অর্জন ও কৃতি শিক্ষার্থীরা" : "SSC Achievements"}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 4. গ্যালারী Accordion */}
          <div
            className={`rounded-xl border overflow-hidden ${
              activeNavKey === "gallery"
                ? "border-emerald-brand-300 bg-emerald-brand-50/40"
                : "border-slate-200/80 bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleGroup("gallery")}
              aria-expanded={openGroup === "gallery"}
              className={`w-full px-3.5 py-2.5 flex items-center justify-between font-heading text-sm hover:bg-slate-50 transition-colors cursor-pointer ${
                activeNavKey === "gallery"
                  ? "font-bold text-emerald-brand-900"
                  : "font-semibold text-slate-800"
              }`}
            >
              <span>{tText(UI_LABELS.nav.gallery, language)}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                  openGroup === "gallery"
                    ? "rotate-180 text-emerald-brand-700"
                    : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                openGroup === "gallery" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-1 space-y-1 bg-slate-50/70 text-xs text-slate-700 border-t border-slate-100">
                  <Link
                    href="/#gallery-section"
                    onClick={() => {
                      setActiveGalleryCat("photo");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {tText(UI_LABELS.gallery.tabPhoto, language)}
                  </Link>
                  <Link
                    href="/#gallery-section"
                    onClick={() => {
                      setActiveGalleryCat("video");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {tText(UI_LABELS.gallery.tabVideo, language)}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 5. ফলাফল Accordion */}
          <div
            className={`rounded-xl border overflow-hidden ${
              activeNavKey === "results"
                ? "border-emerald-brand-300 bg-emerald-brand-50/40"
                : "border-slate-200/80 bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleGroup("results")}
              aria-expanded={openGroup === "results"}
              className={`w-full px-3.5 py-2.5 flex items-center justify-between font-heading text-sm hover:bg-slate-50 transition-colors cursor-pointer ${
                activeNavKey === "results"
                  ? "font-bold text-emerald-brand-900"
                  : "font-semibold text-slate-800"
              }`}
            >
              <span>{tText(UI_LABELS.nav.results, language)}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                  openGroup === "results"
                    ? "rotate-180 text-emerald-brand-700"
                    : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                openGroup === "results" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-1 space-y-1 bg-slate-50/70 text-xs text-slate-700 border-t border-slate-100">
                  <Link
                    href="/#result-search-section"
                    onClick={() => {
                      setActiveResultCat("board");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "বোর্ড পরীক্ষা ফলাফল" : "Board Exam Results"}
                  </Link>
                  <Link
                    href="/#result-search-section"
                    onClick={() => {
                      setActiveResultCat("admission");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "ভর্তি পরীক্ষা ফলাফল" : "Admission Results"}
                  </Link>
                  <Link
                    href="/#result-search-section"
                    onClick={() => {
                      setActiveResultCat("institute");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "প্রতিষ্ঠানের পরীক্ষা ফলাফল" : "Institute Exam Results"}
                  </Link>
                  <Link
                    href="/#result-search-section"
                    onClick={() => {
                      setActiveResultCat("online");
                      closeMobileMenu();
                    }}
                    className="block px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800"
                  >
                    • {isBn ? "অনলাইন পরীক্ষা ফলাফল" : "Online Exam Results"}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 6. লিংক সমূহ Accordion */}
          <div
            className={`rounded-xl border overflow-hidden ${
              activeNavKey === "links"
                ? "border-emerald-brand-300 bg-emerald-brand-50/40"
                : "border-slate-200/80 bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleGroup("links")}
              aria-expanded={openGroup === "links"}
              className={`w-full px-3.5 py-2.5 flex items-center justify-between font-heading text-sm hover:bg-slate-50 transition-colors cursor-pointer ${
                activeNavKey === "links"
                  ? "font-bold text-emerald-brand-900"
                  : "font-semibold text-slate-800"
              }`}
            >
              <span>{tText(UI_LABELS.nav.links, language)}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                  openGroup === "links" ? "rotate-180 text-emerald-brand-700" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                openGroup === "links" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-1 space-y-1 bg-slate-50/70 text-xs text-slate-700 border-t border-slate-100">
                  {EXTERNAL_PORTAL_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMobileMenu}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-white hover:text-emerald-brand-800 ${
                        language === "en" ? "font-english" : ""
                      }`}
                    >
                      <span>{tText(link.label, language)}</span>
                      <ExternalLink className="w-3 h-3 text-emerald-brand-600 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 7. নোটিশ */}
          <Link
            href="/notices"
            onClick={() => {
              selectNavKey("notices");
              closeMobileMenu();
            }}
            className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border font-heading text-sm transition-colors ${
              activeNavKey === "notices"
                ? "bg-emerald-brand-50 text-emerald-brand-900 font-bold border-emerald-brand-200/70"
                : "bg-white hover:bg-emerald-brand-50 text-slate-800 font-semibold border-slate-200/80"
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-emerald-brand-700" />
              <span>{tText(UI_LABELS.nav.notices, language)}</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-amber-brand-500" />
          </Link>

          {/* 8. যোগাযোগ / Contact */}
          <Link
            href="/contact"
            onClick={() => {
              selectNavKey("contact");
              closeMobileMenu();
            }}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border font-heading text-sm transition-colors ${
              activeNavKey === "contact"
                ? "bg-emerald-brand-50 text-emerald-brand-900 font-bold border-emerald-brand-200/70"
                : "bg-white hover:bg-emerald-brand-50 text-slate-800 font-semibold border-slate-200/80"
            }`}
          >
            <PhoneCall className="w-4 h-4 text-emerald-brand-700" />
            <span>{tText(UI_LABELS.nav.contact, language)}</span>
          </Link>

          {/* 9. লগইন / Student Portal */}
          <Link
            href={isStudentLoggedIn ? "/portal" : "/login"}
            onClick={() => {
              selectNavKey("login");
              closeMobileMenu();
            }}
            className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl border font-heading text-sm transition-colors ${
              activeNavKey === "login"
                ? "bg-emerald-brand-50 text-emerald-brand-900 font-bold border-emerald-brand-200/70"
                : "bg-white hover:bg-emerald-brand-50 text-slate-800 font-semibold border-slate-200/80"
            }`}
          >
            {isStudentLoggedIn ? (
              <UserCheck className="w-4 h-4 text-emerald-brand-700" />
            ) : (
              <LogIn className="w-4 h-4 text-emerald-brand-700" />
            )}
            <span>
              {isStudentLoggedIn
                ? language === "bn"
                  ? "শিক্ষার্থী পোর্টাল"
                  : "Student Portal"
                : tText(UI_LABELS.nav.portalLogin, language)}
            </span>
          </Link>
        </nav>

        {/* Drawer Bottom Quick Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2 shrink-0">
          <button
            type="button"
            onClick={openAdmissionModal}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-sm shadow-sm transition-colors cursor-pointer"
          >
            <FilePenLine className="w-4 h-4" />
            <span>{tText(UI_LABELS.nav.onlineForm, language)}</span>
          </button>
          <Link
            href="/#downloads-links-hub"
            onClick={closeMobileMenu}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-emerald-brand-700 text-emerald-brand-800 hover:bg-emerald-brand-50 bg-white font-heading font-bold text-sm transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{tText(UI_LABELS.nav.formDownload, language)}</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
