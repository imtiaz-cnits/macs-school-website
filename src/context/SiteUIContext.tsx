"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import type {
  DownloadCategory,
  GalleryCategory,
  InfoModalContent,
  Language,
  MarksheetViewData,
  MessageTabKey,
  NavMenuKey,
  RecordTabKey,
  ResultCategoryKey,
} from "@/types";

interface SiteUIContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  isLangTransitioning: boolean;

  isPreloaderDone: boolean;
  markPreloaderDone: () => void;

  activeNavKey: NavMenuKey;
  selectNavKey: (key: NavMenuKey) => void;
  registerNavSection: (sectionId: string, navKey: NavMenuKey, el: HTMLElement | null) => void;

  isMobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;

  isAdmissionOpen: boolean;
  openAdmissionModal: () => void;
  closeAdmissionModal: () => void;

  isStudentLoggedIn: boolean;
  setIsStudentLoggedIn: (loggedIn: boolean) => void;

  infoModal: InfoModalContent | null;
  openInfoModal: (content: InfoModalContent) => void;
  closeInfoModal: () => void;

  marksheetData: MarksheetViewData | null;
  openMarksheetModal: (data: MarksheetViewData) => void;
  closeMarksheetModal: () => void;

  galleryModalIndex: number | null;
  openGalleryModal: (index: number) => void;
  closeGalleryModal: () => void;

  activeDownloadCategory: DownloadCategory | null;
  openDownloadCategoryModal: (category: DownloadCategory) => void;
  closeDownloadCategoryModal: () => void;

  activeMessageTab: MessageTabKey;
  setActiveMessageTab: (tab: MessageTabKey) => void;

  activeRecordTab: RecordTabKey;
  setActiveRecordTab: (tab: RecordTabKey) => void;

  activeGalleryCat: GalleryCategory;
  setActiveGalleryCat: (cat: GalleryCategory) => void;

  activeResultCat: ResultCategoryKey;
  setActiveResultCat: (cat: ResultCategoryKey) => void;
}

const SiteUIContext = createContext<SiteUIContextValue | null>(null);

const LANG_STORAGE_KEY = "macs_site_language";

/**
 * Dynamically binds the active Primary (Heading) and Secondary (Body) fonts
 * on the root <html> element whenever the site language changes:
 * - English ("en"): Primary = Geologica, Secondary = Google Sans
 * - Bangla  ("bn"): Primary = Hind Siliguri, Secondary = Noto Sans Bengali
 */
function syncDocumentLanguageFonts(lang: Language) {
  const root = document.documentElement;
  root.lang = lang;
  if (lang === "en") {
    root.style.setProperty(
      "--macs-font-primary",
      "var(--font-geologica), var(--font-google-sans), sans-serif",
    );
    root.style.setProperty(
      "--macs-font-secondary",
      "var(--font-google-sans), var(--font-geologica), sans-serif",
    );
  } else {
    root.style.setProperty(
      "--macs-font-primary",
      "var(--font-hind-siliguri), var(--font-geologica), sans-serif",
    );
    root.style.setProperty(
      "--macs-font-secondary",
      "var(--font-noto-bengali), var(--font-google-sans), sans-serif",
    );
  }
}

