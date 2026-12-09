"use client";

import { FileSpreadsheet } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ResponsiveTable, type TableColumn } from "@/components/ui/ResponsiveTable";
import { useSiteUI } from "@/context/SiteUIContext";
import { SSC_STATS_DATA, UI_LABELS, tText } from "@/data/siteData";
import type { Language, SscStatRow } from "@/types";

function getSscColumns(lang: Language): TableColumn<SscStatRow>[] {
  const isBn = lang === "bn";
  return [
    {
      key: "exam",
      header: isBn ? "পরীক্ষার নাম" : "Exam",
      align: "left",
      cellClassName: "font-bold text-slate-900 font-english",
      render: (row) => row.exam,
    },
    {
      key: "year",
      header: isBn ? "সাল" : "Year",
      align: "center",
      cellClassName: "font-bold text-slate-800 font-english",
      render: (row) => row.year,
    },
    {
      key: "total",
      header: isBn ? "মোট পরীক্ষার্থী" : "Total",
      align: "center",
      cellClassName: "font-english",
      render: (row) => row.total,
    },
    {
      key: "appeared",
      header: isBn ? "অংশগ্রহণকারী" : "Appeared",
      align: "center",
      cellClassName: "font-english",
      render: (row) => row.appeared,
    },
    {
      key: "passed",
      header: isBn ? "পাশের সংখ্যা" : "Passed",
      align: "center",
      cellClassName: "font-bold text-emerald-brand-700 font-english",
      render: (row) => row.passed,
    },
    {
      key: "aPlus",
      header: "A+",
      align: "center",
      headerClassName: "bg-amber-brand-500 text-slate-950 font-bold",
      cellClassName:
        "font-extrabold text-amber-brand-700 bg-amber-brand-50 font-english",
      render: (row) => row.aPlus,
    },
    {
      key: "a",
      header: "A",
      align: "center",
      cellClassName: "font-semibold font-english",
      render: (row) => row.a,
    },
    {
      key: "aMinus",
      header: "A-",
      align: "center",
      cellClassName: "font-english",
      render: (row) => (
        <span className={row.aMinus > 0 ? "font-semibold" : "text-slate-400"}>
          {row.aMinus}
        </span>
      ),
    },
    {
      key: "bPlus",
      header: "B+",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.bPlus,
    },
    {
      key: "b",
      header: "B",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.b,
    },
    {
      key: "bMinus",
      header: "B-",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.bMinus,
    },
    {
      key: "cPlus",
      header: "C+",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.cPlus,
    },
    {
      key: "c",
      header: "C",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.c,
    },
    {
      key: "cMinus",
      header: "C-",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.cMinus,
    },
    {
      key: "dPlus",
      header: "D+",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.dPlus,
    },
    {
      key: "d",
      header: "D",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.d,
    },
    {
      key: "f",
      header: "F",
      align: "center",
      cellClassName: "text-slate-400 font-english",
      render: (row) => row.f,
    },
    {
      key: "passRate",
      header: isBn ? "পাশের শতকরা হার" : "Pass Rate",
      align: "right",
      cellClassName: "font-english",
      render: (row) => (
        <span
          className={`px-2 py-0.5 rounded-full font-bold text-xs ${
            row.highlightPassRate
              ? "bg-emerald-brand-800 text-white"
              : "bg-emerald-brand-100 text-emerald-brand-900"
          }`}
        >
          {row.passRate}
        </span>
      ),
    },
  ];
}

