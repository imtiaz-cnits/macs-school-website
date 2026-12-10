"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Award,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  CreditCard,
  Home,
  LogOut,
  Printer,
  Receipt,
  RotateCcw,
  Search,
  Sun,
  UserSquare2,
  Wallet,
} from "lucide-react";
import schoolLogo from "@/assets/logo.png";
import { BrandEmblem } from "@/components/layout/BrandEmblem";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { ModernDatePicker } from "@/components/ui/ModernDatePicker";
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
  type PortalPrintReportType,
} from "./StudentTablePrintSheet";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, tText } from "@/data/siteData";
import { getCurrentYear } from "@/lib/dateUtils";
import {
  FEE_MONTH_VALUES,
  STUDENT_ATTENDANCE_ROWS,
  STUDENT_EXAM_RESULTS,
  STUDENT_FEE_INVOICES,
  STUDENT_INFO_CATEGORIES,
  STUDENT_INFO_ROWS,
  STUDENT_PROFILE_SUMMARY,
  type AttendanceStatus,
  type FeePaymentStatus,
  type StudentAttendanceRow,
  type StudentExamResultRow,
  type StudentFeeInvoiceRow,
  type StudentInfoCategory,
  type StudentInfoRow,
  type StudentPortalSectionId,
} from "@/data/studentPortalData";
import type { SelectOption } from "@/types";

interface StudentPortalDashboardProps {
  onLogout: () => void;
}

const SECTION_ORDER: StudentPortalSectionId[] = [
  "section-info",
  "section-attendance",
  "section-result",
  "section-fee",
];

const ATTENDANCE_BADGE_MAP: Record<
  AttendanceStatus,
  { cls: string; labelBn: string; labelEn: string }
> = {
  Present: {
    cls: "bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200",
    labelBn: "Present (উপস্থিত)",
    labelEn: "Present",
  },
  Absent: {
    cls: "bg-rose-100 text-rose-700 border border-rose-200",
    labelBn: "Absent (অনুপস্থিত)",
    labelEn: "Absent",
  },
  Late: {
    cls: "bg-amber-brand-100 text-amber-brand-800 border border-amber-brand-300",
    labelBn: "Late (বিলম্ব)",
    labelEn: "Late",
  },
  Leave: {
    cls: "bg-sky-100 text-sky-800 border border-sky-200",
    labelBn: "Leave (ছুটি)",
    labelEn: "Leave",
  },
};

const FEE_STATUS_BADGE_MAP: Record<
  FeePaymentStatus,
  { cls: string; label: string }
> = {
  Paid: {
    cls: "bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200",
    label: "PAID",
  },
  "Partial / Due": {
    cls: "bg-amber-brand-100 text-amber-brand-800 border border-amber-brand-300",
    label: "PARTIAL / DUE",
  },
  Unpaid: {
    cls: "bg-rose-100 text-rose-700 border border-rose-200",
    label: "UNPAID",
  },
};

