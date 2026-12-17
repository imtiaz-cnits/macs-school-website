"use client";

import { useMemo, useState } from "react";
import {
  Award,
  Building2,
  CalendarDays,
  FileSpreadsheet,
  GraduationCap,
  Medal,
  Trophy,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TabList, type TabOption } from "@/components/ui/TabList";
import {
  ResponsiveTable,
  type TableColumn,
} from "@/components/ui/ResponsiveTable";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  BOARD_EXAM_STATS_DATA,
  SCHOOL_ACHIEVEMENTS_DATA,
  SCHOOL_AT_A_GLANCE_FACTS,
  UI_LABELS,
  tText,
} from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";
import type { BoardExamStatRow, BoardExamType, Language } from "@/types";

type ExamFilterTab = "ALL" | BoardExamType;

const FACT_CARD_TONES = {
  emerald: {
    box: "bg-emerald-brand-50/80 border-emerald-brand-200/80",
    icon: "bg-emerald-brand-800 text-amber-brand-300",
    value: "text-emerald-brand-950",
  },
  amber: {
    box: "bg-amber-brand-50/80 border-amber-brand-300/70",
    icon: "bg-amber-brand-500 text-slate-950",
    value: "text-amber-brand-900",
  },
  sky: {
    box: "bg-sky-50/80 border-sky-200/80",
    icon: "bg-sky-700 text-white",
    value: "text-slate-900",
  },
  slate: {
    box: "bg-slate-50 border-slate-200/90",
    icon: "bg-slate-800 text-amber-brand-300",
    value: "text-slate-900",
  },
} as const;

const EXAM_BADGE_TONES: Record<BoardExamType, string> = {
  SSC: "bg-emerald-brand-100 text-emerald-brand-900 border-emerald-brand-200",
  JSC: "bg-amber-brand-100 text-amber-brand-900 border-amber-brand-300/80",
  PECE: "bg-sky-100 text-sky-900 border-sky-200",
};

function fmtCellVal(value: number | null, isBn: boolean): string {
  if (value === null) return "-";
  return isBn ? toBengaliDigits(value) : String(value);
}

function fmtPassRate(rate: string, isBn: boolean): string {
  return isBn ? toBengaliDigits(rate) : rate;
}

