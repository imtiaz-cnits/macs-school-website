"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

interface ModernDatePickerProps {
  id?: string;
  label?: string;
  value: string; // ISO YYYY-MM-DD
  onChange: (isoDate: string) => void;
  minYear?: number;
  maxYear?: number;
  placeholder?: string;
  todayLabel?: string;
  closeLabel?: string;
  className?: string;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

function parseIsoDate(
  iso: string,
): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (month < 0 || month > 11 || day < 1 || day > 31) return null;
  return { year, month, day };
}

function toIsoDate(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

interface CalendarCoords {
  top?: number;
  bottom?: number;
  left: number;
}

export function ModernDatePicker({
  id,
  label,
  value,
  onChange,
  minYear = 1990,
  maxYear = 2030,
  placeholder = "তারিখ নির্বাচন করুন",
  todayLabel = "আজ",
  closeLabel = "বন্ধ করুন",
  className = "",
}: ModernDatePickerProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;

  const parsedSelected = useMemo(() => parseIsoDate(value), [value]);
  const today = useMemo(() => {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate(),
    };
  }, []);

  const [isOpen, setIsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"days" | "months" | "years">("days");
  const [viewYear, setViewYear] = useState(
    parsedSelected?.year ?? today.year,
  );
  const [viewMonth, setViewMonth] = useState(
    parsedSelected?.month ?? today.month,
  );
  const [coords, setCoords] = useState<CalendarCoords | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const measureCoords = useCallback((): CalendarCoords | null => {
    const trigger = triggerRef.current;
    if (!trigger) return null;
    const rect = trigger.getBoundingClientRect();
    const popupHeight = 345;
    const popupWidth = Math.min(312, window.innerWidth - 24);
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const left = Math.max(
      12,
      Math.min(rect.left, window.innerWidth - popupWidth - 12),
    );

    if (spaceBelow >= popupHeight) {
      return {
        top: rect.bottom + 8,
        left,
      };
    }

    if (spaceAbove >= popupHeight) {
      return {
        bottom: Math.max(12, window.innerHeight - rect.top + 8),
        left,
      };
    }

    return {
      top: Math.max(
        12,
        Math.min(
          window.innerHeight - popupHeight - 12,
          (window.innerHeight - popupHeight) / 2,
        ),
      ),
      left,
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleReposition = () => {
      const next = measureCoords();
      if (next) setCoords(next);
    };

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !containerRef.current?.contains(target) &&
        !popoverRef.current?.contains(target)
      ) {
        setIsOpen(false);
        setViewMode("days");
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setViewMode("days");
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [isOpen, measureCoords]);

  const yearsList = useMemo(() => {
    const list: number[] = [];
    for (let y = maxYear; y >= minYear; y -= 1) {
      list.push(y);
    }
    return list;
  }, [minYear, maxYear]);

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<number | null> = [];

    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push(d);
    }
    return cells;
  }, [viewYear, viewMonth]);

  const formattedDisplay = parsedSelected
    ? `${String(parsedSelected.day).padStart(2, "0")} ${SHORT_MONTHS[parsedSelected.month]} ${parsedSelected.year}`
    : "";

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      if (viewYear > minYear) {
        setViewYear((y) => y - 1);
        setViewMonth(11);
      }
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      if (viewYear < maxYear) {
        setViewYear((y) => y + 1);
        setViewMonth(0);
      }
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleOpenToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      setViewMode("days");
    } else {
      const next = measureCoords();
      if (next) setCoords(next);
      if (parsedSelected) {
        setViewYear(parsedSelected.year);
        setViewMonth(parsedSelected.month);
      }
      setViewMode("days");
      setIsOpen(true);
    }
  };

  const handleSelectDay = (day: number) => {
    onChange(toIsoDate(viewYear, viewMonth, day));
    setIsOpen(false);
    setViewMode("days");
  };

  const handleSelectToday = () => {
    const clampedYear = Math.min(Math.max(today.year, minYear), maxYear);
    setViewYear(clampedYear);
    setViewMonth(today.month);
    onChange(toIsoDate(clampedYear, today.month, today.day));
    setIsOpen(false);
    setViewMode("days");
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && (
        <label
          htmlFor={controlId}
          className="block text-xs font-bold text-slate-600 mb-1.5"
        >
          {label}
        </label>
      )}

      <button
        ref={triggerRef}
        id={controlId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={handleOpenToggle}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm flex items-center justify-between gap-2 transition cursor-pointer focus:outline-none ${
          isOpen
            ? "border-emerald-brand-700 ring-2 ring-emerald-brand-500/20 bg-white"
            : "border-slate-300 bg-slate-50 hover:border-emerald-brand-500"
        }`}
      >
        <span
          className={`font-english truncate ${
            formattedDisplay ? "text-slate-900 font-medium" : "text-slate-400"
          }`}
        >
          {formattedDisplay || placeholder}
        </span>
        <Calendar className="w-4 h-4 text-emerald-brand-700 shrink-0" />
      </button>

      {isOpen &&
        coords &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label="ক্যালেন্ডার নির্বাচন"
            style={{
              top: coords.top !== undefined ? `${coords.top}px` : undefined,
              bottom:
                coords.bottom !== undefined ? `${coords.bottom}px` : undefined,
              left: `${coords.left}px`,
            }}
            className="fixed z-[80] w-72 sm:w-80 rounded-2xl bg-white border border-slate-200 shadow-2xl p-3.5 space-y-2.5 animate-scale-in"
          >
            {/* Calendar Header */}
            <div className="flex items-center justify-between gap-1">
              <button
                type="button"
                onClick={goPrevMonth}
                aria-label="পূর্ববর্তী মাস"
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-emerald-brand-50 hover:text-emerald-brand-800 flex items-center justify-center text-slate-700 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((prev) =>
                      prev === "months" ? "days" : "months",
                    )
                  }
                  className={`px-2.5 py-1 rounded-lg text-xs sm:text-sm font-english font-bold transition cursor-pointer ${
                    viewMode === "months"
                      ? "bg-emerald-brand-800 text-white"
                      : "text-slate-800 hover:bg-emerald-brand-50 hover:text-emerald-brand-800"
                  }`}
                >
                  {MONTH_NAMES[viewMonth]}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((prev) => (prev === "years" ? "days" : "years"))
                  }
                  className={`px-2.5 py-1 rounded-lg text-xs sm:text-sm font-english font-bold transition cursor-pointer ${
                    viewMode === "years"
                      ? "bg-emerald-brand-800 text-white"
                      : "text-emerald-brand-800 bg-emerald-brand-50 hover:bg-emerald-brand-100"
                  }`}
                >
                  {viewYear}
                </button>
              </div>

              <button
                type="button"
                onClick={goNextMonth}
                aria-label="পরবর্তী মাস"
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-emerald-brand-50 hover:text-emerald-brand-800 flex items-center justify-center text-slate-700 transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Days View */}
            {viewMode === "days" && (
              <div className="space-y-1">
                <div className="grid grid-cols-7 gap-1 text-center">
                  {WEEKDAYS.map((day) => (
                    <span
                      key={day}
                      className="font-english text-[11px] font-bold text-slate-400 py-0.5"
                    >
                      {day}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {calendarCells.map((day, idx) => {
                    if (day === null) {
                      return <span key={`empty-${idx}`} className="h-8" />;
                    }
                    const isSelected =
                      parsedSelected?.year === viewYear &&
                      parsedSelected?.month === viewMonth &&
                      parsedSelected?.day === day;
                    const isToday =
                      today.year === viewYear &&
                      today.month === viewMonth &&
                      today.day === day;

                    return (
                      <button
                        key={`day-${day}`}
                        type="button"
                        onClick={() => handleSelectDay(day)}
                        className={`h-8 w-full rounded-xl font-english text-xs font-semibold transition cursor-pointer ${
                          isSelected
                            ? "bg-emerald-brand-800 text-white shadow-sm"
                            : isToday
                              ? "ring-1 ring-amber-brand-500 bg-amber-brand-50 text-emerald-brand-900 font-bold"
                              : "text-slate-700 hover:bg-emerald-brand-50 hover:text-emerald-brand-900"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Months Picker Grid */}
            {viewMode === "months" && (
              <div className="grid grid-cols-3 gap-1.5 py-1">
                {SHORT_MONTHS.map((mName, mIdx) => (
                  <button
                    key={mName}
                    type="button"
                    onClick={() => {
                      setViewMonth(mIdx);
                      setViewMode("days");
                    }}
                    className={`py-2 rounded-xl font-english text-xs font-semibold transition cursor-pointer ${
                      mIdx === viewMonth
                        ? "bg-emerald-brand-800 text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-emerald-brand-50 hover:text-emerald-brand-900"
                    }`}
                  >
                    {mName}
                  </button>
                ))}
              </div>
            )}

            {/* Years Picker Grid */}
            {viewMode === "years" && (
              <div className="grid grid-cols-4 gap-1.5 max-h-44 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] py-1">
                {yearsList.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setViewYear(yr);
                      setViewMode("days");
                    }}
                    className={`py-1.5 rounded-xl font-english text-xs font-semibold transition cursor-pointer ${
                      yr === viewYear
                        ? "bg-emerald-brand-800 text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-emerald-brand-50 hover:text-emerald-brand-900"
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            )}

            {/* Footer Quick Actions */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={handleSelectToday}
                className="px-2.5 py-1 rounded-lg bg-amber-brand-100 hover:bg-amber-brand-300 text-amber-brand-900 font-semibold transition cursor-pointer"
              >
                {todayLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setViewMode("days");
                }}
                className="px-2.5 py-1 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 font-medium transition cursor-pointer"
              >
                {closeLabel}
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
