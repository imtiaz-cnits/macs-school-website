"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { toBengaliDigits } from "@/lib/dateUtils";
import type { SelectOption } from "@/types";

export type PageSizeOption = 15 | 30 | 50 | 100 | "all";

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  mobileLabel?: string;
  align?: "left" | "center" | "right";
  headerClassName?: string;
  cellClassName?: string;
  sortValue?: (row: T) => string | number;
  render: (row: T, index: number) => ReactNode;
}

interface ResponsiveTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (row: T, index: number) => string;
  desktopBreakpoint?: "sm" | "md" | "lg";
  headerVariant?: "emerald" | "slate";
  tableClassName?: string;
  headerPaddingClass?: string;
  cellPaddingClass?: string;
  renderMobileCard?: (row: T, index: number) => ReactNode;
  mobileGridClassName?: string;
  animateRows?: boolean;
  enablePagination?: boolean;
  defaultPageSize?: PageSizeOption;
  language?: "bn" | "en";
  forcePrintTable?: boolean;
  emptyText?: string;
}

const PAGE_SIZE_OPTIONS: PageSizeOption[] = [15, 30, 50, 100, "all"];

const ALIGN_CLASSES = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

const ALIGN_FLEX = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
} as const;

const DESKTOP_VISIBILITY = {
  sm: { table: "hidden sm:block", cards: "sm:hidden" },
  md: { table: "hidden md:block", cards: "md:hidden" },
  lg: { table: "hidden lg:block", cards: "lg:hidden" },
} as const;

/**
 * Generates compact page items with ellipsis ("ellipsis-left" / "ellipsis-right")
 * whenever there are many pages (e.g. 1, 2, 3 ... 12).
 */
function buildPaginationItems(
  currentPage: number,
  totalPages: number,
): Array<number | "ellipsis-left" | "ellipsis-right"> {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "ellipsis-right", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      "ellipsis-left",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis-left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-right",
    totalPages,
  ];
}

