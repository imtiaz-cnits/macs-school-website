"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  maxWidth?: "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";
  children: ReactNode;
  footer?: ReactNode;
  printable?: boolean;
  panelClassName?: string;
  headerClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
}

const MAX_WIDTH_CLASSES: Record<NonNullable<ModalProps["maxWidth"]>, string> = {
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
};

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  maxWidth = "lg",
  children,
  footer,
  printable = false,
  panelClassName = "",
  headerClassName = "",
  bodyClassName = "",
  footerClassName = "",
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-fade-in ${
        printable
          ? "print:static print:inset-auto print:z-auto print:bg-white print:backdrop-blur-none print:p-0 print:block print:overflow-visible"
          : "print:hidden"
      }`}
    >
      <div
        className={`bg-white rounded-3xl ${MAX_WIDTH_CLASSES[maxWidth]} w-full shadow-2xl border border-slate-200 animate-scale-in ${panelClassName} ${
          printable
            ? "print:max-w-none print:rounded-none print:shadow-none print:border-0"
            : ""
        }`}
      >
        <div
          className={`bg-emerald-brand-900 text-white ${
            headerClassName || "px-5 sm:px-6 py-4"
          } rounded-t-3xl flex items-center justify-between gap-3 shrink-0 ${
            printable ? "print:hidden" : ""
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {icon && <span className="shrink-0">{icon}</span>}
            <div className="min-w-0">
              <h3 className="font-heading text-base sm:text-lg font-bold truncate">
                {title}
              </h3>
              {subtitle && (
                <p className="text-xs text-emerald-200 truncate">{subtitle}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="p-1.5 rounded-lg hover:bg-white/15 transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className={bodyClassName || undefined}>{children}</div>

        {footer && (
          <div
            className={`${
              footerClassName || "px-5 sm:px-6 py-3.5"
            } bg-slate-50 border-t border-slate-200 rounded-b-3xl shrink-0 ${
              printable ? "print:hidden" : ""
            }`}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
