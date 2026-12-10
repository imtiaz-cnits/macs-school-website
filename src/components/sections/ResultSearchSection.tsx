"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { ResultSearchSceneBg } from "./ResultSearchSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  RESULTS_DB,
  RESULT_CATEGORY_ITEMS,
  RESULT_CLASSES,
  RESULT_YEARS,
  UI_LABELS,
  tText,
} from "@/data/siteData";

export function ResultSearchSection() {
  const {
    activeResultCat,
    setActiveResultCat,
    openMarksheetModal,
    language,
    registerNavSection,
  } = useSiteUI();

  const classOptions = useMemo(
    () =>
      RESULT_CLASSES.map((item) => ({
        value: item.value,
        label: tText(item.label, language),
      })),
    [language],
  );

  const yearOptions = useMemo(
    () =>
      RESULT_YEARS.map((item) => ({
        value: item.value,
        label: tText(item.label, language),
      })),
    [language],
  );

  const [selectedClass, setSelectedClass] = useState(RESULT_CLASSES[0].value);
  const [selectedYear, setSelectedYear] = useState(RESULT_YEARS[0].value);
  const [roll, setRoll] = useState("101");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedRoll = roll.trim();
    const student = RESULTS_DB[cleanedRoll] ?? RESULTS_DB["101"];
    const classLabel =
      classOptions.find((c) => c.value === selectedClass)?.label ??
      classOptions[0].label;
    const yearLabel =
      yearOptions.find((y) => y.value === selectedYear)?.label ?? selectedYear;

    openMarksheetModal({
      categoryKey: activeResultCat,
      className: classLabel,
      year: yearLabel,
      student,
    });
  };

  return (
    <section
      ref={(el) => registerNavSection("result-search", "results", el)}
      id="result-search-section"
      className="relative overflow-hidden scroll-mt-[114px] sm:scroll-mt-[110px] py-[72px] sm:py-20 lg:py-20 border-y border-emerald-brand-200/70 bg-gradient-to-br from-amber-brand-50 via-emerald-brand-50/70 to-sky-50"
    >
      {/* Unique Animated Academic Achievement Background Scene */}
      <ResultSearchSceneBg />

      <Container className="relative z-10">
        <ScrollReveal variant="up">
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md text-slate-900 rounded-2xl sm:rounded-3xl border border-emerald-brand-200/80 shadow-2xl shadow-emerald-brand-900/10 p-4 sm:p-8 space-y-4 sm:space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-slate-100 pb-3 sm:pb-4">
              <div>
                <span className="text-[11px] sm:text-xs font-bold text-emerald-brand-800 bg-emerald-brand-50 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
                  {tText(UI_LABELS.resultSearch.badge, language)}
                </span>
                <h2 className="font-heading text-xl sm:text-3xl font-bold text-slate-900 mt-1.5">
                  {tText(UI_LABELS.resultSearch.heading, language)}
                </h2>
              </div>
            </div>

            {/* 4 Result Category Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
              {RESULT_CATEGORY_ITEMS.map((item) => {
                const isActive = activeResultCat === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveResultCat(item.key)}
                    className={`py-2 sm:py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-heading font-bold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-emerald-brand-800 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {tText(item.label, language)}
                  </button>
                );
              })}
            </div>

            {/* Search Form */}
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 items-end"
            >
              {/* 6 options -> SearchableSelect automatically shows search filter (> 5 rule) */}
              <SearchableSelect
                id="inline-res-class"
                label={tText(UI_LABELS.resultSearch.classLabel, language)}
                options={classOptions}
                value={selectedClass}
                onChange={setSelectedClass}
                searchPlaceholder={tText(
                  UI_LABELS.resultSearch.classSearchPlaceholder,
                  language,
                )}
              />

              {/* 3 options -> clean dropdown without search bar (<= 5 rule) */}
              <SearchableSelect
                id="inline-res-year"
                label={tText(UI_LABELS.resultSearch.yearLabel, language)}
                options={yearOptions}
                value={selectedYear}
                onChange={setSelectedYear}
                isEnglish={language === "en"}
              />

              <div>
                <label
                  htmlFor="inline-res-roll"
                  className="block text-xs font-bold text-slate-600 mb-1.5"
                >
                  {tText(UI_LABELS.resultSearch.rollLabel, language)}
                </label>
                <input
                  id="inline-res-roll"
                  type="text"
                  required
                  value={roll}
                  onChange={(e) => setRoll(e.target.value)}
                  placeholder={tText(
                    UI_LABELS.resultSearch.rollPlaceholder,
                    language,
                  )}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-english font-bold focus:outline-none focus:border-emerald-brand-700 focus:bg-white focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-base shadow-md inline-flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{tText(UI_LABELS.resultSearch.submitBtn, language)}</span>
              </button>
            </form>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
