"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
  emptyText?: string;
  /** Shows the search filter input only when options.length > searchThreshold (default: 5) */
  searchThreshold?: number;
  className?: string;
  isEnglish?: boolean;
  compact?: boolean;
  disabled?: boolean;
}

interface PopoverCoords {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
}

export function SearchableSelect({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = "নির্বাচন করুন...",
  searchPlaceholder = "খুঁজুন...",
  emptyText,
  searchThreshold = 5,
  className = "",
  isEnglish = false,
  compact = false,
  disabled = false,
}: SearchableSelectProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const listboxId = `${controlId}-listbox`;

  const [isOpen, setIsOpen] = useState(false);
  const effectiveOpen = isOpen && !disabled;
  const [coords, setCoords] = useState<PopoverCoords | null>(null);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const resolvedEmptyText =
    emptyText ?? (isEnglish ? "No options found" : "কোনো তথ্য পাওয়া যায়নি");

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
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

  const measureCoords = useCallback((): PopoverCoords | null => {
    const trigger = triggerRef.current;
    if (!trigger) return null;
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const estimatedHeight = showSearch
      ? 280
      : Math.min(240, options.length * 42 + 20);
    const shouldOpenUpward =
      spaceBelow < estimatedHeight && spaceAbove > spaceBelow;
    const width = Math.min(rect.width, window.innerWidth - 16);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));

    if (shouldOpenUpward) {
      return {
        bottom: Math.max(8, window.innerHeight - rect.top + 6),
        left,
        width,
      };
    }

    return {
      top: Math.min(window.innerHeight - 80, rect.bottom + 6),
      left,
      width,
    };
  }, [options.length, showSearch]);

  useEffect(() => {
    if (!effectiveOpen) return;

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
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [effectiveOpen, measureCoords]);

  useEffect(() => {
    if (effectiveOpen && showSearch) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [effectiveOpen, showSearch]);

  const openDropdown = () => {
    if (disabled) return;
    const next = measureCoords();
    if (next) setCoords(next);
    const currentIdx = options.findIndex((o) => o.value === value);
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
    setIsOpen(true);
  };

  const handleToggle = () => {
    if (disabled) return;
    if (effectiveOpen) {
      setIsOpen(false);
      setQuery("");
    } else {
      openDropdown();
    }
  };

  const handleSelect = (optionValue: string) => {
    if (disabled) return;
    onChange(optionValue);
    setIsOpen(false);
    setQuery("");
  };

  const handleKeyNavigation = (event: React.KeyboardEvent) => {
    if (disabled) return;
    if (!effectiveOpen) {
      if (
        event.key === "ArrowDown" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        openDropdown();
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
        disabled={disabled}
        aria-disabled={disabled}
        aria-controls={listboxId}
        aria-expanded={effectiveOpen}
        aria-haspopup="listbox"
        onClick={handleToggle}
        onKeyDown={handleKeyNavigation}
        className={`w-full rounded-xl border text-left flex items-center justify-between gap-1.5 transition focus:outline-none ${
          compact
            ? "bg-white px-2.5 py-1.5 text-xs"
            : "bg-slate-50 px-3.5 py-2.5 text-sm"
        } ${
          disabled
            ? "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed opacity-70"
            : effectiveOpen
              ? "border-emerald-brand-700 ring-2 ring-emerald-brand-500/20 bg-white cursor-pointer"
              : "border-slate-300 hover:border-emerald-brand-500 cursor-pointer"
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
            effectiveOpen ? "rotate-180 text-emerald-brand-700" : ""
          }`}
        />
      </button>

      {effectiveOpen &&
        coords &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popoverRef}
            id={listboxId}
            role="listbox"
            style={{
              top: coords.top !== undefined ? `${coords.top}px` : undefined,
              bottom:
                coords.bottom !== undefined ? `${coords.bottom}px` : undefined,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
            }}
            className="fixed z-[80] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-scale-in"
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
                      aria-label={isEnglish ? "Clear search" : "অনুসন্ধান মুছুন"}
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
                  {resolvedEmptyText}
                </li>
              ) : (
                filteredOptions.map((option, idx) => {
                  const isSelected = option.value === value;
                  const isHighlighted = idx === highlightedIndex;
                  return (
                    <li
                      key={option.value}
                      role="option"
                      aria-selected={isSelected}
                    >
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
          </div>,
          document.body,
        )}
    </div>
  );
}
