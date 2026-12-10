"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CalendarHeart,
  FileDown,
  FilePenLine,
  Megaphone,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSiteUI } from "@/context/SiteUIContext";
import { NEWS_EVENTS, NOTICES_DATA, UI_LABELS, tText } from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";
import type { NewsEventItem, NoticeCategory, NoticeItem } from "@/types";

const NOTICE_BADGE_STYLES: Record<NoticeItem["category"], string> = {
  important:
    "bg-amber-brand-100 text-amber-brand-900 border border-amber-brand-300/70",
  exam: "bg-sky-50 text-sky-800 border border-sky-200",
  holiday: "bg-rose-50 text-rose-800 border border-rose-200",
  others:
    "bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200",
};

const NOTICE_SPINE_COLORS: Record<NoticeItem["category"], string> = {
  important: "bg-amber-brand-500",
  exam: "bg-sky-500",
  holiday: "bg-rose-500",
  others: "bg-emerald-brand-600",
};

const EVENT_TAG_STYLES = {
  amber: "bg-amber-brand-100 text-amber-brand-900",
  emerald: "bg-emerald-brand-100 text-emerald-brand-900",
  blue: "bg-sky-100 text-sky-900",
} as const;

const EVENT_NODE_COLORS = {
  amber: "bg-amber-brand-500",
  emerald: "bg-emerald-brand-600",
  slate: "bg-slate-800",
} as const;

const EVENT_DATE_TILES = {
  amber: "bg-amber-brand-50 text-amber-brand-900 border-amber-brand-200",
  emerald:
    "bg-emerald-brand-50 text-emerald-brand-900 border-emerald-brand-200",
  slate: "bg-slate-100 text-slate-900 border-slate-200",
} as const;

function splitNoticeDate(dateStr: string) {
  const parts = dateStr.trim().split(/\s+/);
  return {
    day: parts[0] ?? dateStr,
    month: parts[1] ?? "",
    year: parts[2] ?? "",
  };
}

interface NewsAndNoticeSectionProps {
  notices?: NoticeItem[];
  events?: NewsEventItem[];
}

