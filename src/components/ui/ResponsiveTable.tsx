import type { ReactNode } from "react";

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  mobileLabel?: string;
  align?: "left" | "center" | "right";
  headerClassName?: string;
  cellClassName?: string;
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
  forcePrintTable?: boolean;
  emptyText?: string;
}

const ALIGN_CLASSES = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

const DESKTOP_VISIBILITY = {
  sm: { table: "hidden sm:block", cards: "sm:hidden" },
  md: { table: "hidden md:block", cards: "md:hidden" },
  lg: { table: "hidden lg:block", cards: "lg:hidden" },
} as const;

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
  forcePrintTable = false,
  emptyText = "কোনো তথ্য পাওয়া যায়নি।",
}: ResponsiveTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="text-center py-8 px-4 text-sm text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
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
    <div>
      {/* Desktop & Tablet Semantic Table */}
      <div
        className={`${vis.table} ${
          forcePrintTable ? "print:block" : ""
        } overflow-x-auto rounded-2xl border border-slate-200 bg-white`}
      >
        <table className={`w-full border-collapse text-sm ${tableClassName}`}>
          <thead>
            <tr className={headerRowClass}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`${headerPaddingClass} ${ALIGN_CLASSES[col.align ?? "left"]} ${
                    col.headerClassName ?? ""
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row, rowIndex) => (
              <tr
                key={keyExtractor(row, rowIndex)}
                className="hover:bg-emerald-brand-50/40 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`${cellPaddingClass} ${ALIGN_CLASSES[col.align ?? "left"]} ${
                      col.cellClassName ?? ""
                    }`}
                  >
                    {col.render(row, rowIndex)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Box/Card Layout */}
      <div
        className={`${vis.cards} ${
          forcePrintTable ? "print:hidden" : ""
        } space-y-2.5 sm:space-y-3`}
      >
        {data.map((row, rowIndex) => {
          if (renderMobileCard) {
            return (
              <div key={keyExtractor(row, rowIndex)}>
                {renderMobileCard(row, rowIndex)}
              </div>
            );
          }

          return (
            <div
              key={keyExtractor(row, rowIndex)}
              className="rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-card divide-y divide-slate-100"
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
                    {col.render(row, rowIndex)}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
