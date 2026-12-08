"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type {
  DownloadCategory,
  GalleryCategory,
  InfoModalContent,
  Language,
  MarksheetViewData,
  MessageTabKey,
  RecordTabKey,
  ResultCategoryKey,
} from "@/types";

interface SiteUIContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  isLangTransitioning: boolean;

  isMobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;

  isAdmissionOpen: boolean;
  openAdmissionModal: () => void;
  closeAdmissionModal: () => void;

  isLoginOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;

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

export function SiteUIProvider({ children }: { children: ReactNode }) {
  // Always defaults to Bangla ("bn") on first visit
  const [language, setLanguageState] = useState<Language>("bn");
  const [isLangTransitioning, setIsLangTransitioning] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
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
      document.documentElement.lang = saved;
      if (saved !== "bn") {
        const rafId = requestAnimationFrame(() => {
          setLanguageState(saved);
        });
        return () => cancelAnimationFrame(rafId);
      }
    }
  }, []);

  const setLanguage = useCallback((nextLang: Language) => {
    setIsLangTransitioning(true);
    setTimeout(() => {
      setLanguageState(nextLang);
      document.documentElement.lang = nextLang;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {
        // Ignore storage errors
      }
      setIsLangTransitioning(false);
    }, 120);
  }, []);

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

  const openLoginModal = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsLoginOpen(true);
  }, []);
  const closeLoginModal = useCallback(() => setIsLoginOpen(false), []);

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
        isMobileMenuOpen,
        openMobileMenu,
        closeMobileMenu,
        toggleMobileMenu,
        isAdmissionOpen,
        openAdmissionModal,
        closeAdmissionModal,
        isLoginOpen,
        openLoginModal,
        closeLoginModal,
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
      {children}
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
