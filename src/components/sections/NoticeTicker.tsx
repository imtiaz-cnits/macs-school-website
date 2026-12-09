"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useSiteUI } from "@/context/SiteUIContext";
import { TICKER_ITEMS, UI_LABELS, tText } from "@/data/siteData";

const BADGE_TONES = {
  amber: "bg-amber-brand-500/20 text-amber-brand-300",
  emerald: "bg-emerald-500/20 text-emerald-300",
  blue: "bg-blue-500/20 text-blue-300",
} as const;

export function NoticeTicker() {
  const { openAdmissionModal, language } = useSiteUI();
  const loopItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="bg-emerald-brand-950 text-white border-b border-emerald-brand-800/70">
      <Container className="py-1 sm:py-2 flex items-center gap-2 sm:gap-3 overflow-hidden">
        <div className="bg-amber-brand-500 text-slate-950 px-2 sm:px-3 py-0.5 sm:py-1 rounded-md sm:rounded-lg font-heading font-bold text-[10.5px] sm:text-xs inline-flex items-center gap-1 sm:gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-950 animate-ping" />
          <span>{tText(UI_LABELS.nav.latestUpdate, language)}</span>
        </div>

        <div className="overflow-hidden flex-1 relative">
          <div className="flex w-max items-center gap-5 sm:gap-8 text-[11px] sm:text-sm font-medium text-emerald-100 animate-marquee hover:[animation-play-state:paused]">
            {loopItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="inline-flex items-center gap-5 sm:gap-8 shrink-0"
              >
                {item.actionType === "admission" ? (
                  <button
                    type="button"
                    onClick={openAdmissionModal}
                    className="inline-flex items-center gap-1.5 sm:gap-2 hover:text-amber-brand-300 transition-colors cursor-pointer"
                  >
                    <span
                      className={`px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold ${
                        language === "en" ? "font-english" : ""
                      } ${BADGE_TONES[item.badgeTone]}`}
                    >
                      {tText(item.date, language)}
                    </span>
                    <span>{tText(item.text, language)}</span>
                  </button>
                ) : (
                  <Link
                    href={item.href ? `/${item.href.replace(/^\/+/, "")}` : "/notices"}
                    className="inline-flex items-center gap-1.5 sm:gap-2 hover:text-amber-brand-300 transition-colors"
                  >
                    <span
                      className={`px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold ${
                        language === "en" ? "font-english" : ""
                      } ${BADGE_TONES[item.badgeTone]}`}
                    >
                      {tText(item.date, language)}
                    </span>
                    <span>{tText(item.text, language)}</span>
                  </Link>
                )}
                <span className="text-emerald-700" aria-hidden="true">
                  •
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
