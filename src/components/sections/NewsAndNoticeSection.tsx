"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CalendarHeart,
  ChevronRight,
  FileDown,
  Megaphone,
  Search,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TabList, type TabOption } from "@/components/ui/TabList";
import { useSiteUI } from "@/context/SiteUIContext";
import { NEWS_EVENTS, NOTICES_DATA, UI_LABELS, tText } from "@/data/siteData";
import type { NoticeCategory, NoticeItem } from "@/types";

const NOTICE_BADGE_COLORS: Record<NoticeItem["category"], string> = {
  important: "bg-amber-brand-100 text-amber-brand-800",
  exam: "bg-blue-100 text-blue-800",
  holiday: "bg-rose-100 text-rose-800",
  others: "bg-emerald-brand-100 text-emerald-brand-800",
};

const EVENT_TAG_COLORS = {
  amber: "text-amber-brand-700 bg-amber-brand-50",
  emerald: "text-emerald-brand-800 bg-emerald-brand-50",
  blue: "text-blue-700 bg-blue-50",
} as const;

const EVENT_DATE_BOX_COLORS = {
  amber: "bg-amber-brand-500 text-slate-950",
  emerald: "bg-emerald-brand-800 text-white",
  slate: "bg-slate-800 text-white",
} as const;

const EVENT_MONTH_TEXT_COLORS = {
  amber: "text-slate-950",
  emerald: "text-amber-brand-300",
  slate: "text-emerald-300",
} as const;

