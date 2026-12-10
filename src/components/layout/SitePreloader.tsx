"use client";

import { useEffect, useState } from "react";
import schoolLogo from "@/assets/logo.png";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { useSiteUI } from "@/context/SiteUIContext";

/**
 * Modern 3-second Logo Preloader displayed on initial load and full page reload.
 */
export function SitePreloader() {
  const { markPreloaderDone } = useSiteUI();
  const [phase, setPhase] = useState<"showing" | "fading" | "hidden">("showing");

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const fadeTimer = setTimeout(() => {
      setPhase("fading");
    }, 2600);

    const hideTimer = setTimeout(() => {
      setPhase("hidden");
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      markPreloaderDone();
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [markPreloaderDone]);

  if (phase === "hidden") return null;

  return (
    <div
      role="status"
      aria-label="ওয়েবসাইট লোড হচ্ছে"
      className={`print:hidden fixed inset-0 w-screen h-screen overflow-hidden z-[100] bg-gradient-to-br from-emerald-brand-950 via-emerald-brand-900 to-emerald-brand-950 flex flex-col items-center justify-center p-6 transition-all duration-400 ease-out ${
        phase === "fading"
          ? "opacity-0 scale-105 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Clean Logo Crest with Orbital Ring (No Overlay / No Shadow Box) */}
      <div className="relative flex items-center justify-center">
        <span className="pointer-events-none absolute w-36 h-36 sm:w-40 sm:h-40 rounded-full border-2 border-dashed border-amber-brand-400/60 animate-spin [animation-duration:10s]" />
        <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-2.5 ring-4 ring-amber-brand-400/80 flex items-center justify-center overflow-hidden animate-scale-in">
          <OptimizedImage
            src={schoolLogo}
            alt="MACS School & College"
            width={112}
            height={112}
            priority
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Institution Title */}
      <div className="mt-7 text-center space-y-1.5 animate-slide-up">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
          ম্যাকস স্কুল এন্ড কলেজ
        </h1>
        <p className="font-english text-xs sm:text-sm font-semibold text-amber-brand-300 tracking-wide">
          MACS School &amp; College • Est. 2007
        </p>
        <p className="text-xs text-emerald-200/90">
          জালালপুর, পাবনা সদর, পাবনা
        </p>
      </div>

      {/* Smooth 3-second Progress Bar */}
      <div className="mt-6 w-48 sm:w-56 h-1.5 rounded-full bg-white/15 overflow-hidden">
        <div className="h-full w-full origin-left rounded-full bg-gradient-to-r from-amber-brand-400 via-amber-brand-300 to-emerald-400 animate-preloader-bar" />
      </div>
    </div>
  );
}
