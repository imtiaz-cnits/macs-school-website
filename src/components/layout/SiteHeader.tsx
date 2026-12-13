"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { TopUtilityBar } from "./TopUtilityBar";
import { BrandHeader } from "./BrandHeader";
import { MainNavbar } from "./MainNavbar";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const isPortalShellHidden =
    pathname === "/login" || pathname.startsWith("/portal");
  const topBarRef = useRef<HTMLDivElement>(null);
  const [topBarHeight, setTopBarHeight] = useState<number>(37);

  useEffect(() => {
    if (isPortalShellHidden) return;
    const el = topBarRef.current;
    if (!el) return;

    const updateHeight = () => {
      const next = Math.round(el.getBoundingClientRect().height);
      if (next > 0) {
        setTopBarHeight(next);
      }
    };

    updateHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [isPortalShellHidden]);

  if (isPortalShellHidden) return null;

  return (
    <>
      {/* 1. Sticky Top Utility Information Bar */}
      <div ref={topBarRef} className="print:hidden sticky top-0 z-50">
        <TopUtilityBar />
      </div>

      {/* 2. Scenic Animated Brand Header (Scrolls away smoothly underneath TopUtilityBar) */}
      <header className="print:hidden relative z-10">
        <BrandHeader />
      </header>

      {/* 3. Sticky Main Navigation Bar (Locks flush below Sticky TopUtilityBar on scroll) */}
      <div
        style={{ top: `${topBarHeight}px` }}
        className="print:hidden sticky z-40 shadow-md"
      >
        <MainNavbar />
      </div>

      {/* 4. Mobile Off-Canvas Drawer */}
      <MobileNavDrawer />
    </>
  );
}
