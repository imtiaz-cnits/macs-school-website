"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, UI_LABELS, tText } from "@/data/siteData";

export function FloatingActionButtons() {
  const pathname = usePathname();
  const isPortalShellHidden =
    pathname === "/login" || pathname.startsWith("/portal");
  const { language } = useSiteUI();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (isPortalShellHidden) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          : 0;

      setShowBackToTop(scrollTop > 240);
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isPortalShellHidden]);

  if (isPortalShellHidden) return null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <div className="print:hidden fixed bottom-5 right-4 sm:right-5 z-40 flex flex-col items-end gap-3">
      {/* 1. Animated WhatsApp Floating Button — glides down to bottom when Back-to-Top is hidden, rises smoothly when Back-to-Top appears */}
      <div
        className={`transition-transform duration-300 ease-out ${
          showBackToTop ? "translate-y-0" : "translate-y-[60px]"
        }`}
      >
        <a
          href={SITE_INFO.whatsappGroupUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tText(UI_LABELS.footer.whatsappTooltip, language)}
          className="group relative flex items-center justify-center animate-float-gentle"
        >
          {/* Hover Tooltip */}
          <span className="pointer-events-none hidden sm:inline-flex items-center absolute right-14 whitespace-nowrap px-3 py-1.5 rounded-xl bg-slate-900/95 text-white text-xs font-heading font-semibold shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
            {tText(UI_LABELS.footer.whatsappTooltip, language)}
          </span>

          {/* Pulsing Halo */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping [animation-duration:2.6s]" />

          {/* Core WhatsApp Circle */}
          <span className="relative w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg shadow-[#25D366]/35 flex items-center justify-center ring-2 ring-white group-hover:scale-110 transition-all duration-200">
            <svg
              viewBox="0 0 32 32"
              className="w-6 h-6 fill-current"
              aria-hidden="true"
            >
              <path d="M16.01 3.2C8.95 3.2 3.2 8.94 3.2 16c0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75A12.75 12.75 0 0 0 16.01 28.8C23.06 28.8 28.8 23.06 28.8 16S23.06 3.2 16.01 3.2Zm0 23.43a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.62 10.62 0 1 1 8.95 4.93Zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
            </svg>
          </span>
        </a>
      </div>

      {/* 2. Modern Animated Back-to-Top Button with Scroll Progress Ring */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={tText(UI_LABELS.footer.backToTop, language)}
        className={`group relative w-12 h-12 rounded-full bg-emerald-brand-900 hover:bg-emerald-brand-800 text-white shadow-xl shadow-emerald-brand-950/30 flex items-center justify-center transition-all duration-300 ease-out cursor-pointer ${
          showBackToTop
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-75 pointer-events-none"
        }`}
      >
        <svg
          className="absolute inset-0 w-12 h-12 -rotate-90"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="3"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>
        <ArrowUp className="w-5 h-5 text-amber-brand-300 group-hover:-translate-y-0.5 transition-transform duration-200 relative z-10" />
      </button>
    </div>
  );
}
