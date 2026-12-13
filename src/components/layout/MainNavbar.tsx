"use client";

import Link from "next/link";
import {
  Award,
  ChevronDown,
  FileSpreadsheet,
  Image as ImageIcon,
  Laptop,
  LogIn,
  Menu,
  PhoneCall,
  UserCheck,
  Video,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  EXTERNAL_PORTAL_LINKS,
  UI_LABELS,
  tText,
} from "@/data/siteData";
import { getAcademicSession } from "@/lib/dateUtils";
import type { NavMenuKey } from "@/types";

export function MainNavbar() {
  const {
    language,
    activeNavKey,
    selectNavKey,
    openMobileMenu,
    openAdmissionModal,
    openInfoModal,
    isStudentLoggedIn,
    setActiveMessageTab,
    setActiveRecordTab,
    setActiveGalleryCat,
    setActiveResultCat,
  } = useSiteUI();

  const session = getAcademicSession();
  const isBn = language === "bn";

  const navLinkClass = (key: NavMenuKey) =>
    `relative inline-flex items-center gap-1.5 px-3.5 xl:px-4 py-3.5 transition-colors group ${
      activeNavKey === key
        ? "bg-white/15 text-amber-brand-300 font-bold"
        : "hover:bg-white/10 hover:text-amber-brand-300"
    }`;

  const navBarClass = (key: NavMenuKey) =>
    `absolute bottom-0 left-0 right-0 h-1 bg-amber-brand-400 transition-transform duration-200 origin-left ${
      activeNavKey === key ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
    }`;

  return (
    <nav
      aria-label={isBn ? "প্রধান নেভিগেশন" : "Primary Navigation"}
      className="w-full bg-gradient-to-r from-emerald-brand-800 via-emerald-brand-700 to-emerald-brand-800 text-white border-b border-emerald-brand-900"
    >
      <Container className="flex items-center justify-between gap-2">
        {/* Mobile & Tablet Bar (< lg): Left Off-Canvas Trigger + Quick Pills + Language Switcher */}
        <div className="flex lg:hidden items-center justify-between w-full py-1.5 sm:py-2 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label={isBn ? "নেভিগেশন মেনু খুলুন" : "Open navigation menu"}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-heading font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-brand-300" />
            <span>{tText(UI_LABELS.nav.menu, language)}</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher variant="navbar" />
            <Link
              href="/contact"
              onClick={() => selectNavKey("contact")}
              className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full font-heading font-bold text-[11px] sm:text-xs shadow-sm transition-colors ${
                activeNavKey === "contact"
                  ? "bg-amber-brand-300 text-slate-950 ring-2 ring-white/50"
                  : "bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950"
              }`}
            >
              <PhoneCall className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden xs:inline">
                {tText(UI_LABELS.nav.contact, language)}
              </span>
            </Link>
            <Link
              href={isStudentLoggedIn ? "/portal" : "/login"}
              onClick={() => selectNavKey("login")}
              className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border font-heading font-semibold text-[11px] sm:text-xs transition-colors ${
                activeNavKey === "login"
                  ? "bg-amber-brand-500/25 border-amber-brand-400 text-amber-brand-300"
                  : "bg-emerald-brand-950/70 hover:bg-emerald-brand-950 border-white/20 text-emerald-100"
              }`}
            >
              {isStudentLoggedIn ? (
                <UserCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-brand-300" />
              ) : (
                <LogIn className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-brand-300" />
              )}
              <span>
                {isStudentLoggedIn
                  ? isBn
                    ? "পোর্টাল"
                    : "Portal"
                  : tText(UI_LABELS.nav.login, language)}
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop Full-Width Horizontal Menu (lg+) */}
        <ul className="hidden lg:flex items-center whitespace-nowrap font-heading font-semibold text-sm xl:text-[15px]">
          {/* 1. সূচনা / Home */}
          <li className="border-r border-white/15">
            <Link
              href="/"
              onClick={() => selectNavKey("home")}
              className={navLinkClass("home")}
            >
              <span>{tText(UI_LABELS.nav.home, language)}</span>
              <span className={navBarClass("home")} />
            </Link>
          </li>

          {/* 2. কার্যাবলী / Activities */}
          <li className="relative group border-r border-white/15">
            <Link
              href="/#about-history-section"
              onClick={() => selectNavKey("activities")}
              className={navLinkClass("activities")}
            >
              <span>{tText(UI_LABELS.nav.activities, language)}</span>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-200 group-hover:rotate-180 transition-transform duration-200" />
              <span className={navBarClass("activities")} />
            </Link>
            <div className="absolute left-0 top-full w-[640px] opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50 pt-1">
              <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-5 grid grid-cols-2 gap-4 whitespace-normal">
                <div className="bg-slate-50 rounded-xl p-3.5 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand-800 pb-1 border-b border-slate-200">
                    {isBn ? "ভর্তি কার্য" : "Admission Activities"}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn
                          ? `ভর্তির তথ্য (${session.bn} শিক্ষাবর্ষ)`
                          : `Admission Info (${session.en} Session)`,
                        description: isBn
                          ? "প্রথম থেকে পঞ্চম শ্রেণি পর্যন্ত ভর্তি সংক্রান্ত যোগ্যতা, আসন সংখ্যা, প্রয়োজনীয় কাগজপত্র ও ভর্তি পরীক্ষার সময়সূচি।"
                          : "Eligibility, available seats, required documents, and admission test schedule for Class 1 to Class 5.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg text-sm hover:bg-white hover:text-emerald-brand-800 transition-colors cursor-pointer"
                  >
                    • {isBn ? "ভর্তির তথ্য" : "Admission Info"}
                  </button>
                  <Link
                    href="/#downloads-links-hub"
                    className="block px-2.5 py-1.5 rounded-lg text-sm hover:bg-white hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "ভর্তির আবেদন ফর্ম" : "Admission Form"}
                  </Link>
                  <button
                    type="button"
                    onClick={openAdmissionModal}
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg text-sm font-bold text-amber-brand-700 hover:bg-white transition-colors cursor-pointer"
                  >
                    • {isBn ? "অনলাইন ভর্তি (অ্যাপ্লাই নাউ)" : "Online Admission (Apply Now)"}
                  </button>
                </div>

                <div className="bg-slate-50 rounded-xl p-3.5 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand-800 pb-1 border-b border-slate-200">
                    {isBn ? "সহশিক্ষাক্রমিক কার্যক্রম" : "Co-Curricular"}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn ? "বিএনসিসি" : "BNCC",
                        description: isBn
                          ? "ম্যাকস স্কুল এন্ড কলেজের ক্যাডেটদের শৃঙ্খলা, নেতৃত্ব ও দেশপ্রেম গঠনে নিয়মিত বিএনসিসি প্রশিক্ষণ পরিচালিত হয়।"
                          : "Regular BNCC training cultivating discipline, leadership, and patriotism among cadets.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg text-sm hover:bg-white hover:text-emerald-brand-800 transition-colors cursor-pointer"
                  >
                    • {isBn ? "বিএনসিসি" : "BNCC"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn ? "বিতর্ক প্রতিযোগিতা" : "Debate Club",
                        description: isBn
                          ? "শিক্ষার্থীদের যুক্তিবাদী ও বাগ্মী করে তুলতে আন্তঃহাউস ও জাতীয় পর্যায়ের বিতর্ক ক্লাব সক্রিয় রয়েছে।"
                          : "Active inter-house and national debate club promoting logical speaking and rhetoric.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg text-sm hover:bg-white hover:text-emerald-brand-800 transition-colors cursor-pointer"
                  >
                    • {isBn ? "বিতর্ক প্রতিযোগিতা" : "Debate Club"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn ? "পাঠাগার ও খেলাধুলা" : "Library & Sports",
                        description: isBn
                          ? "সমৃদ্ধ একাডেমিক ও সৃজনশীল বইয়ের পাঠাগার এবং বার্ষিক ক্রীড়া প্রতিযোগিতা।"
                          : "Rich academic library and annual athletics competitions for holistic student growth.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg text-sm hover:bg-white hover:text-emerald-brand-800 transition-colors cursor-pointer"
                  >
                    • {isBn ? "পাঠাগার ও খেলাধুলা" : "Library & Sports"}
                  </button>
                </div>

                <div className="bg-slate-50 rounded-xl p-3.5 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand-800 pb-1 border-b border-slate-200">
                    {isBn ? "ফি সম্পর্কিত" : "Fees & Payments"}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn ? "মোবাইল ব্যাংকিং ফি পরিশোধ" : "Mobile Banking Fee Payment",
                        description: isBn
                          ? "বিকাশ, নগদ ও রকেটের মাধ্যমে শিক্ষার্থীর আইডি ব্যবহার করে ঘরে বসেই বেতন ও ফি পরিশোধ করা যায়।"
                          : "Pay tuition and session fees conveniently via bKash, Nagad, and Rocket using Student ID.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg text-sm hover:bg-white hover:text-emerald-brand-800 transition-colors cursor-pointer"
                  >
                    • {isBn ? "মোবাইল ব্যাংকিং" : "Mobile Banking"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn ? "বেতন বিস্তারিত" : "Tuition Fee Details",
                        description: isBn
                          ? "শ্রেণিভিত্তিক মাসিক টিউশন ফি, সেশন ফি ও পরীক্ষার ফি সংক্রান্ত বিস্তারিত তালিকা।"
                          : "Detailed class-wise breakdown of monthly tuition, session, and examination fees.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg text-sm hover:bg-white hover:text-emerald-brand-800 transition-colors cursor-pointer"
                  >
                    • {isBn ? "বেতন বিস্তারিত" : "Fee Structure"}
                  </button>
                </div>

                <div className="bg-slate-50 rounded-xl p-3.5 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand-800 pb-1 border-b border-slate-200">
                    {isBn ? "অন্যান্য" : "Others"}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: isBn ? "এন ও সি" : "NOC & Certificates",
                        description: isBn
                          ? "শিক্ষক, কর্মকর্তা ও শিক্ষার্থীদের প্রয়োজনীয় অনাপত্তিপত্র (এনওসি) ও প্রত্যয়নপত্র সংক্রান্ত তথ্য।"
                          : "No Objection Certificate (NOC) and official attestation services for staff and students.",
                      })
                    }
                    className="block w-full text-left px-2.5 py-1.5 rounded-lg text-sm hover:bg-white hover:text-emerald-brand-800 transition-colors cursor-pointer"
                  >
                    • {isBn ? "এন ও সি" : "NOC"}
                  </button>
                </div>
              </div>
            </div>
          </li>

          {/* 3. তথ্যাবলি / Information */}
          <li className="relative group border-r border-white/15">
            <Link
              href="/#institutional-records"
              onClick={() => selectNavKey("info")}
              className={navLinkClass("info")}
            >
              <span>{tText(UI_LABELS.nav.info, language)}</span>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-200 group-hover:rotate-180 transition-transform duration-200" />
              <span className={navBarClass("info")} />
            </Link>
            <div className="absolute -left-24 top-full w-[720px] opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50 pt-1">
              <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-5 grid grid-cols-3 gap-4 whitespace-normal text-xs">
                <div className="space-y-1">
                  <p className="font-bold uppercase tracking-wider text-emerald-brand-800 pb-1 border-b border-slate-200">
                    {isBn ? "আমাদের কথা" : "About Institution"}
                  </p>
                  <Link
                    href="/#about-history-section"
                    onClick={() => selectNavKey("info")}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "আমাদের কথা ও প্রতিষ্ঠানের পরিচিতি" : "About & Introduction"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      selectNavKey("info");
                      setActiveRecordTab("codes");
                    }}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "কমিটি ও অনুমতিপত্রসমূহ" : "Committee & Approvals"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      selectNavKey("info");
                      setActiveMessageTab("president");
                    }}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "সভাপতির বাণী" : "President's Message"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      selectNavKey("info");
                      setActiveMessageTab("principal");
                    }}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "প্রতিষ্ঠান প্রধানের বাণী" : "Principal's Message"}
                  </Link>
                </div>
                <div className="space-y-1">
                  <p className="font-bold uppercase tracking-wider text-emerald-brand-800 pb-1 border-b border-slate-200">
                    {isBn ? "তথ্য ও অর্জন" : "Info & Achievements"}
                  </p>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      selectNavKey("info");
                      setActiveMessageTab("ict");
                    }}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "আই সি টি এর বাণী" : "ICT Cell Message"}
                  </Link>
                  <Link
                    href="/#institutional-records"
                    onClick={() => selectNavKey("info")}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "এক নজরে সব তথ্য" : "At a Glance"}
                  </Link>
                  <Link
                    href="/#ssc-success"
                    onClick={() => selectNavKey("results")}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "অর্জন" : "Achievements"}
                  </Link>
                  <Link
                    href="/#downloads-links-hub"
                    onClick={() => selectNavKey("links")}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "প্রসপেক্টাস" : "Prospectus"}
                  </Link>
                </div>
                <div className="space-y-1">
                  <p className="font-bold uppercase tracking-wider text-emerald-brand-800 pb-1 border-b border-slate-200">
                    {isBn ? "পরিচিতি ও বিজ্ঞপ্তি" : "Directory & Notices"}
                  </p>
                  <Link
                    href="/#institutional-records"
                    onClick={() => {
                      selectNavKey("info");
                      setActiveRecordTab("staff");
                    }}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "শিক্ষক-কর্মচারী পরিচিতি" : "Teachers & Staff"}
                  </Link>
                  <Link
                    href="/#ssc-success"
                    onClick={() => selectNavKey("results")}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "কৃতি শিক্ষার্থীরা" : "Merit Students"}
                  </Link>
                  <Link
                    href="/notices"
                    onClick={() => selectNavKey("notices")}
                    className="block px-2 py-1.5 rounded-lg hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                  >
                    • {isBn ? "নিয়োগ বিজ্ঞপ্তি" : "Recruitment Notices"}
                  </Link>
                </div>
              </div>
            </div>
          </li>

          {/* 4. গ্যালারী / Gallery */}
          <li className="relative group border-r border-white/15">
            <Link
              href="/#gallery-section"
              onClick={() => selectNavKey("gallery")}
              className={navLinkClass("gallery")}
            >
              <span>{tText(UI_LABELS.nav.gallery, language)}</span>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-200 group-hover:rotate-180 transition-transform duration-200" />
              <span className={navBarClass("gallery")} />
            </Link>
            <div className="absolute left-0 top-full w-44 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50 pt-1">
              <div className="bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-200 p-2 space-y-1 whitespace-normal text-sm">
                <Link
                  href="/#gallery-section"
                  onClick={() => {
                    selectNavKey("gallery");
                    setActiveGalleryCat("photo");
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                >
                  <ImageIcon className="w-4 h-4 text-emerald-brand-600" />
                  <span>{tText(UI_LABELS.gallery.tabPhoto, language)}</span>
                </Link>
                <Link
                  href="/#gallery-section"
                  onClick={() => {
                    selectNavKey("gallery");
                    setActiveGalleryCat("video");
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                >
                  <Video className="w-4 h-4 text-amber-brand-600" />
                  <span>{tText(UI_LABELS.gallery.tabVideo, language)}</span>
                </Link>
              </div>
            </div>
          </li>

          {/* 5. ফলাফল / Results */}
          <li className="relative group border-r border-white/15">
            <Link
              href="/#result-search-section"
              onClick={() => selectNavKey("results")}
              className={navLinkClass("results")}
            >
              <span>{tText(UI_LABELS.nav.results, language)}</span>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-200 group-hover:rotate-180 transition-transform duration-200" />
              <span className={navBarClass("results")} />
            </Link>
            <div className="absolute left-0 top-full w-60 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50 pt-1">
              <div className="bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-200 p-2 space-y-1 whitespace-normal text-sm">
                <Link
                  href="/#result-search-section"
                  onClick={() => {
                    selectNavKey("results");
                    setActiveResultCat("board");
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                >
                  <Award className="w-4 h-4 text-emerald-brand-600 shrink-0" />
                  <span>{isBn ? "বোর্ড পরীক্ষা ফলাফল" : "Board Exam Results"}</span>
                </Link>
                <Link
                  href="/#result-search-section"
                  onClick={() => {
                    selectNavKey("results");
                    setActiveResultCat("admission");
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                >
                  <UserCheck className="w-4 h-4 text-amber-brand-600 shrink-0" />
                  <span>{isBn ? "ভর্তি পরীক্ষা ফলাফল" : "Admission Results"}</span>
                </Link>
                <Link
                  href="/#result-search-section"
                  onClick={() => {
                    selectNavKey("results");
                    setActiveResultCat("institute");
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-brand-600 shrink-0" />
                  <span>
                    {isBn ? "প্রতিষ্ঠানের পরীক্ষা ফলাফল" : "Institute Exam Results"}
                  </span>
                </Link>
                <Link
                  href="/#result-search-section"
                  onClick={() => {
                    selectNavKey("results");
                    setActiveResultCat("online");
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors"
                >
                  <Laptop className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{isBn ? "অনলাইন পরীক্ষা ফলাফল" : "Online Exam Results"}</span>
                </Link>
              </div>
            </div>
          </li>

          {/* 6. লিংক সমূহ / Links */}
          <li className="relative group border-r border-white/15">
            <Link
              href="/#downloads-links-hub"
              onClick={() => selectNavKey("links")}
              className={navLinkClass("links")}
            >
              <span>{tText(UI_LABELS.nav.links, language)}</span>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-200 group-hover:rotate-180 transition-transform duration-200" />
              <span className={navBarClass("links")} />
            </Link>
            <div className="absolute right-0 top-full w-[540px] opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50 pt-1">
              <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-3 grid grid-cols-2 gap-1.5 whitespace-normal text-xs">
                {EXTERNAL_PORTAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-3 py-2 rounded-xl hover:bg-emerald-brand-50 hover:text-emerald-brand-800 transition-colors ${
                      language === "en" ? "font-english" : ""
                    }`}
                  >
                    ↗ {tText(link.label, language)}
                  </a>
                ))}
              </div>
            </div>
          </li>

          {/* 7. নোটিশ / Notices */}
          <li className="border-r border-white/15">
            <Link
              href="/notices"
              onClick={() => selectNavKey("notices")}
              className={navLinkClass("notices")}
            >
              <span>{tText(UI_LABELS.nav.notices, language)}</span>
              <span className="w-2 h-2 rounded-full bg-amber-brand-400" />
              <span className={navBarClass("notices")} />
            </Link>
          </li>

          {/* 8. লগইন / শিক্ষার্থী পোর্টাল */}
          <li className="border-r border-white/15">
            <Link
              href={isStudentLoggedIn ? "/portal" : "/login"}
              onClick={() => selectNavKey("login")}
              className={navLinkClass("login")}
            >
              <span>
                {isStudentLoggedIn
                  ? isBn
                    ? "পোর্টাল"
                    : "Portal"
                  : tText(UI_LABELS.nav.login, language)}
              </span>
              <span className={navBarClass("login")} />
            </Link>
          </li>
        </ul>

        {/* Desktop Right-Aligned Modern Controls: Language Selector + Contact */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <LanguageSwitcher variant="navbar" />
          <Link
            href="/contact"
            onClick={() => selectNavKey("contact")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-heading font-bold text-xs xl:text-sm shadow-sm transition-all ${
              activeNavKey === "contact"
                ? "bg-amber-brand-300 text-slate-950 ring-2 ring-white/60"
                : "bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950"
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{tText(UI_LABELS.nav.contact, language)}</span>
          </Link>
        </div>
      </Container>
    </nav>
  );
}