export function StudentPortalDashboard({
  onLogout,
}: StudentPortalDashboardProps) {
  const { language } = useSiteUI();
  const isBn = language === "bn";
  const currentYear = getCurrentYear();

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

  // Section 1: Student Info filters
  const [infoCategory, setInfoCategory] = useState<StudentInfoCategory>("all");
  const [infoSearch, setInfoSearch] = useState("");

  // Section 2: Attendance filters
  const [attDate, setAttDate] = useState("");
  const [attMonth, setAttMonth] = useState("all");
  const [attStatus, setAttStatus] = useState("all");

  // Section 3: Result filters
  const [resExam, setResExam] = useState("all");
  const [resStatus, setResStatus] = useState("all");
  const [resSubjectSearch, setResSubjectSearch] = useState("");

  // Section 4: Fee filters
  const [feeType, setFeeType] = useState("all");
  const [feeMonth, setFeeMonth] = useState("all");
  const [feeStatus, setFeeStatus] = useState("all");
  const [feeSearch, setFeeSearch] = useState("");

  // Printable Modals & Full-Table Print State (Prints in same tab via window.print)
  const [isMarksheetOpen, setIsMarksheetOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] =
    useState<StudentFeeInvoiceRow | null>(null);
  const [activePrintReport, setActivePrintReport] =
    useState<PortalPrintReportType | null>(null);

  const hasPrintableOverlay =
    isMarksheetOpen || selectedInvoice !== null || activePrintReport !== null;

  useEffect(() => {
    const handleAfterPrint = () => {
      setActivePrintReport(null);
    };
    window.addEventListener("afterprint", handleAfterPrint);
    return () => window.removeEventListener("afterprint", handleAfterPrint);
  }, []);

  const triggerTablePrint = useCallback((reportType: PortalPrintReportType) => {
    setIsMarksheetOpen(false);
    setSelectedInvoice(null);
    setActivePrintReport(reportType);
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.print();
      }, 100);
    });
  }, []);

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

  // Dropdown Options
  const attMonthOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব মাস (All Months)" : "All Months" },
      { value: "2026-12", label: "December 2026" },
      { value: "2026-11", label: "November 2026" },
      { value: "2026-10", label: "October 2026" },
    ],
    [isBn],
  );

  const attStatusOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব স্ট্যাটাস (All Status)" : "All Status" },
      { value: "Present", label: isBn ? "Present (উপস্থিত)" : "Present" },
      { value: "Absent", label: isBn ? "Absent (অনুপস্থিত)" : "Absent" },
      { value: "Late", label: isBn ? "Late (বিলম্ব)" : "Late" },
      { value: "Leave", label: isBn ? "Leave (অনুমোদিত ছুটি)" : "Leave" },
    ],
    [isBn],
  );

  const resExamOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব পরীক্ষা (All Exams)" : "All Exams" },
      { value: "Annual Exam 2026", label: "Annual Exam 2026" },
      { value: "2nd Term Exam 2026", label: "2nd Term Exam 2026" },
      { value: "1st Term Exam 2026", label: "1st Term Exam 2026" },
    ],
    [isBn],
  );

  const resStatusOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব ফলাফল (All Results)" : "All Results" },
      { value: "PASSED", label: isBn ? "PASSED (উত্তীর্ণ)" : "PASSED" },
      { value: "FAILED", label: isBn ? "FAILED (অকৃতকার্য)" : "FAILED" },
    ],
    [isBn],
  );

  const feeTypeOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব ফি (All Fee Types)" : "All Fee Types" },
      { value: "Monthly Fee", label: "Monthly Fee" },
      { value: "Term Exam Fee", label: "Term Exam Fee" },
      { value: "Session / Admission Fee", label: "Session / Admission Fee" },
    ],
    [isBn],
  );

  // 11 options -> automatically shows search filter input inside SearchableSelect (> 5 rule)
  const feeMonthOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব মাস (All Months)" : "All Months" },
      ...FEE_MONTH_VALUES.map((m) => ({ value: m, label: m })),
    ],
    [isBn],
  );

  const feeStatusOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: isBn ? "সব স্ট্যাটাস (All Status)" : "All Status" },
      { value: "Paid", label: isBn ? "Paid (পরিশোধিত)" : "Paid" },
      {
        value: "Partial / Due",
        label: isBn ? "Partial / Due (আংশিক বকেয়া)" : "Partial / Due",
      },
      { value: "Unpaid", label: isBn ? "Unpaid (অপরিশোধিত)" : "Unpaid" },
    ],
    [isBn],
  );

  // Filtered Datasets
  const filteredInfoRows = useMemo(() => {
    const q = infoSearch.trim().toLowerCase();
    return STUDENT_INFO_ROWS.filter((row) => {
      const matchCat = infoCategory === "all" || row.category === infoCategory;
      const haystack = `${row.category} ${row.categoryEn} ${row.field.bn} ${row.field.en} ${row.value.bn} ${row.value.en}`.toLowerCase();
      return matchCat && (!q || haystack.includes(q));
    });
  }, [infoCategory, infoSearch]);

  const isAttFiltered =
    Boolean(attDate) || attMonth !== "all" || attStatus !== "all";

  const filteredAttendanceRows = useMemo(() => {
    return STUDENT_ATTENDANCE_ROWS.filter((row) => {
      const matchDate = !attDate || row.date === attDate;
      const matchMonth = attMonth === "all" || row.month === attMonth;
      const matchStatus = attStatus === "all" || row.status === attStatus;
      return matchDate && matchMonth && matchStatus;
    });
  }, [attDate, attMonth, attStatus]);

  const attKpis = useMemo(() => {
    if (!isAttFiltered) {
      return STUDENT_PROFILE_SUMMARY.defaultAttendanceTotals;
    }
    return {
      total: filteredAttendanceRows.length,
      present: filteredAttendanceRows.filter((r) => r.status === "Present")
        .length,
      absent: filteredAttendanceRows.filter((r) => r.status === "Absent").length,
      late: filteredAttendanceRows.filter((r) => r.status === "Late").length,
      leave: filteredAttendanceRows.filter((r) => r.status === "Leave").length,
    };
  }, [isAttFiltered, filteredAttendanceRows]);

  const filteredResultRows = useMemo(() => {
    const q = resSubjectSearch.trim().toLowerCase();
    return STUDENT_EXAM_RESULTS.filter((row) => {
      const matchExam = resExam === "all" || row.exam === resExam;
      const matchStatus = resStatus === "all" || row.status === resStatus;
      const matchQuery =
        !q ||
        row.subject.bn.toLowerCase().includes(q) ||
        row.subject.en.toLowerCase().includes(q) ||
        row.exam.toLowerCase().includes(q);
      return matchExam && matchStatus && matchQuery;
    });
  }, [resExam, resStatus, resSubjectSearch]);

  const annualTranscriptRows = useMemo(
    () => STUDENT_EXAM_RESULTS.filter((r) => r.exam === "Annual Exam 2026"),
    [],
  );

  const filteredFeeRows = useMemo(() => {
    const q = feeSearch.trim().toLowerCase();
    return STUDENT_FEE_INVOICES.filter((row) => {
      const matchType = feeType === "all" || row.type === feeType;
      const matchMonth = feeMonth === "all" || row.month === feeMonth;
      const matchStatus = feeStatus === "all" || row.status === feeStatus;
      const matchQuery =
        !q ||
        row.inv.toLowerCase().includes(q) ||
        row.type.toLowerCase().includes(q) ||
        row.month.toLowerCase().includes(q);
      return matchType && matchMonth && matchStatus && matchQuery;
    });
  }, [feeType, feeMonth, feeStatus, feeSearch]);

  const formatSl = (idx: number) => String(idx + 1).padStart(2, "0");

  // Desktop Table Column Definitions
  const infoColumns: TableColumn<StudentInfoRow>[] = [
    {
      key: "sl",
      header: isBn ? "ক্রমিক" : "SL",
      headerClassName: "w-16",
      cellClassName: "font-english font-bold text-slate-500",
      sortValue: (row) => Number(row.sl),
      render: (_row, idx) => formatSl(idx),
    },
    {
      key: "category",
      header: isBn ? "ক্যাটাগরি (Category)" : "Category",
      sortValue: (row) => (isBn ? row.category : row.categoryEn),
      render: (row) => (
        <span className="inline-block bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200 font-bold text-[11px] px-2.5 py-0.5 rounded-full whitespace-nowrap">
          {isBn ? row.category : row.categoryEn}
        </span>
      ),
    },
    {
      key: "field",
      header: isBn ? "তথ্যের শিরোনাম (Field)" : "Field",
      cellClassName: "font-semibold text-slate-800",
      sortValue: (row) => tText(row.field, language),
      render: (row) => tText(row.field, language),
    },
    {
      key: "value",
      header: isBn ? "বিস্তারিত বিবরণ (Value)" : "Value",
      cellClassName: "font-bold text-slate-900",
      sortValue: (row) => tText(row.value, language),
      render: (row) => tText(row.value, language),
    },
  ];

  const attendanceColumns: TableColumn<StudentAttendanceRow>[] = [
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
      sortValue: (row) => tText(row.day, language),
      render: (row) => tText(row.day, language),
    },
    {
      key: "checkIn",
      header: isBn ? "প্রবেশ (Check-in)" : "Check-in",
      cellClassName: "font-english text-slate-700 whitespace-nowrap",
      sortValue: (row) => row.checkIn,
      render: (row) => row.checkIn,
    },
    {
      key: "checkOut",
      header: isBn ? "প্রস্থান (Check-out)" : "Check-out",
      cellClassName: "font-english text-slate-700 whitespace-nowrap",
      sortValue: (row) => row.checkOut,
      render: (row) => row.checkOut,
    },
    {
      key: "status",
      header: isBn ? "স্ট্যাটাস (Status)" : "Status",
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
      key: "remarks",
      header: isBn ? "মন্তব্য / ছুটির কারণ" : "Remarks / Leave Reason",
      cellClassName: "text-xs text-slate-600",
      sortValue: (row) => tText(row.remarks, language),
      render: (row) => tText(row.remarks, language),
    },
  ];

  const resultColumns: TableColumn<StudentExamResultRow>[] = [
    {
      key: "sl",
      header: isBn ? "ক্রমিক" : "SL",
      headerClassName: "w-14",
      cellClassName: "font-english font-bold text-slate-500",
      render: (_row, idx) => formatSl(idx),
    },
    {
      key: "exam",
      header: isBn ? "পরীক্ষার নাম (Exam)" : "Exam Name",
      cellClassName: "font-english font-bold text-slate-800 whitespace-nowrap",
      sortValue: (row) => row.exam,
      render: (row) => row.exam,
    },
    {
      key: "subject",
      header: isBn ? "বিষয় (Subject)" : "Subject",
      cellClassName: "font-semibold text-slate-900",
      sortValue: (row) => tText(row.subject, language),
      render: (row) => tText(row.subject, language),
    },
    {
      key: "full",
      header: isBn ? "পূর্ণমান" : "Full Marks",
      align: "center",
      cellClassName: "font-english text-slate-600",
      sortValue: (row) => row.full,
      render: (row) => row.full,
    },
    {
      key: "marks",
      header: isBn ? "প্রাপ্ত নম্বর" : "Obtained",
      align: "center",
      cellClassName: "font-english font-extrabold text-slate-900",
      sortValue: (row) => row.marks,
      render: (row) => row.marks.toFixed(1),
    },
    {
      key: "grade",
      header: isBn ? "গ্রেড" : "Grade",
      align: "center",
      sortValue: (row) => row.grade,
      render: (row) => (
        <span
          className={`font-english font-bold ${
            row.grade === "F" ? "text-rose-600" : "text-emerald-brand-800"
          }`}
        >
          {row.grade}
        </span>
      ),
    },
    {
      key: "gpa",
      header: "GPA",
      align: "center",
      cellClassName: "font-english font-bold text-slate-800",
      sortValue: (row) => Number(row.gpa),
      render: (row) => row.gpa,
    },
    {
      key: "status",
      header: isBn ? "স্ট্যাটাস" : "Status",
      align: "center",
      sortValue: (row) => row.status,
      render: (row) =>
        row.status === "PASSED" ? (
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

  const feeColumns: TableColumn<StudentFeeInvoiceRow>[] = [
    {
      key: "sl",
      header: isBn ? "ক্রমিক" : "SL",
      headerClassName: "w-14",
      cellClassName: "font-english font-bold text-slate-500",
      render: (_row, idx) => formatSl(idx),
    },
    {
      key: "inv",
      header: isBn ? "ইনভয়েস নং" : "Invoice No",
      cellClassName:
        "font-english font-bold text-emerald-brand-800 whitespace-nowrap",
      sortValue: (row) => row.inv,
      render: (row) => row.inv,
    },
    {
      key: "typeMonth",
      header: isBn ? "ফির ধরন ও মাস" : "Fee Type & Month",
      sortValue: (row) => `${row.type} ${row.month}`,
      render: (row) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-english font-bold text-slate-900">
            {row.type}
          </span>
          <span className="font-english text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded uppercase">
            {row.month}
          </span>
        </div>
      ),
    },
    {
      key: "net",
      header: isBn ? "নির্ধারিত (Net)" : "Net",
      align: "right",
      cellClassName: "font-english font-bold text-slate-800 whitespace-nowrap",
      sortValue: (row) => row.net,
      render: (row) => `৳${row.net.toFixed(2)}`,
    },
    {
      key: "paid",
      header: isBn ? "পরিশোধিত (Paid)" : "Paid",
      align: "right",
      cellClassName:
        "font-english font-bold text-emerald-brand-700 whitespace-nowrap",
      sortValue: (row) => row.paid,
      render: (row) => `৳${row.paid.toFixed(2)}`,
    },
    {
      key: "due",
      header: isBn ? "বকেয়া (Due)" : "Due",
      align: "right",
      sortValue: (row) => row.due,
      render: (row) => (
        <span
          className={`font-english font-bold whitespace-nowrap ${
            row.due > 0 ? "text-rose-600" : "text-slate-400"
          }`}
        >
          ৳{row.due.toFixed(2)}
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
            {badge.label}
          </span>
        );
      },
    },
    {
      key: "receipt",
      header: isBn ? "রসিদ" : "Receipt",
      align: "center",
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedInvoice(row)}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-heading text-xs font-bold transition cursor-pointer ${
            row.status === "Paid"
              ? "bg-emerald-brand-50 hover:bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200"
              : "bg-amber-brand-400 hover:bg-amber-brand-500 text-slate-950"
          }`}
        >
          <Receipt className="w-3 h-3" />
          <span>{isBn ? "রসিদ" : "Receipt"}</span>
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

  const resetAttendanceFilters = () => {
    setAttDate("");
    setAttMonth("all");
    setAttStatus("all");
  };

  return (
    <div className="relative min-h-screen bg-slate-50 flex flex-col print:min-h-0 print:bg-white print:block">
      {/* Rich Non-Clipping Animated Academic Background */}
      <StudentPortalSceneBg />

      {/* Main Portal Content (Hidden when printing a modal or full table sheet) */}
      <div
        className={`relative z-10 flex-1 flex flex-col ${hasPrintableOverlay ? "print:hidden" : ""}`}
      >
        {/* STICKY SLEEK WHITE HORIZONTAL TAB NAVIGATION BAR */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-brand-100 shadow-sm">
          <Container className="py-2 sm:py-0 sm:h-16 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
            {/* Top Row on Mobile / Left & Right on Desktop */}
            <div className="flex items-center justify-between sm:justify-start gap-2.5 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandEmblem sizeClass="w-9 h-9" />
                <div className="leading-tight min-w-0">
                  <div className="font-heading text-xs sm:text-sm font-extrabold text-emerald-brand-900 tracking-tight truncate">
                    {isBn ? "MACS • শিক্ষার্থী পোর্টাল" : "MACS • Student Portal"}
                  </div>
                  <div className="mt-0.5">
                    <span className="inline-flex items-center gap-1 font-english text-[10px] font-bold bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200 px-2 py-0.5 rounded-full">
                      {STUDENT_PROFILE_SUMMARY.nameEn} • ID:{" "}
                      {STUDENT_PROFILE_SUMMARY.userId}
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
                  onClick={onLogout}
                  className="inline-flex items-center gap-1 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-heading font-bold text-xs px-2.5 py-1.5 rounded-xl transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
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
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-heading font-bold text-xs px-3 py-2 rounded-xl transition shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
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

                {activeSection === "section-info" && (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-brand-100 text-emerald-brand-800 font-english text-[11px] font-bold px-3 py-1 rounded-full animate-fade-in">
                    <span className="w-2 h-2 rounded-full bg-emerald-brand-800 animate-pulse" />
                    <span>Active Section</span>
                  </span>
                )}
              </div>
            </ScrollReveal>

            {/* Compact White Profile Header Card */}
            <ScrollReveal variant="up" delay={75}>
              <div className="bg-slate-50/90 rounded-2xl border border-slate-200/80 p-3.5 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-5">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  {/* Student Avatar */}
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-amber-brand-50 border-2 border-emerald-brand-800 overflow-hidden shrink-0 shadow-sm relative">
                    <svg
                      className="w-full h-full block"
                      viewBox="0 0 100 100"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <rect width="100" height="100" fill="#FEF3C7" />
                      <circle cx="50" cy="36" r="19" fill="#FDBA74" />
                      <path
                        d="M29 34 Q50 10 71 34 L75 62 L25 62 Z"
                        fill="#1E293B"
                      />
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
                      <path
                        d="M20 98 C22 68, 78 68, 80 98 Z"
                        fill="#065F46"
                      />
                      <polygon points="41,68 59,68 50,86" fill="#FFFFFF" />
                    </svg>
                    <span className="absolute bottom-0.5 inset-x-1 text-center bg-emerald-brand-800 text-white font-english text-[8px] font-bold py-0.5 rounded">
                      {STUDENT_PROFILE_SUMMARY.status}
                    </span>
                  </div>

                  {/* Core Identity Metadata */}
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <h3 className="font-english text-lg sm:text-2xl font-extrabold text-slate-900">
                        {STUDENT_PROFILE_SUMMARY.nameEn}
                      </h3>
                      <span className="text-xs sm:text-sm font-heading font-bold text-emerald-brand-800 bg-emerald-brand-100/90 px-2.5 py-0.5 rounded-lg">
                        {STUDENT_PROFILE_SUMMARY.nameBn}
                      </span>
                      <span className="font-english text-[10px] font-extrabold bg-emerald-brand-600 text-white px-2 py-0.5 rounded-full">
                        {STUDENT_PROFILE_SUMMARY.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-english text-[11px] sm:text-xs">
                      <span className="bg-amber-brand-400 text-slate-950 font-extrabold px-2.5 py-0.5 sm:py-1 rounded-lg">
                        User ID: {STUDENT_PROFILE_SUMMARY.userId}
                      </span>
                      <span className="bg-white border border-slate-200 text-slate-800 font-bold px-2.5 py-0.5 sm:py-1 rounded-lg">
                        {STUDENT_PROFILE_SUMMARY.className} •{" "}
                        {STUDENT_PROFILE_SUMMARY.section} • Roll:{" "}
                        {STUDENT_PROFILE_SUMMARY.roll}
                      </span>
                      <span className="bg-rose-50 border border-rose-200 text-rose-700 font-bold px-2.5 py-0.5 sm:py-1 rounded-lg">
                        Blood: {STUDENT_PROFILE_SUMMARY.bloodGroup}
                      </span>
                    </div>

                    <div className="pt-0.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-emerald-brand-800 shrink-0" />
                        <span>Branch:</span>
                        <strong className="font-english text-slate-900">
                          {STUDENT_PROFILE_SUMMARY.branch}
                        </strong>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Sun className="w-3.5 h-3.5 text-amber-brand-500 shrink-0" />
                        <span>Shift:</span>
                        <strong className="font-english text-slate-900">
                          {STUDENT_PROFILE_SUMMARY.shift}
                        </strong>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5 text-emerald-brand-800 shrink-0" />
                        <span>RFID:</span>
                        <strong className="font-english text-slate-900">
                          {STUDENT_PROFILE_SUMMARY.rfid}
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3 Compact KPI Badges */}
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 w-full lg:w-auto shrink-0">
                  <div className="bg-white border border-emerald-brand-200 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-center hover:-translate-y-0.5 transition-transform">
                    <div className="text-[11px] font-semibold text-slate-500">
                      Attendance
                    </div>
                    <div className="font-english text-base sm:text-lg font-extrabold text-emerald-brand-800 mt-0.5">
                      {STUDENT_PROFILE_SUMMARY.attendanceRate}
                    </div>
                  </div>
                  <div className="bg-white border border-amber-brand-300/80 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-center hover:-translate-y-0.5 transition-transform">
                    <div className="text-[11px] font-semibold text-slate-500">
                      Avg GPA
                    </div>
                    <div className="font-english text-base sm:text-lg font-extrabold text-amber-brand-600 mt-0.5">
                      {STUDENT_PROFILE_SUMMARY.avgGpa}
                    </div>
                  </div>
                  <div className="bg-white border border-rose-200 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-center hover:-translate-y-0.5 transition-transform">
                    <div className="text-[11px] font-semibold text-slate-500">
                      Due Fee
                    </div>
                    <div className="font-english text-base sm:text-lg font-extrabold text-rose-600 mt-0.5">
                      {STUDENT_PROFILE_SUMMARY.dueFee}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Category Filter Pills + Search Input */}
            <ScrollReveal variant="up" delay={150}>
              <div className="bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {STUDENT_INFO_CATEGORIES.map((cat) => {
                    const isActive = infoCategory === cat.key;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => setInfoCategory(cat.key)}
                        className={`font-heading text-xs px-3 py-1.5 rounded-xl transition cursor-pointer ${
                          isActive
                            ? "bg-emerald-brand-800 text-white font-bold shadow-xs"
                            : "bg-white hover:bg-emerald-brand-50 text-slate-700 border border-slate-200 font-semibold"
                        }`}
                      >
                        {tText(cat.label, language)}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={infoSearch}
                    onChange={(e) => setInfoSearch(e.target.value)}
                    placeholder={
                      isBn
                        ? "তথ্য খুঁজুন... (Father, Pabna, RFID)"
                        : "Search info... (Father, Pabna, RFID)"
                    }
                    className="w-full text-xs bg-white border border-slate-300 rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                  />
                </div>
              </div>
            </ScrollReveal>

            {/* Student Information Table (Desktop Table / Tablet 2-Col / Mobile 1-Col Compact Boxes) */}
            <ScrollReveal variant="up" delay={150}>
              <ResponsiveTable
                columns={infoColumns}
                data={filteredInfoRows}
                keyExtractor={(row) => row.sl}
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
                    ? "নির্বাচিত ফিল্টারে কোনো তথ্য পাওয়া যায়নি।"
                    : "No matching student information found."
                }
                renderMobileCard={(row, idx) => (
                  <div className="h-full rounded-xl border border-slate-200/90 bg-white hover:border-emerald-brand-400 p-2.5 shadow-xs transition-all space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-english text-[10.5px] font-extrabold text-slate-400">
                        #{formatSl(idx)}
                      </span>
                      <span className="bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200 font-bold text-[10px] px-2 py-0.5 rounded-full truncate">
                        {isBn ? row.category : row.categoryEn}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-slate-500 leading-tight">
                      {tText(row.field, language)}
                    </p>
                    <p className="text-xs font-bold text-slate-900 leading-snug">
                      {tText(row.value, language)}
                    </p>
                  </div>
                )}
              />
            </ScrollReveal>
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
            {/* Section Title Bar */}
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
                        ? "নির্দিষ্ট তারিখ, মাস ও স্ট্যাটাস (Present, Absent, Late, Leave) ফিল্টার করে দেখুন"
                        : "Filter daily RFID attendance by date, month & status"}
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
                  <span className="font-english text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                    Showing {filteredAttendanceRows.length} Records
                  </span>
                  <button
                    type="button"
                    onClick={() => triggerTablePrint("attendance")}
                    className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-brand-300" />
                    <span>{isBn ? "প্রিন্ট করুন" : "Print Table"}</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Compact 5-Card KPI Strip */}
            <ScrollReveal variant="up" delay={75}>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 text-center">
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {isBn ? "মোট কার্যদিবস" : "Total Days"}
                  </div>
                  <div className="font-english text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                    {attKpis.total}
                  </div>
                </div>
                <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-emerald-brand-700">
                    {isBn ? "উপস্থিত / Present" : "Present"}
                  </div>
                  <div className="font-english text-lg sm:text-xl font-extrabold text-emerald-brand-800 mt-0.5">
                    {attKpis.present}
                  </div>
                </div>
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-rose-700">
                    {isBn ? "অনুপস্থিত / Absent" : "Absent"}
                  </div>
                  <div className="font-english text-lg sm:text-xl font-extrabold text-rose-600 mt-0.5">
                    {attKpis.absent}
                  </div>
                </div>
                <div className="bg-amber-brand-50 border border-amber-brand-300/80 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-amber-brand-800">
                    {isBn ? "বিলম্ব / Late" : "Late"}
                  </div>
                  <div className="font-english text-lg sm:text-xl font-extrabold text-amber-brand-600 mt-0.5">
                    {attKpis.late}
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1 bg-sky-50 border border-sky-200 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-sky-800">
                    {isBn ? "অনুমোদিত ছুটি / Leave" : "Approved Leave"}
                  </div>
                  <div className="font-english text-lg sm:text-xl font-extrabold text-sky-700 mt-0.5">
                    {attKpis.leave}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Attendance Filter Bar (Project ModernDatePicker + SearchableSelect) */}
            <ScrollReveal variant="up" delay={150}>
              <div className="bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 items-end">
                <ModernDatePicker
                  id="portal-att-date"
                  label={isBn ? "তারিখ নির্বাচন (Date)" : "Select Date"}
                  value={attDate}
                  onChange={setAttDate}
                  minYear={2025}
                  maxYear={2028}
                  placeholder={isBn ? "সব তারিখ" : "All Dates"}
                  todayLabel={isBn ? "আজ" : "Today"}
                  closeLabel={isBn ? "বন্ধ করুন" : "Close"}
                />

                <SearchableSelect
                  id="portal-att-month"
                  label={isBn ? "মাস নির্বাচন (Month)" : "Select Month"}
                  options={attMonthOptions}
                  value={attMonth}
                  onChange={setAttMonth}
                  isEnglish
                />

                <SearchableSelect
                  id="portal-att-status"
                  label={isBn ? "স্ট্যাটাস (Status)" : "Status"}
                  options={attStatusOptions}
                  value={attStatus}
                  onChange={setAttStatus}
                />

                <button
                  type="button"
                  onClick={resetAttendanceFilters}
                  className="w-full h-[42px] inline-flex items-center justify-center gap-1.5 bg-white hover:bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-300 font-heading font-bold text-xs px-3 py-2 rounded-xl transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isBn ? "ফিল্টার রিসেট" : "Reset Filters"}</span>
                </button>
              </div>
            </ScrollReveal>

            {/* Attendance Table (Desktop Table / Tablet 2-Col / Mobile 1-Col Ultra-Compact Cards) */}
            <ScrollReveal variant="up" delay={150}>
              <ResponsiveTable
                columns={attendanceColumns}
                data={filteredAttendanceRows}
                keyExtractor={(row) => row.id}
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
                    ? "নির্বাচিত ফিল্টারে কোনো উপস্থিতির তথ্য পাওয়া যায়নি।"
                    : "No attendance records match the selected filters."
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
                          <span className="text-[11px] text-slate-500 truncate">
                            • {tText(row.day, language)}
                          </span>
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
                            {row.checkIn}
                          </strong>
                        </div>
                        <div className="flex items-center justify-between border-l border-slate-200 pl-2">
                          <span className="text-slate-500">Out:</span>
                          <strong className="font-english text-slate-800">
                            {row.checkOut}
                          </strong>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-600 truncate">
                        {tText(row.remarks, language)}
                      </p>
                    </div>
                  );
                }}
              />
            </ScrollReveal>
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
            {/* Section Title Bar */}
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
                        ? "সকল সাময়িক ও বার্ষিক পরীক্ষার বিষয়ভিত্তিক নম্বর, গ্রেড ও GPA অনুসন্ধান করুন"
                        : "Explore subject-wise marks, grades & GPA across all term & annual exams"}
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
                  <button
                    type="button"
                    onClick={() => triggerTablePrint("result")}
                    className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-brand-300" />
                    <span>{isBn ? "টেবিল প্রিন্ট" : "Print Table"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMarksheetOpen(true)}
                    className="inline-flex items-center gap-1.5 bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>
                      {isBn ? "মার্কশিট প্রিন্ট করুন" : "Print Marksheet"}
                    </span>
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Compact 4-Card KPI Strip */}
            <ScrollReveal variant="up" delay={75}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 text-center">
                <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-emerald-brand-700">
                    {isBn ? "গড় GPA (Avg GPA)" : "Average GPA"}
                  </div>
                  <div className="font-english text-lg sm:text-xl font-extrabold text-emerald-brand-800 mt-0.5">
                    {STUDENT_PROFILE_SUMMARY.resultSummary.avgGpa}
                  </div>
                </div>
                <div className="bg-amber-brand-50 border border-amber-brand-300/80 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-amber-brand-800">
                    {isBn ? "সর্বোচ্চ নম্বর" : "Highest Marks"}
                  </div>
                  <div className="font-english text-base sm:text-lg font-extrabold text-amber-brand-700 mt-0.5">
                    {STUDENT_PROFILE_SUMMARY.resultSummary.highestMarks}{" "}
                    <span className="font-sans text-[11px] font-bold">
                      {tText(
                        STUDENT_PROFILE_SUMMARY.resultSummary.highestSubject,
                        language,
                      )}
                    </span>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-slate-600">
                    {isBn ? "উত্তীর্ণ বিষয় (Passed)" : "Passed Subjects"}
                  </div>
                  <div className="font-english text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                    {STUDENT_PROFILE_SUMMARY.resultSummary.passedSubjects}
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 sm:p-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-[11px] font-semibold text-slate-600">
                    {isBn ? "মোট পরীক্ষা (Total Exams)" : "Total Exams"}
                  </div>
                  <div className="font-english text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                    {STUDENT_PROFILE_SUMMARY.resultSummary.totalExams}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Result Filter Bar (Project SearchableSelect) */}
            <ScrollReveal variant="up" delay={150}>
              <div className="bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 items-end">
                <SearchableSelect
                  id="portal-res-exam"
                  label={isBn ? "পরীক্ষা নির্বাচন (Exam)" : "Select Exam"}
                  options={resExamOptions}
                  value={resExam}
                  onChange={setResExam}
                  isEnglish
                />

                <SearchableSelect
                  id="portal-res-status"
                  label={isBn ? "ফলাফল স্ট্যাটাস (Status)" : "Result Status"}
                  options={resStatusOptions}
                  value={resStatus}
                  onChange={setResStatus}
                />

                <div>
                  <label
                    htmlFor="portal-res-subject-search"
                    className="block text-xs font-bold text-slate-600 mb-1.5"
                  >
                    {isBn ? "বিষয় অনুসন্ধান (Subject Search)" : "Search Subject"}
                  </label>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="portal-res-subject-search"
                      type="text"
                      value={resSubjectSearch}
                      onChange={(e) => setResSubjectSearch(e.target.value)}
                      placeholder={
                        isBn
                          ? "যেমন: বাংলা, ইংরেজী, গণিত, আরবী..."
                          : "e.g. Bangla, English, Math..."
                      }
                      className="w-full h-[42px] text-xs sm:text-sm bg-white border border-slate-300 rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Exam Result Table (Desktop Table / Tablet 2-Col / Mobile 1-Col Compact Cards) */}
            <ScrollReveal variant="up" delay={150}>
              <ResponsiveTable
                columns={resultColumns}
                data={filteredResultRows}
                keyExtractor={(row) => row.id}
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
                renderMobileCard={(row, idx) => (
                  <div className="h-full rounded-xl border border-slate-200/90 bg-white hover:border-emerald-brand-400 p-2.5 shadow-xs transition-all space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-english text-[10.5px] font-extrabold text-slate-400 shrink-0">
                            #{formatSl(idx)}
                          </span>
                          <p className="font-heading text-xs sm:text-[13px] font-extrabold text-slate-900 truncate">
                            {tText(row.subject, language)}
                          </p>
                        </div>
                        <p className="font-english text-[10.5px] font-semibold text-slate-500 truncate">
                          {row.exam}
                        </p>
                      </div>
                      <span
                        className={`font-english text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          row.status === "PASSED"
                            ? "bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200"
                            : "bg-rose-100 text-rose-700 border border-rose-200"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-1 bg-slate-50 rounded-lg py-1 px-1.5 text-center">
                      <div>
                        <span className="block text-[9.5px] text-slate-500">
                          {isBn ? "পূর্ণমান" : "Full"}
                        </span>
                        <strong className="font-english text-[11px] text-slate-700">
                          {row.full}
                        </strong>
                      </div>
                      <div className="border-l border-slate-200">
                        <span className="block text-[9.5px] text-slate-500">
                          {isBn ? "প্রাপ্ত" : "Marks"}
                        </span>
                        <strong className="font-english text-[11px] font-extrabold text-slate-900">
                          {row.marks.toFixed(1)}
                        </strong>
                      </div>
                      <div className="border-l border-slate-200">
                        <span className="block text-[9.5px] text-slate-500">
                          {isBn ? "গ্রেড" : "Grade"}
                        </span>
                        <strong
                          className={`font-english text-[11px] font-extrabold ${
                            row.grade === "F"
                              ? "text-rose-600"
                              : "text-emerald-brand-800"
                          }`}
                        >
                          {row.grade}
                        </strong>
                      </div>
                      <div className="border-l border-slate-200">
                        <span className="block text-[9.5px] text-slate-500">
                          GPA
                        </span>
                        <strong className="font-english text-[11px] text-slate-800">
                          {row.gpa}
                        </strong>
                      </div>
                    </div>
                  </div>
                )}
              />
            </ScrollReveal>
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
            {/* Section Title Bar */}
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
                        ? "মাসিক বেতন, টার্ম পরীক্ষার ফি, সেশন ফি ও বকেয়া রসিদ ফিল্টার ও প্রিন্ট করুন"
                        : "Filter and print receipts for monthly fees, exam fees & dues"}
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
                  <button
                    type="button"
                    onClick={() => triggerTablePrint("fee")}
                    className="inline-flex items-center gap-1.5 bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-brand-300" />
                    <span>{isBn ? "প্রিন্ট করুন" : "Print Table"}</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Compact 3-Card KPI Strip */}
            <ScrollReveal variant="up" delay={75}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 sm:p-4 flex items-center justify-between hover:-translate-y-0.5 transition-transform">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 block">
                      {isBn
                        ? "মোট নির্ধারিত ফি (Total Billed)"
                        : "Total Billed Fee"}
                    </span>
                    <strong className="font-english text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5 block">
                      {STUDENT_PROFILE_SUMMARY.feeSummary.totalBilled}
                    </strong>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-slate-200/70 text-slate-700 flex items-center justify-center shrink-0">
                    <Receipt className="w-5 h-5" />
                  </span>
                </div>

                <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-xl p-3.5 sm:p-4 flex items-center justify-between hover:-translate-y-0.5 transition-transform">
                  <div>
                    <span className="text-xs font-semibold text-emerald-brand-700 block">
                      {isBn ? "মোট পরিশোধিত (Total Paid)" : "Total Paid"}
                    </span>
                    <strong className="font-english text-lg sm:text-xl font-extrabold text-emerald-brand-800 mt-0.5 block">
                      {STUDENT_PROFILE_SUMMARY.feeSummary.totalPaid}
                    </strong>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-emerald-brand-200/70 text-emerald-brand-800 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </span>
                </div>

                <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 sm:p-4 flex items-center justify-between hover:-translate-y-0.5 transition-transform">
                  <div>
                    <span className="text-xs font-semibold text-rose-700 block">
                      {isBn ? "মোট বকেয়া (Total Due)" : "Total Due"}
                    </span>
                    <strong className="font-english text-lg sm:text-xl font-extrabold text-rose-600 mt-0.5 block">
                      {STUDENT_PROFILE_SUMMARY.feeSummary.totalDue}
                    </strong>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-rose-200/70 text-rose-600 flex items-center justify-center shrink-0">
                    <AlertCircle className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Fee Filter Bar (Project SearchableSelect — Month auto-shows search input as > 5 options) */}
            <ScrollReveal variant="up" delay={150}>
              <div className="bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 items-end">
                <SearchableSelect
                  id="portal-fee-type"
                  label={isBn ? "ফির ধরন (Fee Type)" : "Fee Type"}
                  options={feeTypeOptions}
                  value={feeType}
                  onChange={setFeeType}
                />

                <SearchableSelect
                  id="portal-fee-month"
                  label={isBn ? "মাস নির্বাচন (Month)" : "Select Month"}
                  options={feeMonthOptions}
                  value={feeMonth}
                  onChange={setFeeMonth}
                  isEnglish
                  searchPlaceholder={isBn ? "মাস খুঁজুন..." : "Search month..."}
                />

                <SearchableSelect
                  id="portal-fee-status"
                  label={isBn ? "পেমেন্ট স্ট্যাটাস (Status)" : "Payment Status"}
                  options={feeStatusOptions}
                  value={feeStatus}
                  onChange={setFeeStatus}
                />

                <div>
                  <label
                    htmlFor="portal-fee-search"
                    className="block text-xs font-bold text-slate-600 mb-1.5"
                  >
                    {isBn ? "ইনভয়েস নম্বর (Invoice No)" : "Invoice Number"}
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
            </ScrollReveal>

            {/* Fee & Payment Table (Desktop Table / Tablet 2-Col / Mobile 1-Col Ultra-Compact Cards) */}
            <ScrollReveal variant="up" delay={150}>
              <ResponsiveTable
                columns={feeColumns}
                data={filteredFeeRows}
                keyExtractor={(row) => row.inv}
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
                    ? "নির্বাচিত ফিল্টারে কোনো ফি ইনভয়েস পাওয়া যায়নি।"
                    : "No fee invoices match the selected filters."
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
                            {row.inv}
                          </span>
                        </div>
                        <span
                          className={`font-english text-[9.5px] font-bold px-2 py-0.5 rounded-full shrink-0 ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-english text-xs font-bold text-slate-900 block truncate">
                            {row.type}
                          </span>
                          <span className="font-english text-[10px] font-semibold text-sky-700">
                            {row.month}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedInvoice(row)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-heading text-[11px] font-bold transition shrink-0 cursor-pointer ${
                            row.status === "Paid"
                              ? "bg-emerald-brand-50 hover:bg-emerald-brand-100 text-emerald-brand-800 border border-emerald-brand-200"
                              : "bg-amber-brand-400 hover:bg-amber-brand-500 text-slate-950"
                          }`}
                        >
                          <Receipt className="w-3 h-3" />
                          <span>{isBn ? "রসিদ" : "Receipt"}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-1 bg-slate-50 rounded-lg py-1 px-1.5 text-center">
                        <div>
                          <span className="block text-[9.5px] text-slate-500">
                            Net
                          </span>
                          <strong className="font-english text-[11px] text-slate-800">
                            ৳{row.net}
                          </strong>
                        </div>
                        <div className="border-l border-slate-200">
                          <span className="block text-[9.5px] text-slate-500">
                            Paid
                          </span>
                          <strong className="font-english text-[11px] text-emerald-brand-700">
                            ৳{row.paid}
                          </strong>
                        </div>
                        <div className="border-l border-slate-200">
                          <span className="block text-[9.5px] text-slate-500">
                            Due
                          </span>
                          <strong
                            className={`font-english text-[11px] ${
                              row.due > 0 ? "text-rose-600" : "text-slate-400"
                            }`}
                          >
                            ৳{row.due}
                          </strong>
                        </div>
                      </div>
                    </div>
                  );
                }}
              />
            </ScrollReveal>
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
      {/* IN-PAGE MULTI-PAGE A4 PRINT SHEET (NO NEW TAB OPENED)     */}
      {/* ========================================================= */}
      <StudentTablePrintSheet
        reportType={activePrintReport}
        language={language}
        attendanceRows={filteredAttendanceRows}
        attendanceKpis={attKpis}
        resultRows={filteredResultRows}
        feeRows={filteredFeeRows}
      />

      {/* ========================================================= */}
      {/* MODAL 1: PRINTABLE A4 ACADEMIC MARKSHEET                  */}
      {/* ========================================================= */}
      <Modal
        isOpen={isMarksheetOpen}
        onClose={() => setIsMarksheetOpen(false)}
        title={
          isBn
            ? "একাডেমিক মার্কশিট প্রিভিউ (A4 Print Ready)"
            : "Academic Transcript Preview (A4 Print Ready)"
        }
        icon={<Award className="w-5 h-5 text-amber-brand-300" />}
        maxWidth="2xl"
        printable
        footer={
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setIsMarksheetOpen(false)}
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
        <div className="relative p-5 sm:p-6 print:p-0 space-y-4 [-webkit-print-color-adjust:exact] [print-color-adjust:exact]">
          {/* Print-only Centered Navbar Logo Watermark */}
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
                ম্যাকস স্কুল এন্ড কলেজ • জালালপুর, পাবনা সদর, পাবনা
              </p>
              <span className="inline-block mt-1.5 bg-amber-brand-100 text-amber-brand-900 font-english text-[11px] font-extrabold px-3 py-0.5 rounded-full">
                ACADEMIC TRANSCRIPT — ANNUAL EXAMINATION 2026
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 bg-slate-50/90 p-3.5 rounded-2xl border border-slate-200 print:border-0 print:rounded-none text-xs">
              <div>
                <span className="text-slate-500">
                  {isBn ? "শিক্ষার্থীর নাম:" : "Student Name:"}
                </span>{" "}
                <strong className="font-english">
                  {STUDENT_PROFILE_SUMMARY.nameEn}
                </strong>
              </div>
              <div>
                <span className="text-slate-500">User ID &amp; Roll:</span>{" "}
                <strong className="font-english text-emerald-brand-800">
                  {STUDENT_PROFILE_SUMMARY.userId} • Roll:{" "}
                  {STUDENT_PROFILE_SUMMARY.roll}
                </strong>
              </div>
              <div>
                <span className="text-slate-500">
                  {isBn ? "পিতার নাম:" : "Father's Name:"}
                </span>{" "}
                <strong className="font-english">
                  {STUDENT_PROFILE_SUMMARY.fatherName}
                </strong>
              </div>
              <div>
                <span className="text-slate-500">
                  {isBn ? "শ্রেণি ও শাখা:" : "Class & Section:"}
                </span>{" "}
                <strong className="font-english">
                  {STUDENT_PROFILE_SUMMARY.className} •{" "}
                  {STUDENT_PROFILE_SUMMARY.section}
                </strong>
              </div>
              <div>
                <span className="text-slate-500">
                  {isBn ? "মাতার নাম:" : "Mother's Name:"}
                </span>{" "}
                <strong className="font-english">
                  {STUDENT_PROFILE_SUMMARY.motherName}
                </strong>
              </div>
              <div>
                <span className="text-slate-500">
                  {isBn ? "গড় GPA:" : "Avg GPA:"}
                </span>{" "}
                <strong className="font-english text-amber-brand-600 text-sm">
                  {STUDENT_PROFILE_SUMMARY.avgGpa}
                </strong>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 print:border-0 print:rounded-none overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-emerald-brand-900 text-white">
                  <tr>
                    <th className="py-2 px-2.5 text-center w-12">
                      {isBn ? "ক্রমিক" : "SL"}
                    </th>
                    <th className="py-2 px-3">
                      {isBn ? "বিষয় (Subject)" : "Subject"}
                    </th>
                    <th className="py-2 px-2.5 text-center">
                      {isBn ? "পূর্ণমান" : "Full"}
                    </th>
                    <th className="py-2 px-2.5 text-center">
                      {isBn ? "প্রাপ্ত" : "Marks"}
                    </th>
                    <th className="py-2 px-2.5 text-center">
                      {isBn ? "গ্রেড" : "Grade"}
                    </th>
                    <th className="py-2 px-2.5 text-center">GPA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white/90">
                  {annualTranscriptRows.map((row, idx) => (
                    <tr key={row.id}>
                      <td className="py-1.5 px-2.5 text-center font-english font-bold text-slate-500">
                        {formatSl(idx)}
                      </td>
                      <td className="py-1.5 px-3 font-semibold text-slate-900">
                        {tText(row.subject, language)}
                      </td>
                      <td className="py-1.5 px-2.5 text-center font-english text-slate-600">
                        {row.full}
                      </td>
                      <td className="py-1.5 px-2.5 text-center font-english font-bold text-slate-900">
                        {row.marks.toFixed(1)}
                      </td>
                      <td className="py-1.5 px-2.5 text-center font-english font-bold text-emerald-brand-800">
                        {row.grade}
                      </td>
                      <td className="py-1.5 px-2.5 text-center font-english font-semibold text-slate-700">
                        {row.gpa}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-6 flex items-center justify-between text-xs text-slate-600">
              <div className="border-t border-slate-400 pt-1.5 px-3">
                {isBn ? "শ্রেণি শিক্ষকের স্বাক্ষর" : "Class Teacher's Signature"}
              </div>
              <div className="border-t border-slate-400 pt-1.5 px-3">
                {isBn ? "অধ্যক্ষের স্বাক্ষর" : "Principal's Signature"}
              </div>
            </div>

            {/* Print-only Compact Copyright Bar */}
            <div className="hidden print:flex items-center justify-between border-t border-emerald-brand-200 pt-2 text-[10px] text-slate-500">
              <span className="font-english-secondary">
                Copyright © {currentYear} MACS School &amp; College • Developed
                by {SITE_INFO.developerName}
              </span>
              <span className="font-heading font-bold text-emerald-brand-800">
                {isBn ? "পৃষ্ঠা ১ / ১" : "Page 1 of 1"}
              </span>
            </div>
          </div>
        </div>
      </Modal>

      {/* ========================================================= */}
      {/* MODAL 2: PRINTABLE FEE PAYMENT RECEIPT / DUE INVOICE      */}
      {/* ========================================================= */}
      <Modal
        isOpen={selectedInvoice !== null}
        onClose={() => setSelectedInvoice(null)}
        title={isBn ? "ফি পেমেন্ট রসিদ / ইনভয়েস" : "Fee Payment Receipt / Invoice"}
        icon={<Receipt className="w-5 h-5 text-amber-brand-300" />}
        maxWidth="md"
        printable
        footer={
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setSelectedInvoice(null)}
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
        {selectedInvoice && (
          <div className="relative p-5 sm:p-6 print:p-0 space-y-4 text-xs sm:text-sm [-webkit-print-color-adjust:exact] [print-color-adjust:exact]">
            {/* Print-only Centered Navbar Logo Watermark */}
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
                  জালালপুর, পাবনা সদর, পাবনা • মোবাইল: 01896-220299
                </div>
                <span
                  className={`inline-block mt-1.5 font-english text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    selectedInvoice.status === "Paid"
                      ? "bg-emerald-brand-100 text-emerald-brand-800"
                      : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {selectedInvoice.status === "Paid"
                    ? "PAYMENT RECEIPT (PAID)"
                    : "DUE FEE INVOICE"}
                </span>
              </div>

              <div className="space-y-1.5 bg-slate-50/90 p-3.5 rounded-xl border border-slate-200 print:border-0 print:rounded-none">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Invoice No:</span>
                  <strong className="font-english">{selectedInvoice.inv}</strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Student:</span>
                  <strong className="font-english">
                    {STUDENT_PROFILE_SUMMARY.nameEn} (ID:{" "}
                    {STUDENT_PROFILE_SUMMARY.userId})
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Class &amp; Roll:</span>
                  <strong className="font-english">
                    {STUDENT_PROFILE_SUMMARY.className} • Roll:{" "}
                    {STUDENT_PROFILE_SUMMARY.roll}
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Fee Type &amp; Month:</span>
                  <strong className="font-english text-right">
                    {selectedInvoice.type} ({selectedInvoice.month})
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Payment Date:</span>
                  <strong className="font-english">
                    {tText(selectedInvoice.date, language)}
                  </strong>
                </div>
                <hr className="border-slate-200 my-1.5" />
                <div className="flex justify-between text-sm">
                  <span className="font-bold">
                    {isBn ? "নির্ধারিত ফি:" : "Net Fee:"}
                  </span>
                  <strong className="font-english">
                    ৳{selectedInvoice.net.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between text-sm text-emerald-brand-700">
                  <span className="font-bold">
                    {isBn ? "পরিশোধিত:" : "Paid:"}
                  </span>
                  <strong className="font-english">
                    ৳{selectedInvoice.paid.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between text-sm text-rose-600">
                  <span className="font-bold">{isBn ? "বকেয়া:" : "Due:"}</span>
                  <strong className="font-english">
                    ৳{selectedInvoice.due.toFixed(2)}
                  </strong>
                </div>
              </div>

              {selectedInvoice.due > 0 ? (
                <div className="p-3 rounded-xl bg-amber-brand-50 border border-amber-brand-300/70 print:border-0 print:rounded-none text-amber-brand-900 text-[11px] leading-relaxed">
                  {isBn ? (
                    <>
                      এই ইনভয়েসটিতে{" "}
                      <strong className="font-english">
                        ৳{selectedInvoice.due.toFixed(2)}
                      </strong>{" "}
                      বকেয়া রয়েছে। বিদ্যালয় অফিসে ইনভয়েস নম্বর{" "}
                      <strong className="font-english">
                        {selectedInvoice.inv}
                      </strong>{" "}
                      উল্লেখ করে ফি পরিশোধ করুন।
                    </>
                  ) : (
                    <>
                      This invoice has a due balance of{" "}
                      <strong className="font-english">
                        ৳{selectedInvoice.due.toFixed(2)}
                      </strong>
                      . Please pay at the campus office referencing invoice{" "}
                      <strong className="font-english">
                        {selectedInvoice.inv}
                      </strong>
                      .
                    </>
                  )}
                </div>
              ) : (
                <div className="text-center text-[11px] text-slate-500 pt-1">
                  {isBn
                    ? "কম্পিউটার জেনারেটেড রসিদ — স্বাক্ষরের প্রয়োজন নেই।"
                    : "Computer-generated receipt — no signature required."}
                </div>
              )}

              {/* Print-only Compact Copyright Bar */}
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