export function SiteUIProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Always defaults to Bangla ("bn") on first visit
  const [language, setLanguageState] = useState<Language>("bn");
  const [isLangTransitioning, setIsLangTransitioning] = useState(false);
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);

  const [homeActiveNav, setHomeActiveNav] = useState<NavMenuKey>("home");
  const sectionsMapRef = useRef<Map<string, { el: HTMLElement; navKey: NavMenuKey }>>(
    new Map(),
  );
  const manualNavLockUntilRef = useRef<number>(0);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isStudentLoggedIn, setIsStudentLoggedIn] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalContent | null>(null);
  const [marksheetData, setMarksheetData] = useState<MarksheetViewData | null>(
    null,
  );
  const [galleryModalIndex, setGalleryModalIndex] = useState<number | null>(
    null,
  );
  const [activeDownloadCategory, setActiveDownloadCategory] =
    useState<DownloadCategory | null>(null);

  const [activeMessageTab, setActiveMessageTab] =
    useState<MessageTabKey>("principal");
  const [activeRecordTab, setActiveRecordTab] =
    useState<RecordTabKey>("principals");
  const [activeGalleryCat, setActiveGalleryCat] =
    useState<GalleryCategory>("all");
  const [activeResultCat, setActiveResultCat] =
    useState<ResultCategoryKey>("institute");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      saved = null;
    }

    if (saved === "bn" || saved === "en") {
      syncDocumentLanguageFonts(saved);
      if (saved !== "bn") {
        const rafId = requestAnimationFrame(() => {
          setLanguageState(saved);
        });
        return () => cancelAnimationFrame(rafId);
      }
    } else {
      syncDocumentLanguageFonts("bn");
    }
  }, []);

  useEffect(() => {
    syncDocumentLanguageFonts(language);
  }, [language]);

  useEffect(() => {
    const hasHint = document.cookie
      .split(";")
      .some((entry) => entry.trim() === "macs_student_logged_in=1");
    const rafId = requestAnimationFrame(() => {
      setIsStudentLoggedIn(hasHint);
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  const registerNavSection = useCallback(
    (sectionId: string, navKey: NavMenuKey, el: HTMLElement | null) => {
      if (el) {
        sectionsMapRef.current.set(sectionId, { el, navKey });
      } else {
        sectionsMapRef.current.delete(sectionId);
      }
    },
    [],
  );

  const selectNavKey = useCallback((key: NavMenuKey) => {
    manualNavLockUntilRef.current = Date.now() + 850;
    setHomeActiveNav(key);
  }, []);

  // ScrollSpy on Homepage ("/") to highlight active menu item as sections scroll into view
  useEffect(() => {
    if (pathname !== "/") return;

    let rafId = 0;

    const detectActiveSection = () => {
      rafId = 0;
      if (Date.now() < manualNavLockUntilRef.current) return;

      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setHomeActiveNav((prev) => (prev === "home" ? prev : "home"));
        return;
      }

      const activationOffset = 175;
      const entries = Array.from(sectionsMapRef.current.values())
        .map(({ el, navKey }) => ({
          navKey,
          top: el.getBoundingClientRect().top,
        }))
        .sort((a, b) => a.top - b.top);

      let detected: NavMenuKey = "home";
      for (const entry of entries) {
        if (entry.top <= activationOffset) {
          detected = entry.navKey;
        }
      }

      // If near the very bottom of the page, activate the last registered section ("links")
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + scrollY >= docHeight - 40 && entries.length > 0) {
        detected = entries[entries.length - 1].navKey;
      }

      setHomeActiveNav((prev) => (prev === detected ? prev : detected));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(detectActiveSection);
      }
    };

    rafId = requestAnimationFrame(detectActiveSection);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  const activeNavKey: NavMenuKey =
    pathname.startsWith("/login") || pathname.startsWith("/portal")
      ? "login"
      : pathname.startsWith("/contact")
        ? "contact"
        : pathname.startsWith("/notices")
          ? "notices"
          : homeActiveNav;

  const setLanguage = useCallback((nextLang: Language) => {
    setIsLangTransitioning(true);
    setTimeout(() => {
      setLanguageState(nextLang);
      syncDocumentLanguageFonts(nextLang);
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {
        // Ignore storage errors
      }
      setIsLangTransitioning(false);
    }, 120);
  }, []);

  const markPreloaderDone = useCallback(() => setIsPreloaderDone(true), []);

  const openMobileMenu = useCallback(() => setIsMobileMenuOpen(true), []);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);
  const toggleMobileMenu = useCallback(
    () => setIsMobileMenuOpen((prev) => !prev),
    [],
  );

  const openAdmissionModal = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsAdmissionOpen(true);
  }, []);
  const closeAdmissionModal = useCallback(() => setIsAdmissionOpen(false), []);

  const openInfoModal = useCallback((content: InfoModalContent) => {
    setIsMobileMenuOpen(false);
    setInfoModal(content);
  }, []);
  const closeInfoModal = useCallback(() => setInfoModal(null), []);

  const openMarksheetModal = useCallback((data: MarksheetViewData) => {
    setMarksheetData(data);
  }, []);
  const closeMarksheetModal = useCallback(() => setMarksheetData(null), []);

  const openGalleryModal = useCallback((index: number) => {
    setGalleryModalIndex(index);
  }, []);
  const closeGalleryModal = useCallback(() => setGalleryModalIndex(null), []);

  const openDownloadCategoryModal = useCallback((category: DownloadCategory) => {
    setActiveDownloadCategory(category);
  }, []);
  const closeDownloadCategoryModal = useCallback(
    () => setActiveDownloadCategory(null),
    [],
  );

  return (
    <SiteUIContext.Provider
      value={{
        language,
        setLanguage,
        isLangTransitioning,
        isPreloaderDone,
        markPreloaderDone,
        activeNavKey,
        selectNavKey,
        registerNavSection,
        isMobileMenuOpen,
        openMobileMenu,
        closeMobileMenu,
        toggleMobileMenu,
        isAdmissionOpen,
        openAdmissionModal,
        closeAdmissionModal,
        isStudentLoggedIn,
        setIsStudentLoggedIn,
        infoModal,
        openInfoModal,
        closeInfoModal,
        marksheetData,
        openMarksheetModal,
        closeMarksheetModal,
        galleryModalIndex,
        openGalleryModal,
        closeGalleryModal,
        activeDownloadCategory,
        openDownloadCategoryModal,
        closeDownloadCategoryModal,
        activeMessageTab,
        setActiveMessageTab,
        activeRecordTab,
        setActiveRecordTab,
        activeGalleryCat,
        setActiveGalleryCat,
        activeResultCat,
        setActiveResultCat,
      }}
    >
      <div className={!isPreloaderDone ? "h-screen overflow-hidden" : undefined}>
        {children}
      </div>
    </SiteUIContext.Provider>
  );
}

export function useSiteUI() {
  const ctx = useContext(SiteUIContext);
  if (!ctx) {
    throw new Error("useSiteUI must be used inside SiteUIProvider");
  }
  return ctx;
}