function getBoardColumns(lang: Language): TableColumn<BoardExamStatRow>[] {
  const isBn = lang === "bn";
  return [
    {
      key: "sl",
      header: isBn ? "ক্রমিক" : "SL",
      align: "center",
      headerClassName: "w-12",
      cellClassName: "font-bold text-slate-500 tabular-nums",
      render: (_row, idx) => {
        const padded = String(idx + 1).padStart(2, "0");
        return isBn ? toBengaliDigits(padded) : padded;
      },
    },
    {
      key: "exam",
      header: isBn ? "পরীক্ষা" : "Exam",
      align: "left",
      sortValue: (row) => row.examLabel,
      render: (row) => (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-md border font-english font-extrabold text-[11px] ${EXAM_BADGE_TONES[row.exam]}`}
        >
          {row.examLabel}
        </span>
      ),
    },
    {
      key: "year",
      header: isBn ? "সন" : "Year",
      align: "center",
      cellClassName: "font-bold text-slate-900 tabular-nums",
      sortValue: (row) => Number(row.year),
      render: (row) => (isBn ? toBengaliDigits(row.year) : row.year),
    },
    {
      key: "students",
      header: isBn ? "শিক্ষার্থী" : "Students",
      align: "center",
      cellClassName: "font-bold text-slate-800 tabular-nums",
      sortValue: (row) => row.students,
      render: (row) => fmtCellVal(row.students, isBn),
    },
    {
      key: "passRate",
      header: isBn ? "উত্তীর্ণের হার" : "Pass Rate",
      align: "center",
      sortValue: (row) => parseFloat(row.passRate),
      render: (row) => (
        <span
          className={`inline-block px-2 py-0.5 rounded-full font-bold text-[11px] tabular-nums ${
            row.highlightPassRate
              ? "bg-emerald-brand-800 text-white"
              : "bg-emerald-brand-100 text-emerald-brand-900"
          }`}
        >
          {fmtPassRate(row.passRate, isBn)}
        </span>
      ),
    },
    {
      key: "scholarship",
      header: isBn ? "বৃত্তি" : "Scholarship",
      align: "center",
      render: (row) => {
        const text = tText(row.scholarship, lang);
        const isZero = text === "০" || text === "0";
        return (
          <span
            className={
              row.scholarshipHighlight
                ? "inline-block px-2 py-0.5 rounded-md bg-amber-brand-100 text-amber-brand-900 border border-amber-brand-300/70 font-bold text-[11px]"
                : isZero
                  ? "text-slate-400"
                  : "text-emerald-brand-800 font-semibold text-[11px]"
            }
          >
            {text}
          </span>
        );
      },
    },
    {
      key: "aPlus",
      header: "A+",
      align: "center",
      headerClassName: "bg-amber-brand-500 text-slate-950 font-extrabold",
      cellClassName:
        "font-extrabold text-amber-brand-800 bg-amber-brand-50 tabular-nums",
      sortValue: (row) => row.aPlus,
      render: (row) => fmtCellVal(row.aPlus, isBn),
    },
    {
      key: "a",
      header: "A",
      align: "center",
      cellClassName: "font-semibold text-slate-800 tabular-nums",
      sortValue: (row) => row.a,
      render: (row) => fmtCellVal(row.a, isBn),
    },
    {
      key: "aMinus",
      header: "A-",
      align: "center",
      cellClassName: "tabular-nums",
      sortValue: (row) => row.aMinus,
      render: (row) => (
        <span className={row.aMinus > 0 ? "font-semibold text-slate-700" : "text-slate-400"}>
          {fmtCellVal(row.aMinus, isBn)}
        </span>
      ),
    },
    {
      key: "b",
      header: "B",
      align: "center",
      cellClassName: "tabular-nums",
      sortValue: (row) => row.b ?? -1,
      render: (row) => (
        <span className={row.b && row.b > 0 ? "font-medium text-slate-700" : "text-slate-400"}>
          {fmtCellVal(row.b, isBn)}
        </span>
      ),
    },
    {
      key: "c",
      header: "C",
      align: "center",
      cellClassName: "tabular-nums",
      sortValue: (row) => row.c ?? -1,
      render: (row) => (
        <span className={row.c && row.c > 0 ? "font-medium text-slate-700" : "text-slate-400"}>
          {fmtCellVal(row.c, isBn)}
        </span>
      ),
    },
    {
      key: "f",
      header: "F",
      align: "center",
      cellClassName: "tabular-nums",
      sortValue: (row) => row.f ?? -1,
      render: (row) => (
        <span
          className={
            row.f && row.f > 0
              ? "font-bold text-rose-600"
              : "text-slate-400"
          }
        >
          {fmtCellVal(row.f, isBn)}
        </span>
      ),
    },
  ];
}

function BoardExamMobileCard({
  row,
  index,
  lang,
}: {
  row: BoardExamStatRow;
  index: number;
  lang: Language;
}) {
  const isBn = lang === "bn";
  const sl = String(index + 1).padStart(2, "0");
  const grades = [
    { label: "A+", value: row.aPlus, highlight: "amber" as const },
    { label: "A", value: row.a },
    { label: "A-", value: row.aMinus },
    { label: "B", value: row.b },
    { label: "C", value: row.c },
    { label: "F", value: row.f, highlight: "rose" as const },
  ];

  return (
    <div className="h-full rounded-xl sm:rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3 shadow-xs space-y-2.5">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/80">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[10.5px] font-bold text-slate-400 tabular-nums">
            #{isBn ? toBengaliDigits(sl) : sl}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md border font-english font-extrabold text-[11px] ${EXAM_BADGE_TONES[row.exam]}`}
          >
            {row.examLabel}
          </span>
          <span className="font-heading font-extrabold text-sm text-emerald-brand-950 tabular-nums">
            {isBn ? toBengaliDigits(row.year) : row.year}
          </span>
        </div>

        <span
          className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] tabular-nums shrink-0 ${
            row.highlightPassRate
              ? "bg-emerald-brand-800 text-white"
              : "bg-emerald-brand-100 text-emerald-brand-900"
          }`}
        >
          {fmtPassRate(row.passRate, isBn)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-white rounded-xl px-2.5 py-1.5 border border-slate-200/80 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            {isBn ? "শিক্ষার্থী" : "Students"}
          </span>
          <strong className="font-bold text-slate-900 tabular-nums">
            {fmtCellVal(row.students, isBn)}
          </strong>
        </div>
        <div className="bg-white rounded-xl px-2.5 py-1.5 border border-slate-200/80 flex items-center justify-between gap-1.5">
          <span className="text-[11px] text-slate-500 shrink-0">
            {isBn ? "বৃত্তি" : "Scholarship"}
          </span>
          <strong
            className={`text-[11px] font-bold truncate ${
              row.scholarshipHighlight
                ? "text-amber-brand-800"
                : "text-slate-700"
            }`}
          >
            {tText(row.scholarship, lang)}
          </strong>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-1 text-center text-[11px] tabular-nums">
        {grades.map((g) => {
          const isPositive = g.value !== null && g.value > 0;
          const style =
            g.highlight === "amber"
              ? "bg-amber-brand-100/85 border-amber-brand-300 text-amber-brand-900 font-extrabold"
              : g.highlight === "rose" && isPositive
                ? "bg-rose-50 border-rose-200 text-rose-700 font-bold"
                : isPositive
                  ? "bg-white border-emerald-brand-200 text-slate-900 font-bold"
                  : "bg-white/70 border-slate-200/70 text-slate-400";
          return (
            <div key={g.label} className={`rounded-lg py-1 px-1 border ${style}`}>
              <span className="block font-english text-[9.5px] opacity-80">
                {g.label}
              </span>
              <span>{fmtCellVal(g.value, isBn)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SscSuccessSection() {
  const { language, registerNavSection } = useSiteUI();
  const [activeExamTab, setActiveExamTab] = useState<ExamFilterTab>("SSC");
  const isBn = language === "bn";

  const examTabs: TabOption<ExamFilterTab>[] = useMemo(
    () => [
      {
        key: "SSC",
        label: isBn ? "S.S.C (২০২০–২০২৬)" : "S.S.C (2020–2026)",
      },
      {
        key: "JSC",
        label: isBn ? "J.S.C (২০১৪–২০১৯)" : "J.S.C (2014–2019)",
      },
      {
        key: "PECE",
        label: isBn ? "P.E.C.E (২০১৫–২০১৯)" : "P.E.C.E (2015–2019)",
      },
      {
        key: "ALL",
        label: isBn ? "সকল পরীক্ষা (১৮)" : "All Exams (18)",
      },
    ],
    [isBn],
  );

  const filteredRows = useMemo(() => {
    if (activeExamTab === "ALL") return BOARD_EXAM_STATS_DATA;
    return BOARD_EXAM_STATS_DATA.filter((row) => row.exam === activeExamTab);
  }, [activeExamTab]);

  const columns = useMemo(() => getBoardColumns(language), [language]);

  return (
    <section
      ref={(el) => registerNavSection("ssc-success", "results", el)}
      id="ssc-success"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 lg:py-16"
    >
      <Container>
        <ScrollReveal variant="up">
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-4 sm:p-8 space-y-5 sm:space-y-7">
            {/* Section Title & Action */}
            <div className="space-y-2">
              <SectionHeader
                badge={tText(UI_LABELS.ssc.badge, language)}
                title={tText(UI_LABELS.ssc.heading, language)}
                action={
                  <a
                    href="#result-search-section"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-amber-brand-400" />
                    <span>{tText(UI_LABELS.ssc.actionBtn, language)}</span>
                  </a>
                }
              />
              <p className="text-xs sm:text-sm text-slate-600">
                {tText(UI_LABELS.ssc.subtitle, language)}
              </p>
            </div>

            {/* Part 1: এক নজরে ম্যাকস স্কুল সংক্রান্ত তথ্য (At a Glance Summary Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
              {SCHOOL_AT_A_GLANCE_FACTS.map((fact, idx) => {
                const tone = FACT_CARD_TONES[fact.tone];
                return (
                  <div
                    key={fact.id}
                    className={`rounded-2xl border p-3.5 sm:p-4 flex items-start gap-3 transition-transform duration-200 hover:-translate-y-0.5 ${tone.box}`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${tone.icon}`}
                    >
                      {idx === 0 && <Building2 className="w-5 h-5" />}
                      {idx === 1 && <GraduationCap className="w-5 h-5" />}
                      {idx === 2 && <Users className="w-5 h-5" />}
                      {idx === 3 && <CalendarDays className="w-5 h-5" />}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-slate-600">
                        {tText(fact.label, language)}
                      </span>
                      <p
                        className={`font-heading text-base sm:text-lg font-extrabold leading-snug mt-0.5 ${tone.value}`}
                      >
                        {tText(fact.value, language)}
                      </p>
                      {fact.sublabel && (
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {tText(fact.sublabel, language)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Part 2: Board Exam Filter Tabs & Official Statistics Table */}
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
                <TabList
                  tabs={examTabs}
                  activeTab={activeExamTab}
                  onChange={setActiveExamTab}
                  inactiveVariant="white"
                />
                <span className="text-[11px] sm:text-xs font-semibold text-slate-600 px-2">
                  {isBn
                    ? "২০১৪–২০২৬ বোর্ড পরীক্ষার ফলাফল"
                    : "Official Board Exam Records (2014–2026)"}
                </span>
              </div>

              <ResponsiveTable
                columns={columns}
                data={filteredRows}
                keyExtractor={(row) => row.id}
                desktopBreakpoint="lg"
                headerVariant="emerald"
                headerPaddingClass="py-3 px-2 xl:px-2.5"
                cellPaddingClass="py-3 px-2 xl:px-2.5"
                tableClassName="text-xs whitespace-nowrap"
                mobileGridClassName="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                animateRows
                language={language}
                renderMobileCard={(row, idx) => (
                  <BoardExamMobileCard row={row} index={idx} lang={language} />
                )}
              />
            </div>

            {/* Part 3: অন্যান্য অর্জনসমূহ (All 12 Official Achievements) */}
            <div className="pt-4 sm:pt-6 border-t border-slate-200/80 space-y-3.5 sm:space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-amber-brand-100 text-amber-brand-800 border border-amber-brand-300/60 flex items-center justify-center shrink-0">
                    <Trophy className="w-4 h-4" />
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-slate-900">
                    {isBn ? "অন্যান্য অর্জনসমূহ" : "Other Notable Achievements"}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-brand-50 border border-emerald-brand-200 text-emerald-brand-800 font-heading text-xs font-bold">
                  <Award className="w-3.5 h-3.5 text-amber-brand-600" />
                  <span>
                    {isBn
                      ? `${toBengaliDigits(SCHOOL_ACHIEVEMENTS_DATA.length)}টি উল্লেখযোগ্য অর্জন`
                      : `${SCHOOL_ACHIEVEMENTS_DATA.length} Notable Milestones`}
                  </span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
                {SCHOOL_ACHIEVEMENTS_DATA.map((item) => (
                  <div
                    key={item.id}
                    className="group rounded-xl sm:rounded-2xl bg-slate-50/90 hover:bg-emerald-brand-50/60 border border-slate-200/80 hover:border-emerald-brand-300 p-3 sm:p-3.5 flex items-start gap-3 transition-all duration-200"
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        item.tone === "amber"
                          ? "bg-amber-brand-100 text-amber-brand-700"
                          : "bg-emerald-brand-100 text-emerald-brand-800"
                      }`}
                    >
                      {item.tone === "amber" ? (
                        <Trophy className="w-4 h-4" />
                      ) : (
                        <Medal className="w-4 h-4" />
                      )}
                    </span>
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-xs sm:text-sm font-medium text-slate-800 group-hover:text-emerald-brand-950 leading-relaxed">
                        {tText(item.text, language)}
                      </p>
                      {item.year && (
                        <span className="inline-block px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10.5px] font-heading font-bold text-emerald-brand-800">
                          {tText(item.year, language)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