function SscMobileCard({ row, lang }: { row: SscStatRow; lang: Language }) {
  const isBn = lang === "bn";
  const gradeEntries = [
    { label: "A+", value: row.aPlus, highlight: true },
    { label: "A", value: row.a },
    { label: "A-", value: row.aMinus },
    { label: "B+", value: row.bPlus },
    { label: "B", value: row.b },
    { label: "B-", value: row.bMinus },
    { label: "C+", value: row.cPlus },
    { label: "C", value: row.c },
    { label: "C-", value: row.cMinus },
    { label: "D+", value: row.dPlus },
    { label: "D", value: row.d },
    { label: "F", value: row.f },
  ];

  return (
    <div className="rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4 shadow-card space-y-3 sm:space-y-4">
      <div className="flex items-center justify-between gap-2.5 sm:gap-3 pb-2.5 sm:pb-3 border-b border-slate-200/80">
        <div>
          <span className="text-[11px] font-semibold text-slate-500 block">
            {isBn ? "বোর্ড পরীক্ষা" : "Board Examination"}
          </span>
          <h3 className="font-english font-extrabold text-base sm:text-lg text-emerald-brand-900">
            {row.exam} — {row.year}
          </h3>
        </div>
        <span
          className={`px-2.5 sm:px-3 py-1 rounded-full font-english font-bold text-xs ${
            row.highlightPassRate
              ? "bg-emerald-brand-800 text-white"
              : "bg-emerald-brand-100 text-emerald-brand-900"
          }`}
        >
          {isBn ? "পাশের হার:" : "Pass Rate:"} {row.passRate}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
        <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-slate-200/80 text-center">
          <span className="block text-[11px] text-slate-500">
            {isBn ? "মোট পরীক্ষার্থী" : "Total"}
          </span>
          <strong className="font-english text-base text-slate-900">
            {row.total}
          </strong>
        </div>
        <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-slate-200/80 text-center">
          <span className="block text-[11px] text-slate-500">
            {isBn ? "অংশগ্রহণকারী" : "Appeared"}
          </span>
          <strong className="font-english text-base text-slate-900">
            {row.appeared}
          </strong>
        </div>
        <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-slate-200/80 text-center">
          <span className="block text-[11px] text-slate-500">
            {isBn ? "পাশের সংখ্যা" : "Passed"}
          </span>
          <strong className="font-english text-base text-emerald-brand-700">
            {row.passed}
          </strong>
        </div>
        <div className="bg-amber-brand-50 rounded-xl p-2.5 sm:p-3 border border-amber-brand-300/80 text-center">
          <span className="block text-[11px] font-bold text-amber-brand-800 font-english">
            {isBn ? "A+ প্রাপ্ত" : "A+ Achievers"}
          </span>
          <strong className="font-english text-base font-extrabold text-amber-brand-700">
            {row.aPlus}
          </strong>
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold text-slate-500 mb-2">
          {isBn ? "গ্রেডভিত্তিক ফলাফল বিবরণী" : "Grade Distribution"}
        </p>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 font-english text-center text-xs">
          {gradeEntries.map((item) => (
            <div
              key={item.label}
              className={`rounded-xl py-1.5 px-2 border ${
                item.highlight
                  ? "bg-amber-brand-100/80 border-amber-brand-300 text-amber-brand-900 font-extrabold"
                  : item.value > 0
                    ? "bg-white border-emerald-brand-200 text-slate-900 font-bold"
                    : "bg-white/70 border-slate-200/70 text-slate-400"
              }`}
            >
              <span className="block text-[10px] opacity-80">{item.label}</span>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SscSuccessSection() {
  const { language, registerNavSection } = useSiteUI();
  const columns = getSscColumns(language);

  return (
    <section
      ref={(el) => registerNavSection("ssc-success", "results", el)}
      id="ssc-success"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 lg:py-16"
    >
      <Container>
        <ScrollReveal variant="up">
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-3.5 sm:p-8 space-y-4 sm:space-y-6">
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

            <ResponsiveTable
              columns={columns}
              data={SSC_STATS_DATA}
              keyExtractor={(row) => row.id}
              desktopBreakpoint="lg"
              headerVariant="emerald"
              headerPaddingClass="py-3 px-1.5 xl:px-2"
              cellPaddingClass="py-3.5 px-1.5 xl:px-2"
              tableClassName="text-[11px] xl:text-xs whitespace-nowrap"
              renderMobileCard={(row) => (
                <SscMobileCard row={row} lang={language} />
              )}
            />
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
