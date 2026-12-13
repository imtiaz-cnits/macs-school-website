"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Award,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  Home,
  Loader2,
  LogOut,
  MapPin,
  Printer,
  Receipt,
  RefreshCw,
  Search,
  ShieldCheck,
  Sun,
  User,
  Users,
  UserSquare2,
  Wallet,
} from "lucide-react";
import schoolLogo from "@/assets/logo.png";
import { BrandEmblem } from "@/components/layout/BrandEmblem";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  ResponsiveTable,
  type TableColumn,
} from "@/components/ui/ResponsiveTable";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { StudentPortalSceneBg } from "./StudentPortalSceneBg";
import {
  StudentTablePrintSheet,
  type FlattenedPrintResultRow,
  type PortalPrintReportType,
} from "./StudentTablePrintSheet";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, tText } from "@/data/siteData";
import { getCurrentYear, toBengaliDigits } from "@/lib/dateUtils";
import {
  buildStudentInfoRows,
  type StudentPortalSectionId,
} from "@/data/studentPortalData";
import type { SelectOption } from "@/types";
import type {
  StudentPortalAttendanceData,
  StudentPortalAttendanceRecord,
  StudentPortalAttendanceStatus,
  StudentPortalExamResult,
  StudentPortalFeeInvoice,
  StudentPortalFeeInvoiceStatus,
  StudentPortalFeeReceipt,
  StudentPortalFeesData,
  StudentPortalModulesAvailable,
  StudentPortalProfile,
  StudentPortalResultsData,
} from "@/types/studentPortal";

interface StudentPortalDashboardProps {
  profile: StudentPortalProfile;
  modulesAvailable: StudentPortalModulesAvailable;
  initialAttendance: StudentPortalAttendanceData | null;
  initialResults: StudentPortalResultsData | null;
  initialFees: StudentPortalFeesData | null;
}

const SECTION_ORDER: StudentPortalSectionId[] = [
  "section-info",
  "section-attendance",
  "section-result",
  "section-fee",
];

const ATTENDANCE_BADGE_MAP: Record<
  StudentPortalAttendanceStatus,
  { cls: string; labelBn: string; labelEn: string }
> = {
  Present: {
    cls: "bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200",
    labelBn: "উপস্থিত (Present)",
    labelEn: "Present",
  },
  Late: {
    cls: "bg-amber-brand-100 text-amber-brand-800 border border-amber-brand-300",
    labelBn: "বিলম্ব (Late)",
    labelEn: "Late",
  },
  Absent: {
    cls: "bg-rose-100 text-rose-700 border border-rose-200",
    labelBn: "অনুপস্থিত (Absent)",
    labelEn: "Absent",
  },
  Leave: {
    cls: "bg-sky-100 text-sky-800 border border-sky-200",
    labelBn: "ছুটি (Leave)",
    labelEn: "Leave",
  },
  Pending: {
    cls: "bg-slate-100 text-slate-700 border border-slate-200",
    labelBn: "অপেক্ষমাণ (Pending)",
    labelEn: "Pending",
  },
};

const FEE_STATUS_BADGE_MAP: Record<
  StudentPortalFeeInvoiceStatus,
  { cls: string; labelBn: string; labelEn: string }
> = {
  Paid: {
    cls: "bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200",
    labelBn: "পরিশোধিত",
    labelEn: "PAID",
  },
  Partial: {
    cls: "bg-amber-brand-100 text-amber-brand-800 border border-amber-brand-300",
    labelBn: "আংশিক",
    labelEn: "PARTIAL",
  },
  Unpaid: {
    cls: "bg-rose-100 text-rose-700 border border-rose-200",
    labelBn: "অপরিশোধিত",
    labelEn: "UNPAID",
  },
  Overdue: {
    cls: "bg-rose-600 text-white border border-rose-700",
    labelBn: "মেয়াদোত্তীর্ণ",
    labelEn: "OVERDUE",
  },
};

const MONTH_NAMES_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const MONTH_NAMES_BN = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
] as const;

const DAY_NAME_BN: Record<string, string> = {
  Sunday: "রবিবার",
  Monday: "সোমবার",
  Tuesday: "মঙ্গলবার",
  Wednesday: "বুধবার",
  Thursday: "বৃহস্পতিবার",
  Friday: "শুক্রবার",
  Saturday: "শনিবার",
};

function formatYearMonthLabel(ym: string, isBn: boolean): string {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(ym);
  if (!match) return ym;
  const year = match[1];
  const monthIdx = Number.parseInt(match[2], 10) - 1;
  if (isBn) {
    return `${MONTH_NAMES_BN[monthIdx] ?? ym} ${toBengaliDigits(year)}`;
  }
  return `${MONTH_NAMES_EN[monthIdx] ?? ym} ${year}`;
}

function formatBdtAmount(amount: number, decimals = 0): string {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatProfileDob(dob: string | null | undefined, isBn: boolean): string | null {
  const clean = (dob ?? "").trim();
  if (!clean) return null;

  const isoMatch = /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])/.exec(clean);
  if (!isoMatch) return clean;

  const year = isoMatch[1];
  const monthIdx = Number.parseInt(isoMatch[2], 10) - 1;
  const day = isoMatch[3];

  if (isBn) {
    return `${toBengaliDigits(day)} ${MONTH_NAMES_BN[monthIdx] ?? isoMatch[2]} ${toBengaliDigits(year)}`;
  }

  const shortMonth = (MONTH_NAMES_EN[monthIdx] ?? isoMatch[2]).slice(0, 3);
  return `${day} ${shortMonth} ${year}`;
}

function formatProfileGender(
  gender: string | null | undefined,
  isBn: boolean,
): string | null {
  const clean = (gender ?? "").trim();
  if (!clean) return null;
  if (!isBn) return clean;

  const normalized = clean.toLowerCase();
  if (normalized === "male") return "ছেলে (Male)";
  if (normalized === "female") return "মেয়ে (Female)";
  if (normalized === "other") return "অন্যান্য (Other)";
  return clean;
}

function formatProfileReligion(
  religion: string | null | undefined,
  isBn: boolean,
): string | null {
  const clean = (religion ?? "").trim();
  if (!clean) return null;
  if (!isBn) return clean;

  const normalized = clean.toLowerCase();
  if (normalized === "islam") return "ইসলাম";
  if (normalized === "hinduism" || normalized === "hindu") return "হিন্দু";
  if (normalized === "christianity" || normalized === "christian") {
    return "খ্রিস্টান";
  }
  if (normalized === "buddhism" || normalized === "buddhist") return "বৌদ্ধ";
  return clean;
}

function normalizeAddressCompare(value: string | null | undefined): string {
  return (value ?? "").trim().replace(/\s+/g, " ").toLowerCase();
}