export function ResponsiveTable<T>({
  columns,
  data,
  keyExtractor,
  desktopBreakpoint = "md",
  headerVariant = "slate",
  tableClassName = "",
  headerPaddingClass = "py-3.5 px-4",
  cellPaddingClass = "py-3.5 px-4",
  renderMobileCard,
  mobileGridClassName = "space-y-2.5 sm:space-y-3",
  animateRows = false,
  enablePagination = false,
  defaultPageSize = 15,
  language = "bn",
  forcePrintTable = false,
  emptyText = "কোনো তথ্য পাওয়া যায়নি।",
}: ResponsiveTableProps<T>) {
  const [sortState, setSortState] = useState<{
    key: string;
    dir: "asc" | "desc";
  } | null>(null);
  const [pageSize, setPageSize] = useState<PageSizeOption>(defaultPageSize);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const isBn = language === "bn";
  const fmtNum = (n: number) => (isBn ? toBengaliDigits(n) : String(n));

  // Optional Column Sorting
  const sortedData = useMemo(() => {
    if (!sortState) return data;
    const col = columns.find((c) => c.key === sortState.key);
    if (!col?.sortValue) return data;
    const getVal = col.sortValue;
    return [...data].sort((a, b) => {
      const av = getVal(a);
      const bv = getVal(b);
      let cmp = 0;
      if (typeof av === "number" && typeof bv === "number") {
        cmp = av - bv;
      } else {
        cmp = String(av).localeCompare(String(bv), undefined, {
          numeric: true,
          sensitivity: "base",
        });
      }
      return sortState.dir === "asc" ? cmp : -cmp;
    });
  }, [data, columns, sortState]);

  const totalItems = sortedData.length;
  const effectivePageSize =
    !enablePagination || pageSize === "all"
      ? Math.max(totalItems, 1)
      : pageSize;
  const totalPages = Math.max(1, Math.ceil(totalItems / effectivePageSize));
  const safePage = Math.min(currentPage, totalPages);

  const visibleData = useMemo(() => {
    if (!enablePagination || pageSize === "all") return sortedData;
    const start = (safePage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, enablePagination, pageSize, safePage]);

  const rangeStart =
    totalItems === 0
      ? 0
      : !enablePagination || pageSize === "all"
        ? 1
        : (safePage - 1) * pageSize + 1;
  const rangeEnd =
    totalItems === 0
      ? 0
      : !enablePagination || pageSize === "all"
        ? totalItems
        : Math.min(safePage * pageSize, totalItems);

  const paginationItems = useMemo(
    () => buildPaginationItems(safePage, totalPages),
    [safePage, totalPages],
  );

  const handleSortToggle = (colKey: string) => {
    setCurrentPage(1);
    setSortState((prev) => {
      if (!prev || prev.key !== colKey) return { key: colKey, dir: "asc" };
      if (prev.dir === "asc") return { key: colKey, dir: "desc" };
      return null;
    });
  };

  const pageSizeSelectOptions: SelectOption[] = useMemo(
    () =>
      PAGE_SIZE_OPTIONS.map((opt) => ({
        value: String(opt),
        label: opt === "all" ? (isBn ? "সব" : "All") : isBn ? toBengaliDigits(opt) : String(opt),
      })),
    [isBn],
  );

  const handlePageSizeSelect = (val: string) => {
    const nextSize: PageSizeOption =
      val === "all" ? "all" : (Number(val) as Exclude<PageSizeOption, "all">);
    setPageSize(nextSize);
    setCurrentPage(1);
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-8 px-4 text-sm text-slate-500 bg-slate-50 rounded-2xl border border-slate-200 animate-fade-in">
        {emptyText}
      </div>
    );
  }

  const vis = DESKTOP_VISIBILITY[desktopBreakpoint];
  const headerRowClass =
    headerVariant === "emerald"
      ? "bg-emerald-brand-900 text-white font-semibold"
      : "bg-slate-100 text-slate-800 font-bold border-b border-slate-200";

  return (
    <div className="space-y-3">
      {/* Desktop Semantic Table (overflow-y-hidden prevents vertical scrollbar flicker during filter/search) */}
      <div
        className={`${vis.table} ${
          forcePrintTable
            ? "print:block print:border-0 print:rounded-none"
            : ""
        } overflow-x-auto overflow-y-hidden rounded-2xl border border-slate-200 bg-white`}
      >
        <table className={`w-full border-collapse text-sm ${tableClassName}`}>
          <thead>
            <tr className={headerRowClass}>
              {columns.map((col) => {
                const isSortable = Boolean(col.sortValue);
                const isSorted = sortState?.key === col.key;
                const align = col.align ?? "left";
                return (
                  <th
                    key={col.key}
                    className={`${headerPaddingClass} ${ALIGN_CLASSES[align]} ${
                      col.headerClassName ?? ""
                    }`}
                  >
                    {isSortable ? (
                      <button
                        type="button"
                        onClick={() => handleSortToggle(col.key)}
                        className={`inline-flex items-center gap-1.5 w-full cursor-pointer select-none group ${ALIGN_FLEX[align]}`}
                      >
                        <span>{col.header}</span>
                        <span className="inline-flex shrink-0 opacity-75 group-hover:opacity-100 transition-opacity">
                          {isSorted && sortState?.dir === "asc" ? (
                            <ArrowUp className="w-3.5 h-3.5 text-amber-brand-300" />
                          ) : isSorted && sortState?.dir === "desc" ? (
                            <ArrowDown className="w-3.5 h-3.5 text-amber-brand-300" />
                          ) : (
                            <ArrowUpDown className="w-3.5 h-3.5 opacity-60" />
                          )}
                        </span>
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleData.map((row, rowIndex) => {
              const globalIndex =
                !enablePagination || pageSize === "all"
                  ? rowIndex
                  : (safePage - 1) * pageSize + rowIndex;
              return (
                <tr
                  key={keyExtractor(row, globalIndex)}
                  style={
                    animateRows
                      ? { animationDelay: `${Math.min(rowIndex, 10) * 28}ms` }
                      : undefined
                  }
                  className={`hover:bg-emerald-brand-50/40 transition-colors ${
                    animateRows ? "animate-fade-in" : ""
                  }`}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`${cellPaddingClass} ${ALIGN_CLASSES[col.align ?? "left"]} ${
                        col.cellClassName ?? ""
                      }`}
                    >
                      {col.render(row, globalIndex)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile & Tablet Box/Card Layout */}
      <div
        className={`${vis.cards} ${
          forcePrintTable ? "print:hidden" : ""
        } ${mobileGridClassName}`}
      >
        {visibleData.map((row, rowIndex) => {
          const globalIndex =
            !enablePagination || pageSize === "all"
              ? rowIndex
              : (safePage - 1) * pageSize + rowIndex;
          const animStyle = animateRows
            ? { animationDelay: `${Math.min(rowIndex, 10) * 28}ms` }
            : undefined;
          const animClass = animateRows ? "animate-fade-in" : "";

          if (renderMobileCard) {
            return (
              <div
                key={keyExtractor(row, globalIndex)}
                style={animStyle}
                className={animClass}
              >
                {renderMobileCard(row, globalIndex)}
              </div>
            );
          }

          return (
            <div
              key={keyExtractor(row, globalIndex)}
              style={animStyle}
              className={`rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-card divide-y divide-slate-100 ${animClass}`}
            >
              {columns.map((col) => (
                <div
                  key={col.key}
                  className="py-1.5 sm:py-2 first:pt-0 last:pb-0 flex items-start justify-between gap-2.5 sm:gap-3 text-xs sm:text-sm"
                >
                  <span className="font-semibold text-slate-500 shrink-0">
                    {col.mobileLabel ?? col.header}
                  </span>
                  <div className="text-right font-medium text-slate-900">
                    {col.render(row, globalIndex)}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Compact Responsive Custom Dropdown (15, 30, 50, 100, All) + Ellipsis Pagination Bar */}
      {enablePagination && (
        <div className="print:hidden rounded-xl sm:rounded-2xl bg-slate-50/90 border border-slate-200/80 px-3 sm:px-4 py-2.5 flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-3">
          {/* Left (Centered on Mobile): Custom Dropdown + Range Info */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600 shrink-0">
                {isBn ? "দেখান:" : "Show:"}
              </span>
              <SearchableSelect
                options={pageSizeSelectOptions}
                value={String(pageSize)}
                onChange={handlePageSizeSelect}
                compact
                isEnglish={!isBn}
                className="w-[82px]"
              />
            </div>

            <span className="text-[11px] sm:text-xs text-slate-500 font-medium tabular-nums">
              {isBn
                ? `${fmtNum(rangeStart)}–${fmtNum(rangeEnd)} / মোট ${fmtNum(totalItems)}টি`
                : `Showing ${rangeStart}–${rangeEnd} of ${totalItems}`}
            </span>
          </div>

          {/* Right: Responsive Ellipsis Pagination Controls (‹ 1 2 3 ... N ›) */}
          <nav
            aria-label={isBn ? "টেবিল পেজিনেশন" : "Table Pagination"}
            className="flex items-center justify-center md:justify-end gap-1 flex-wrap"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              aria-label={isBn ? "পূর্ববর্তী পৃষ্ঠা" : "Previous page"}
              className="inline-flex items-center justify-center gap-1 h-8 px-2 sm:px-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-emerald-brand-50 hover:text-emerald-brand-800 hover:border-emerald-brand-300 disabled:opacity-40 disabled:pointer-events-none font-heading text-xs font-bold transition cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isBn ? "পূর্ববর্তী" : "Prev"}
              </span>
            </button>

            {paginationItems.map((item) => {
              if (item === "ellipsis-left" || item === "ellipsis-right") {
                return (
                  <span
                    key={item}
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-7 h-8 text-xs font-bold text-slate-400 select-none"
                  >
                    &hellip;
                  </span>
                );
              }

              const isActive = item === safePage;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCurrentPage(item)}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center justify-center min-w-[32px] h-8 px-2 rounded-lg font-heading text-xs font-bold tabular-nums transition cursor-pointer ${
                    isActive
                      ? "bg-emerald-brand-800 text-white shadow-xs border border-emerald-brand-800"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-emerald-brand-50 hover:text-emerald-brand-800 hover:border-emerald-brand-300"
                  }`}
                >
                  {fmtNum(item)}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              aria-label={isBn ? "পরবর্তী পৃষ্ঠা" : "Next page"}
              className="inline-flex items-center justify-center gap-1 h-8 px-2 sm:px-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-emerald-brand-50 hover:text-emerald-brand-800 hover:border-emerald-brand-300 disabled:opacity-40 disabled:pointer-events-none font-heading text-xs font-bold transition cursor-pointer"
            >
              <span className="hidden sm:inline">
                {isBn ? "পরবর্তী" : "Next"}
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}
