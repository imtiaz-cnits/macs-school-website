import type { ReactNode } from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  action,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-2.5 sm:gap-4 ${className}`}
    >
      <div>
        {badge && (
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] sm:text-xs font-bold text-emerald-brand-800 bg-emerald-brand-50 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
              {badge}
            </span>
          </div>
        )}
        <h2 className="font-heading text-xl sm:text-3xl font-bold text-slate-900 mt-1.5 sm:mt-2">
          {title}
        </h2>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