export function NewsAndNoticeSection({
  notices = NOTICES_DATA,
  events = NEWS_EVENTS,
}: NewsAndNoticeSectionProps) {
  const { openInfoModal, openAdmissionModal, language, registerNavSection } =
    useSiteUI();
  const [activeCategory, setActiveCategory] = useState<NoticeCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const isBn = language === "bn";
  const formatNum = (n: number) => (isBn ? toBengaliDigits(n) : String(n));

  const categoryCounts = useMemo(() => {
    const counts: Record<NoticeCategory, number> = {
      all: notices.length,
      important: 0,
      holiday: 0,
      exam: 0,
      others: 0,
    };
    for (const item of notices) {
      counts[item.category] += 1;
    }
    return counts;
  }, [notices]);

  const noticeTabs: Array<{ key: NoticeCategory; label: string; count: number }> =
    useMemo(
      () => [
        {
          key: "all",
          label: tText(UI_LABELS.newsNotice.allTab, language),
          count: categoryCounts.all,
        },
        {
          key: "important",
          label: tText(UI_LABELS.newsNotice.importantTab, language),
          count: categoryCounts.important,
        },
        {
          key: "holiday",
          label: tText(UI_LABELS.newsNotice.holidayTab, language),
          count: categoryCounts.holiday,
        },
        {
          key: "exam",
          label: tText(UI_LABELS.newsNotice.examTab, language),
          count: categoryCounts.exam,
        },
        {
          key: "others",
          label: tText(UI_LABELS.newsNotice.othersTab, language),
          count: categoryCounts.others,
        },
      ],
      [language, categoryCounts],
    );

  const filteredNotices = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return notices.filter((item) => {
      const matchCat =
        activeCategory === "all" || item.category === activeCategory;
      const title = tText(item.title, language).toLowerCase();
      const summary = tText(item.summary, language).toLowerCase();
      const memo = item.memoNo.toLowerCase();
      const matchQuery =
        !normalized ||
        title.includes(normalized) ||
        summary.includes(normalized) ||
        memo.includes(normalized);
      return matchCat && matchQuery;
    });
  }, [notices, activeCategory, searchQuery, language]);

  const featuredEvent = events[0];
  const timelineEvents = events.slice(1);
  const leadNotice = filteredNotices[0] ?? null;
  const feedNotices = filteredNotices.slice(1, 5);

  const openNoticeDetail = (notice: NoticeItem) => {
    openInfoModal({
      title: tText(notice.title, language),
      noticeMeta: {
        categoryLabel: tText(notice.catLabel, language),
        date: tText(notice.date, language),
        summary: tText(notice.summary, language),
        memoNo: notice.memoNo,
        issuedBy: tText(notice.issuedBy, language),
        targetAudience: tText(notice.targetAudience, language),
        details: notice.details.map((d) => tText(d, language)),
        fileSize: notice.fileSize || undefined,
        fileName:
          notice.attachmentName ??
          (notice.downloadUrl
            ? `macs-notice-${notice.id}.pdf`
            : `macs-notice-${notice.id}.txt`),
        downloadUrl: notice.downloadUrl,
      },
    });
  };

  return (
    <section
      ref={(el) => registerNavSection("news-notice", "notices", el)}
      id="news-notice-section"
      className="relative overflow-hidden scroll-mt-[114px] sm:scroll-mt-[110px] py-8 sm:py-14 lg:py-16 bg-gradient-to-b from-slate-50 via-white to-slate-50/90"
    >
      {/* Subtle Architectural Ambient Backdrop Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-emerald-brand-200/25 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-amber-brand-200/25 blur-3xl" />
      </div>

      <div
        id="notice-section"
        className="relative z-10 scroll-mt-[114px] sm:scroll-mt-[110px]"
      >
        <Container className="space-y-5 sm:space-y-8">
          {/* Editorial Top Header Strip */}
          <ScrollReveal variant="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200/80">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-brand-50 border border-emerald-brand-200/80 text-emerald-brand-800 font-heading text-[11px] sm:text-xs font-bold">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-brand-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-brand-500" />
                  </span>
                  <span>
                    {isBn
                      ? "ক্যাম্পাস আপডেট ও অফিসিয়াল বিজ্ঞপ্তি"
                      : "Campus Chronicle & Official Circulars"}
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-slate-900 tracking-tight leading-tight">
                  {isBn
                    ? "নিউজ, ইভেন্টস ও নোটিশ বোর্ড"
                    : "News, Events & Notice Board"}
                </h2>
              </div>

              <div className="flex items-center gap-2.5 self-start sm:self-end">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200/80 text-slate-700 font-heading text-xs font-bold">
                  <Megaphone className="w-3.5 h-3.5 text-emerald-brand-700" />
                  <span>
                    {isBn
                      ? `${formatNum(notices.length)}টি সক্রিয় নোটিশ`
                      : `${formatNum(notices.length)} Active Circulars`}
                  </span>
                </span>
                <Link
                  href="/notices"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading text-xs font-bold shadow-sm hover:-translate-y-0.5 transition-all group"
                >
                  <span>{isBn ? "সকল নোটিশ" : "All Notices"}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-brand-300 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Asymmetric 12-Column Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-stretch">
            {/* LEFT COLUMN (5 Cols): Featured Dark Editorial Card + Vertical Timeline Rail */}
            <ScrollReveal variant="left" className="lg:col-span-5 flex flex-col">
              <div className="flex flex-col h-full space-y-4">
                {/* Sub-Header Hairline */}
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-amber-brand-100 text-amber-brand-800 border border-amber-brand-300/60 flex items-center justify-center shrink-0">
                    <CalendarHeart className="w-4 h-4" />
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-slate-900">
                    {tText(UI_LABELS.newsNotice.eventsHeading, language)}
                  </h3>
                  <span className="flex-1 h-px bg-gradient-to-r from-slate-200 to-transparent" />
                </div>

                {/* 1. Signature Dark Emerald Spotlight Card for Top Featured Event */}
                {featuredEvent ? (
                  <button
                    type="button"
                    onClick={() =>
                      openInfoModal({
                        title: tText(featuredEvent.modalTitle, language),
                        description: tText(featuredEvent.modalBody, language),
                      })
                    }
                    className="relative w-full text-left overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-brand-950 via-emerald-brand-900 to-emerald-brand-800 text-white p-5 sm:p-6 shadow-xl shadow-emerald-brand-950/15 border border-emerald-brand-700/60 hover:border-amber-brand-400/70 transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                  >
                    {/* Subtle Corner Glow & Oversized Sculptural Date Watermark */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-amber-brand-400/20 blur-2xl group-hover:scale-125 transition-transform duration-500"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -bottom-5 right-3 font-heading text-[96px] font-black leading-none text-white/[0.06] tracking-tighter"
                    >
                      {tText(featuredEvent.day, language)}
                    </span>

                    <div className="relative z-10 space-y-4">
                      {/* Top Row: Spotlight Pill + Glass Date Chip */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-brand-500 text-slate-950 font-heading text-[11px] font-extrabold shadow-xs">
                            <Sparkles className="w-3 h-3" />
                            <span>{isBn ? "হাইলাইট" : "Spotlight"}</span>
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/20 text-emerald-100 font-heading text-[11px] font-bold">
                            {tText(featuredEvent.tag, language)}
                          </span>
                        </div>

                        <div className="shrink-0 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 px-3 py-1.5 text-center">
                          <span className="block font-heading text-lg font-extrabold leading-none text-amber-brand-300">
                            {tText(featuredEvent.day, language)}
                          </span>
                          <span className="block text-[10px] font-bold uppercase tracking-wide text-emerald-100 mt-0.5">
                            {tText(featuredEvent.monthYear, language)}
                          </span>
                        </div>
                      </div>

                      {/* Headline & Subtitle */}
                      <div className="space-y-1.5 pr-4">
                        <h4 className="font-heading text-xl sm:text-2xl font-extrabold leading-snug text-white group-hover:text-amber-brand-300 transition-colors">
                          {tText(featuredEvent.title, language)}
                        </h4>
                        <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                          {tText(featuredEvent.subtitle, language)}
                        </p>
                      </div>

                      {/* Bottom Editorial Action Row */}
                      <div className="pt-3 border-t border-white/15 flex items-center justify-between">
                        <span className="font-heading text-xs font-bold text-amber-brand-300 inline-flex items-center gap-1.5">
                          <span>
                            {isBn ? "বিস্তারিত বিবরণ পড়ুন" : "Read Event Details"}
                          </span>
                        </span>
                        <span className="w-8 h-8 rounded-full bg-amber-brand-500 group-hover:bg-amber-brand-400 text-slate-950 flex items-center justify-center shadow-md group-hover:translate-x-0.5 transition-all">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="flex-1 flex items-center justify-center rounded-3xl bg-white border border-slate-200/80 p-8 text-center text-sm text-slate-500">
                    {isBn
                      ? "বর্তমানে কোনো প্রকাশিত ইভেন্ট নেই"
                      : "No published events available right now"}
                  </div>
                )}

                {/* 2. Connected Vertical Timeline Rail for Remaining Campus Events */}
                {timelineEvents.length > 0 && (
                  <div className="relative pl-5 sm:pl-6 space-y-3 flex-1">
                    {/* Gradient Vertical Timeline Rail */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[7px] top-4 bottom-4 w-[2px] rounded-full bg-gradient-to-b from-emerald-brand-600 via-amber-brand-400 to-slate-200"
                    />

                    {timelineEvents.map((evt) => (
                      <div key={evt.id} className="relative">
                        {/* Glowing Timeline Node */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[19px] sm:-left-[23px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full ring-4 ring-white shadow-xs ${EVENT_NODE_COLORS[evt.dateBoxTone]}`}
                        />

                        <button
                          type="button"
                          onClick={() =>
                            openInfoModal({
                              title: tText(evt.modalTitle, language),
                              description: tText(evt.modalBody, language),
                            })
                          }
                          className="w-full text-left cursor-pointer group bg-white hover:bg-emerald-brand-50/40 rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 hover:border-emerald-brand-400/80 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3.5"
                        >
                          {/* Sculpted Date Tile */}
                          <div
                            className={`w-13 h-13 sm:w-14 sm:h-14 rounded-xl border flex flex-col items-center justify-center shrink-0 font-heading ${EVENT_DATE_TILES[evt.dateBoxTone]}`}
                          >
                            <span className="text-base sm:text-lg font-extrabold leading-none">
                              {tText(evt.day, language)}
                            </span>
                            <span className="text-[10px] font-bold uppercase mt-1 opacity-80">
                              {tText(evt.monthYear, language)}
                            </span>
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <span
                              className={`inline-block font-heading text-[10.5px] font-bold px-2 py-0.5 rounded-full ${EVENT_TAG_STYLES[evt.tagTone]}`}
                            >
                              {tText(evt.tag, language)}
                            </span>
                            <h4 className="font-heading font-bold text-slate-900 group-hover:text-emerald-brand-800 text-sm sm:text-base mt-1 leading-snug transition-colors">
                              {tText(evt.title, language)}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                              {tText(evt.subtitle, language)}
                            </p>
                          </div>

                          {/* Circular Interactive Arrow */}
                          <span className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-emerald-brand-800 text-slate-500 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-200">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* 3. Subtle Interactive Admission Callout Strip (Balances Editorial Grid) */}
                <div className="rounded-2xl bg-gradient-to-r from-amber-brand-50 via-white to-emerald-brand-50 border border-emerald-brand-200/70 p-3.5 sm:p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-heading text-xs sm:text-sm font-extrabold text-emerald-brand-950 truncate">
                      {isBn
                        ? "নতুন শিক্ষাবর্ষে ভর্তি আবেদন চলছে"
                        : "New Academic Session Admissions Open"}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 truncate">
                      {isBn
                        ? "প্রথম থেকে পঞ্চম শ্রেণি পর্যন্ত অনলাইন ফর্মফিলাপ"
                        : "Online form fill-up open for Class 1 to Class 5"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openAdmissionModal}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <FilePenLine className="w-3.5 h-3.5" />
                    <span>{isBn ? "আবেদন করুন" : "Apply Now"}</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN (7 Cols): Architectural Glass-Ribbon Notice Board */}
            <ScrollReveal
              variant="right"
              delay={75}
              className="lg:col-span-7 flex flex-col"
            >
              <div className="h-full bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-hidden flex flex-col">
                {/* Dark Emerald Interactive Command Header */}
                <div className="relative overflow-hidden bg-gradient-to-r from-emerald-brand-950 via-emerald-brand-900 to-emerald-brand-800 p-4 sm:p-5 text-white space-y-3.5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-amber-brand-400/15 blur-2xl"
                  />

                  {/* Top Row: Board Title + Frosted Search Input */}
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-white/12 border border-white/20 text-amber-brand-300 flex items-center justify-center shrink-0">
                        <Megaphone className="w-4 h-4" />
                      </span>
                      <div>
                        <h3 className="font-heading text-lg sm:text-xl font-extrabold leading-tight text-white">
                          {tText(UI_LABELS.newsNotice.noticeHeading, language)}
                        </h3>
                        <p className="text-[11px] text-emerald-200/85">
                          {isBn
                            ? "তাৎক্ষণিক ফিল্টার ও পিডিএফ ডাউনলোড সুবিধা"
                            : "Instant category filter & PDF circular downloads"}
                        </p>
                      </div>
                    </div>

                    {/* Interactive Glass Search Box */}
                    <div className="relative w-full sm:w-56">
                      <Search className="w-4 h-4 text-emerald-200/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={tText(
                          UI_LABELS.newsNotice.searchPlaceholder,
                          language,
                        )}
                        className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white/12 hover:bg-white/18 focus:bg-white text-white focus:text-slate-900 placeholder:text-emerald-200/75 focus:placeholder:text-slate-400 border border-white/20 focus:border-amber-brand-400 rounded-xl focus:outline-none transition-all"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery("")}
                          aria-label={isBn ? "অনুসন্ধান মুছুন" : "Clear search"}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Segmented Category Filter Pills with Live Count Badges */}
                  <div className="relative z-10 flex flex-wrap items-center gap-1.5">
                    {noticeTabs.map((tab) => {
                      const isActive = activeCategory === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setActiveCategory(tab.key)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-heading text-xs font-bold transition-all duration-200 cursor-pointer ${
                            isActive
                              ? "bg-amber-brand-500 text-slate-950 shadow-md shadow-amber-brand-500/25"
                              : "bg-white/10 hover:bg-white/20 text-emerald-100 border border-white/10"
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${
                              isActive
                                ? "bg-slate-950/15 text-slate-950"
                                : "bg-white/15 text-amber-brand-300"
                            }`}
                          >
                            {formatNum(tab.count)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Notice Feed Body */}
                <div className="flex-1 flex flex-col">
                  {filteredNotices.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 space-y-2">
                      <span className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                        <Search className="w-5 h-5" />
                      </span>
                      <p className="font-heading text-sm font-bold text-slate-700">
                        {tText(UI_LABELS.newsNotice.noNotices, language)}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategory("all");
                          setSearchQuery("");
                        }}
                        className="text-xs font-heading font-bold text-emerald-brand-800 hover:underline cursor-pointer"
                      >
                        {isBn ? "সব ফিল্টার রিসেট করুন" : "Reset all filters"}
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Elevated Lead / Latest Priority Notice Banner */}
                      {leadNotice && (() => {
                        const dateParts = splitNoticeDate(
                          tText(leadNotice.date, language),
                        );
                        return (
                          <button
                            type="button"
                            onClick={() => openNoticeDetail(leadNotice)}
                            className="w-full text-left cursor-pointer group p-4 sm:p-5 bg-gradient-to-r from-amber-brand-50/85 via-white to-emerald-brand-50/60 hover:from-amber-brand-50 hover:to-emerald-brand-50 border-b border-amber-brand-200/70 transition-all duration-200 flex items-start gap-3.5 sm:gap-4"
                          >
                            {/* Sculpted Dual-Tone Priority Date Tile */}
                            <div className="shrink-0 w-13 sm:w-15 rounded-2xl overflow-hidden border border-emerald-brand-200 shadow-xs text-center bg-white">
                              <div className="bg-emerald-brand-800 text-amber-brand-300 py-0.5 text-[9.5px] font-heading font-bold uppercase truncate px-1">
                                {dateParts.month ||
                                  (isBn ? "নোটিশ" : "Notice")}
                              </div>
                              <div className="py-1.5 font-heading text-lg sm:text-xl font-extrabold text-emerald-brand-950 leading-none">
                                {dateParts.day}
                              </div>
                            </div>

                            {/* Lead Notice Info */}
                            <div className="flex-1 min-w-0 space-y-1.5">
                              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-brand-800 text-amber-brand-300 font-heading text-[10.5px] font-bold">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-brand-400 animate-pulse" />
                                  <span>{isBn ? "সর্বশেষ" : "Latest"}</span>
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-full font-heading text-[10.5px] font-bold ${NOTICE_BADGE_STYLES[leadNotice.category]}`}
                                >
                                  {tText(leadNotice.catLabel, language)}
                                </span>
                                <span className="font-english-secondary text-[10.5px] font-semibold text-slate-400 hidden sm:inline">
                                  {leadNotice.memoNo}
                                </span>
                              </div>

                              <h4 className="font-heading font-extrabold text-slate-900 group-hover:text-emerald-brand-800 text-sm sm:text-base leading-snug transition-colors">
                                {tText(leadNotice.title, language)}
                              </h4>
                              <p className="text-xs text-slate-600 line-clamp-1 leading-relaxed">
                                {tText(leadNotice.summary, language)}
                              </p>
                            </div>

                            {/* Action Pill */}
                            <span className="shrink-0 self-center inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-emerald-brand-200 group-hover:bg-emerald-brand-800 group-hover:text-white group-hover:border-emerald-brand-800 text-emerald-brand-800 font-heading text-xs font-bold shadow-xs transition-all">
                              <FileDown className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">
                                {isBn ? "পড়ুন" : "View"}
                              </span>
                            </span>
                          </button>
                        );
                      })()}

                      {/* Clean Architectural Editorial Feed Rows (Remaining 4 Notices) */}
                      <div className="divide-y divide-slate-100 flex-1">
                        {feedNotices.map((notice) => {
                          const dateParts = splitNoticeDate(
                            tText(notice.date, language),
                          );
                          return (
                            <button
                              key={notice.id}
                              type="button"
                              onClick={() => openNoticeDetail(notice)}
                              className="w-full text-left cursor-pointer group px-4 sm:px-5 py-3 sm:py-3.5 hover:bg-slate-50/90 transition-all duration-200 flex items-center gap-3 sm:gap-4"
                            >
                              {/* Category Accent Vertical Spine */}
                              <span
                                aria-hidden="true"
                                className={`w-1 h-10 rounded-full shrink-0 opacity-75 group-hover:opacity-100 group-hover:scale-y-110 transition-all ${NOTICE_SPINE_COLORS[notice.category]}`}
                              />

                              {/* Compact Date Column */}
                              <div className="hidden sm:flex flex-col items-center justify-center w-12 shrink-0 text-center">
                                <span className="font-heading text-base font-extrabold text-slate-800 leading-none">
                                  {dateParts.day}
                                </span>
                                <span className="text-[10px] font-semibold text-slate-500 mt-1 truncate max-w-full">
                                  {dateParts.month}
                                </span>
                              </div>

                              {/* Title, Metadata & Preview */}
                              <div className="flex-1 min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                  <span
                                    className={`px-2 py-0.5 rounded-full font-heading text-[10px] sm:text-[10.5px] font-bold ${NOTICE_BADGE_STYLES[notice.category]}`}
                                  >
                                    {tText(notice.catLabel, language)}
                                  </span>
                                  <span className="sm:hidden inline-flex items-center gap-1 text-[11px] text-slate-500">
                                    <Calendar className="w-3 h-3" />
                                    <span>{tText(notice.date, language)}</span>
                                  </span>
                                  <span className="hidden sm:inline font-english-secondary text-[10.5px] text-slate-400">
                                    {notice.memoNo}
                                  </span>
                                </div>
                                <h4 className="font-heading font-bold text-slate-900 group-hover:text-emerald-brand-800 text-xs sm:text-[14.5px] leading-snug line-clamp-1 transition-colors">
                                  {tText(notice.title, language)}
                                </h4>
                              </div>

                              {/* Tactile Circular Download Icon */}
                              <span className="shrink-0 w-9 h-9 rounded-full bg-slate-100 group-hover:bg-emerald-brand-800 text-slate-600 group-hover:text-white flex items-center justify-center transition-all duration-200">
                                <FileDown className="w-4 h-4" />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>

                {/* Bottom Status & Full Notice Board CTA Footer */}
                <div className="bg-slate-50/90 border-t border-slate-200/70 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5">
                  <span className="inline-flex items-center gap-2 text-xs text-slate-600">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span>
                      {isBn
                        ? `মোট ${formatNum(filteredNotices.length)}টি নোটিশের মধ্যে সর্বশেষ ${formatNum(Math.min(5, filteredNotices.length))}টি প্রদর্শিত`
                        : `Showing latest ${formatNum(Math.min(5, filteredNotices.length))} of ${formatNum(filteredNotices.length)} notices`}
                    </span>
                  </span>

                  <Link
                    href="/notices"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs sm:text-sm shadow-xs hover:-translate-y-0.5 transition-all duration-200 group"
                  >
                    <span>
                      {isBn ? "সকল নোটিশ বোর্ড দেখুন" : "View Full Notice Board"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-brand-300 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
