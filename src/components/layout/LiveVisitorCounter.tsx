"use client";

import { useEffect, useState } from "react";
import { useSiteUI } from "@/context/SiteUIContext";
import { UI_LABELS, tText } from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";

interface VisitorCounts {
  today: number;
  total: number;
}

const SESSION_KEY = "macs_visitor_counted_session";

export function LiveVisitorCounter() {
  const { language } = useSiteUI();
  const [counts, setCounts] = useState<VisitorCounts>({
    today: 39,
    total: 7883,
  });

  useEffect(() => {
    let active = true;

    async function syncVisitorCount() {
      let alreadyCounted = false;
      try {
        alreadyCounted = Boolean(sessionStorage.getItem(SESSION_KEY));
      } catch {
        alreadyCounted = false;
      }

      try {
        const res = await fetch("/api/visitors", {
          method: alreadyCounted ? "GET" : "POST",
          cache: "no-store",
        });

        if (!res.ok) return;
        const data = (await res.json()) as Partial<VisitorCounts>;

        if (!alreadyCounted) {
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // Ignore storage restrictions
          }
        }

        if (
          active &&
          typeof data.today === "number" &&
          typeof data.total === "number"
        ) {
          setCounts({ today: data.today, total: data.total });
        }
      } catch {
        // Keep fallback counts if offline
      }
    }

    syncVisitorCount();
    return () => {
      active = false;
    };
  }, []);

  const formatNum = (num: number) => {
    const formatted = num.toLocaleString("en-US");
    return language === "bn" ? toBengaliDigits(formatted) : formatted;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span
          className={`text-xs text-slate-400 flex items-center gap-2 ${
            language === "en" ? "font-english" : ""
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          {tText(UI_LABELS.footer.todayVisitor, language)}
        </span>
        <span className="font-english font-extrabold text-lg text-white tabular-nums">
          {formatNum(counts.today)}
        </span>
      </div>
      <div className="border-t border-slate-800 pt-2.5 flex items-center justify-between">
        <span
          className={`text-xs text-slate-400 ${
            language === "en" ? "font-english" : ""
          }`}
        >
          {tText(UI_LABELS.footer.totalVisitor, language)}
        </span>
        <span className="font-english font-extrabold text-lg text-amber-brand-400 tabular-nums">
          {formatNum(counts.total)}
        </span>
      </div>
    </div>
  );
}
