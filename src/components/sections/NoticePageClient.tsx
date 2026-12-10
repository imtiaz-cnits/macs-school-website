"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Building2,
  Calendar,
  CalendarHeart,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FilePenLine,
  FileText,
  Home,
  LayoutGrid,
  Layers,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  PhoneCall,
  Pin,
  RotateCcw,
  Search,
  Sparkles,
  TableProperties,
  Users,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TabList, type TabOption } from "@/components/ui/TabList";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { ModernDatePicker } from "@/components/ui/ModernDatePicker";
import { ResponsiveTable, type TableColumn } from "@/components/ui/ResponsiveTable";
import { NoticeHeroSceneBg } from "./NoticeHeroSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  NEWS_EVENTS,
  NOTICES_DATA,
  SITE_INFO,
  UI_LABELS,
  tText,
} from "@/data/siteData";
import { triggerResourceDownload } from "@/lib/api";
import { getAcademicSession, toBengaliDigits } from "@/lib/dateUtils";
import type {
  NewsEventItem,
  NoticeCategory,
  NoticeItem,
  SelectOption,
} from "@/types";

type SortMode = "newest" | "oldest" | "urgent";
type ViewMode = "cards" | "table";

const INITIAL_NOTICE_LIMIT = 15;

const NOTICE_BADGE_COLORS: Record<NoticeItem["category"], string> = {
  important: "bg-amber-brand-100 text-amber-brand-800 border-amber-brand-200",
  exam: "bg-blue-100 text-blue-800 border-blue-200",
  holiday: "bg-rose-100 text-rose-800 border-rose-200",
  others: "bg-emerald-brand-100 text-emerald-brand-800 border-emerald-brand-200",
};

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

interface NoticePageClientProps {
  notices?: NoticeItem[];
  events?: NewsEventItem[];
}

