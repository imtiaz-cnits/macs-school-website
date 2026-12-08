"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useSiteUI } from "@/context/SiteUIContext";
import type { Language } from "@/types";

interface LanguageSwitcherProps {
  variant?: "navbar" | "drawer";
}

const LANGUAGES: Array<{ code: Language; label: string; short: string }> = [
  { code: "bn", label: "বাংলা", short: "বাংলা" },
  { code: "en", label: "English", short: "EN" },
];

export function LanguageSwitcher({
  variant = "navbar",
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useSiteUI();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen]);

  const current = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];

  if (variant === "drawer") {
    return (
      <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-brand-50/70 border border-emerald-brand-200/70">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-brand-900">
          <Globe className="w-4 h-4 text-emerald-brand-700" />
          <span>{language === "bn" ? "ভাষা নির্বাচন" : "Language"}</span>
        </span>
        <div className="inline-flex rounded-lg bg-white p-0.5 border border-emerald-brand-200 shadow-xs">
          {LANGUAGES.map((item) => {
            const active = item.code === language;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setLanguage(item.code)}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all duration-200 cursor-pointer ${
                  item.code === "en" ? "font-english" : "font-heading"
                } ${
                  active
                    ? "bg-emerald-brand-800 text-white shadow-xs"
                    : "text-slate-600 hover:text-emerald-brand-800"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="ভাষা পরিবর্তন করুন"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white font-heading font-semibold text-[11px] sm:text-sm transition-all duration-200 cursor-pointer"
      >
        <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-brand-300 shrink-0" />
        <span className={language === "en" ? "font-english" : ""}>
          {current.short}
        </span>
        <ChevronDown
          className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-200 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute right-0 top-full mt-2 w-36 rounded-2xl bg-white text-slate-800 border border-slate-200 shadow-2xl p-1.5 z-50 animate-scale-in"
        >
          {LANGUAGES.map((item) => {
            const active = item.code === language;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLanguage(item.code);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2 rounded-xl text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  item.code === "en" ? "font-english" : "font-heading"
                } ${
                  active
                    ? "bg-emerald-brand-50 text-emerald-brand-900 font-bold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <Check className="w-3.5 h-3.5 text-emerald-brand-700 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
