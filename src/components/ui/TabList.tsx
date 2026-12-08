"use client";

export interface TabOption<T extends string> {
  key: T;
  label: string;
  isEnglish?: boolean;
}

interface TabListProps<T extends string> {
  tabs: TabOption<T>[];
  activeTab: T;
  onChange: (key: T) => void;
  inactiveVariant?: "slate" | "white";
  className?: string;
}

export function TabList<T extends string>({
  tabs,
  activeTab,
  onChange,
  inactiveVariant = "slate",
  className = "",
}: TabListProps<T>) {
  const inactiveClass =
    inactiveVariant === "white"
      ? "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
      : "bg-slate-100 text-slate-700 hover:bg-slate-200";

  return (
    <div className={`flex flex-wrap items-center gap-1.5 sm:gap-2 ${className}`}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
              tab.isEnglish ? "font-english" : "font-heading"
            } ${
              isActive
                ? "bg-emerald-brand-800 text-white shadow-sm"
                : inactiveClass
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