function ProfileInfoCard({
  icon,
  iconBgClass,
  title,
  subtitle,
  children,
}: {
  icon: ReactNode;
  iconBgClass: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4 sm:p-5 space-y-3 flex flex-col">
      <div className="flex items-center gap-2.5 border-b border-slate-200/70 pb-2.5">
        <span
          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${iconBgClass}`}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-sm font-extrabold text-slate-900 leading-tight truncate">
            {title}
          </h3>
          <p className="font-english text-[11px] font-semibold text-slate-500 truncate">
            {subtitle}
          </p>
        </div>
      </div>
      <dl className="divide-y divide-slate-100 flex-1">{children}</dl>
    </div>
  );
}

function ProfileFieldRow({
  label,
  value,
  subNote,
  valueClassName,
}: {
  label: string;
  value: ReactNode;
  subNote?: string;
  valueClassName?: string;
}) {
  const isEmpty =
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "");

  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 py-1.5 first:pt-0 last:pb-0">
      <dt className="text-xs font-semibold text-slate-500 shrink-0">{label}</dt>
      <dd className="min-w-0 sm:text-right">
        {isEmpty ? (
          <span className="text-xs sm:text-sm font-medium text-slate-400">
            —
          </span>
        ) : (
          <div
            className={`text-xs sm:text-sm font-bold text-slate-900 break-words ${valueClassName ?? ""}`}
          >
            {value}
          </div>
        )}
        {subNote && (
          <p className="text-[11px] font-medium text-emerald-brand-700/90 mt-0.5 leading-snug">
            {subNote}
          </p>
        )}
      </dd>
    </div>
  );
}

function renderParentName(
  en: string | null | undefined,
  bn: string | null | undefined,
  isBn: boolean,
): ReactNode {
  const cleanEn = (en ?? "").trim();
  const cleanBn = (bn ?? "").trim();
  if (!cleanEn && !cleanBn) return null;

  if (cleanEn && cleanBn && cleanEn !== cleanBn) {
    return isBn ? (
      <span className="inline-flex flex-col sm:items-end">
        <span>{cleanBn}</span>
        <span className="font-english text-[11px] font-semibold text-slate-500">
          {cleanEn}
        </span>
      </span>
    ) : (
      <span className="inline-flex flex-col sm:items-end">
        <span className="font-english">{cleanEn}</span>
        <span className="font-heading text-[11px] font-semibold text-slate-500">
          {cleanBn}
        </span>
      </span>
    );
  }

  return (
    <span className={cleanEn && !cleanBn ? "font-english" : undefined}>
      {isBn ? cleanBn || cleanEn : cleanEn || cleanBn}
    </span>
  );
}

function FallbackStudentAvatarSvg() {
  return (
    <svg
      className="w-full h-full block"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="100" height="100" fill="#FEF3C7" />
      <circle cx="50" cy="36" r="19" fill="#FDBA74" />
      <path d="M29 34 Q50 10 71 34 L75 62 L25 62 Z" fill="#1E293B" />
      <circle cx="50" cy="37" r="15" fill="#FDBA74" />
      <circle cx="44.5" cy="35" r="1.8" fill="#0F172A" />
      <circle cx="55.5" cy="35" r="1.8" fill="#0F172A" />
      <path
        d="M45 43.5 Q50 47.5 55 43.5"
        stroke="#9A3412"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M20 98 C22 68, 78 68, 80 98 Z" fill="#065F46" />
      <polygon points="41,68 59,68 50,86" fill="#FFFFFF" />
    </svg>
  );
}

function ComingSoonModulePanel({
  isBn,
  titleBn,
  titleEn,
  descriptionBn,
  descriptionEn,
}: {
  isBn: boolean;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
}) {
  return (
    <ScrollReveal variant="up" delay={75}>
      <div className="bg-slate-50/90 border border-dashed border-emerald-brand-300/80 rounded-2xl p-6 sm:p-8 text-center space-y-2.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-brand-100 border border-amber-brand-300 text-amber-brand-900 font-heading text-[11px] font-bold">
          <Clock className="w-3.5 h-3.5 text-amber-brand-700" />
          <span>{isBn ? "শীঘ্রই যুক্ত হবে" : "Coming Soon"}</span>
        </span>
        <h3 className="font-heading text-base sm:text-lg font-extrabold text-slate-900">
          {isBn ? titleBn : titleEn}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          {isBn ? descriptionBn : descriptionEn}
        </p>
      </div>
    </ScrollReveal>
  );
}

function ModuleRetryPanel({
  isBn,
  isLoading,
  messageBn,
  messageEn,
  onRetry,
}: {
  isBn: boolean;
  isLoading: boolean;
  messageBn: string;
  messageEn: string;
  onRetry: () => void;
}) {
  return (
    <div className="bg-amber-brand-50/70 border border-amber-brand-300/80 rounded-2xl p-6 text-center space-y-3">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-amber-brand-300 text-amber-brand-800 text-xs font-bold">
        <AlertCircle className="w-3.5 h-3.5" />
        <span>
          {isBn ? "তথ্য লোড করা যায়নি" : "Temporarily Unavailable"}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-slate-700 max-w-md mx-auto">
        {isBn ? messageBn : messageEn}
      </p>
      <button
        type="button"
        disabled={isLoading}
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-900 disabled:opacity-60 text-white font-heading font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer"
      >
        <RefreshCw
          className={`w-3.5 h-3.5 text-amber-brand-300 ${isLoading ? "animate-spin" : ""}`}
        />
        <span>{isBn ? "আবার চেষ্টা করুন" : "Retry"}</span>
      </button>
    </div>
  );
}

export function StudentPortalDashboard({
  profile,
  modulesAvailable,
  initialAttendance,
  initialResults,
  initialFees,
}: StudentPortalDashboardProps) {
  const router = useRouter();
  const { language, setIsStudentLoggedIn } = useSiteUI();
  const isBn = language === "bn";
  const currentYear = getCurrentYear();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [photoLoadFailed, setPhotoLoadFailed] = useState(false);

  // Live module state (hydrated from SSR, refreshable via same-origin BFF)
  const [attendanceData, setAttendanceData] =
    useState<StudentPortalAttendanceData | null>(initialAttendance);
  const [isLoadingAttendance, setIsLoadingAttendance] = useState(false);
  const [attendanceFetchError, setAttendanceFetchError] = useState(false);

  const [resultsData, setResultsData] =
    useState<StudentPortalResultsData | null>(initialResults);
  const [isLoadingResults, setIsLoadingResults] = useState(false);

  const [feesData, setFeesData] = useState<StudentPortalFeesData | null>(
    initialFees,
  );
  const [isLoadingFees, setIsLoadingFees] = useState(false);

  // Active sticky tab & Scroll-Spy refs
  const [activeSection, setActiveSection] =
    useState<StudentPortalSectionId>("section-info");
  const sectionRefs = useRef<
    Record<StudentPortalSectionId, HTMLElement | null>
  >({
    "section-info": null,
    "section-attendance": null,
    "section-result": null,
    "section-fee": null,
  });
  const manualScrollLockRef = useRef<number>(0);

  // Section 2: Attendance status filter
  const [attStatusFilter, setAttStatusFilter] = useState("all");

  // Section 3: Results filters & Marksheet modal
  const [resExamFilter, setResExamFilter] = useState("all");
  const [resSubjectSearch, setResSubjectSearch] = useState("");
  const [selectedExam, setSelectedExam] =
    useState<StudentPortalExamResult | null>(null);

  // Section 4: Fees filters & Receipt modal
  const [feeTypeFilter, setFeeTypeFilter] = useState("all");
  const [feeStatusFilter, setFeeStatusFilter] = useState("all");
  const [feeSearch, setFeeSearch] = useState("");
  const [selectedReceipt, setSelectedReceipt] =
    useState<StudentPortalFeeReceipt | null>(null);

  // In-page A4 print state (prints cleanly in same tab via window.print)
  const [activePrintReport, setActivePrintReport] =
    useState<PortalPrintReportType | null>(null);

  const hasPrintableOverlay =
    selectedExam !== null ||
    selectedReceipt !== null ||
    activePrintReport !== null;

  useEffect(() => {
    setIsStudentLoggedIn(true);
  }, [setIsStudentLoggedIn]);

  useEffect(() => {
    const handleAfterPrint = () => {
      setActivePrintReport(null);
    };
    window.addEventListener("afterprint", handleAfterPrint);
    return () => window.removeEventListener("afterprint", handleAfterPrint);
  }, []);

  const handleUnauthorized = useCallback(() => {
    setIsStudentLoggedIn(false);
    router.replace("/login");
    router.refresh();
  }, [router, setIsStudentLoggedIn]);

  const fetchAttendanceMonth = useCallback(
    async (month?: string) => {
      setIsLoadingAttendance(true);
      setAttendanceFetchError(false);
      try {
        const url = month
          ? `/api/student/attendance?month=${encodeURIComponent(month)}`
          : "/api/student/attendance";
        const res = await fetch(url, {
          method: "GET",
          credentials: "same-origin",
          headers: { Accept: "application/json" },
        });
        if (res.status === 401) {
          handleUnauthorized();
          return;
        }
        if (!res.ok) {
          setAttendanceFetchError(true);
          return;
        }
        const json = (await res.json()) as {
          data?: StudentPortalAttendanceData;
        };
        if (json.data) {
          setAttendanceData(json.data);
          setAttStatusFilter("all");
        }
      } catch {
        setAttendanceFetchError(true);
      } finally {
        setIsLoadingAttendance(false);
      }
    },
    [handleUnauthorized],
  );

  const retryResults = useCallback(async () => {
    setIsLoadingResults(true);
    try {
      const res = await fetch("/api/student/results", {
        method: "GET",
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      if (!res.ok) return;
      const json = (await res.json()) as { data?: StudentPortalResultsData };
      if (json.data) {
        setResultsData(json.data);
      }
    } finally {
      setIsLoadingResults(false);
    }
  }, [handleUnauthorized]);

  const retryFees = useCallback(async () => {
    setIsLoadingFees(true);
    try {
      const res = await fetch("/api/student/fees", {
        method: "GET",
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      if (!res.ok) return;
      const json = (await res.json()) as { data?: StudentPortalFeesData };
      if (json.data) {
        setFeesData(json.data);
      }
    } finally {
      setIsLoadingFees(false);
    }
  }, [handleUnauthorized]);

  const triggerTablePrint = useCallback((reportType: PortalPrintReportType) => {
    setSelectedExam(null);
    setSelectedReceipt(null);
    setActivePrintReport(reportType);
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.print();
      }, 100);
    });
  }, []);

  const handleLogout = useCallback(async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      await fetch("/api/student/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          Accept: "application/json",
        },
      });
    } catch {
      // Proceed with local UI cleanup even if network failed
    } finally {
      handleUnauthorized();
    }
  }, [isLoggingOut, handleUnauthorized]);

  // Scroll-Spy synced cleanly to the 4 horizontal tabs
  useEffect(() => {
    let rafId = 0;

    const updateActiveFromScroll = () => {
      rafId = 0;
      if (Date.now() < manualScrollLockRef.current) return;

      const offset = 160;
      let detected: StudentPortalSectionId = "section-info";

      for (const id of SECTION_ORDER) {
        const el = sectionRefs.current[id];
        if (el && el.getBoundingClientRect().top <= offset) {
          detected = id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        detected = "section-fee";
      }

      setActiveSection((prev) => (prev === detected ? prev : detected));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActiveFromScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = useCallback((sectionId: StudentPortalSectionId) => {
    setActiveSection(sectionId);
    const target = sectionRefs.current[sectionId];
    if (target) {
      manualScrollLockRef.current = Date.now() + 850;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Section 1: Structured profile rows for A4 Profile Print
  const profilePrintRows = useMemo(
    () => buildStudentInfoRows(profile),
    [profile],
  );

  // Section 2: Attendance options & filtered records
  const attendanceMonthOptions: SelectOption[] = useMemo(() => {
    const months = attendanceData?.availableMonths ?? [];
    const current = attendanceData?.selectedMonth;
    const list =
      current && !months.includes(current) ? [current, ...months] : months;
    return list.map((ym) => ({
      value: ym,
      label: formatYearMonthLabel(ym, isBn),
    }));
  }, [attendanceData, isBn]);

  const attendanceStatusOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব স্ট্যাটাস (All)" : "All Status" },
      { value: "Present", label: isBn ? "উপস্থিত (Present)" : "Present" },
      { value: "Late", label: isBn ? "বিলম্ব (Late)" : "Late" },
      { value: "Absent", label: isBn ? "অনুপস্থিত (Absent)" : "Absent" },
      { value: "Leave", label: isBn ? "ছুটি (Leave)" : "Leave" },
      { value: "Pending", label: isBn ? "অপেক্ষমাণ (Pending)" : "Pending" },
    ],
    [isBn],
  );

  const filteredAttendanceRecords = useMemo(() => {
    const rows = attendanceData?.records ?? [];
    if (attStatusFilter === "all") return rows;
    return rows.filter((r) => r.status === attStatusFilter);
  }, [attendanceData, attStatusFilter]);

  // Section 3: Results options & flattened subject rows
  const resultExamOptions: SelectOption[] = useMemo(() => {
    const exams = resultsData?.exams ?? [];
    return [
      { value: "all", label: isBn ? "সব পরীক্ষা (All Exams)" : "All Exams" },
      ...exams.map((exam) => ({
        value: exam.examKey,
        label: exam.examName,
      })),
    ];
  }, [resultsData, isBn]);

  const filteredResultRows: FlattenedPrintResultRow[] = useMemo(() => {
    const exams = resultsData?.exams ?? [];
    const q = resSubjectSearch.trim().toLowerCase();
    const out: FlattenedPrintResultRow[] = [];

    for (const exam of exams) {
      if (resExamFilter !== "all" && exam.examKey !== resExamFilter) continue;
      for (let i = 0; i < exam.subjects.length; i++) {
        const sub = exam.subjects[i];
        if (q) {
          const hay =
            `${exam.examName} ${sub.nameEn} ${sub.nameBn} ${sub.code ?? ""}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        out.push({
          key: `${exam.examKey}-${sub.code ?? i}-${sub.nameEn}`,
          examName: exam.examName,
          subject: sub,
        });
      }
    }

    return out;
  }, [resultsData, resExamFilter, resSubjectSearch]);

  // Section 4: Fees options & filtered invoices
  const feeTypeOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব ধরন (All Types)" : "All Types" },
      { value: "monthly", label: isBn ? "মাসিক বেতন (Monthly)" : "Monthly" },
      {
        value: "admission",
        label: isBn ? "ভর্তি ফি (Admission)" : "Admission",
      },
      { value: "exam", label: isBn ? "পরীক্ষার ফি (Exam)" : "Exam" },
      { value: "other", label: isBn ? "অন্যান্য (Other)" : "Other" },
    ],
    [isBn],
  );

  const feeStatusOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব স্ট্যাটাস (All)" : "All Status" },
      { value: "Paid", label: isBn ? "পরিশোধিত (Paid)" : "Paid" },
      { value: "Partial", label: isBn ? "আংশিক (Partial)" : "Partial" },
      { value: "Unpaid", label: isBn ? "অপরিশোধিত (Unpaid)" : "Unpaid" },
      {
        value: "Overdue",
        label: isBn ? "মেয়াদোত্তীর্ণ (Overdue)" : "Overdue",
      },
    ],
    [isBn],
  );

  const filteredFeeInvoices = useMemo(() => {
    const invoices = feesData?.invoices ?? [];
    const q = feeSearch.trim().toLowerCase();
    return invoices.filter((inv) => {
      if (feeTypeFilter !== "all" && inv.type !== feeTypeFilter) return false;
      if (feeStatusFilter !== "all" && inv.status !== feeStatusFilter)
        return false;
      if (q) {
        const hay =
          `${inv.invoiceNo} ${inv.title} ${inv.billingMonthLabel} ${inv.billingMonth}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [feesData, feeTypeFilter, feeStatusFilter, feeSearch]);

  const formatSl = (idx: number) => String(idx + 1).padStart(2, "0");

  // Table Columns: Section 2 (Attendance)
  const attendanceColumns: TableColumn<StudentPortalAttendanceRecord>[] = [
    {
      key: "sl",
      header: isBn ? "ক্রমিক" : "SL",
      headerClassName: "w-14",
      cellClassName: "font-english font-bold text-slate-500",
      render: (_row, idx) => formatSl(idx),
    },
    {
      key: "date",
      header: isBn ? "তারিখ (Date)" : "Date",
      cellClassName: "font-english font-bold text-slate-900 whitespace-nowrap",
      sortValue: (row) => row.date,
      render: (row) => row.date,
    },
    {
      key: "day",
      header: isBn ? "বার (Day)" : "Day",
      cellClassName: "text-slate-700 font-medium",
      sortValue: (row) => row.dayName ?? "",
      render: (row) =>
        row.dayName
          ? isBn
            ? (DAY_NAME_BN[row.dayName] ?? row.dayName)
            : row.dayName
          : "—",
    },
    {
      key: "inTime",
      header: isBn ? "প্রবেশ (In)" : "Check-in",
      cellClassName: "font-english text-slate-700 whitespace-nowrap",
      sortValue: (row) => row.inTime ?? "",
      render: (row) => row.inTime ?? "—",
    },
    {
      key: "outTime",
      header: isBn ? "প্রস্থান (Out)" : "Check-out",
      cellClassName: "font-english text-slate-700 whitespace-nowrap",
      sortValue: (row) => row.outTime ?? "",
      render: (row) => row.outTime ?? "—",
    },
    {
      key: "status",
      header: isBn ? "স্ট্যাটাস" : "Status",
      align: "center",
      sortValue: (row) => row.status,
      render: (row) => {
        const badge = ATTENDANCE_BADGE_MAP[row.status];
        return (
          <span
            className={`inline-flex items-center font-bold text-[11px] px-2.5 py-0.5 rounded-full whitespace-nowrap ${badge.cls}`}
          >
            {isBn ? badge.labelBn : badge.labelEn}
          </span>
        );
      },
    },
    {
      key: "slot",
      header: isBn ? "স্লট ও মন্তব্য" : "Slot & Note",
      cellClassName: "text-xs text-slate-600",
      render: (row) => (
        <div className="flex flex-wrap items-center gap-1.5">
          {row.scheduleSlotName && (
            <span className="font-english font-semibold text-slate-700">
              {row.scheduleSlotName}
            </span>
          )}
          {row.scheduleMode === "exam" && (
            <span className="font-english text-[10px] font-bold bg-amber-brand-100 text-amber-brand-800 border border-amber-brand-300 px-1.5 py-0.5 rounded">
              Exam
            </span>
          )}
          {row.isMissingOut && (
            <span className="text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded-full">
              {isBn ? "আউট পাঞ্চ নেই" : "Missing Out"}
            </span>
          )}
          {!row.scheduleSlotName &&
            row.scheduleMode !== "exam" &&
            !row.isMissingOut && <span className="text-slate-400">—</span>}
        </div>
      ),
    },
  ];

  // Table Columns: Section 3 (Exam Subject Marks)
  const resultColumns: TableColumn<FlattenedPrintResultRow>[] = [
    {
      key: "sl",
      header: isBn ? "ক্রমিক" : "SL",
      headerClassName: "w-14",
      cellClassName: "font-english font-bold text-slate-500",
      render: (_row, idx) => formatSl(idx),
    },
    {
      key: "exam",
      header: isBn ? "পরীক্ষার নাম" : "Exam",
      cellClassName: "font-english font-bold text-slate-800 whitespace-nowrap",
      sortValue: (row) => row.examName,
      render: (row) => row.examName,
    },
    {
      key: "subject",
      header: isBn ? "বিষয় (Subject)" : "Subject",
      cellClassName: "font-semibold text-slate-900",
      sortValue: (row) => (isBn ? row.subject.nameBn : row.subject.nameEn),
      render: (row) => (
        <div>
          <span>{isBn ? row.subject.nameBn : row.subject.nameEn}</span>
          {row.subject.code && (
            <span className="ml-1.5 font-english text-[10px] text-slate-400">
              ({row.subject.code})
            </span>
          )}
        </div>
      ),
    },
    {
      key: "full",
      header: isBn ? "পূর্ণমান" : "Full",
      align: "center",
      cellClassName: "font-english text-slate-600",
      sortValue: (row) => row.subject.fullMarks,
      render: (row) => row.subject.fullMarks,
    },
    {
      key: "marks",
      header: isBn ? "প্রাপ্ত নম্বর" : "Obtained",
      align: "center",
      cellClassName: "font-english font-extrabold text-slate-900",
      sortValue: (row) => row.subject.totalMark,
      render: (row) =>
        row.subject.isAbsent ? (
          <span className="text-rose-600 font-bold">ABS</span>
        ) : (
          row.subject.totalMark.toFixed(1)
        ),
    },
    {
      key: "grade",
      header: isBn ? "গ্রেড" : "Grade",
      align: "center",
      sortValue: (row) => row.subject.grade,
      render: (row) => (
        <span
          className={`font-english font-bold ${
            row.subject.grade === "F"
              ? "text-rose-600"
              : "text-emerald-brand-800"
          }`}
        >
          {row.subject.grade}
        </span>
      ),
    },
    {
      key: "gp",
      header: "GP",
      align: "center",
      cellClassName: "font-english font-bold text-slate-800",
      sortValue: (row) => row.subject.gradePoint,
      render: (row) => row.subject.gradePoint.toFixed(2),
    },
    {
      key: "status",
      header: isBn ? "স্ট্যাটাস" : "Status",
      align: "center",
      sortValue: (row) => (row.subject.passed ? "PASSED" : "FAILED"),
      render: (row) =>
        row.subject.isAbsent ? (
          <span className="font-english bg-amber-brand-100 text-amber-brand-800 border border-amber-brand-300 font-bold text-[11px] px-2.5 py-0.5 rounded-full">
            ABSENT
          </span>
        ) : row.subject.passed ? (
          <span className="font-english bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200 font-bold text-[11px] px-2.5 py-0.5 rounded-full">
            PASSED
          </span>
        ) : (
          <span className="font-english bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[11px] px-2.5 py-0.5 rounded-full">
            FAILED
          </span>
        ),
    },
  ];

  // Table Columns: Section 4 (Fee Invoices)
  const feeInvoiceColumns: TableColumn<StudentPortalFeeInvoice>[] = [
    {
      key: "sl",
      header: isBn ? "ক্রমিক" : "SL",
      headerClassName: "w-14",
      cellClassName: "font-english font-bold text-slate-500",
      render: (_row, idx) => formatSl(idx),
    },
    {
      key: "invoiceNo",
      header: isBn ? "ইনভয়েস নং" : "Invoice No",
      cellClassName:
        "font-english font-bold text-emerald-brand-800 whitespace-nowrap",
      sortValue: (row) => row.invoiceNo,
      render: (row) => row.invoiceNo,
    },
    {
      key: "title",
      header: isBn ? "ফির বিবরণ ও মাস" : "Fee & Billing Period",
      sortValue: (row) => `${row.title} ${row.billingMonth}`,
      render: (row) => (
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-english font-bold text-slate-900">
              {row.title}
            </span>
            <span className="font-english text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded uppercase">
              {row.billingMonthLabel}
            </span>
          </div>
          {row.heads.length > 0 && (
            <details className="text-[11px] text-slate-600">
              <summary className="cursor-pointer font-heading font-semibold text-emerald-brand-700 hover:text-emerald-brand-900 select-none">
                {isBn
                  ? `ভর্তি ফি খাতসমূহ (${toBengaliDigits(row.heads.length)}টি)`
                  : `Admission Breakdown (${row.heads.length} heads)`}
              </summary>
              <ul className="mt-1.5 space-y-1 pl-2 border-l-2 border-emerald-brand-200">
                {row.heads.map((h, i) => (
                  <li
                    key={`${row.invoiceNo}-h-${i}`}
                    className="flex items-center justify-between gap-3 font-english text-[10.5px]"
                  >
                    <span className="text-slate-700">{h.headName}</span>
                    <span className="font-bold text-slate-900 whitespace-nowrap">
                      ৳{h.netAmount.toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      ),
    },
    {
      key: "net",
      header: isBn ? "নির্ধারিত (Net)" : "Net Payable",
      align: "right",
      cellClassName: "font-english font-bold text-slate-800 whitespace-nowrap",
      sortValue: (row) => row.netPayable,
      render: (row) => (
        <div>
          <div>৳{row.netPayable.toFixed(2)}</div>
          {(row.discount > 0 || row.lateFine > 0) && (
            <div className="text-[10px] font-normal text-slate-500">
              {row.discount > 0 ? `Disc -৳${row.discount.toFixed(0)}` : ""}
              {row.discount > 0 && row.lateFine > 0 ? " • " : ""}
              {row.lateFine > 0 ? `Fine +৳${row.lateFine.toFixed(0)}` : ""}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "paid",
      header: isBn ? "পরিশোধিত" : "Paid",
      align: "right",
      cellClassName:
        "font-english font-bold text-emerald-brand-700 whitespace-nowrap",
      sortValue: (row) => row.paidAmount,
      render: (row) => `৳${row.paidAmount.toFixed(2)}`,
    },
    {
      key: "due",
      header: isBn ? "বকেয়া" : "Due",
      align: "right",
      sortValue: (row) => row.dueAmount,
      render: (row) => (
        <span
          className={`font-english font-bold whitespace-nowrap ${
            row.dueAmount > 0 ? "text-rose-600" : "text-slate-400"
          }`}
        >
          ৳{row.dueAmount.toFixed(2)}
        </span>
      ),
    },
    {
      key: "status",
      header: isBn ? "স্ট্যাটাস" : "Status",
      align: "center",
      sortValue: (row) => row.status,
      render: (row) => {
        const badge = FEE_STATUS_BADGE_MAP[row.status];
        return (
          <span
            className={`font-english font-bold text-[11px] px-2.5 py-0.5 rounded-full whitespace-nowrap ${badge.cls}`}
          >
            {isBn ? badge.labelBn : badge.labelEn}
          </span>
        );
      },
    },
    {
      key: "dueDate",
      header: isBn ? "শেষ তারিখ" : "Due Date",
      cellClassName: "font-english text-xs text-slate-600 whitespace-nowrap",
      sortValue: (row) => row.dueDate ?? "",
      render: (row) => row.dueDate || "—",
    },
  ];

  // Table Columns: Section 4B (Payment Receipts)
  const receiptColumns: TableColumn<StudentPortalFeeReceipt>[] = [
    {
      key: "sl",
      header: isBn ? "ক্রমিক" : "SL",
      headerClassName: "w-14",
      cellClassName: "font-english font-bold text-slate-500",
      render: (_row, idx) => formatSl(idx),
    },
    {
      key: "receiptNo",
      header: isBn ? "রসিদ নং" : "Receipt No",
      cellClassName:
        "font-english font-bold text-emerald-brand-800 whitespace-nowrap",
      sortValue: (row) => row.receiptNo,
      render: (row) => row.receiptNo,
    },
    {
      key: "date",
      header: isBn ? "তারিখ" : "Paid Date",
      cellClassName: "font-english text-slate-700 whitespace-nowrap",
      sortValue: (row) => row.paidAt,
      render: (row) => row.paidDateFormatted,
    },
    {
      key: "method",
      header: isBn ? "মাধ্যম" : "Method",
      cellClassName: "font-english font-semibold text-slate-700",
      sortValue: (row) => row.paymentMethod,
      render: (row) => row.paymentMethod,
    },
    {
      key: "items",
      header: isBn ? "আইটেম" : "Items",
      align: "center",
      cellClassName: "font-english text-xs text-slate-600",
      sortValue: (row) => row.items.length,
      render: (row) => row.items.length,
    },
    {
      key: "total",
      header: isBn ? "মোট পরিশোধিত" : "Total Paid",
      align: "right",
      cellClassName:
        "font-english font-extrabold text-emerald-brand-800 whitespace-nowrap",
      sortValue: (row) => row.totalAmount,
      render: (row) => `৳${row.totalAmount.toFixed(2)}`,
    },
    {
      key: "action",
      header: isBn ? "রসিদ" : "Receipt",
      align: "center",
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedReceipt(row)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-heading text-xs font-bold bg-emerald-brand-50 hover:bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200 transition cursor-pointer"
        >
          <Receipt className="w-3 h-3" />
          <span>{isBn ? "রসিদ দেখুন" : "View"}</span>
        </button>
      ),
    },
  ];

  const navTabs: Array<{
    id: StudentPortalSectionId;
    labelEn: string;
    labelBn: string;
    icon: "info" | "attendance" | "result" | "fee";
  }> = [
    {
      id: "section-info",
      labelEn: "Student Information",
      labelBn: "শিক্ষার্থীর তথ্য",
      icon: "info",
    },
    {
      id: "section-attendance",
      labelEn: "Attendance",
      labelBn: "উপস্থিতি ও ছুটি",
      icon: "attendance",
    },
    {
      id: "section-result",
      labelEn: "Result",
      labelBn: "পরীক্ষার ফলাফল",
      icon: "result",
    },
    {
      id: "section-fee",
      labelEn: "Fee",
      labelBn: "ফি ও পেমেন্ট",
      icon: "fee",
    },
  ];

  const statusBadgeText = (profile.status || "Active").toUpperCase();
  const displayClass = profile.className || "—";
  const displaySection = profile.section || "—";
  const displayRoll = profile.roll || "—";
  const displayBlood = profile.bloodGroup || "—";
  const displayBranch = profile.branch || "—";
  const displayShift = profile.shift || "—";
  const displayRfid = profile.identitySummary.rfidCardMasked || "—";
  const showAuthenticatedPhoto =
    profile.hasPhoto && Boolean(profile.photoUrl) && !photoLoadFailed;

  // Top KPI formatted strings
  const kpiAttendanceText =
    profile.kpis.attendanceRate !== null
      ? isBn
        ? `${toBengaliDigits(profile.kpis.attendanceRate.toFixed(1))}%`
        : `${profile.kpis.attendanceRate.toFixed(1)}%`
      : "—";

  const kpiGpaText =
    profile.kpis.avgGpa !== null
      ? isBn
        ? toBengaliDigits(profile.kpis.avgGpa.toFixed(2))
        : profile.kpis.avgGpa.toFixed(2)
      : "—";

  const kpiDueAmount = profile.kpis.dueFee ?? 0;
  const kpiDueText =
    kpiDueAmount > 0
      ? isBn
        ? `৳ ${toBengaliDigits(formatBdtAmount(kpiDueAmount))}`
        : `৳ ${formatBdtAmount(kpiDueAmount)}`
      : isBn
        ? "৳ ০"
        : "৳ 0";

  const showPracticalColumn = Boolean(
    selectedExam?.subjects.some((s) => s.practicalMark > 0),
  );

  return (
    <div className="relative min-h-screen bg-slate-50 flex flex-col print:min-h-0 print:bg-white print:block">
      {/* Rich Non-Clipping Animated Academic Background */}
      <StudentPortalSceneBg />

      {/* Main Portal Content (Hidden when printing modal or full A4 sheet) */}
      <div
        className={`relative z-10 flex-1 flex flex-col ${hasPrintableOverlay ? "print:hidden" : ""}`}
      >
        {/* STICKY SLEEK WHITE HORIZONTAL TAB NAVIGATION BAR */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-brand-100 shadow-sm">
          <Container className="py-2 sm:py-0 sm:h-16 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
            {/* Top Row on Mobile / Left on Desktop */}
            <div className="flex items-center justify-between sm:justify-start gap-2.5 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandEmblem sizeClass="w-9 h-9" />
                <div className="leading-tight min-w-0">
                  <div className="font-heading text-xs sm:text-sm font-extrabold text-emerald-brand-900 tracking-tight truncate">
                    {isBn ? "MACS • শিক্ষার্থী পোর্টাল" : "MACS • Student Portal"}
                  </div>
                  <div className="mt-0.5">
                    <span className="inline-flex items-center gap-1 font-english text-[10px] font-bold bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200 px-2 py-0.5 rounded-full max-w-[220px] sm:max-w-[260px] truncate">
                      {profile.nameEn} • ID: {profile.studentIdentity}
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile Actions (Home + Logout) */}
              <div className="flex sm:hidden items-center gap-1.5 shrink-0">
                <Link
                  href="/"
                  aria-label={isBn ? "ওয়েবসাইটে ফিরে যান" : "Back to Website"}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 hover:bg-emerald-brand-50 text-emerald-brand-800 border border-slate-200 transition"
                >
                  <Home className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  disabled={isLoggingOut}
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-700 border border-rose-200 font-heading font-bold text-xs px-2.5 py-1.5 rounded-xl transition cursor-pointer"
                >
                  {isLoggingOut ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <LogOut className="w-3.5 h-3.5" />
                  )}
                  <span>{isBn ? "লগআউট" : "Logout"}</span>
                </button>
              </div>
            </div>

            {/* Center: 4 Horizontal Tab Buttons */}
            <nav
              aria-label={
                isBn ? "শিক্ষার্থী প্রোফাইল সেকশনসমূহ" : "Student Profile Sections"
              }
              className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-0.5 sm:py-1"
            >
              {navTabs.map((tab) => {
                const isActive = activeSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => scrollToSection(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-heading text-xs sm:text-sm transition-all duration-200 shrink-0 cursor-pointer ${
                      isActive
                        ? "font-bold bg-emerald-brand-800 text-white shadow-sm"
                        : "font-semibold bg-slate-100 hover:bg-emerald-brand-50 text-slate-700 hover:text-emerald-brand-800"
                    }`}
                  >
                    {tab.icon === "info" && (
                      <UserSquare2
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? "text-amber-brand-300"
                            : "text-emerald-brand-800"
                        }`}
                      />
                    )}
                    {tab.icon === "attendance" && (
                      <CalendarCheck2
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? "text-amber-brand-300"
                            : "text-emerald-brand-800"
                        }`}
                      />
                    )}
                    {tab.icon === "result" && (
                      <Award
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? "text-amber-brand-300"
                            : "text-amber-brand-500"
                        }`}
                      />
                    )}
                    {tab.icon === "fee" && (
                      <Wallet
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? "text-amber-brand-300"
                            : "text-emerald-brand-800"
                        }`}
                      />
                    )}
                    <span>
                      {tab.labelEn}
                      {isBn && (
                        <span
                          className={`hidden xl:inline font-normal ml-1 ${
                            isActive ? "text-emerald-100" : "text-slate-500"
                          }`}
                        >
                          ({tab.labelBn})
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Right: Website Home + Logout Button (Desktop/Tablet) */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <Link
                href="/"
                title={isBn ? "ওয়েবসাইটে ফিরে যান" : "Back to Website"}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 hover:bg-emerald-brand-50 text-emerald-brand-800 border border-slate-200 hover:border-emerald-brand-300 transition"
              >
                <Home className="w-4 h-4" />
              </Link>
              <button
                type="button"
                disabled={isLoggingOut}
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-700 border border-rose-200 font-heading font-bold text-xs px-3 py-2 rounded-xl transition shrink-0 cursor-pointer"
              >
                {isLoggingOut ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <LogOut className="w-3.5 h-3.5" />
                )}
                <span>{isBn ? "লগআউট" : "Logout"}</span>
              </button>
            </div>
          </Container>
        </header>

        {/* MAIN CONTINUOUS SCROLLABLE CONTENT */}
        <Container className="flex-1 w-full pt-5 sm:pt-7 space-y-6 sm:space-y-8">
          {/* ======================================================= */}
          {/* SECTION 1: STUDENT INFORMATION (#section-info)          */}
          {/* ======================================================= */}
          <section
            id="section-info"
            ref={(el) => {
              sectionRefs.current["section-info"] = el;
            }}
            className={`scroll-mt-28 sm:scroll-mt-20 bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4 sm:space-y-5 transition-all duration-300 ${
              activeSection === "section-info"
                ? "border-2 border-emerald-brand-600 shadow-soft"
                : "border border-emerald-brand-100 shadow-card"
            }`}
          >
            {/* Section Title Bar */}
            <ScrollReveal variant="up">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-emerald-brand-50 text-emerald-brand-800 flex items-center justify-center shrink-0">
                    <UserSquare2 className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-base sm:text-xl font-bold text-slate-900">
                      {isBn
                        ? "Student Information — শিক্ষার্থীর পূর্ণাঙ্গ তথ্য"
                        : "Student Information — Complete Profile"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isBn
                        ? "ব্যক্তিগত, পারিবারিক, ঠিকানা ও একাডেমিক পরিচয়পত্রের বিবরণ"
                        : "Personal, family, address & academic identification details"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeSection === "section-info" && (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-brand-100 text-emerald-brand-800 font-english text-[11px] font-bold px-3 py-1 rounded-full animate-fade-in">
                      <span className="w-2 h-2 rounded-full bg-emerald-brand-800 animate-pulse" />
                      <span>Active Section</span>
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => triggerTablePrint("profile")}
                    className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-brand-300" />
                    <span>{isBn ? "প্রোফাইল প্রিন্ট" : "Print Profile"}</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Compact White Profile Header Card */}
            <ScrollReveal variant="up" delay={75}>
              <div className="bg-slate-50/90 rounded-2xl border border-slate-200/80 p-3.5 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-5">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  {/* Student Avatar */}
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-amber-brand-50 border-2 border-emerald-brand-800 overflow-hidden shrink-0 shadow-sm relative">
                    {showAuthenticatedPhoto && profile.photoUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={profile.photoUrl}
                        alt={profile.nameEn}
                        onError={() => setPhotoLoadFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FallbackStudentAvatarSvg />
                    )}
                    <span className="absolute bottom-0.5 inset-x-1 text-center bg-emerald-brand-800 text-white font-english text-[8px] font-bold py-0.5 rounded">
                      {statusBadgeText}
                    </span>
                  </div>

                  {/* Core Identity Metadata */}
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <h3 className="font-english text-lg sm:text-2xl font-extrabold text-slate-900">
                        {profile.nameEn}
                      </h3>
                      {profile.nameBn && (
                        <span className="text-xs sm:text-sm font-heading font-bold text-emerald-brand-800 bg-emerald-brand-100/90 px-2.5 py-0.5 rounded-lg">
                          {profile.nameBn}
                        </span>
                      )}
                      <span className="font-english text-[10px] font-extrabold bg-emerald-brand-600 text-white px-2 py-0.5 rounded-full">
                        {statusBadgeText}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-english text-[11px] sm:text-xs">
                      <span className="bg-amber-brand-400 text-slate-950 font-extrabold px-2.5 py-0.5 sm:py-1 rounded-lg">
                        Student ID: {profile.studentIdentity}
                      </span>
                      <span className="bg-white border border-slate-200 text-slate-800 font-bold px-2.5 py-0.5 sm:py-1 rounded-lg">
                        {displayClass} • {displaySection} • Roll: {displayRoll}
                      </span>
                      <span className="bg-rose-50 border border-rose-200 text-rose-700 font-bold px-2.5 py-0.5 sm:py-1 rounded-lg">
                        Blood: {displayBlood}
                      </span>
                    </div>

                    <div className="pt-0.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-emerald-brand-800 shrink-0" />
                        <span>Branch:</span>
                        <strong className="font-english text-slate-900">
                          {displayBranch}
                        </strong>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Sun className="w-3.5 h-3.5 text-amber-brand-500 shrink-0" />
                        <span>Shift:</span>
                        <strong className="font-english text-slate-900">
                          {displayShift}
                        </strong>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5 text-emerald-brand-800 shrink-0" />
                        <span>RFID:</span>
                        <strong className="font-english text-slate-900">
                          {displayRfid}
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3 Compact Live KPI Badges */}
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 w-full lg:w-auto shrink-0">
                  <div className="bg-white border border-emerald-brand-200 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-center hover:-translate-y-0.5 transition-transform">
                    <div className="text-[11px] font-semibold text-slate-500">
                      {isBn ? "উপস্থিতি" : "Attendance"}
                    </div>
                    <div className="font-english text-base sm:text-lg font-extrabold text-emerald-brand-800 mt-0.5">
                      {kpiAttendanceText}
                    </div>
                  </div>
                  <div className="bg-white border border-amber-brand-300/80 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-center hover:-translate-y-0.5 transition-transform">
                    <div className="text-[11px] font-semibold text-slate-500">
                      {isBn ? "গড় GPA" : "Avg GPA"}
                    </div>
                    <div className="font-english text-base sm:text-lg font-extrabold text-amber-brand-600 mt-0.5">
                      {kpiGpaText}
                    </div>
                  </div>
                  <div
                    className={`bg-white border rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-center hover:-translate-y-0.5 transition-transform ${
                      kpiDueAmount > 0
                        ? "border-rose-200"
                        : "border-emerald-brand-200"
                    }`}
                  >
                    <div className="text-[11px] font-semibold text-slate-500">
                      {isBn ? "বকেয়া ফি" : "Due Fee"}
                    </div>
                    <div
                      className={`font-english text-base sm:text-lg font-extrabold mt-0.5 ${
                        kpiDueAmount > 0
                          ? "text-rose-600"
                          : "text-emerald-brand-700"
                      }`}
                    >
                      {kpiDueText}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Guardian-Friendly 2x2 Student Information Card Grid */}
            {(() => {
              const formattedDob = formatProfileDob(profile.dob, isBn);
              const formattedGender = formatProfileGender(profile.gender, isBn);
              const formattedReligion = formatProfileReligion(
                profile.religion,
                isBn,
              );
              const classAndSection = [profile.className, profile.section]
                .map((v) => (v ?? "").trim())
                .filter(Boolean)
                .join(" • ");
              const presentAddress = (profile.address.presentSummary ?? "").trim();
              const permanentAddress = (
                profile.address.permanentSummary ?? ""
              ).trim();
              const isSameAddress =
                presentAddress !== "" &&
                permanentAddress !== "" &&
                normalizeAddressCompare(presentAddress) ===
                  normalizeAddressCompare(permanentAddress);

              return (
                <ScrollReveal variant="up" delay={150}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Card 1: Personal Details */}
                    <ProfileInfoCard
                      icon={<User className="w-4 h-4" />}
                      iconBgClass="bg-emerald-brand-100/90 text-emerald-brand-800"
                      title={isBn ? "ব্যক্তিগত তথ্য" : "Personal Details"}
                      subtitle={isBn ? "Personal Details" : "ব্যক্তিগত তথ্য"}
                    >
                      <ProfileFieldRow
                        label={
                          isBn ? "পূর্ণ নাম (ইংরেজি)" : "Full Name (English)"
                        }
                        value={profile.nameEn}
                        valueClassName="font-english"
                      />
                      <ProfileFieldRow
                        label={isBn ? "পূর্ণ নাম (বাংলা)" : "Full Name (Bangla)"}
                        value={profile.nameBn}
                      />
                      <ProfileFieldRow
                        label={isBn ? "জন্ম তারিখ" : "Date of Birth"}
                        value={formattedDob}
                        valueClassName={!isBn ? "font-english" : undefined}
                      />
                      <ProfileFieldRow
                        label={isBn ? "লিঙ্গ" : "Gender"}
                        value={formattedGender}
                      />
                      <ProfileFieldRow
                        label={isBn ? "রক্তের গ্রুপ" : "Blood Group"}
                        value={
                          profile.bloodGroup ? (
                            <span className="inline-flex items-center bg-rose-50 border border-rose-200 text-rose-700 font-english text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                              {profile.bloodGroup}
                            </span>
                          ) : null
                        }
                      />
                      <ProfileFieldRow
                        label={isBn ? "ধর্ম" : "Religion"}
                        value={formattedReligion}
                      />
                    </ProfileInfoCard>

                    {/* Card 2: Academic Details */}
                    <ProfileInfoCard
                      icon={<GraduationCap className="w-4 h-4" />}
                      iconBgClass="bg-amber-brand-100 text-amber-brand-800"
                      title={isBn ? "একাডেমিক তথ্য" : "Academic Details"}
                      subtitle={isBn ? "Academic Details" : "একাডেমিক তথ্য"}
                    >
                      <ProfileFieldRow
                        label={isBn ? "শিক্ষার্থী আইডি" : "Student ID"}
                        value={
                          <span className="inline-flex items-center font-english tabular-nums text-xs sm:text-sm font-extrabold text-emerald-brand-900 bg-emerald-brand-50 border border-emerald-brand-200 px-2.5 py-0.5 rounded-lg">
                            {profile.studentIdentity}
                          </span>
                        }
                      />
                      <ProfileFieldRow
                        label={isBn ? "শ্রেণি ও শাখা" : "Class & Section"}
                        value={classAndSection || null}
                        valueClassName="font-english"
                      />
                      <ProfileFieldRow
                        label={isBn ? "শ্রেণি রোল" : "Class Roll"}
                        value={profile.roll}
                        valueClassName="font-english tabular-nums"
                      />
                      <ProfileFieldRow
                        label={isBn ? "শিফট" : "Shift"}
                        value={profile.shift}
                        valueClassName="font-english"
                      />
                      <ProfileFieldRow
                        label={isBn ? "ক্যাম্পাস / ব্রাঞ্চ" : "Campus & Branch"}
                        value={profile.branch}
                        valueClassName="font-english"
                      />
                      <ProfileFieldRow
                        label={
                          isBn ? "শিক্ষাবর্ষ / সেশন" : "Academic Session"
                        }
                        value={profile.sessionYear}
                        valueClassName="font-english tabular-nums"
                      />
                    </ProfileInfoCard>

                    {/* Card 3: Family & Guardian */}
                    <ProfileInfoCard
                      icon={<Users className="w-4 h-4" />}
                      iconBgClass="bg-sky-100 text-sky-800"
                      title={isBn ? "পরিবার ও অভিভাবক" : "Family & Guardian"}
                      subtitle={
                        isBn ? "Family & Guardian" : "পরিবার ও অভিভাবক"
                      }
                    >
                      <ProfileFieldRow
                        label={isBn ? "পিতার নাম" : "Father's Name"}
                        value={renderParentName(
                          profile.family.fatherNameEn,
                          profile.family.fatherNameBn,
                          isBn,
                        )}
                      />
                      <ProfileFieldRow
                        label={isBn ? "মাতার নাম" : "Mother's Name"}
                        value={renderParentName(
                          profile.family.motherNameEn,
                          profile.family.motherNameBn,
                          isBn,
                        )}
                      />
                      <ProfileFieldRow
                        label={isBn ? "অভিভাবকের নাম" : "Guardian Name"}
                        value={profile.family.guardianName}
                      />
                      <ProfileFieldRow
                        label={
                          isBn ? "জরুরি / SMS মোবাইল" : "Emergency & SMS Mobile"
                        }
                        value={profile.family.emergencyContactMasked}
                        valueClassName="font-english tabular-nums text-emerald-brand-900"
                        subNote={
                          profile.family.emergencyContactMasked
                            ? isBn
                              ? "বিদ্যালয়ের উপস্থিতি ও জরুরি SMS এই নম্বরে পাঠানো হয়"
                              : "School attendance & urgent SMS are sent to this number"
                            : undefined
                        }
                      />
                    </ProfileInfoCard>

                    {/* Card 4: Address & Identity */}
                    <ProfileInfoCard
                      icon={<MapPin className="w-4 h-4" />}
                      iconBgClass="bg-emerald-brand-100/90 text-emerald-brand-800"
                      title={isBn ? "ঠিকানা ও পরিচয়পত্র" : "Address & Identity"}
                      subtitle={
                        isBn ? "Address & Identity" : "ঠিকানা ও পরিচয়পত্র"
                      }
                    >
                      <ProfileFieldRow
                        label={isBn ? "বর্তমান ঠিকানা" : "Present Address"}
                        value={presentAddress || null}
                      />
                      <ProfileFieldRow
                        label={isBn ? "স্থায়ী ঠিকানা" : "Permanent Address"}
                        value={
                          isSameAddress ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white border border-slate-200 text-slate-600">
                              {isBn
                                ? "বর্তমান ঠিকানার অনুরূপ"
                                : "Same as Present Address"}
                            </span>
                          ) : (
                            permanentAddress || null
                          )
                        }
                      />
                      <ProfileFieldRow
                        label={
                          isBn ? "জন্ম নিবন্ধন নম্বর" : "Birth Certificate No."
                        }
                        value={profile.identitySummary.birthCertificateMasked}
                        valueClassName="font-english tabular-nums"
                      />
                      <ProfileFieldRow
                        label={isBn ? "RFID কার্ড নম্বর" : "RFID Card No."}
                        value={profile.identitySummary.rfidCardMasked}
                        valueClassName="font-english tabular-nums"
                      />
                    </ProfileInfoCard>
                  </div>
                </ScrollReveal>
              );
            })()}

            {/* Academic History Sub-Card */}
            {profile.academicHistory.length > 0 && (
              <ScrollReveal variant="up" delay={225}>
                <div className="bg-slate-50/90 rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-emerald-brand-800" />
                    <h3 className="font-heading text-xs sm:text-sm font-extrabold text-slate-900">
                      {isBn
                        ? "একাডেমিক ইতিহাস (Academic History)"
                        : "Academic History"}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {profile.academicHistory.map((item, idx) => (
                      <div
                        key={`${item.sessionYear ?? "s"}-${item.className ?? "c"}-${idx}`}
                        className="rounded-xl bg-white border border-slate-200/90 p-3 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-english text-xs font-extrabold text-slate-900 truncate">
                            {item.className || "—"}
                            {item.section ? ` • ${item.section}` : ""}
                          </p>
                          <p className="font-english text-[11px] text-slate-500">
                            Session: {item.sessionYear || "—"} • Roll:{" "}
                            {item.roll || "—"}
                          </p>
                        </div>
                        {item.status && (
                          <span className="font-english text-[10px] font-bold bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200 px-2 py-0.5 rounded-full shrink-0">
                            {item.status}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </section>

          {/* ======================================================= */}
          {/* SECTION 2: ATTENDANCE & LEAVE (#section-attendance)     */}
          {/* ======================================================= */}
          <section
            id="section-attendance"
            ref={(el) => {
              sectionRefs.current["section-attendance"] = el;
            }}
            className={`scroll-mt-28 sm:scroll-mt-20 bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4 sm:space-y-5 transition-all duration-300 ${
              activeSection === "section-attendance"
                ? "border-2 border-emerald-brand-600 shadow-soft"
                : "border border-emerald-brand-100 shadow-card"
            }`}
          >
            <ScrollReveal variant="up">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-emerald-brand-50 text-emerald-brand-800 flex items-center justify-center shrink-0">
                    <CalendarCheck2 className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-base sm:text-xl font-bold text-slate-900">
                      {isBn
                        ? "Attendance & Leave — উপস্থিতি ও ছুটির বিবরণ"
                        : "Attendance & Leave — Daily Records"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isBn
                        ? "মাস ও স্ট্যাটাস অনুযায়ী দৈনিক বায়োমেট্রিক উপস্থিতি এবং সক্রিয় স্কুল শিডিউল"
                        : "Monthly biometric attendance logs, summary counts & active school schedule"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeSection === "section-attendance" && (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-brand-100 text-emerald-brand-800 font-english text-[11px] font-bold px-3 py-1 rounded-full animate-fade-in">
                      <span className="w-2 h-2 rounded-full bg-emerald-brand-800 animate-pulse" />
                      <span>Active Section</span>
                    </span>
                  )}
                  {modulesAvailable.attendance && attendanceData && (
                    <button
                      type="button"
                      onClick={() => triggerTablePrint("attendance")}
                      className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 text-amber-brand-300" />
                      <span>{isBn ? "প্রিন্ট করুন" : "Print Table"}</span>
                    </button>
                  )}
                </div>
              </div>
            </ScrollReveal>

            {!modulesAvailable.attendance ? (
              <ComingSoonModulePanel
                isBn={isBn}
                titleBn="দৈনিক উপস্থিতি ও ছুটি মডিউল শীঘ্রই চালু হবে"
                titleEn="Live Attendance & Leave Records Coming Soon"
                descriptionBn="শিক্ষার্থীদের লাইভ RFID উপস্থিতি, মাসিক রিপোর্ট এবং অনুমোদিত ছুটির তথ্য পরবর্তী আপডেটে এখানে প্রদর্শিত হবে।"
                descriptionEn="Your live daily RFID attendance logs, monthly summaries, and approved leave records will appear here in the next update."
              />
            ) : !attendanceData ? (
              <ModuleRetryPanel
                isBn={isBn}
                isLoading={isLoadingAttendance}
                messageBn="উপস্থিতির তথ্য এই মুহূর্তে লোড করা সম্ভব হয়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন।"
                messageEn="Attendance records could not be loaded right now. Please try again."
                onRetry={() => fetchAttendanceMonth()}
              />
            ) : (
              <>
                {/* Active Schedule Banner */}
                {attendanceData.activeSchedule && (
                  <div className="bg-emerald-brand-50/80 border border-emerald-brand-200/90 rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-english text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                          attendanceData.activeSchedule.mode === "exam"
                            ? "bg-amber-brand-400 text-slate-950"
                            : "bg-emerald-brand-800 text-white"
                        }`}
                      >
                        {attendanceData.activeSchedule.mode === "exam"
                          ? isBn
                            ? "পরীক্ষা শিডিউল"
                            : "Exam Schedule"
                          : isBn
                            ? "নিয়মিত সময়সূচি"
                            : "Normal Schedule"}
                      </span>
                      <strong className="font-english text-emerald-brand-900">
                        {attendanceData.activeSchedule.slotName}
                      </strong>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-english text-[11px] text-slate-700">
                      {attendanceData.activeSchedule.onTimeStart &&
                        attendanceData.activeSchedule.onTimeEnd && (
                          <span>
                            In:{" "}
                            <strong>
                              {attendanceData.activeSchedule.onTimeStart} –{" "}
                              {attendanceData.activeSchedule.onTimeEnd}
                            </strong>
                          </span>
                        )}
                      {attendanceData.activeSchedule.lateEnd && (
                        <span>
                          Late Till:{" "}
                          <strong className="text-amber-brand-800">
                            {attendanceData.activeSchedule.lateEnd}
                          </strong>
                        </span>
                      )}
                      {attendanceData.activeSchedule.checkOutFrom && (
                        <span>
                          Out:{" "}
                          <strong>
                            {attendanceData.activeSchedule.checkOutFrom}
                            {attendanceData.activeSchedule.checkOutEnd
                              ? ` – ${attendanceData.activeSchedule.checkOutEnd}`
                              : "+"}
                          </strong>
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Monthly 5-Card KPI Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 text-center">
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-slate-500">
                      {isBn ? "মাসের হার" : "Month Rate"}
                    </div>
                    <div className="font-english text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                      {attendanceData.summary.attendanceRate !== null
                        ? `${attendanceData.summary.attendanceRate.toFixed(1)}%`
                        : "—"}
                    </div>
                  </div>
                  <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-emerald-brand-700">
                      {isBn ? "উপস্থিত (Present)" : "Present"}
                    </div>
                    <div className="font-english text-lg sm:text-xl font-extrabold text-emerald-brand-800 mt-0.5">
                      {attendanceData.summary.presentCount}
                    </div>
                  </div>
                  <div className="bg-amber-brand-50 border border-amber-brand-300/80 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-amber-brand-800">
                      {isBn ? "বিলম্ব (Late)" : "Late"}
                    </div>
                    <div className="font-english text-lg sm:text-xl font-extrabold text-amber-brand-600 mt-0.5">
                      {attendanceData.summary.lateCount}
                    </div>
                  </div>
                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-rose-700">
                      {isBn ? "অনুপস্থিত (Absent)" : "Absent"}
                    </div>
                    <div className="font-english text-lg sm:text-xl font-extrabold text-rose-600 mt-0.5">
                      {attendanceData.summary.absentCount}
                    </div>
                  </div>
                  <div className="col-span-2 sm:col-span-1 bg-sky-50 border border-sky-200 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-sky-800">
                      {isBn ? "ছুটি (Leave)" : "Leave"}
                    </div>
                    <div className="font-english text-lg sm:text-xl font-extrabold text-sky-700 mt-0.5">
                      {attendanceData.summary.leaveCount}
                    </div>
                  </div>
                </div>

                {/* Month & Status Filter Bar */}
                <div className="bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 items-end">
                  <SearchableSelect
                    id="portal-att-month"
                    label={isBn ? "মাস নির্বাচন (Month)" : "Select Month"}
                    options={attendanceMonthOptions}
                    value={attendanceData.selectedMonth}
                    onChange={(nextMonth) => {
                      if (nextMonth !== attendanceData.selectedMonth) {
                        void fetchAttendanceMonth(nextMonth);
                      }
                    }}
                  />

                  <SearchableSelect
                    id="portal-att-status"
                    label={isBn ? "স্ট্যাটাস ফিল্টার" : "Filter Status"}
                    options={attendanceStatusOptions}
                    value={attStatusFilter}
                    onChange={setAttStatusFilter}
                  />

                  <div className="flex items-center justify-between sm:justify-end gap-2 h-[42px] px-3 rounded-xl bg-white border border-slate-200 text-xs">
                    {isLoadingAttendance ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-brand-800">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{isBn ? "লোড হচ্ছে..." : "Loading..."}</span>
                      </span>
                    ) : attendanceFetchError ? (
                      <span className="text-rose-600 font-semibold">
                        {isBn ? "লোড ব্যর্থ" : "Load failed"}
                      </span>
                    ) : (
                      <span className="font-english font-bold text-slate-700">
                        {filteredAttendanceRecords.length}{" "}
                        {isBn ? "টি রেকর্ড" : "Records"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Attendance Table */}
                <ResponsiveTable
                  columns={attendanceColumns}
                  data={filteredAttendanceRecords}
                  keyExtractor={(row, idx) => `${row.date}-${idx}`}
                  desktopBreakpoint="lg"
                  headerVariant="emerald"
                  headerPaddingClass="py-3 px-4"
                  cellPaddingClass="py-3 px-4"
                  mobileGridClassName="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  animateRows
                  enablePagination
                  defaultPageSize={15}
                  language={language}
                  emptyText={
                    isBn
                      ? "নির্বাচিত মাস ও ফিল্টারে কোনো উপস্থিতির রেকর্ড পাওয়া যায়নি।"
                      : "No attendance records found for the selected month and filter."
                  }
                  renderMobileCard={(row, idx) => {
                    const badge = ATTENDANCE_BADGE_MAP[row.status];
                    return (
                      <div className="h-full rounded-xl border border-slate-200/90 bg-white hover:border-emerald-brand-400 p-2.5 shadow-xs transition-all space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="font-english text-[10.5px] font-extrabold text-slate-400 shrink-0">
                              #{formatSl(idx)}
                            </span>
                            <span className="font-english text-xs font-extrabold text-slate-900">
                              {row.date}
                            </span>
                            {row.dayName && (
                              <span className="text-[11px] text-slate-500 truncate">
                                •{" "}
                                {isBn
                                  ? (DAY_NAME_BN[row.dayName] ?? row.dayName)
                                  : row.dayName}
                              </span>
                            )}
                          </div>
                          <span
                            className={`inline-flex items-center font-bold text-[10px] px-2 py-0.5 rounded-full shrink-0 ${badge.cls}`}
                          >
                            {row.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 bg-slate-50 rounded-lg px-2 py-1 text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">In:</span>
                            <strong className="font-english text-slate-800">
                              {row.inTime ?? "—"}
                            </strong>
                          </div>
                          <div className="flex items-center justify-between border-l border-slate-200 pl-2">
                            <span className="text-slate-500">Out:</span>
                            <strong className="font-english text-slate-800">
                              {row.outTime ?? "—"}
                            </strong>
                          </div>
                        </div>

                        {(row.scheduleSlotName || row.isMissingOut) && (
                          <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-slate-600">
                            {row.scheduleSlotName && (
                              <span>{row.scheduleSlotName}</span>
                            )}
                            {row.isMissingOut && (
                              <span className="font-bold text-rose-600">
                                • {isBn ? "আউট পাঞ্চ নেই" : "Missing Out"}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  }}
                />
              </>
            )}
          </section>

          {/* ======================================================= */}
          {/* SECTION 3: EXAM RESULT (#section-result)                */}
          {/* ======================================================= */}
          <section
            id="section-result"
            ref={(el) => {
              sectionRefs.current["section-result"] = el;
            }}
            className={`scroll-mt-28 sm:scroll-mt-20 bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4 sm:space-y-5 transition-all duration-300 ${
              activeSection === "section-result"
                ? "border-2 border-emerald-brand-600 shadow-soft"
                : "border border-emerald-brand-100 shadow-card"
            }`}
          >
            <ScrollReveal variant="up">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-amber-brand-50 text-amber-brand-600 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-base sm:text-xl font-bold text-slate-900">
                      {isBn
                        ? "Exam Result — পরীক্ষার ফলাফল ও নম্বরপত্র"
                        : "Exam Result — Academic Transcripts"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isBn
                        ? "সকল সাময়িক ও বার্ষিক পরীক্ষার বিষয়ভিত্তিক নম্বর, গ্রেড, GPA এবং প্রিন্টযোগ্য মার্কশিট"
                        : "Term & annual examination subject marks, grades, GPA & printable marksheets"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeSection === "section-result" && (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-brand-100 text-emerald-brand-800 font-english text-[11px] font-bold px-3 py-1 rounded-full animate-fade-in">
                      <span className="w-2 h-2 rounded-full bg-emerald-brand-800 animate-pulse" />
                      <span>Active Section</span>
                    </span>
                  )}
                  {modulesAvailable.results &&
                    resultsData &&
                    resultsData.exams.length > 0 && (
                      <button
                        type="button"
                        onClick={() => triggerTablePrint("results")}
                        className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5 text-amber-brand-300" />
                        <span>{isBn ? "টেবিল প্রিন্ট" : "Print Table"}</span>
                      </button>
                    )}
                </div>
              </div>
            </ScrollReveal>

            {!modulesAvailable.results ? (
              <ComingSoonModulePanel
                isBn={isBn}
                titleBn="পরীক্ষার ফলাফল ও মার্কশিট মডিউল শীঘ্রই চালু হবে"
                titleEn="Published Exam Results & Transcripts Coming Soon"
                descriptionBn="প্রকাশিত সাময়িক ও বার্ষিক পরীক্ষার বিষয়ভিত্তিক নম্বরপত্র, গ্রেড, GPA এবং প্রিন্টযোগ্য একাডেমিক ট্রান্সক্রিপ্ট পরবর্তী আপডেটে যুক্ত হবে।"
                descriptionEn="Published term and annual subject marks, grades, GPA summaries, and printable academic transcripts will be connected here."
              />
            ) : !resultsData ? (
              <ModuleRetryPanel
                isBn={isBn}
                isLoading={isLoadingResults}
                messageBn="পরীক্ষার ফলাফল এই মুহূর্তে লোড করা যায়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন।"
                messageEn="Exam results could not be loaded right now. Please try again."
                onRetry={() => void retryResults()}
              />
            ) : resultsData.exams.length === 0 ? (
              <ScrollReveal variant="up" delay={75}>
                <div className="bg-emerald-brand-50/50 border border-emerald-brand-200/80 rounded-2xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-brand-200 shadow-xs text-emerald-brand-700 flex items-center justify-center mx-auto">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-slate-900">
                    {isBn
                      ? "এখনো কোনো পরীক্ষার ফলাফল প্রকাশিত হয়নি"
                      : "No Exam Results Published Yet"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                    {isBn
                      ? "বিদ্যালয় কর্তৃপক্ষ আনুষ্ঠানিকভাবে পরীক্ষার ফলাফল প্রকাশ করার পর আপনার বিষয়ভিত্তিক নম্বর, গ্রেড, GPA এবং প্রিন্টযোগ্য মার্কশিট এখানে দেখা যাবে।"
                      : "Once the school administration officially publishes examination results for your class, your subject marks, grades, GPA, and printable marksheets will appear here."}
                  </p>
                </div>
              </ScrollReveal>
            ) : (
              <>
                {/* 4-Card Results KPI Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 text-center">
                  <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-emerald-brand-700">
                      {isBn ? "গড় GPA (Avg GPA)" : "Average GPA"}
                    </div>
                    <div className="font-english text-lg sm:text-xl font-extrabold text-emerald-brand-800 mt-0.5">
                      {resultsData.summary.avgGpa !== null
                        ? resultsData.summary.avgGpa.toFixed(2)
                        : "—"}
                    </div>
                  </div>
                  <div className="bg-amber-brand-50 border border-amber-brand-300/80 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-amber-brand-800">
                      {isBn ? "সর্বোচ্চ নম্বর" : "Highest Mark"}
                    </div>
                    <div className="font-english text-base sm:text-lg font-extrabold text-amber-brand-700 mt-0.5 truncate">
                      {resultsData.summary.highestMark !== null ? (
                        <>
                          {resultsData.summary.highestMark.toFixed(1)}{" "}
                          <span className="font-sans text-[11px] font-bold">
                            (
                            {isBn
                              ? resultsData.summary.highestSubjectBn
                              : resultsData.summary.highestSubjectEn}
                            )
                          </span>
                        </>
                      ) : (
                        "—"
                      )}
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-slate-600">
                      {isBn ? "উত্তীর্ণ পরীক্ষা" : "Passed Exams"}
                    </div>
                    <div className="font-english text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                      {resultsData.summary.passedExams}
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 sm:p-3">
                    <div className="text-[11px] font-semibold text-slate-600">
                      {isBn ? "মোট পরীক্ষা" : "Total Exams"}
                    </div>
                    <div className="font-english text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                      {resultsData.summary.totalExams}
                    </div>
                  </div>
                </div>

                {/* Exam Summary Cards with Marksheet Modal Trigger */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {resultsData.exams.map((exam) => (
                        <div
                          key={exam.examKey}
                          className="rounded-2xl border border-slate-200/90 bg-slate-50/70 hover:border-emerald-brand-400 p-4 flex flex-col justify-between gap-3 transition-all"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-heading text-sm font-extrabold text-slate-900 leading-snug">
                                {exam.examName}
                              </h3>
                              <span
                                className={`font-english text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                                  exam.passed
                                    ? "bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200"
                                    : "bg-rose-100 text-rose-700 border border-rose-200"
                                }`}
                              >
                                {exam.resultStatus.toUpperCase()}
                              </span>
                            </div>
                            <p className="font-english text-[11px] text-slate-500">
                              {exam.className || displayClass} • Session{" "}
                              {exam.sessionYear || profile.sessionYear || "—"} •{" "}
                              {exam.subjectCount}{" "}
                              {isBn ? "বিষয়" : "Subjects"}
                            </p>
                          </div>

                          <div className="grid grid-cols-3 gap-1.5 bg-white border border-slate-200/80 rounded-xl p-2 text-center">
                            <div>
                              <span className="block text-[10px] text-slate-500">
                                {isBn ? "নম্বর" : "Marks"}
                              </span>
                              <strong className="font-english text-xs text-slate-900">
                                {exam.totalObtained.toFixed(0)}/
                                {exam.totalFullMarks.toFixed(0)}
                              </strong>
                            </div>
                            <div className="border-l border-slate-200">
                              <span className="block text-[10px] text-slate-500">
                                GPA
                              </span>
                              <strong className="font-english text-xs text-emerald-brand-800">
                                {exam.gpa.toFixed(2)}
                              </strong>
                            </div>
                            <div className="border-l border-slate-200">
                              <span className="block text-[10px] text-slate-500">
                                {isBn ? "গ্রেড" : "Grade"}
                              </span>
                              <strong
                                className={`font-english text-xs ${
                                  exam.grade === "F"
                                    ? "text-rose-600"
                                    : "text-amber-brand-700"
                                }`}
                              >
                                {exam.grade} ({exam.percentage.toFixed(1)}%)
                              </strong>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedExam(exam)}
                            className="w-full inline-flex items-center justify-center gap-1.5 bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs px-3 py-2 rounded-xl shadow-xs transition cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>
                              {isBn
                                ? "মার্কশিট দেখুন ও প্রিন্ট"
                                : "View & Print Marksheet"}
                            </span>
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Subject Marks Filter Bar */}
                    <div className="bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 items-end">
                      <SearchableSelect
                        id="portal-res-exam"
                        label={isBn ? "পরীক্ষা নির্বাচন (Exam)" : "Select Exam"}
                        options={resultExamOptions}
                        value={resExamFilter}
                        onChange={setResExamFilter}
                        isEnglish
                      />
                      <div>
                        <label
                          htmlFor="portal-res-subject-search"
                          className="block text-xs font-bold text-slate-600 mb-1.5"
                        >
                          {isBn ? "বিষয় অনুসন্ধান" : "Search Subject"}
                        </label>
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="portal-res-subject-search"
                            type="text"
                            value={resSubjectSearch}
                            onChange={(e) =>
                              setResSubjectSearch(e.target.value)
                            }
                            placeholder={
                              isBn
                                ? "যেমন: বাংলা, ইংরেজী, গণিত..."
                                : "e.g. Bangla, English, Math..."
                            }
                            className="w-full h-[42px] text-xs sm:text-sm bg-white border border-slate-300 rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Subject-Wise Marks Table */}
                    <ResponsiveTable
                      columns={resultColumns}
                      data={filteredResultRows}
                      keyExtractor={(row) => row.key}
                      desktopBreakpoint="lg"
                      headerVariant="emerald"
                      headerPaddingClass="py-3 px-4"
                      cellPaddingClass="py-3 px-4"
                      mobileGridClassName="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      animateRows
                      enablePagination
                      defaultPageSize={15}
                      language={language}
                      emptyText={
                        isBn
                          ? "নির্বাচিত ফিল্টারে কোনো পরীক্ষার ফলাফল পাওয়া যায়নি।"
                          : "No exam results match the selected filters."
                      }
                      renderMobileCard={(row, idx) => {
                        const sub = row.subject;
                        return (
                          <div className="h-full rounded-xl border border-slate-200/90 bg-white hover:border-emerald-brand-400 p-2.5 shadow-xs transition-all space-y-1.5">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-english text-[10.5px] font-extrabold text-slate-400 shrink-0">
                                    #{formatSl(idx)}
                                  </span>
                                  <p className="font-heading text-xs font-extrabold text-slate-900 truncate">
                                    {isBn ? sub.nameBn : sub.nameEn}
                                  </p>
                                </div>
                                <p className="font-english text-[10.5px] font-semibold text-slate-500 truncate">
                                  {row.examName}
                                </p>
                              </div>
                              <span
                                className={`font-english text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                  sub.passed
                                    ? "bg-emerald-brand-100 text-emerald-brand-800"
                                    : "bg-rose-100 text-rose-700"
                                }`}
                              >
                                {sub.isAbsent
                                  ? "ABSENT"
                                  : sub.passed
                                    ? "PASSED"
                                    : "FAILED"}
                              </span>
                            </div>
                            <div className="grid grid-cols-4 gap-1 bg-slate-50 rounded-lg py-1 px-1.5 text-center">
                              <div>
                                <span className="block text-[9.5px] text-slate-500">
                                  {isBn ? "পূর্ণমান" : "Full"}
                                </span>
                                <strong className="font-english text-[11px] text-slate-700">
                                  {sub.fullMarks}
                                </strong>
                              </div>
                              <div className="border-l border-slate-200">
                                <span className="block text-[9.5px] text-slate-500">
                                  {isBn ? "প্রাপ্ত" : "Marks"}
                                </span>
                                <strong className="font-english text-[11px] font-extrabold text-slate-900">
                                  {sub.isAbsent
                                    ? "ABS"
                                    : sub.totalMark.toFixed(1)}
                                </strong>
                              </div>
                              <div className="border-l border-slate-200">
                                <span className="block text-[9.5px] text-slate-500">
                                  {isBn ? "গ্রেড" : "Grade"}
                                </span>
                                <strong
                                  className={`font-english text-[11px] font-extrabold ${
                                    sub.grade === "F"
                                      ? "text-rose-600"
                                      : "text-emerald-brand-800"
                                  }`}
                                >
                                  {sub.grade}
                                </strong>
                              </div>
                              <div className="border-l border-slate-200">
                                <span className="block text-[9.5px] text-slate-500">
                                  GP
                                </span>
                                <strong className="font-english text-[11px] text-slate-800">
                                  {sub.gradePoint.toFixed(2)}
                                </strong>
                              </div>
                            </div>
                          </div>
                        );
                      }}
                    />
              </>
            )}
          </section>

          {/* ======================================================= */}
          {/* SECTION 4: FEE & PAYMENT (#section-fee)                 */}
          {/* ======================================================= */}
          <section
            id="section-fee"
            ref={(el) => {
              sectionRefs.current["section-fee"] = el;
            }}
            className={`scroll-mt-28 sm:scroll-mt-20 bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4 sm:space-y-5 transition-all duration-300 ${
              activeSection === "section-fee"
                ? "border-2 border-emerald-brand-600 shadow-soft"
                : "border border-emerald-brand-100 shadow-card"
            }`}
          >
            <ScrollReveal variant="up">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-emerald-brand-50 text-emerald-brand-800 flex items-center justify-center shrink-0">
                    <Wallet className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-base sm:text-xl font-bold text-slate-900">
                      {isBn
                        ? "Fee & Payment — বেতন, পরীক্ষার ফি ও বকেয়া বিবরণ"
                        : "Fee & Payment — Invoices & Receipts"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isBn
                        ? "মাসিক বেতন, ভর্তি ফি, পরীক্ষার ফি, বকেয়া ও পরিশোধের রসিদ"
                        : "Monthly tuition, admission & exam invoices with official payment receipts"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeSection === "section-fee" && (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-brand-100 text-emerald-brand-800 font-english text-[11px] font-bold px-3 py-1 rounded-full animate-fade-in">
                      <span className="w-2 h-2 rounded-full bg-emerald-brand-800 animate-pulse" />
                      <span>Active Section</span>
                    </span>
                  )}
                  {modulesAvailable.fees &&
                    feesData &&
                    feesData.invoices.length > 0 && (
                      <button
                        type="button"
                        onClick={() => triggerTablePrint("fees")}
                        className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5 text-amber-brand-300" />
                        <span>{isBn ? "প্রিন্ট করুন" : "Print Table"}</span>
                      </button>
                    )}
                </div>
              </div>
            </ScrollReveal>

            {!modulesAvailable.fees ? (
              <ComingSoonModulePanel
                isBn={isBn}
                titleBn="বেতন, ফি ও রসিদ মডিউল শীঘ্রই চালু হবে"
                titleEn="Tuition Fees, Invoices & Receipts Coming Soon"
                descriptionBn="আপনার মাসিক বেতন, পরীক্ষার ফি, পরিশোধিত টাকার হিসাব, বকেয়া এবং প্রিন্টযোগ্য পেমেন্ট রসিদ পরবর্তী আপডেটে এখানে যুক্ত হবে।"
                descriptionEn="Your monthly tuition invoices, exam fees, payment history, due balance, and printable payment receipts will be synced here."
              />
            ) : !feesData ? (
              <ModuleRetryPanel
                isBn={isBn}
                isLoading={isLoadingFees}
                messageBn="বেতন ও ফি-এর তথ্য এই মুহূর্তে লোড করা যায়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন।"
                messageEn="Fee and receipt records could not be loaded right now. Please try again."
                onRetry={() => void retryFees()}
              />
            ) : (
              <>
                {/* 3-Card Fee KPI Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 sm:p-4 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-500 block">
                        {isBn
                          ? "মোট নির্ধারিত ফি (Total Billed)"
                          : "Total Billed Fee"}
                      </span>
                      <strong className="font-english text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5 block">
                        ৳{formatBdtAmount(feesData.summary.totalBilled, 2)}
                      </strong>
                      {(feesData.summary.totalDiscount > 0 ||
                        feesData.summary.totalLateFine > 0) && (
                        <span className="font-english text-[10.5px] text-slate-500">
                          Disc: ৳{feesData.summary.totalDiscount.toFixed(0)} •
                          Fine: ৳{feesData.summary.totalLateFine.toFixed(0)}
                        </span>
                      )}
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-slate-200/70 text-slate-700 flex items-center justify-center shrink-0">
                      <Receipt className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-xl p-3.5 sm:p-4 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-emerald-brand-700 block">
                        {isBn ? "মোট পরিশোধিত (Total Paid)" : "Total Paid"}
                      </span>
                      <strong className="font-english text-lg sm:text-xl font-extrabold text-emerald-brand-800 mt-0.5 block">
                        ৳{formatBdtAmount(feesData.summary.totalPaid, 2)}
                      </strong>
                      <span className="font-english text-[10.5px] text-emerald-brand-700">
                        Paid: {feesData.summary.paidCount} • Partial:{" "}
                        {feesData.summary.partialCount}
                      </span>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-emerald-brand-200/70 text-emerald-brand-800 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 sm:p-4 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-rose-700 block">
                        {isBn ? "মোট বকেয়া (Total Due)" : "Total Due"}
                      </span>
                      <strong className="font-english text-lg sm:text-xl font-extrabold text-rose-600 mt-0.5 block">
                        ৳{formatBdtAmount(feesData.summary.totalDue, 2)}
                      </strong>
                      <span className="font-english text-[10.5px] text-rose-700">
                        Unpaid: {feesData.summary.unpaidCount}
                        {feesData.summary.overdueCount > 0
                          ? ` (${feesData.summary.overdueCount} Overdue)`
                          : ""}
                      </span>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-rose-200/70 text-rose-600 flex items-center justify-center shrink-0">
                      <AlertCircle className="w-5 h-5" />
                    </span>
                  </div>
                </div>

                {/* Invoice Filters */}
                <div className="bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 items-end">
                  <SearchableSelect
                    id="portal-fee-type"
                    label={isBn ? "ফির ধরন (Type)" : "Fee Type"}
                    options={feeTypeOptions}
                    value={feeTypeFilter}
                    onChange={setFeeTypeFilter}
                  />
                  <SearchableSelect
                    id="portal-fee-status"
                    label={isBn ? "স্ট্যাটাস (Status)" : "Payment Status"}
                    options={feeStatusOptions}
                    value={feeStatusFilter}
                    onChange={setFeeStatusFilter}
                  />
                  <div>
                    <label
                      htmlFor="portal-fee-search"
                      className="block text-xs font-bold text-slate-600 mb-1.5"
                    >
                      {isBn ? "ইনভয়েস অনুসন্ধান" : "Search Invoice"}
                    </label>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="portal-fee-search"
                        type="text"
                        value={feeSearch}
                        onChange={(e) => setFeeSearch(e.target.value)}
                        placeholder="INV-2026..."
                        className="w-full h-[42px] font-english text-xs sm:text-sm bg-white border border-slate-300 rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Invoices Table */}
                <ResponsiveTable
                  columns={feeInvoiceColumns}
                  data={filteredFeeInvoices}
                  keyExtractor={(row) => row.invoiceNo}
                  desktopBreakpoint="lg"
                  headerVariant="emerald"
                  headerPaddingClass="py-3 px-3.5"
                  cellPaddingClass="py-3 px-3.5"
                  mobileGridClassName="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  animateRows
                  enablePagination
                  defaultPageSize={15}
                  language={language}
                  emptyText={
                    isBn
                      ? "কোনো ফি ইনভয়েস পাওয়া যায়নি।"
                      : "No fee invoices found."
                  }
                  renderMobileCard={(row, idx) => {
                    const badge = FEE_STATUS_BADGE_MAP[row.status];
                    return (
                      <div className="h-full rounded-xl border border-slate-200/90 bg-white hover:border-emerald-brand-400 p-2.5 shadow-xs transition-all space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="font-english text-[10.5px] font-extrabold text-slate-400 shrink-0">
                              #{formatSl(idx)}
                            </span>
                            <span className="font-english text-[11.5px] font-extrabold text-emerald-brand-800 truncate">
                              {row.invoiceNo}
                            </span>
                          </div>
                          <span
                            className={`font-english text-[9.5px] font-bold px-2 py-0.5 rounded-full shrink-0 ${badge.cls}`}
                          >
                            {isBn ? badge.labelBn : badge.labelEn}
                          </span>
                        </div>
                        <div>
                          <span className="font-english text-xs font-bold text-slate-900 block truncate">
                            {row.title}
                          </span>
                          <span className="font-english text-[10px] font-semibold text-sky-700">
                            {row.billingMonthLabel}
                            {row.dueDate ? ` • Due: ${row.dueDate}` : ""}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1 bg-slate-50 rounded-lg py-1 px-1.5 text-center">
                          <div>
                            <span className="block text-[9.5px] text-slate-500">
                              Net
                            </span>
                            <strong className="font-english text-[11px] text-slate-800">
                              ৳{row.netPayable.toFixed(0)}
                            </strong>
                          </div>
                          <div className="border-l border-slate-200">
                            <span className="block text-[9.5px] text-slate-500">
                              Paid
                            </span>
                            <strong className="font-english text-[11px] text-emerald-brand-700">
                              ৳{row.paidAmount.toFixed(0)}
                            </strong>
                          </div>
                          <div className="border-l border-slate-200">
                            <span className="block text-[9.5px] text-slate-500">
                              Due
                            </span>
                            <strong
                              className={`font-english text-[11px] ${
                                row.dueAmount > 0
                                  ? "text-rose-600"
                                  : "text-slate-400"
                              }`}
                            >
                              ৳{row.dueAmount.toFixed(0)}
                            </strong>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />

                {/* Payment Receipts Sub-Section */}
                <div className="pt-2 space-y-3 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-emerald-brand-800" />
                      <h3 className="font-heading text-sm sm:text-base font-extrabold text-slate-900">
                        {isBn
                          ? "পেমেন্ট রসিদসমূহ (Payment Receipts)"
                          : "Official Payment Receipts"}
                      </h3>
                    </div>
                    <span className="font-english text-xs font-bold bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200 px-2.5 py-0.5 rounded-full">
                      {feesData.receipts.length}{" "}
                      {isBn ? "টি রসিদ" : "Receipts"}
                    </span>
                  </div>

                  <ResponsiveTable
                    columns={receiptColumns}
                    data={feesData.receipts}
                    keyExtractor={(row) => row.receiptNo}
                    desktopBreakpoint="lg"
                    headerVariant="emerald"
                    headerPaddingClass="py-2.5 px-3.5"
                    cellPaddingClass="py-2.5 px-3.5"
                    mobileGridClassName="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                    enablePagination
                    defaultPageSize={15}
                    language={language}
                    emptyText={
                      isBn
                        ? "এখনো কোনো পরিশোধের রসিদ রেকর্ড হয়নি।"
                        : "No payment receipts recorded yet."
                    }
                    renderMobileCard={(row, idx) => (
                      <div className="h-full rounded-xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-english text-[11.5px] font-extrabold text-emerald-brand-800 truncate">
                            #{formatSl(idx)} • {row.receiptNo}
                          </span>
                          <span className="font-english text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                            {row.paymentMethod}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-english text-slate-500">
                            {row.paidDateFormatted} ({row.items.length}{" "}
                            {isBn ? "আইটেম" : "items"})
                          </span>
                          <strong className="font-english text-emerald-brand-800">
                            ৳{row.totalAmount.toFixed(2)}
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedReceipt(row)}
                          className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg font-heading text-xs font-bold bg-emerald-brand-50 hover:bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200 transition cursor-pointer"
                        >
                          <Receipt className="w-3 h-3" />
                          <span>
                            {isBn ? "রসিদ দেখুন ও প্রিন্ট" : "View & Print"}
                          </span>
                        </button>
                      </div>
                    )}
                  />
                </div>
              </>
            )}
          </section>
        </Container>

        {/* Sleek Compact Copyright Footer Bar */}
        <footer className="print:hidden mt-8 border-t border-emerald-brand-200/70 bg-white/85 backdrop-blur-md">
          <Container className="py-3 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[11px] sm:text-xs text-slate-600 text-center sm:text-left">
            <p className="font-english-secondary">
              Copyright © {currentYear} MACS School &amp; College •{" "}
              {isBn ? "শিক্ষার্থী পোর্টাল" : "Student Portal"}
            </p>
            <p className="font-english-secondary">
              Developed by{" "}
              <a
                href={SITE_INFO.developerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-english font-extrabold text-emerald-brand-800 hover:text-amber-brand-600 underline decoration-amber-brand-400/70 underline-offset-4 transition-colors"
              >
                {SITE_INFO.developerName}
              </a>
            </p>
          </Container>
        </footer>
      </div>

      {/* ========================================================= */}
      {/* IN-PAGE MULTI-PAGE A4 PRINT SHEET                         */}
      {/* ========================================================= */}
      <StudentTablePrintSheet
        reportType={activePrintReport}
        language={language}
        profile={profile}
        infoRows={profilePrintRows}
        attendance={attendanceData}
        attendanceRecords={filteredAttendanceRecords}
        results={resultsData}
        resultRows={filteredResultRows}
        fees={feesData}
        feeInvoices={filteredFeeInvoices}
      />

      {/* ========================================================= */}
      {/* MODAL 1: PRINTABLE A4 ACADEMIC MARKSHEET                  */}
      {/* ========================================================= */}
      <Modal
        isOpen={selectedExam !== null}
        onClose={() => setSelectedExam(null)}
        title={
          isBn
            ? "একাডেমিক মার্কশিট প্রিভিউ (A4 Print Ready)"
            : "Academic Transcript Preview (A4 Print Ready)"
        }
        icon={<Award className="w-5 h-5 text-amber-brand-300" />}
        maxWidth="3xl"
        printable
        footer={
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedExam(null)}
              className="px-4 py-2 rounded-xl font-heading text-xs font-bold text-slate-600 hover:bg-slate-200 transition cursor-pointer"
            >
              {isBn ? "বন্ধ করুন" : "Close"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-700 text-white font-heading font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer"
            >
              <Printer className="w-4 h-4 text-amber-brand-300" />
              <span>
                {isBn ? "প্রিন্ট / PDF ডাউনলোড" : "Print / Download PDF"}
              </span>
            </button>
          </div>
        }
      >
        {selectedExam && (
          <div className="relative p-5 sm:p-6 print:p-0 space-y-4 max-h-[75vh] overflow-y-auto print:max-h-none print:overflow-visible [-webkit-print-color-adjust:exact] [print-color-adjust:exact]">
            <div
              aria-hidden="true"
              className="hidden print:flex pointer-events-none select-none fixed inset-0 items-center justify-center z-0"
            >
              <div className="w-64 h-64 opacity-[0.075] flex items-center justify-center">
                <OptimizedImage
                  src={schoolLogo}
                  alt=""
                  width={256}
                  height={256}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="relative z-10 space-y-4">
              <div className="text-center border-b-2 border-emerald-brand-800 pb-3.5">
                <h3 className="font-english text-lg sm:text-xl font-extrabold text-emerald-brand-900">
                  MACS School &amp; College
                </h3>
                <p className="text-xs text-slate-600">
                  {tText(SITE_INFO.name, "bn")} •{" "}
                  {tText(SITE_INFO.location, "bn")}
                </p>
                <span className="inline-block mt-1.5 bg-amber-brand-100 text-amber-brand-900 font-english text-[11px] font-extrabold px-3 py-0.5 rounded-full uppercase">
                  ACADEMIC TRANSCRIPT — {selectedExam.examName}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 bg-slate-50/90 p-3.5 rounded-2xl border border-slate-200 print:border-0 print:rounded-none text-xs">
                <div>
                  <span className="text-slate-500">
                    {isBn ? "শিক্ষার্থীর নাম:" : "Student Name:"}
                  </span>{" "}
                  <strong className="font-english">{profile.nameEn}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Student ID &amp; Roll:</span>{" "}
                  <strong className="font-english text-emerald-brand-800">
                    {profile.studentIdentity} • Roll: {displayRoll}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500">
                    {isBn ? "পিতার নাম:" : "Father's Name:"}
                  </span>{" "}
                  <strong className="font-english">
                    {profile.family.fatherNameEn || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500">
                    {isBn ? "শ্রেণি ও শাখা:" : "Class & Section:"}
                  </span>{" "}
                  <strong className="font-english">
                    {selectedExam.className || displayClass} • {displaySection}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500">
                    {isBn ? "মাতার নাম:" : "Mother's Name:"}
                  </span>{" "}
                  <strong className="font-english">
                    {profile.family.motherNameEn || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500">
                    {isBn ? "ফলাফল / GPA:" : "Result / GPA:"}
                  </span>{" "}
                  <strong
                    className={`font-english text-sm ${
                      selectedExam.passed
                        ? "text-emerald-brand-800"
                        : "text-rose-600"
                    }`}
                  >
                    {selectedExam.resultStatus} • GPA{" "}
                    {selectedExam.gpa.toFixed(2)} ({selectedExam.grade})
                  </strong>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 print:border-0 print:rounded-none overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-emerald-brand-900 text-white">
                    <tr>
                      <th className="py-2 px-2 text-center w-10">SL</th>
                      <th className="py-2 px-2.5">
                        {isBn ? "বিষয় (Subject)" : "Subject"}
                      </th>
                      <th className="py-2 px-2 text-center">Full</th>
                      <th className="py-2 px-2 text-center">CT</th>
                      <th className="py-2 px-2 text-center">Wr</th>
                      <th className="py-2 px-2 text-center">MCQ</th>
                      {showPracticalColumn && (
                        <th className="py-2 px-2 text-center">Prac</th>
                      )}
                      <th className="py-2 px-2 text-center">Total</th>
                      <th className="py-2 px-2 text-center">Grade</th>
                      <th className="py-2 px-2 text-center">GP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white/90">
                    {selectedExam.subjects.map((sub, idx) => (
                      <tr key={`${selectedExam.examKey}-m-${idx}`}>
                        <td className="py-1.5 px-2 text-center font-english font-bold text-slate-500">
                          {formatSl(idx)}
                        </td>
                        <td className="py-1.5 px-2.5 font-semibold text-slate-900">
                          {isBn ? sub.nameBn : sub.nameEn}
                          {sub.isAbsent && (
                            <span className="ml-1.5 font-english text-[10px] font-bold text-rose-600">
                              (Absent)
                            </span>
                          )}
                        </td>
                        <td className="py-1.5 px-2 text-center font-english text-slate-600">
                          {sub.fullMarks}
                        </td>
                        <td className="py-1.5 px-2 text-center font-english text-slate-600">
                          {sub.ctMark}
                        </td>
                        <td className="py-1.5 px-2 text-center font-english text-slate-600">
                          {sub.writtenMark}
                        </td>
                        <td className="py-1.5 px-2 text-center font-english text-slate-600">
                          {sub.mcqMark}
                        </td>
                        {showPracticalColumn && (
                          <td className="py-1.5 px-2 text-center font-english text-slate-600">
                            {sub.practicalMark}
                          </td>
                        )}
                        <td className="py-1.5 px-2 text-center font-english font-bold text-slate-900">
                          {sub.isAbsent ? "ABS" : sub.totalMark.toFixed(1)}
                        </td>
                        <td
                          className={`py-1.5 px-2 text-center font-english font-bold ${
                            sub.grade === "F"
                              ? "text-rose-600"
                              : "text-emerald-brand-800"
                          }`}
                        >
                          {sub.grade}
                        </td>
                        <td className="py-1.5 px-2 text-center font-english font-semibold text-slate-700">
                          {sub.gradePoint.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 font-bold border-t border-slate-300">
                    <tr>
                      <td
                        colSpan={showPracticalColumn ? 7 : 6}
                        className="py-2 px-2.5 text-right text-slate-700"
                      >
                        {isBn ? "মোট নম্বর / শতকরা:" : "Total / Percentage:"}
                      </td>
                      <td className="py-2 px-2 text-center font-english text-slate-900">
                        {selectedExam.totalObtained.toFixed(1)}/
                        {selectedExam.totalFullMarks.toFixed(0)}
                      </td>
                      <td className="py-2 px-2 text-center font-english text-emerald-brand-800">
                        {selectedExam.grade}
                      </td>
                      <td className="py-2 px-2 text-center font-english text-emerald-brand-800">
                        {selectedExam.gpa.toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="pt-6 flex items-center justify-between text-xs text-slate-600">
                <div className="border-t border-slate-400 pt-1.5 px-3">
                  {isBn
                    ? "শ্রেণি শিক্ষকের স্বাক্ষর"
                    : "Class Teacher's Signature"}
                </div>
                <div className="border-t border-slate-400 pt-1.5 px-3">
                  {isBn ? "অধ্যক্ষের স্বাক্ষর" : "Principal's Signature"}
                </div>
              </div>

              <div className="hidden print:flex items-center justify-between border-t border-emerald-brand-200 pt-2 text-[10px] text-slate-500">
                <span className="font-english-secondary">
                  Copyright © {currentYear} MACS School &amp; College •
                  Developed by {SITE_INFO.developerName}
                </span>
                <span className="font-heading font-bold text-emerald-brand-800">
                  {isBn ? "পৃষ্ঠা ১ / ১" : "Page 1 of 1"}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* ========================================================= */}
      {/* MODAL 2: PRINTABLE FEE PAYMENT RECEIPT                    */}
      {/* ========================================================= */}
      <Modal
        isOpen={selectedReceipt !== null}
        onClose={() => setSelectedReceipt(null)}
        title={isBn ? "ফি পেমেন্ট রসিদ" : "Official Fee Payment Receipt"}
        icon={<Receipt className="w-5 h-5 text-amber-brand-300" />}
        maxWidth="lg"
        printable
        footer={
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setSelectedReceipt(null)}
              className="px-3.5 py-2 rounded-xl font-heading text-xs font-bold text-slate-600 hover:bg-slate-200 transition cursor-pointer"
            >
              {isBn ? "বন্ধ করুন" : "Close"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-700 text-white font-heading font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer"
            >
              <Printer className="w-4 h-4 text-amber-brand-300" />
              <span>{isBn ? "রসিদ প্রিন্ট করুন" : "Print Receipt"}</span>
            </button>
          </div>
        }
      >
        {selectedReceipt && (
          <div className="relative p-5 sm:p-6 print:p-0 space-y-4 text-xs sm:text-sm [-webkit-print-color-adjust:exact] [print-color-adjust:exact]">
            <div
              aria-hidden="true"
              className="hidden print:flex pointer-events-none select-none fixed inset-0 items-center justify-center z-0"
            >
              <div className="w-60 h-60 opacity-[0.075] flex items-center justify-center">
                <OptimizedImage
                  src={schoolLogo}
                  alt=""
                  width={240}
                  height={240}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="relative z-10 space-y-4">
              <div className="text-center border-b border-slate-200 pb-3">
                <div className="font-english text-base font-extrabold text-emerald-brand-900">
                  MACS School &amp; College
                </div>
                <div className="text-[11px] text-slate-500">
                  {tText(SITE_INFO.location, "bn")} • {SITE_INFO.phones.en}
                </div>
                <span className="inline-block mt-1.5 font-english text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-brand-100 text-emerald-brand-800">
                  OFFICIAL PAYMENT RECEIPT
                </span>
              </div>

              <div className="space-y-1.5 bg-slate-50/90 p-3.5 rounded-xl border border-slate-200 print:border-0 print:rounded-none text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Receipt No:</span>
                  <strong className="font-english text-emerald-brand-800">
                    {selectedReceipt.receiptNo}
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Student:</span>
                  <strong className="font-english">
                    {profile.nameEn} (ID: {profile.studentIdentity})
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Class &amp; Roll:</span>
                  <strong className="font-english">
                    {displayClass} • {displaySection} • Roll: {displayRoll}
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Payment Date:</span>
                  <strong className="font-english">
                    {selectedReceipt.paidDateFormatted}
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Method:</span>
                  <strong className="font-english">
                    {selectedReceipt.paymentMethod}
                  </strong>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-emerald-brand-900 text-white">
                    <tr>
                      <th className="py-2 px-3">Invoice No</th>
                      <th className="py-2 px-3">Fee Title</th>
                      <th className="py-2 px-3 text-right">Paid</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {selectedReceipt.items.map((item, idx) => (
                      <tr key={`${selectedReceipt.receiptNo}-it-${idx}`}>
                        <td className="py-1.5 px-3 font-english font-bold text-emerald-brand-800 whitespace-nowrap">
                          {item.invoiceNo}
                        </td>
                        <td className="py-1.5 px-3 font-english text-slate-800">
                          {item.title}
                        </td>
                        <td className="py-1.5 px-3 text-right font-english font-bold text-slate-900 whitespace-nowrap">
                          ৳{item.amountPaid.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 border-t border-slate-300">
                    {selectedReceipt.fineAmount > 0 && (
                      <tr className="text-[11px] text-slate-600">
                        <td colSpan={2} className="py-1.5 px-3 text-right">
                          {isBn ? "বিলম্ব জরিমানা (অন্তর্ভুক্ত):" : "Late Fine (Included):"}
                        </td>
                        <td className="py-1.5 px-3 text-right font-english font-bold">
                          ৳{selectedReceipt.fineAmount.toFixed(2)}
                        </td>
                      </tr>
                    )}
                    <tr className="text-sm font-extrabold text-emerald-brand-800">
                      <td colSpan={2} className="py-2 px-3 text-right">
                        {isBn ? "মোট পরিশোধিত:" : "Total Paid:"}
                      </td>
                      <td className="py-2 px-3 text-right font-english">
                        ৳{selectedReceipt.totalAmount.toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {selectedReceipt.remarks && (
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
                  <strong>{isBn ? "মন্তব্য:" : "Note:"}</strong>{" "}
                  {selectedReceipt.remarks}
                </div>
              )}

              <div className="text-center text-[11px] text-slate-500 pt-1">
                {isBn
                  ? "কম্পিউটার জেনারেটেড রসিদ — স্বাক্ষরের প্রয়োজন নেই।"
                  : "Computer-generated receipt — no signature required."}
              </div>

              <div className="hidden print:flex items-center justify-between border-t border-emerald-brand-200 pt-2 text-[10px] text-slate-500">
                <span className="font-english-secondary">
                  Copyright © {currentYear} MACS School &amp; College •
                  Developed by {SITE_INFO.developerName}
                </span>
                <span className="font-heading font-bold text-emerald-brand-800">
                  {isBn ? "পৃষ্ঠা ১ / ১" : "Page 1 of 1"}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