export function NewsAndNoticeSection() {
  const { openInfoModal, language, registerNavSection } = useSiteUI();
  const [activeCategory, setActiveCategory] = useState<NoticeCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const noticeTabs: TabOption<NoticeCategory>[] = useMemo(
    () => [
      { key: "all", label: tText(UI_LABELS.newsNotice.allTab, language) },
      {
        key: "important",
        label: tText(UI_LABELS.newsNotice.importantTab, language),
        isEnglish: language === "en",
      },
      {
        key: "holiday",
        label: tText(UI_LABELS.newsNotice.holidayTab, language),
        isEnglish: language === "en",
      },
      {
        key: "exam",
        label: tText(UI_LABELS.newsNotice.examTab, language),
        isEnglish: language === "en",
      },
      {
        key: "others",
        label: tText(UI_LABELS.newsNotice.othersTab, language),
        isEnglish: language === "en",
      },
    ],
    [language],
  );

  const filteredNotices = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return NOTICES_DATA.filter((item) => {
      const matchCat =
        activeCategory === "all" || item.category === activeCategory;
      const title = tText(item.title, language).toLowerCase();
      const summary = tText(item.summary, language).toLowerCase();
      const matchQuery =
        !normalized || title.includes(normalized) || summary.includes(normalized);
      return matchCat && matchQuery;
    });
  }, [activeCategory, searchQuery, language]);

  return (
    <section
      ref={(el) => registerNavSection("news-notice", "notices", el)}
      id="news-notice-section"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 lg:py-16"
    >
      <div
        id="notice-section"
        className="scroll-mt-[114px] sm:scroll-mt-[110px]"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
            {/* Left (5 Cols): News & Events */}
            <ScrollReveal variant="left" className="lg:col-span-5">
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-3.5 sm:p-6 space-y-3.5 sm:space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-amber-brand-100 text-amber-brand-800 flex items-center justify-center">
                      <CalendarHeart className="w-4 h-4" />
                    </span>
                    <h2 className="font-heading text-lg sm:text-2xl font-bold text-slate-900">
                      {tText(UI_LABELS.newsNotice.eventsHeading, language)}
                    </h2>
                  </div>
                </div>

                <div className="space-y-2.5 sm:space-y-3.5">
                  {NEWS_EVENTS.map((evt) => (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() =>
                        openInfoModal({
                          title: tText(evt.modalTitle, language),
                          description: tText(evt.modalBody, language),
                        })
                      }
                      className="w-full text-left cursor-pointer group bg-slate-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-slate-200/80 hover:border-emerald-brand-400 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3 sm:gap-4"
                    >
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center shrink-0 ${
                          language === "en" ? "font-english" : "font-heading"
                        } ${EVENT_DATE_BOX_COLORS[evt.dateBoxTone]}`}
                      >
                        <span className="text-base font-extrabold leading-none">
                          {tText(evt.day, language)}
                        </span>
                        <span
                          className={`text-[11px] font-bold uppercase mt-0.5 ${EVENT_MONTH_TEXT_COLORS[evt.dateBoxTone]}`}
                        >
                          {tText(evt.monthYear, language)}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded ${EVENT_TAG_COLORS[evt.tagTone]}`}
                        >
                          {tText(evt.tag, language)}
                        </span>
                        <h3
                          className={`font-bold text-slate-900 group-hover:text-emerald-brand-800 text-base mt-1 transition-colors ${
                            language === "en" ? "font-english" : "font-heading"
                          }`}
                        >
                          {tText(evt.title, language)}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {tText(evt.subtitle, language)}
                        </p>
                      </div>

                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-brand-700 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Right (7 Cols): Live Tabbed Notice Board */}
            <ScrollReveal variant="right" delay={75} className="lg:col-span-7">
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-3.5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 pb-3 sm:pb-4 border-b border-slate-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-emerald-brand-100 text-emerald-brand-800 flex items-center justify-center">
                      <Megaphone className="w-4 h-4" />
                    </span>
                    <h2 className="font-heading text-lg sm:text-2xl font-bold text-slate-900">
                      {tText(UI_LABELS.newsNotice.noticeHeading, language)}
                    </h2>
                  </div>

                  <div className="relative w-full sm:w-52">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={tText(
                        UI_LABELS.newsNotice.searchPlaceholder,
                        language,
                      )}
                      className="w-full pl-9 pr-3 py-1.5 sm:py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-brand-600 focus:bg-white transition"
                    />
                  </div>
                </div>

                {/* Filter Tabs */}
                <TabList
                  tabs={noticeTabs}
                  activeTab={activeCategory}
                  onChange={setActiveCategory}
                  className="my-3 sm:my-4"
                />

                {/* Notice List */}
                <div className="space-y-2.5 sm:space-y-3">
                  {filteredNotices.length === 0 ? (
                    <div className="text-center py-6 sm:py-8 text-sm text-slate-500 bg-slate-50 rounded-xl sm:rounded-2xl">
                      {tText(UI_LABELS.newsNotice.noNotices, language)}
                    </div>
                  ) : (
                    filteredNotices.slice(0, 5).map((notice) => (
                      <button
                        key={notice.id}
                        type="button"
                        onClick={() =>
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
                              fileSize: notice.fileSize,
                              fileName: `macs-notice-${notice.id}.txt`,
                              downloadUrl: notice.downloadUrl,
                            },
                          })
                        }
                        className="w-full text-left cursor-pointer group p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50/80 hover:bg-emerald-brand-50/70 border border-slate-200/70 hover:border-emerald-brand-300 hover:-translate-y-0.5 transition-all duration-200 flex items-start justify-between gap-3 sm:gap-4"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                                language === "en" ? "font-english" : ""
                              } ${NOTICE_BADGE_COLORS[notice.category]}`}
                            >
                              {tText(notice.catLabel, language)}
                            </span>
                            <span
                              className={`text-xs text-slate-500 inline-flex items-center gap-1 ${
                                language === "en" ? "font-english" : ""
                              }`}
                            >
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{tText(notice.date, language)}</span>
                            </span>
                          </div>
                          <h3 className="font-heading font-bold text-slate-900 group-hover:text-emerald-brand-800 text-sm sm:text-base leading-snug transition-colors">
                            {tText(notice.title, language)}
                          </h3>
                        </div>

                        <span className="shrink-0 w-9 h-9 rounded-xl bg-white border border-slate-200 group-hover:bg-emerald-brand-800 group-hover:text-white group-hover:border-emerald-brand-800 flex items-center justify-center text-slate-600 transition-colors">
                          <FileDown className="w-4 h-4" />
                        </span>
                      </button>
                    ))
                  )}
                </div>

                {/* View All Notices Page Link */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">
                    {language === "bn"
                      ? `সর্বশেষ নোটিশসমূহ প্রদর্শিত হচ্ছে`
                      : `Showing latest institutional notices`}
                  </span>
                  <Link
                    href="/notices"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-brand-50 hover:bg-emerald-brand-800 text-emerald-brand-800 hover:text-white border border-emerald-brand-200 hover:border-emerald-brand-800 font-heading font-bold text-xs sm:text-sm transition-all duration-200 group"
                  >
                    <span>
                      {language === "bn"
                        ? "সকল নোটিশ দেখুন"
                        : "View All Notices"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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