export function NoticePageClient({
  notices = NOTICES_DATA,
  events = NEWS_EVENTS,
}: NoticePageClientProps) {
  const { language, openInfoModal, openAdmissionModal } = useSiteUI();
  const isBn = language === "bn";
  const session = getAcademicSession();
  const noticeArchiveRef = useRef<HTMLElement>(null);

  const [activeCategory, setActiveCategory] = useState<NoticeCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("newest");
  const [fromDate, setFromDate] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [showAllNotices, setShowAllNotices] = useState(false);
  const [downloadedId, setDownloadedId] = useState<number | null>(null);

  const fmtNum = (n: number) => (isBn ? toBengaliDigits(n) : String(n));

  // Category Counts computed dynamically from notices
  const categoryCounts = useMemo(() => {
    return {
      all: notices.length,
      important: notices.filter((n) => n.category === "important").length,
      exam: notices.filter((n) => n.category === "exam").length,
      holiday: notices.filter((n) => n.category === "holiday").length,
      others: notices.filter((n) => n.category === "others").length,
    };
  }, [notices]);

  const heroFilterCards: Array<{
    key: NoticeCategory;
    count: number;
    label: string;
    iconTone: string;
    icon: "all" | "important" | "exam" | "holiday" | "others";
  }> = useMemo(
    () => [
      {
        key: "all",
        count: categoryCounts.all,
        label: isBn ? "সব নোটিশ" : "All Notices",
        iconTone: "bg-amber-brand-500/20 border-amber-brand-400/35 text-amber-brand-300",
        icon: "all",
      },
      {
        key: "important",
        count: categoryCounts.important,
        label: tText(UI_LABELS.newsNotice.importantTab, language),
        iconTone: "bg-rose-500/20 border-rose-400/35 text-rose-200",
        icon: "important",
      },
      {
        key: "exam",
        count: categoryCounts.exam,
        label: tText(UI_LABELS.newsNotice.examTab, language),
        iconTone: "bg-sky-500/20 border-sky-400/35 text-sky-200",
        icon: "exam",
      },
      {
        key: "holiday",
        count: categoryCounts.holiday,
        label: tText(UI_LABELS.newsNotice.holidayTab, language),
        iconTone: "bg-pink-500/20 border-pink-400/35 text-pink-200",
        icon: "holiday",
      },
      {
        key: "others",
        count: categoryCounts.others,
        label: tText(UI_LABELS.newsNotice.othersTab, language),
        iconTone: "bg-emerald-400/20 border-emerald-300/35 text-emerald-200",
        icon: "others",
      },
    ],
    [categoryCounts, isBn, language],
  );

  const pinnedNotice = useMemo(
    () => notices.find((n) => n.isPinned) ?? notices[0],
    [notices],
  );

  const noticeTabs: TabOption<NoticeCategory>[] = useMemo(
    () => [
      {
        key: "all",
        label: `${tText(UI_LABELS.newsNotice.allTab, language)} (${fmtNum(categoryCounts.all)})`,
      },
      {
        key: "important",
        label: `${tText(UI_LABELS.newsNotice.importantTab, language)} (${fmtNum(categoryCounts.important)})`,
        isEnglish: !isBn,
      },
      {
        key: "exam",
        label: `${tText(UI_LABELS.newsNotice.examTab, language)} (${fmtNum(categoryCounts.exam)})`,
        isEnglish: !isBn,
      },
      {
        key: "holiday",
        label: `${tText(UI_LABELS.newsNotice.holidayTab, language)} (${fmtNum(categoryCounts.holiday)})`,
        isEnglish: !isBn,
      },
      {
        key: "others",
        label: `${tText(UI_LABELS.newsNotice.othersTab, language)} (${fmtNum(categoryCounts.others)})`,
        isEnglish: !isBn,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [language, isBn, categoryCounts],
  );

  const sortOptions: SelectOption[] = useMemo(
    () => [
      {
        value: "newest",
        label: isBn ? "সর্বশেষ আগে" : "Newest First",
      },
      {
        value: "oldest",
        label: isBn ? "পুরাতন আগে" : "Oldest First",
      },
      {
        value: "urgent",
        label: isBn ? "শুধু জরুরি বিজ্ঞপ্তি" : "Urgent Notices Only",
      },
    ],
    [isBn],
  );

  const filteredNotices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = notices.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (sortMode === "urgent" && !item.isUrgent) {
        return false;
      }
      if (fromDate && item.isoDate < fromDate) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        tText(item.title, language),
        tText(item.summary, language),
        tText(item.issuedBy, language),
        tText(item.targetAudience, language),
        item.memoNo,
        tText(item.date, language),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortMode === "oldest") return a.isoDate.localeCompare(b.isoDate);
      return b.isoDate.localeCompare(a.isoDate);
    });
  }, [notices, activeCategory, searchQuery, sortMode, fromDate, language]);

  const visibleNotices = useMemo(
    () =>
      showAllNotices
        ? filteredNotices
        : filteredNotices.slice(0, INITIAL_NOTICE_LIMIT),
    [filteredNotices, showAllNotices],
  );

  const remainingCount = Math.max(
    0,
    filteredNotices.length - INITIAL_NOTICE_LIMIT,
  );

  const hasActiveFilters =
    activeCategory !== "all" ||
    searchQuery.trim().length > 0 ||
    sortMode !== "newest" ||
    fromDate.length > 0;

  const handleCategoryChange = (cat: NoticeCategory) => {
    setActiveCategory(cat);
    setShowAllNotices(false);
  };

  const handleHeroCardClick = (cat: NoticeCategory) => {
    setActiveCategory(cat);
    setSortMode("newest");
    setFromDate("");
    setSearchQuery("");
    setShowAllNotices(false);
    noticeArchiveRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setSortMode("newest");
    setFromDate("");
    setShowAllNotices(false);
  };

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

  const handleDirectDownload = (notice: NoticeItem) => {
    triggerResourceDownload({
      fileName:
        notice.attachmentName ??
        (notice.downloadUrl
          ? `macs-notice-${notice.id}.pdf`
          : `macs-notice-${notice.id}.txt`),
      title: tText(notice.title, language),
      categoryLabel: tText(notice.catLabel, language),
      date: tText(notice.date, language),
      downloadUrl: notice.downloadUrl,
    });
    setDownloadedId(notice.id);
    setTimeout(() => {
      setDownloadedId((prev) => (prev === notice.id ? null : prev));
    }, 2400);
  };

  const tableColumns: TableColumn<NoticeItem>[] = useMemo(
    () => [
      {
        key: "serial",
        header: isBn ? "ক্রম" : "#",
        align: "center",
        cellClassName: "font-bold text-slate-500 w-12",
        render: (_, index) => fmtNum(index + 1),
      },
      {
        key: "memoDate",
        header: isBn ? "তারিখ ও স্মারক" : "Date & Memo",
        cellClassName: "whitespace-nowrap",
        render: (row) => (
          <div className="space-y-0.5">
            <p className="font-semibold text-slate-800 text-xs sm:text-sm inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-emerald-brand-600 shrink-0" />
              <span>{tText(row.date, language)}</span>
            </p>
            <p className="font-english text-[11px] text-slate-500">{row.memoNo}</p>
          </div>
        ),
      },
      {
        key: "title",
        header: isBn ? "নোটিশের শিরোনাম ও বিভাগ" : "Notice Title & Category",
        render: (row) => (
          <div className="space-y-1 max-w-md">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                  NOTICE_BADGE_COLORS[row.category]
                }`}
              >
                {tText(row.catLabel, language)}
              </span>
              {row.isUrgent && (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                  {isBn ? "জরুরি" : "Urgent"}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => openNoticeDetail(row)}
              className="text-left font-heading font-bold text-slate-900 hover:text-emerald-brand-800 transition-colors cursor-pointer leading-snug"
            >
              {tText(row.title, language)}
            </button>
          </div>
        ),
      },
      {
        key: "audience",
        header: isBn ? "সংশ্লিষ্ট" : "Audience",
        cellClassName: "text-xs text-slate-600",
        render: (row) => (
          <div className="space-y-0.5">
            <p className="font-semibold text-slate-700">
              {tText(row.targetAudience, language)}
            </p>
            <p className="text-[11px] text-slate-500">
              {tText(row.issuedBy, language)}
            </p>
          </div>
        ),
      },
      {
        key: "actions",
        header: isBn ? "কার্যক্রম" : "Actions",
        align: "right",
        cellClassName: "whitespace-nowrap",
        render: (row) => (
          <div className="inline-flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => openNoticeDetail(row)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-brand-50 hover:bg-emerald-brand-800 text-emerald-brand-800 hover:text-white border border-emerald-brand-200 hover:border-emerald-brand-800 text-xs font-bold transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{isBn ? "বিস্তারিত" : "View"}</span>
            </button>
            <button
              type="button"
              onClick={() => handleDirectDownload(row)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-brand-500 text-slate-800 hover:text-slate-950 text-xs font-bold transition-colors cursor-pointer"
              title={isBn ? "পিডিএফ ডাউনলোড" : "Download PDF"}
            >
              {downloadedId === row.id ? (
                <Check className="w-3.5 h-3.5 text-emerald-brand-700" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span className="font-english text-[11px]">
                {row.fileSize || (row.downloadUrl ? "PDF" : isBn ? "বিবরণ" : "Text")}
              </span>
            </button>
          </div>
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isBn, language, downloadedId],
  );

  return (
    <main className="min-h-screen bg-slate-50">
      {/* 1. ANIMATED NOTICE-THEMED HERO HEADER WITH 5 CLICKABLE CATEGORY FILTER CARDS */}
      <section className="relative overflow-hidden bg-emerald-brand-950 text-white border-b border-emerald-brand-800">
        {/* Unique Notice & Announcement Animated Background Scene */}
        <NoticeHeroSceneBg />

        <Container className="relative z-10 py-6 sm:py-10 lg:py-12 space-y-5 sm:space-y-7">
          {/* Breadcrumb */}
          <nav
            aria-label={isBn ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-emerald-200"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-amber-brand-300 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{tText(UI_LABELS.nav.home, language)}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-400/70" />
            <span className="text-amber-brand-300 font-bold">
              {isBn ? "নোটিশ বোর্ড" : "Notice Board"}
            </span>
          </nav>

          {/* Hero Title + Quick CTAs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-[11px] sm:text-xs font-semibold text-amber-brand-300">
                <BellRing className="w-3.5 h-3.5" />
                <span>
                  {isBn
                    ? "অফিশিয়াল বিজ্ঞপ্তি ও সার্কুলার পোর্টাল"
                    : "Official Notices & Circulars Portal"}
                </span>
                <span className="text-emerald-300/70">•</span>
                <span className="font-english text-emerald-100">
                  {SITE_INFO.instituteCode}
                </span>
              </div>

              <h1 className="font-heading text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
                {isBn
                  ? "নোটিশ বোর্ড ও প্রাতিষ্ঠানিক বিজ্ঞপ্তি"
                  : "Notice Board & Official Circulars"}
              </h1>

              <p className="text-xs sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
                {isBn
                  ? `ম্যাকস স্কুল এন্ড কলেজ (${tText(SITE_INFO.location, language)})-এর ভর্তি (${session.bn}), পরীক্ষা, ফলাফল, ছুটি, অনুষ্ঠান ও প্রশাসনিক সকল সর্বশেষ বিজ্ঞপ্তি এখানে নিয়মিত প্রকাশ করা হয়।`
                  : `Stay informed with the latest official circulars, admission announcements (${session.en}), examination schedules, holidays, and institutional updates from MACS School & College.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={openAdmissionModal}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs sm:text-sm shadow-md shadow-amber-brand-500/20 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <FilePenLine className="w-4 h-4" />
                <span>{tText(UI_LABELS.nav.onlineForm, language)}</span>
              </button>
              <Link
                href="/#downloads-links-hub"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-heading font-bold text-xs sm:text-sm hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4 text-amber-brand-300" />
                <span>{isBn ? "ডাউনলোড কর্নার" : "Download Corner"}</span>
              </Link>
            </div>
          </div>

          {/* 5 Clickable Interactive Category Cards (Sync directly with Filter Tabs) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5 pt-1">
            {heroFilterCards.map((card) => {
              const isSelected = activeCategory === card.key;
              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => handleHeroCardClick(card.key)}
                  className={`text-left rounded-2xl border backdrop-blur-sm p-3 sm:p-4 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group ${
                    isSelected
                      ? "bg-white/20 border-amber-brand-400 ring-2 ring-amber-brand-400/50 shadow-lg"
                      : "bg-white/10 hover:bg-white/15 border-white/15 hover:border-amber-brand-300/60"
                  }`}
                >
                  <span
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${card.iconTone}`}
                  >
                    {card.icon === "all" && (
                      <Megaphone className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                    {card.icon === "important" && (
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                    {card.icon === "exam" && (
                      <FileCheck2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                    {card.icon === "holiday" && (
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                    {card.icon === "others" && (
                      <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-xl sm:text-2xl font-extrabold leading-none">
                      {fmtNum(card.count)}
                    </p>
                    <p className="text-[11px] sm:text-xs text-emerald-100/90 mt-1 truncate font-semibold">
                      {card.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 2. PINNED / URGENT NOTICE SPOTLIGHT CARD */}
      {pinnedNotice && (
        <section className="pt-6 sm:pt-10 pb-2">
          <Container>
            <ScrollReveal variant="up">
              <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-brand-50 via-white to-emerald-brand-50/50 border border-amber-brand-300/80 shadow-card p-4 sm:p-6 lg:p-7">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-brand-500 text-slate-950 font-heading font-bold text-[11px] sm:text-xs shadow-xs">
                        <Pin className="w-3.5 h-3.5" />
                        <span>
                          {isBn ? "পিন করা জরুরি বিজ্ঞপ্তি" : "Pinned Urgent Notice"}
                        </span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-english text-[11px] font-semibold">
                        {pinnedNotice.memoNo}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-600 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-emerald-brand-700" />
                        <span>{tText(pinnedNotice.date, language)}</span>
                      </span>
                    </div>

                    <h2 className="font-heading text-lg sm:text-2xl font-extrabold text-slate-900 leading-snug">
                      {tText(pinnedNotice.title, language)}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {tText(pinnedNotice.summary, language)}
                    </p>

                    {pinnedNotice.details.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {pinnedNotice.details.slice(0, 2).map((point, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 rounded-xl bg-white/90 border border-emerald-brand-100 px-3 py-2 text-xs text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-brand-700 shrink-0 mt-0.5" />
                            <span>{tText(point, language)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Action Box */}
                  <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/80 p-4 space-y-3 shadow-xs">
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                        <span className="text-slate-500">
                          {isBn ? "প্রকাশক" : "Issued By"}
                        </span>
                        <span className="font-semibold text-slate-800 text-right">
                          {tText(pinnedNotice.issuedBy, language)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                        <span className="text-slate-500">
                          {isBn ? "সংশ্লিষ্ট" : "Audience"}
                        </span>
                        <span className="font-semibold text-emerald-brand-800 text-right">
                          {tText(pinnedNotice.targetAudience, language)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">
                          {isBn ? "সংযুক্ত ফাইল" : "Attachment"}
                        </span>
                        <span className="font-english font-bold text-slate-700">
                          {pinnedNotice.fileSize
                            ? `PDF • ${pinnedNotice.fileSize}`
                            : pinnedNotice.downloadUrl
                              ? "PDF"
                              : isBn
                                ? "সংযুক্তি নেই"
                                : "No PDF"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => openNoticeDetail(pinnedNotice)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{isBn ? "বিস্তারিত পড়ুন" : "Read More"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDirectDownload(pinnedNotice)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-emerald-brand-700 text-emerald-brand-800 hover:bg-emerald-brand-50 font-heading font-bold text-xs transition-colors cursor-pointer"
                      >
                        {downloadedId === pinnedNotice.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-brand-700" />
                            <span>{isBn ? "হয়েছে" : "Saved"}</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            <span>{isBn ? "পিডিএফ" : "Download"}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </Container>
        </section>
      )}

      {/* 3. SMART FILTER BAR & DYNAMIC NOTICE FEED (ARCHIVE TABLE + CARD GRID, 15 INITIAL + ALL NOTICE BUTTON) */}
      <section
        ref={noticeArchiveRef}
        id="notice-archive-section"
        className="scroll-mt-[114px] sm:scroll-mt-[110px] py-6 sm:py-10"
      >
        <Container className="space-y-5 sm:space-y-6">
          {/* Smart Filter Control Card */}
          <ScrollReveal variant="up">
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-3.5 sm:p-5 space-y-4">
              {/* Top Row: Category Tabs + View Mode Toggle */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
                <TabList
                  tabs={noticeTabs}
                  activeTab={activeCategory}
                  onChange={handleCategoryChange}
                />

                <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
                  <span className="text-xs font-semibold text-slate-500">
                    {isBn
                      ? `প্রদর্শিত: ${fmtNum(visibleNotices.length)} / ${fmtNum(filteredNotices.length)}টি`
                      : `Showing ${visibleNotices.length} of ${filteredNotices.length}`}
                  </span>

                  <div
                    role="group"
                    aria-label={isBn ? "ভিউ মোড পরিবর্তন" : "Switch view mode"}
                    className="inline-flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200/80"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("table")}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                        viewMode === "table"
                          ? "bg-emerald-brand-800 text-white shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <TableProperties className="w-3.5 h-3.5" />
                      <span>{isBn ? "আর্কাইভ টেবিল" : "Table"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("cards")}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                        viewMode === "cards"
                          ? "bg-emerald-brand-800 text-white shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>{isBn ? "কার্ড ভিউ" : "Cards"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Search + Custom SearchableSelect + Custom ModernDatePicker (Root Portaled!) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
                {/* Search Input */}
                <div className="sm:col-span-2 lg:col-span-5">
                  <label
                    htmlFor="notice-page-search"
                    className="block text-xs font-bold text-slate-600 mb-1.5"
                  >
                    {isBn ? "নোটিশ অনুসন্ধান" : "Search Notices"}
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="notice-page-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowAllNotices(false);
                      }}
                      placeholder={
                        isBn
                          ? "শিরোনাম, স্মারক নং বা বিষয় লিখুন..."
                          : "Search by title, memo no, or keyword..."
                      }
                      className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-brand-600 focus:bg-white transition"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          setShowAllNotices(false);
                        }}
                        aria-label={isBn ? "মুছুন" : "Clear search"}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Custom Sort Dropdown (Portaled to document.body at z-[80]) */}
                <div className="lg:col-span-3">
                  <SearchableSelect
                    id="notice-sort-select"
                    label={isBn ? "সাজান / ফিল্টার" : "Sort / Priority"}
                    options={sortOptions}
                    value={sortMode}
                    onChange={(val) => {
                      setSortMode(val as SortMode);
                      setShowAllNotices(false);
                    }}
                  />
                </div>

                {/* Custom Modern Calendar Date Filter (Portaled to document.body at z-[80]) */}
                <div className="lg:col-span-3">
                  <ModernDatePicker
                    id="notice-from-date"
                    label={isBn ? "তারিখ থেকে (ঐচ্ছিক)" : "From Date (Optional)"}
                    value={fromDate}
                    onChange={(val) => {
                      setFromDate(val);
                      setShowAllNotices(false);
                    }}
                    minYear={2020}
                    maxYear={2028}
                    placeholder={isBn ? "যেকোনো তারিখ" : "Any publish date"}
                    todayLabel={isBn ? "আজকের তারিখ" : "Today"}
                    closeLabel={isBn ? "বন্ধ করুন" : "Close"}
                  />
                </div>

                {/* Reset Button */}
                <div className="lg:col-span-1">
                  <button
                    type="button"
                    onClick={resetFilters}
                    disabled={!hasActiveFilters}
                    title={isBn ? "সব ফিল্টার রিসেট করুন" : "Reset all filters"}
                    className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-heading font-bold transition-all ${
                      hasActiveFilters
                        ? "bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700 cursor-pointer"
                        : "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span className="lg:hidden">
                      {isBn ? "রিসেট" : "Reset"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Notice Results Feed */}
          {filteredNotices.length === 0 ? (
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-8 sm:p-12 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-800">
                {tText(UI_LABELS.newsNotice.noNotices, language)}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                {isBn
                  ? "আপনার নির্বাচিত ক্যাটাগরি, তারিখ বা অনুসন্ধানের সাথে মিলে এমন কোনো নোটিশ পাওয়া যায়নি।"
                  : "No notices matched your selected category, date filter, or search keywords."}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isBn ? "সব নোটিশ দেখুন" : "Show All Notices"}</span>
              </button>
            </div>
          ) : viewMode === "table" ? (
            <ScrollReveal variant="up">
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-3.5 sm:p-6 space-y-5">
                <ResponsiveTable
                  columns={tableColumns}
                  data={visibleNotices}
                  keyExtractor={(row) => String(row.id)}
                  desktopBreakpoint="md"
                  headerVariant="emerald"
                  emptyText={tText(UI_LABELS.newsNotice.noNotices, language)}
                  renderMobileCard={(row, index) => (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5 shadow-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-500">
                            #{fmtNum(index + 1)}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                              NOTICE_BADGE_COLORS[row.category]
                            }`}
                          >
                            {tText(row.catLabel, language)}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500 font-medium">
                          {tText(row.date, language)}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-sm text-slate-900 leading-snug">
                        {tText(row.title, language)}
                      </h3>
                      <p className="font-english text-[11px] text-slate-500">
                        {row.memoNo} • {tText(row.targetAudience, language)}
                      </p>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => openNoticeDetail(row)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-brand-800 text-white font-heading font-bold text-xs cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{isBn ? "বিস্তারিত" : "View"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDirectDownload(row)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-brand-500 text-slate-950 font-heading font-bold text-xs cursor-pointer"
                        >
                          {downloadedId === row.id ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {row.fileSize || (row.downloadUrl ? "PDF" : isBn ? "ডাউনলোড" : "Save")}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                />

                {/* Bottom "All Notices" Expand / Collapse Control when > 15 Notices */}
                {remainingCount > 0 && (
                  <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-slate-500">
                      {showAllNotices
                        ? isBn
                          ? `মোট ${fmtNum(filteredNotices.length)}টি নোটিশের সবগুলোই প্রদর্শিত হচ্ছে`
                          : `Showing all ${filteredNotices.length} notices`
                        : isBn
                          ? `প্রথম ${fmtNum(INITIAL_NOTICE_LIMIT)}টি নোটিশ প্রদর্শিত হচ্ছে — আরও ${fmtNum(remainingCount)}টি নোটিশ রয়েছে`
                          : `Showing first ${INITIAL_NOTICE_LIMIT} notices — ${remainingCount} more available`}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowAllNotices((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs sm:text-sm shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      {showAllNotices ? (
                        <>
                          <ChevronUp className="w-4 h-4 text-amber-brand-300" />
                          <span>
                            {isBn
                              ? `সংক্ষিপ্ত করুন (${fmtNum(INITIAL_NOTICE_LIMIT)}টি)`
                              : `Show Less (${INITIAL_NOTICE_LIMIT})`}
                          </span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4 text-amber-brand-300" />
                          <span>
                            {isBn
                              ? `সকল নোটিশ দেখুন (আরও ${fmtNum(remainingCount)}টি)`
                              : `All Notices (+${remainingCount} More)`}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </ScrollReveal>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {visibleNotices.map((notice, idx) => (
                  <ScrollReveal
                    key={notice.id}
                    variant="up"
                    delay={idx % 2 === 0 ? 0 : 75}
                  >
                    <article className="h-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 hover:border-emerald-brand-400 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        {/* Badges & Date Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${
                                language === "en" ? "font-english" : ""
                              } ${NOTICE_BADGE_COLORS[notice.category]}`}
                            >
                              {tText(notice.catLabel, language)}
                            </span>
                            {notice.isUrgent && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                                <span>{isBn ? "জরুরি" : "Urgent"}</span>
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                            <Calendar className="w-3.5 h-3.5 text-emerald-brand-600" />
                            <span>{tText(notice.date, language)}</span>
                          </span>
                        </div>

                        {/* Title & Summary */}
                        <div className="space-y-1.5">
                          <p className="font-english text-[11px] font-semibold text-slate-400">
                            {isBn ? "স্মারক:" : "Memo:"} {notice.memoNo}
                          </p>
                          <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 leading-snug">
                            <button
                              type="button"
                              onClick={() => openNoticeDetail(notice)}
                              className="text-left hover:text-emerald-brand-800 transition-colors cursor-pointer"
                            >
                              {tText(notice.title, language)}
                            </button>
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                            {tText(notice.summary, language)}
                          </p>
                        </div>

                        {/* Metadata Strip */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11.5px] bg-slate-50/90 rounded-xl p-2.5 border border-slate-100">
                          <div className="flex items-center gap-1.5 text-slate-600 min-w-0">
                            <Building2 className="w-3.5 h-3.5 text-emerald-brand-700 shrink-0" />
                            <span className="truncate">
                              {tText(notice.issuedBy, language)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-600 min-w-0">
                            <Users className="w-3.5 h-3.5 text-amber-brand-600 shrink-0" />
                            <span className="truncate">
                              {tText(notice.targetAudience, language)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Bottom Actions */}
                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-english font-semibold text-slate-500">
                          <FileText className="w-3.5 h-3.5 text-emerald-brand-700" />
                          <span>
                            {notice.fileSize
                              ? `PDF • ${notice.fileSize}`
                              : notice.downloadUrl
                                ? "PDF"
                                : isBn
                                  ? "সংযুক্তি নেই"
                                  : "Text Notice"}
                          </span>
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openNoticeDetail(notice)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-brand-50 hover:bg-emerald-brand-800 text-emerald-brand-800 hover:text-white border border-emerald-brand-200 hover:border-emerald-brand-800 font-heading font-bold text-xs transition-all cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>
                              {isBn ? "বিস্তারিত দেখুন" : "View Details"}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDirectDownload(notice)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs shadow-xs transition-colors cursor-pointer"
                          >
                            {downloadedId === notice.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>
                                  {isBn ? "ডাউনলোড হয়েছে" : "Saved"}
                                </span>
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                <span>{isBn ? "ডাউনলোড" : "Download"}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>

              {/* Bottom "All Notices" Expand / Collapse Control for Card View as well */}
              {remainingCount > 0 && (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAllNotices((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-sm shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    {showAllNotices ? (
                      <>
                        <ChevronUp className="w-4 h-4 text-amber-brand-300" />
                        <span>
                          {isBn
                            ? `সংক্ষিপ্ত করুন (${fmtNum(INITIAL_NOTICE_LIMIT)}টি)`
                            : `Show Less (${INITIAL_NOTICE_LIMIT})`}
                        </span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4 text-amber-brand-300" />
                        <span>
                          {isBn
                            ? `সকল নোটিশ দেখুন (আরও ${fmtNum(remainingCount)}টি)`
                            : `All Notices (+${remainingCount} More)`}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </Container>
      </section>

      {/* 4. INFORMATIVE 3-COLUMN BENTO: NOTICE DESK + RECENT EVENTS + INSTANT SERVICES */}
      <section className="py-7 sm:py-12 bg-white border-t border-slate-200/70">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* Bento 1: Office & Notice Help Desk */}
            <ScrollReveal variant="up" className="lg:col-span-4">
              <div className="h-full rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200/80 p-4 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-emerald-brand-100 text-emerald-brand-800 flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900">
                        {isBn ? "অফিস ও নোটিশ ডেস্ক" : "Office & Notice Desk"}
                      </h2>
                      <p className="text-[11px] text-slate-500">
                        {isBn
                          ? "সরাসরি তথ্য ও বিজ্ঞপ্তি যাচাইয়ের জন্য"
                          : "For official verification & inquiries"}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 pt-1">
                    <li className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-emerald-brand-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block text-slate-900">
                          {isBn ? "অফিস সময়সূচি" : "Office Hours"}
                        </span>
                        <span className="text-slate-600 text-xs">
                          {isBn
                            ? "শনি – বৃহস্পতিবার, সকাল ৯:০০ – বিকাল ৪:০০"
                            : "Sat – Thu, 9:00 AM – 4:00 PM"}
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <PhoneCall className="w-4 h-4 text-amber-brand-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block text-slate-900">
                          {isBn ? "হেল্পলাইন নম্বর" : "Helpline"}
                        </span>
                        <a
                          href={SITE_INFO.primaryPhoneHref}
                          className="text-emerald-brand-800 hover:underline font-semibold text-xs"
                        >
                          {tText(SITE_INFO.phones, language)}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-emerald-brand-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block text-slate-900">
                          {isBn ? "অফিশিয়াল ইমেইল" : "Official Email"}
                        </span>
                        <a
                          href={SITE_INFO.emailHref}
                          className="font-english text-emerald-brand-800 hover:underline font-semibold text-xs"
                        >
                          {SITE_INFO.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-xs">
                        {tText(SITE_INFO.location, language)}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl bg-emerald-brand-50 border border-emerald-brand-200/70 p-3 text-[11.5px] text-emerald-brand-900 leading-relaxed">
                  {isBn
                    ? "বিশেষ দ্রষ্টব্য: যেকোনো বিজ্ঞপ্তির মূল কপি ও সিল-স্বাক্ষরিত প্রতিলিপি প্রতিষ্ঠানের প্রধান কার্যালয়ের নোটিশ বোর্ড থেকে সংগ্রহ করা যাবে।"
                    : "Note: Signed hard copies of all official circulars are available at the institution's main notice board."}
                </div>
              </div>
            </ScrollReveal>

            {/* Bento 2: Campus News & Events Timeline */}
            <ScrollReveal variant="up" delay={75} className="lg:col-span-4">
              <div className="h-full rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200/80 p-4 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-amber-brand-100 text-amber-brand-800 flex items-center justify-center shrink-0">
                    <CalendarHeart className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900">
                      {tText(UI_LABELS.newsNotice.eventsHeading, language)}
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      {isBn
                        ? "সাম্প্রতিক প্রাতিষ্ঠানিক অনুষ্ঠান ও আয়োজন"
                        : "Recent institutional programs & events"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {events.length === 0 ? (
                    <div className="rounded-2xl bg-white border border-slate-200/80 p-4 text-center text-xs text-slate-500">
                      {isBn
                        ? "বর্তমানে কোনো প্রকাশিত ইভেন্ট নেই"
                        : "No published events right now"}
                    </div>
                  ) : (
                  events.map((evt) => (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() =>
                        openInfoModal({
                          title: tText(evt.modalTitle, language),
                          description: tText(evt.modalBody, language),
                        })
                      }
                      className="w-full text-left group bg-white rounded-2xl p-3 border border-slate-200/80 hover:border-emerald-brand-400 transition-all flex items-center gap-3 cursor-pointer"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center shrink-0 ${
                          language === "en" ? "font-english" : "font-heading"
                        } ${EVENT_DATE_BOX_COLORS[evt.dateBoxTone]}`}
                      >
                        <span className="text-sm font-extrabold leading-none">
                          {tText(evt.day, language)}
                        </span>
                        <span
                          className={`text-[9.5px] font-bold uppercase mt-0.5 ${EVENT_MONTH_TEXT_COLORS[evt.dateBoxTone]}`}
                        >
                          {tText(evt.monthYear, language)}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading font-bold text-sm text-slate-900 group-hover:text-emerald-brand-800 transition-colors truncate">
                          {tText(evt.title, language)}
                        </h3>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {tText(evt.subtitle, language)}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-brand-700 shrink-0" />
                    </button>
                  ))
                  )}
                </div>
              </div>
            </ScrollReveal>

            {/* Bento 3: Instant Portals & WhatsApp Notice Alert */}
            <ScrollReveal variant="up" delay={150} className="lg:col-span-4">
              <div className="h-full rounded-2xl sm:rounded-3xl bg-gradient-to-br from-emerald-brand-900 via-emerald-brand-800 to-emerald-brand-950 text-white p-4 sm:p-6 flex flex-col justify-between gap-4 shadow-soft">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-amber-brand-300 text-[11px] font-bold">
                    <BellRing className="w-3.5 h-3.5" />
                    <span>
                      {isBn ? "তাৎক্ষণিক সেবা ও আপডেট" : "Quick Links & Alerts"}
                    </span>
                  </span>
                  <h2 className="font-heading font-bold text-lg sm:text-xl leading-snug">
                    {isBn
                      ? "সবার আগে জরুরি নোটিশ ও ফলাফল আপডেট পান"
                      : "Get Instant Notice & Result Updates"}
                  </h2>
                  <p className="text-xs text-emerald-100/85 leading-relaxed">
                    {isBn
                      ? "প্রতিষ্ঠানের অফিশিয়াল হোয়াটসঅ্যাপ গ্রুপে যুক্ত থাকুন অথবা নিচের দ্রুত সেবাগুলো ব্যবহার করুন।"
                      : "Join our official school WhatsApp group or jump directly to results, downloads, and online admissions."}
                  </p>
                </div>

                <div className="space-y-2">
                  <a
                    href={SITE_INFO.whatsappGroupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-heading font-bold text-xs sm:text-sm transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      <span>
                        {isBn
                          ? "স্কুল হোয়াটসঅ্যাপ গ্রুপে যুক্ত হোন"
                          : "Join School WhatsApp Group"}
                      </span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <Link
                    href="/#result-search-section"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-heading font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <span>
                      {isBn ? "ডায়নামিক ফলাফল অনুসন্ধান" : "Dynamic Result Portal"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-amber-brand-300" />
                  </Link>

                  <Link
                    href="/#downloads-links-hub"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-heading font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <span>
                      {isBn ? "ডাউনলোড কর্নার (৯টি বিভাগ)" : "Download Corner (9 Categories)"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-amber-brand-300" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </main>
  );
}
