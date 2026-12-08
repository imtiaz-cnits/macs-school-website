"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import type { SelectOption } from "@/types";

interface SearchableSelectProps {
  id?: string;
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  /** Shows the search filter input only when options.length > searchThreshold (default: 5) */
  searchThreshold?: number;
  className?: string;
  isEnglish?: boolean;
}

export function SearchableSelect({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = "নির্বাচন করুন...",
  searchPlaceholder = "খুঁজুন...",
  searchThreshold = 5,
  className = "",
  isEnglish = false,
}: SearchableSelectProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const listboxId = `${controlId}-listbox`;

  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const showSearch = options.length > searchThreshold;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value],
  );

  const filteredOptions = useMemo(() => {
    if (!showSearch || !query.trim()) return options;
    const normalized = query.trim().toLowerCase();
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(normalized) ||
        opt.value.toLowerCase().includes(normalized) ||
        opt.sublabel?.toLowerCase().includes(normalized),
    );
  }, [options, query, showSearch]);

  const computePlacement = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const estimatedHeight = showSearch ? 280 : Math.min(240, options.length * 42 + 20);
    setOpenUpward(spaceBelow < estimatedHeight && spaceAbove > spaceBelow);
  }, [options.length, showSearch]);

  useEffect(() => {
    if (!isOpen) return;

    computePlacement();

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", computePlacement);
    window.addEventListener("scroll", computePlacement, true);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", computePlacement);
      window.removeEventListener("scroll", computePlacement, true);
    };
  }, [isOpen, computePlacement]);

  useEffect(() => {
    if (isOpen && showSearch) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [isOpen, showSearch]);

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        computePlacement();
        const currentIdx = options.findIndex((o) => o.value === value);
        setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
      } else {
        setQuery("");
      }
      return next;
    });
  };

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    setQuery("");
  };

  const handleKeyNavigation = (event: React.KeyboardEvent) => {
    if (!isOpen) {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        computePlacement();
        setIsOpen(true);
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        filteredOptions.length === 0 ? 0 : (prev + 1) % filteredOptions.length,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        filteredOptions.length === 0
          ? 0
          : (prev - 1 + filteredOptions.length) % filteredOptions.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filteredOptions[highlightedIndex];
      if (target) {
        handleSelect(target.value);
      }
    }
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
        role="combobox"
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={handleToggle}
        onKeyDown={handleKeyNavigation}
        className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm text-left flex items-center justify-between gap-2 transition cursor-pointer focus:outline-none ${
          isOpen
            ? "border-emerald-brand-700 ring-2 ring-emerald-brand-500/20 bg-white"
            : "border-slate-300 hover:border-emerald-brand-500"
        } ${isEnglish ? "font-english font-semibold" : "font-medium"}`}
      >
        <span
          className={`truncate ${
            selectedOption ? "text-slate-900" : "text-slate-400"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-emerald-brand-700" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          className={`absolute left-0 right-0 z-50 rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-scale-in ${
            openUpward ? "bottom-full mb-1.5" : "top-full mt-1.5"
          }`}
        >
          {showSearch && (
            <div className="p-2 border-b border-slate-100 bg-slate-50/80">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightedIndex(0);
                  }}
                  onKeyDown={handleKeyNavigation}
                  placeholder={searchPlaceholder}
                  className="w-full pl-8 pr-7 py-1.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-brand-600"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setHighlightedIndex(0);
                      searchInputRef.current?.focus();
                    }}
                    aria-label="অনুসন্ধান মুছুন"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          <ul className="max-h-56 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] py-1.5 px-1.5 space-y-0.5">
            {filteredOptions.length === 0 ? (
              <li className="py-5 px-3 text-center text-xs text-slate-500">
                কোনো তথ্য পাওয়া যায়নি
              </li>
            ) : (
              filteredOptions.map((option, idx) => {
                const isSelected = option.value === value;
                const isHighlighted = idx === highlightedIndex;
                return (
                  <li key={option.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelect(option.value)}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      className={`w-full px-3 py-2 rounded-xl text-left text-sm flex items-center justify-between gap-2 transition cursor-pointer ${
                        isSelected
                          ? "bg-emerald-brand-50 text-emerald-brand-900 font-bold"
                          : isHighlighted
                            ? "bg-slate-100 text-slate-900"
                            : "text-slate-700 hover:bg-slate-50"
                      } ${isEnglish ? "font-english" : ""}`}
                    >
                      <span className="truncate">
                        {option.label}
                        {option.sublabel && (
                          <span className="block text-[11px] text-slate-500 font-normal">
                            {option.sublabel}
                          </span>
                        )}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-emerald-brand-700 shrink-0" />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
