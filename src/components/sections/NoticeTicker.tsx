"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useSiteUI } from "@/context/SiteUIContext";
import { NOTICES_DATA, UI_LABELS, tText } from "@/data/siteData";
import type { NoticeItem } from "@/types";

const NOTICE_CATEGORY_TONES: Record<NoticeItem["category"], string> = {
  important: "bg-amber-brand-500/20 text-amber-brand-300",
  exam: "bg-blue-500/20 text-blue-300",
  holiday: "bg-rose-500/20 text-rose-300",
  others: "bg-emerald-500/20 text-emerald-300",
};

interface NoticeTickerProps {
  notices?: NoticeItem[];
}

export function NoticeTicker({ notices = NOTICES_DATA }: NoticeTickerProps) {
  const { openInfoModal, language } = useSiteUI();
  const isBn = language === "bn";

  // Ensure a smooth continuous loop even when only 1–3 notices are published
  const repeatFactor =
    notices.length > 0 && notices.length < 4
      ? Math.ceil(4 / notices.length)
      : 1;
  const baseNotices: NoticeItem[] = [];
  for (let i = 0; i < repeatFactor; i += 1) {
    baseNotices.push(...notices);
  }
  const loopNotices = [...baseNotices, ...baseNotices];
  const animationDurationSec = Math.max(30, baseNotices.length * 7);

  const handleNoticeClick = (notice: NoticeItem) => {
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
    <div className="bg-emerald-brand-950 text-white border-b border-emerald-brand-800/70">
      <Container className="py-1 sm:py-2 flex items-center gap-2 sm:gap-3 overflow-hidden">
        <Link
          href="/notices"
          className="bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 px-2 sm:px-3 py-0.5 sm:py-1 rounded-md sm:rounded-lg font-heading font-bold text-[10.5px] sm:text-xs inline-flex items-center gap-1 sm:gap-1.5 shrink-0 transition-colors"
        >
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-950 animate-ping" />
          <span>{tText(UI_LABELS.nav.latestUpdate, language)}</span>
        </Link>

        <div className="overflow-hidden flex-1 relative">
          {loopNotices.length === 0 ? (
            <Link
              href="/notices"
              className="inline-flex items-center gap-2 text-[11px] sm:text-sm font-medium text-emerald-100 hover:text-amber-brand-300 transition-colors"
            >
              <span>
                {isBn
                  ? "সর্বশেষ প্রাতিষ্ঠানিক বিজ্ঞপ্তি দেখতে নোটিশ বোর্ডে যান।"
                  : "Visit the Notice Board for the latest institutional announcements."}
              </span>
            </Link>
          ) : (
            <div
              style={{ animationDuration: `${animationDurationSec}s` }}
              className="flex w-max items-center gap-5 sm:gap-8 text-[11px] sm:text-sm font-medium text-emerald-100 animate-marquee hover:[animation-play-state:paused]"
            >
              {loopNotices.map((notice, idx) => (
                <div
                  key={`${notice.id}-${idx}`}
                  className="inline-flex items-center gap-5 sm:gap-8 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => handleNoticeClick(notice)}
                    className="inline-flex items-center gap-1.5 sm:gap-2 hover:text-amber-brand-300 transition-colors cursor-pointer"
                  >
                    <span
                      className={`px-1.5 sm:px-2 py-0.5 rounded font-heading text-[10px] sm:text-xs font-bold ${NOTICE_CATEGORY_TONES[notice.category]}`}
                    >
                      {tText(notice.date, language)}
                    </span>
                    {notice.isUrgent && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 font-heading text-[10px] font-bold">
                        {isBn ? "জরুরি" : "Urgent"}
                      </span>
                    )}
                    <span>{tText(notice.title, language)}</span>
                  </button>
                  <span className="text-emerald-700" aria-hidden="true">
                    •
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
