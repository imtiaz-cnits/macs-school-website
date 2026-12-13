"use client";

import type { ReactNode } from "react";
import { useSiteUI } from "@/context/SiteUIContext";

export function MainContentWrapper({ children }: { children: ReactNode }) {
  const { isLangTransitioning } = useSiteUI();

  return (
    <main
      className={`transition-opacity duration-200 ${
        isLangTransitioning ? "opacity-75" : "opacity-100"
      }`}
    >
      {children}
    </main>
  );
}
