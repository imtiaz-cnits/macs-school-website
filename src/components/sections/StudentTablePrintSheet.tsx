"use client";

import schoolLogo from "@/assets/logo.png";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { SITE_INFO, tText } from "@/data/siteData";
import type { StudentInfoRow } from "@/data/studentPortalData";
import { getCurrentYear, toBengaliDigits } from "@/lib/dateUtils";
import type { Language } from "@/types";
import type {
  StudentPortalAttendanceData,
  StudentPortalAttendanceRecord,
  StudentPortalFeeInvoice,
  StudentPortalFeesData,
  StudentPortalProfile,
  StudentPortalResultsData,
  StudentPortalSubjectMark,
} from "@/types/studentPortal";

export type PortalPrintReportType =
  | "profile"
  | "attendance"
  | "results"
  | "fees";

export interface FlattenedPrintResultRow {
  key: string;
  examName: string;
  subject: StudentPortalSubjectMark;
}

interface StudentTablePrintSheetProps {
  reportType: PortalPrintReportType | null;
  language: Language;
  profile: StudentPortalProfile;
  infoRows: StudentInfoRow[];
  attendance?: StudentPortalAttendanceData | null;
  attendanceRecords?: StudentPortalAttendanceRecord[];
  results?: StudentPortalResultsData | null;
  resultRows?: FlattenedPrintResultRow[];
  fees?: StudentPortalFeesData | null;
  feeInvoices?: StudentPortalFeeInvoice[];
}

const FIRST_PAGE_ROWS = 12;
const CONTINUATION_PAGE_ROWS = 16;

function paginateForPrint<T>(rows: T[]): T[][] {
  if (rows.length === 0) return [[]];
  const pages: T[][] = [];
  pages.push(rows.slice(0, FIRST_PAGE_ROWS));
  for (let i = FIRST_PAGE_ROWS; i < rows.length; i += CONTINUATION_PAGE_ROWS) {
    pages.push(rows.slice(i, i + CONTINUATION_PAGE_ROWS));
  }
  return pages;
}

function formatMoney(amount: number): string {
  return `৳${amount.toFixed(2)}`;
}

export function StudentTablePrintSheet({
  reportType,
  language,
  profile,
  infoRows,
  attendance = null,
  attendanceRecords,
  results = null,
  resultRows,
  fees = null,
  feeInvoices,
}: StudentTablePrintSheetProps) {
  if (!reportType) return null;

  const isBn = language === "bn";
  const currentYear = getCurrentYear();
  const displaySession = profile.sessionYear || String(currentYear);
  const displayRoll = profile.roll || "—";
  const displayClass = profile.className || "—";
  const displaySection = profile.section || "—";
  const displayBranch = profile.branch || "—";
  const displayShift = profile.shift || "—";
  const fmtNum = (n: number) => (isBn ? toBengaliDigits(n) : String(n));
  const printDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const effectiveAttendanceRecords =
    attendanceRecords ?? attendance?.records ?? [];

  const effectiveResultRows: FlattenedPrintResultRow[] =
    resultRows ??
    (results?.exams ?? []).flatMap((exam) =>
      exam.subjects.map((subject, idx) => ({
        key: `${exam.examKey}-${subject.code ?? idx}-${subject.nameEn}`,
        examName: exam.examName,
        subject,
      })),
    );

  const effectiveFeeInvoices = feeInvoices ?? fees?.invoices ?? [];

  const reportMeta: Record<
    PortalPrintReportType,
    { titleBn: string; titleEn: string; count: number }
  > = {
    profile: {
      titleBn: "শিক্ষার্থীর পূর্ণাঙ্গ ডিজিটাল প্রোফাইল (Student Profile)",
      titleEn: "Official Student Digital Profile Statement",
      count: infoRows.length,
    },
    attendance: {
      titleBn: `উপস্থিতি ও ছুটির বিবরণী (${attendance?.selectedMonth ?? ""})`,
      titleEn: `Attendance & Leave Report (${attendance?.selectedMonth ?? ""})`,
      count: effectiveAttendanceRecords.length,
    },
    results: {
      titleBn: "পরীক্ষার ফলাফল ও নম্বরপত্র বিবরণী (Exam Result Report)",
      titleEn: "Complete Examination Result Statement",
      count: effectiveResultRows.length,
    },
    fees: {
      titleBn: "বেতন, পরীক্ষার ফি ও বকেয়া বিবরণী (Fee Statement)",
      titleEn: "Complete Fee & Payment Statement",
      count: effectiveFeeInvoices.length,
    },
  };

  const activeMeta = reportMeta[reportType];

  const profilePages =
    reportType === "profile" ? paginateForPrint(infoRows) : [];
  const attendancePages =
    reportType === "attendance"
      ? paginateForPrint(effectiveAttendanceRecords)
      : [];
  const resultPages =
    reportType === "results" ? paginateForPrint(effectiveResultRows) : [];
  const feePages =
    reportType === "fees" ? paginateForPrint(effectiveFeeInvoices) : [];

  const totalPages =
    reportType === "profile"
      ? profilePages.length
      : reportType === "attendance"
        ? attendancePages.length
        : reportType === "results"
          ? resultPages.length
          : feePages.length;

  const pageIndices = Array.from({ length: totalPages }, (_, idx) => idx);

  const feeTotals = effectiveFeeInvoices.reduce(
    (acc, item) => ({
      net: acc.net + item.netPayable,
      paid: acc.paid + item.paidAmount,
      due: acc.due + item.dueAmount,
    }),
    { net: 0, paid: 0, due: 0 },
  );

  return (
    <div
      className="hidden print:block w-full bg-white text-slate-900 [-webkit-print-color-adjust:exact] [print-color-adjust:exact]"
      aria-label="Printable Student Report"
    >
      {pageIndices.map((pageIdx) => {
        const isFirstPage = pageIdx === 0;
        const isLastPage = pageIdx === totalPages - 1;
        const pageNumber = pageIdx + 1;

        return (
          <section
            key={`${reportType}-print-page-${pageNumber}`}
            className={`relative p-0 min-h-[280mm] flex flex-col justify-between bg-white overflow-hidden ${
              isLastPage ? "break-after-auto" : "break-after-page"
            }`}
          >
            {/* Repeating Centered Navbar Logo Watermark on EVERY Printed Page */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0"
            >
              <div className="w-72 h-72 opacity-[0.075] flex items-center justify-center">
                <OptimizedImage
                  src={schoolLogo}
                  alt=""
                  width={288}
                  height={288}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Inner Full-Width Page Content */}
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div className="space-y-3.5">
                {/* TOP SCHOOL DETAILS HEADER */}
                {isFirstPage ? (
                  <header className="border-b-2 border-emerald-brand-800 pb-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-full bg-white border-2 border-emerald-brand-700 p-1 flex items-center justify-center shrink-0">
                          <OptimizedImage
                            src={schoolLogo}
                            alt="MACS School & College Logo"
                            width={52}
                            height={52}
                            priority
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h1 className="font-heading text-xl font-extrabold text-emerald-brand-900 leading-tight">
                            {tText(SITE_INFO.name, language)}
                          </h1>
                          <p className="font-english text-xs font-bold text-emerald-brand-700">
                            MACS School &amp; College •{" "}
                            {tText(SITE_INFO.establishedBadge, language)} • Code:{" "}
                            {SITE_INFO.instituteCode}
                          </p>
                          <p className="text-[11px] text-slate-600">
                            {tText(SITE_INFO.location, language)} •{" "}
                            {SITE_INFO.phones.en} • {SITE_INFO.email}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="inline-block bg-amber-brand-100 border border-amber-brand-300 text-amber-brand-900 font-english text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                          Official Student Copy
                        </span>
                        <p className="font-english text-[10.5px] text-slate-500 mt-1">
                          Printed: {printDate}
                        </p>
                        <p className="font-english text-[10.5px] font-bold text-emerald-brand-800">
                          Total Records: {activeMeta.count}
                        </p>
                      </div>
                    </div>

                    {/* Report Title Ribbon */}
                    <div className="bg-emerald-brand-900 text-white rounded-xl px-3.5 py-1.5 flex items-center justify-between gap-2">
                      <span className="font-heading text-xs font-bold">
                        {isBn ? activeMeta.titleBn : activeMeta.titleEn}
                      </span>
                      <span className="font-english text-[10.5px] text-amber-brand-300 font-bold">
                        Session {displaySession}
                      </span>
                    </div>

                    {/* Student Info Compact Strip */}
                    <div className="grid grid-cols-4 gap-2 bg-slate-50/90 border border-slate-200 rounded-xl px-3 py-2 text-[11px]">
                      <div>
                        <span className="text-slate-500 block text-[10px]">
                          {isBn ? "শিক্ষার্থীর নাম" : "Student Name"}
                        </span>
                        <strong className="font-english text-slate-900">
                          {profile.nameEn}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">
                          Student ID &amp; Roll
                        </span>
                        <strong className="font-english text-emerald-brand-800">
                          {profile.studentIdentity} • Roll: {displayRoll}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">
                          {isBn ? "শ্রেণি ও শাখা" : "Class & Section"}
                        </span>
                        <strong className="font-english text-slate-900">
                          {displayClass} • {displaySection}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">
                          {isBn ? "ক্যাম্পাস ও শিফট" : "Branch & Shift"}
                        </span>
                        <strong className="font-english text-slate-900">
                          {displayBranch} • {displayShift}
                        </strong>
                      </div>
                    </div>

                    {/* Report-Specific KPI Summary Row */}
                    {reportType === "profile" && (
                      <div className="grid grid-cols-4 gap-2 text-center text-[10.5px]">
                        <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-lg py-1 px-2">
                          <span className="text-emerald-brand-700 block">
                            Status
                          </span>
                          <strong className="font-english text-xs text-emerald-brand-900">
                            {profile.status.toUpperCase()}
                          </strong>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg py-1 px-2">
                          <span className="text-slate-500 block">Session</span>
                          <strong className="font-english text-xs text-slate-900">
                            {displaySession}
                          </strong>
                        </div>
                        <div className="bg-rose-50 border border-rose-200 rounded-lg py-1 px-2">
                          <span className="text-rose-700 block">
                            Blood Group
                          </span>
                          <strong className="font-english text-xs text-rose-700">
                            {profile.bloodGroup || "—"}
                          </strong>
                        </div>
                        <div className="bg-amber-brand-50 border border-amber-brand-300 rounded-lg py-1 px-2">
                          <span className="text-amber-brand-800 block">
                            RFID Card
                          </span>
                          <strong className="font-english text-xs text-amber-brand-800">
                            {profile.identitySummary.rfidCardMasked || "—"}
                          </strong>
                        </div>
                      </div>
                    )}

                    {reportType === "attendance" && attendance && (
                      <div className="grid grid-cols-5 gap-2 text-center text-[10.5px]">
                        <div className="bg-slate-50 border border-slate-200 rounded-lg py-1 px-2">
                          <span className="text-slate-500 block">Total</span>
                          <strong className="font-english text-xs text-slate-900">
                            {attendance.summary.totalDays}
                          </strong>
                        </div>
                        <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-lg py-1 px-2">
                          <span className="text-emerald-brand-700 block">
                            Present
                          </span>
                          <strong className="font-english text-xs text-emerald-brand-900">
                            {attendance.summary.presentCount}
                          </strong>
                        </div>
                        <div className="bg-amber-brand-50 border border-amber-brand-300 rounded-lg py-1 px-2">
                          <span className="text-amber-brand-800 block">
                            Late
                          </span>
                          <strong className="font-english text-xs text-amber-brand-700">
                            {attendance.summary.lateCount}
                          </strong>
                        </div>
                        <div className="bg-rose-50 border border-rose-200 rounded-lg py-1 px-2">
                          <span className="text-rose-700 block">Absent</span>
                          <strong className="font-english text-xs text-rose-700">
                            {attendance.summary.absentCount}
                          </strong>
                        </div>
                        <div className="bg-sky-50 border border-sky-200 rounded-lg py-1 px-2">
                          <span className="text-sky-700 block">
                            Leave / Rate
                          </span>
                          <strong className="font-english text-xs text-sky-800">
                            {attendance.summary.leaveCount} •{" "}
                            {attendance.summary.attendanceRate !== null
                              ? `${attendance.summary.attendanceRate.toFixed(1)}%`
                              : "—"}
                          </strong>
                        </div>
                      </div>
                    )}

                    {reportType === "results" && results && (
                      <div className="grid grid-cols-4 gap-2 text-center text-[10.5px]">
                        <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-lg py-1 px-2">
                          <span className="text-emerald-brand-700 block">
                            Avg GPA
                          </span>
                          <strong className="font-english text-xs text-emerald-brand-900">
                            {results.summary.avgGpa !== null
                              ? results.summary.avgGpa.toFixed(2)
                              : "—"}
                          </strong>
                        </div>
                        <div className="bg-amber-brand-50 border border-amber-brand-300 rounded-lg py-1 px-2">
                          <span className="text-amber-brand-800 block">
                            Highest Mark
                          </span>
                          <strong className="font-english text-xs text-amber-brand-700">
                            {results.summary.highestMark !== null
                              ? results.summary.highestMark.toFixed(1)
                              : "—"}
                          </strong>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg py-1 px-2">
                          <span className="text-slate-500 block">
                            Passed Exams
                          </span>
                          <strong className="font-english text-xs text-slate-900">
                            {results.summary.passedExams} /{" "}
                            {results.summary.totalExams}
                          </strong>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg py-1 px-2">
                          <span className="text-slate-500 block">
                            Subject Rows
                          </span>
                          <strong className="font-english text-xs text-slate-900">
                            {effectiveResultRows.length}
                          </strong>
                        </div>
                      </div>
                    )}

                    {reportType === "fees" && (
                      <div className="grid grid-cols-3 gap-2 text-center text-[10.5px]">
                        <div className="bg-slate-50 border border-slate-200 rounded-lg py-1 px-2">
                          <span className="text-slate-500 block">
                            Total Billed (Net)
                          </span>
                          <strong className="font-english text-xs text-slate-900">
                            {formatMoney(feeTotals.net)}
                          </strong>
                        </div>
                        <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-lg py-1 px-2">
                          <span className="text-emerald-brand-700 block">
                            Total Paid
                          </span>
                          <strong className="font-english text-xs text-emerald-brand-900">
                            {formatMoney(feeTotals.paid)}
                          </strong>
                        </div>
                        <div className="bg-rose-50 border border-rose-200 rounded-lg py-1 px-2">
                          <span className="text-rose-700 block">Total Due</span>
                          <strong className="font-english text-xs text-rose-700">
                            {formatMoney(feeTotals.due)}
                          </strong>
                        </div>
                      </div>
                    )}
                  </header>
                ) : (
                  /* Continuation Page Compact School Header */
                  <header className="border-b border-emerald-brand-700 pb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-white border border-emerald-brand-700 p-0.5 flex items-center justify-center shrink-0">
                        <OptimizedImage
                          src={schoolLogo}
                          alt="MACS Logo"
                          width={28}
                          height={28}
                          priority
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-heading text-xs font-extrabold text-emerald-brand-900 leading-tight">
                          {tText(SITE_INFO.name, language)} —{" "}
                          {isBn ? activeMeta.titleBn : activeMeta.titleEn}
                        </p>
                        <p className="font-english text-[10px] text-slate-500">
                          {profile.nameEn} (ID: {profile.studentIdentity}) •{" "}
                          {displayClass} • Roll: {displayRoll}
                        </p>
                      </div>
                    </div>
                    <span className="font-english text-[10px] font-bold bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200 px-2 py-0.5 rounded-full">
                      Continued • Page {pageNumber} of {totalPages}
                    </span>
                  </header>
                )}

                {/* REPEATING FULL TABLE */}
                <div className="w-full bg-white/85 space-y-3">
                  {reportType === "profile" && (
                    <>
                      <table className="w-full text-left border-collapse text-[11px]">
                        <thead className="bg-emerald-brand-900 text-white table-header-group">
                          <tr>
                            <th className="py-2 px-2.5 font-bold w-12 text-center">
                              {isBn ? "ক্রমিক" : "SL"}
                            </th>
                            <th className="py-2 px-2.5 font-bold w-40">
                              {isBn ? "ক্যাটাগরি" : "Category"}
                            </th>
                            <th className="py-2 px-2.5 font-bold w-56">
                              {isBn ? "তথ্যের শিরোনাম" : "Field"}
                            </th>
                            <th className="py-2 px-2.5 font-bold">
                              {isBn ? "বিস্তারিত বিবরণ" : "Value"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {(profilePages[pageIdx] ?? []).length === 0 ? (
                            <tr>
                              <td
                                colSpan={4}
                                className="py-6 text-center text-slate-500"
                              >
                                {isBn
                                  ? "কোনো তথ্য পাওয়া যায়নি।"
                                  : "No profile information found."}
                              </td>
                            </tr>
                          ) : (
                            (profilePages[pageIdx] ?? []).map((row, idx) => {
                              const serial =
                                (isFirstPage
                                  ? 0
                                  : FIRST_PAGE_ROWS +
                                    (pageIdx - 1) * CONTINUATION_PAGE_ROWS) +
                                idx +
                                1;
                              return (
                                <tr
                                  key={row.sl}
                                  className="break-inside-avoid even:bg-slate-50/70"
                                >
                                  <td className="py-1.5 px-2.5 text-center font-english text-slate-500 font-semibold">
                                    {String(serial).padStart(2, "0")}
                                  </td>
                                  <td className="py-1.5 px-2.5 font-semibold text-emerald-brand-800 whitespace-nowrap">
                                    {isBn ? row.category : row.categoryEn}
                                  </td>
                                  <td className="py-1.5 px-2.5 font-semibold text-slate-800">
                                    {tText(row.field, language)}
                                  </td>
                                  <td className="py-1.5 px-2.5 font-bold text-slate-900">
                                    {tText(row.value, language)}
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>

                      {isLastPage && profile.academicHistory.length > 0 && (
                        <div className="pt-2 space-y-1.5">
                          <h3 className="font-heading text-xs font-extrabold text-emerald-brand-900">
                            {isBn
                              ? "একাডেমিক ইতিহাস (Academic History)"
                              : "Academic History"}
                          </h3>
                          <table className="w-full text-left border-collapse text-[10.5px]">
                            <thead className="bg-slate-800 text-white">
                              <tr>
                                <th className="py-1.5 px-2.5 font-bold">
                                  {isBn ? "সেশন" : "Session"}
                                </th>
                                <th className="py-1.5 px-2.5 font-bold">
                                  {isBn ? "শ্রেণি" : "Class"}
                                </th>
                                <th className="py-1.5 px-2.5 font-bold">
                                  {isBn ? "শাখা" : "Section"}
                                </th>
                                <th className="py-1.5 px-2.5 font-bold">
                                  {isBn ? "রোল" : "Roll"}
                                </th>
                                <th className="py-1.5 px-2.5 font-bold">
                                  {isBn ? "স্ট্যাটাস" : "Status"}
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {profile.academicHistory.map((item, idx) => (
                                <tr
                                  key={`${item.sessionYear ?? "s"}-${item.className ?? "c"}-${idx}`}
                                  className="even:bg-slate-50/70"
                                >
                                  <td className="py-1.5 px-2.5 font-english font-bold text-slate-900">
                                    {item.sessionYear || "—"}
                                  </td>
                                  <td className="py-1.5 px-2.5 font-english text-slate-800">
                                    {item.className || "—"}
                                  </td>
                                  <td className="py-1.5 px-2.5 font-english text-slate-700">
                                    {item.section || "—"}
                                  </td>
                                  <td className="py-1.5 px-2.5 font-english text-slate-700">
                                    {item.roll || "—"}
                                  </td>
                                  <td className="py-1.5 px-2.5 font-english font-bold text-emerald-brand-800">
                                    {item.status || "—"}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </>
                  )}

                  {reportType === "attendance" && (
                    <table className="w-full text-left border-collapse text-[11px]">
                      <thead className="bg-emerald-brand-900 text-white table-header-group">
                        <tr>
                          <th className="py-2 px-2.5 font-bold w-12 text-center">
                            {isBn ? "ক্রমিক" : "SL"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "তারিখ (Date)" : "Date"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "বার (Day)" : "Day"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "প্রবেশ" : "Check-in"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "প্রস্থান" : "Check-out"}
                          </th>
                          <th className="py-2 px-2.5 font-bold text-center">
                            {isBn ? "স্ট্যাটাস" : "Status"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "স্লট / নোট" : "Slot / Note"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {(attendancePages[pageIdx] ?? []).length === 0 ? (
                          <tr>
                            <td
                              colSpan={7}
                              className="py-6 text-center text-slate-500"
                            >
                              {isBn
                                ? "কোনো উপস্থিতির তথ্য পাওয়া যায়নি।"
                                : "No attendance records found."}
                            </td>
                          </tr>
                        ) : (
                          (attendancePages[pageIdx] ?? []).map((row, idx) => {
                            const serial =
                              (isFirstPage
                                ? 0
                                : FIRST_PAGE_ROWS +
                                  (pageIdx - 1) * CONTINUATION_PAGE_ROWS) +
                              idx +
                              1;
                            const noteParts = [
                              row.scheduleSlotName,
                              row.scheduleMode === "exam" ? "Exam Mode" : null,
                              row.isMissingOut ? "Missing Out" : null,
                            ].filter(Boolean);
                            return (
                              <tr
                                key={`${row.date}-${idx}`}
                                className="break-inside-avoid even:bg-slate-50/70"
                              >
                                <td className="py-1.5 px-2.5 text-center font-english text-slate-500 font-semibold">
                                  {String(serial).padStart(2, "0")}
                                </td>
                                <td className="py-1.5 px-2.5 font-english font-bold text-slate-900 whitespace-nowrap">
                                  {row.date}
                                </td>
                                <td className="py-1.5 px-2.5 text-slate-700">
                                  {row.dayName || "—"}
                                </td>
                                <td className="py-1.5 px-2.5 font-english text-slate-700 whitespace-nowrap">
                                  {row.inTime || "—"}
                                </td>
                                <td className="py-1.5 px-2.5 font-english text-slate-700 whitespace-nowrap">
                                  {row.outTime || "—"}
                                </td>
                                <td className="py-1.5 px-2.5 text-center">
                                  <span
                                    className={`font-english text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                      row.status === "Present"
                                        ? "bg-emerald-brand-100 text-emerald-brand-800"
                                        : row.status === "Absent"
                                          ? "bg-rose-100 text-rose-700"
                                          : row.status === "Late"
                                            ? "bg-amber-brand-100 text-amber-brand-800"
                                            : row.status === "Leave"
                                              ? "bg-sky-100 text-sky-800"
                                              : "bg-slate-100 text-slate-700"
                                    }`}
                                  >
                                    {row.status}
                                  </span>
                                </td>
                                <td className="py-1.5 px-2.5 text-slate-600">
                                  {noteParts.length > 0
                                    ? noteParts.join(" • ")
                                    : "—"}
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  )}

                  {reportType === "results" && (
                    <table className="w-full text-left border-collapse text-[11px]">
                      <thead className="bg-emerald-brand-900 text-white table-header-group">
                        <tr>
                          <th className="py-2 px-2.5 font-bold w-12 text-center">
                            {isBn ? "ক্রমিক" : "SL"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "পরীক্ষার নাম" : "Exam"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "বিষয়" : "Subject"}
                          </th>
                          <th className="py-2 px-2 font-bold text-center">
                            {isBn ? "পূর্ণমান" : "Full"}
                          </th>
                          <th className="py-2 px-2 font-bold text-center">
                            {isBn ? "প্রাপ্ত" : "Marks"}
                          </th>
                          <th className="py-2 px-2 font-bold text-center">
                            {isBn ? "গ্রেড" : "Grade"}
                          </th>
                          <th className="py-2 px-2 font-bold text-center">
                            GP
                          </th>
                          <th className="py-2 px-2.5 font-bold text-center">
                            {isBn ? "স্ট্যাটাস" : "Status"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {(resultPages[pageIdx] ?? []).length === 0 ? (
                          <tr>
                            <td
                              colSpan={8}
                              className="py-6 text-center text-slate-500"
                            >
                              {isBn
                                ? "কোনো পরীক্ষার ফলাফল পাওয়া যায়নি।"
                                : "No exam results found."}
                            </td>
                          </tr>
                        ) : (
                          (resultPages[pageIdx] ?? []).map((row, idx) => {
                            const serial =
                              (isFirstPage
                                ? 0
                                : FIRST_PAGE_ROWS +
                                  (pageIdx - 1) * CONTINUATION_PAGE_ROWS) +
                              idx +
                              1;
                            const sub = row.subject;
                            return (
                              <tr
                                key={row.key}
                                className="break-inside-avoid even:bg-slate-50/70"
                              >
                                <td className="py-1.5 px-2.5 text-center font-english text-slate-500 font-semibold">
                                  {String(serial).padStart(2, "0")}
                                </td>
                                <td className="py-1.5 px-2.5 font-english font-bold text-slate-800 whitespace-nowrap">
                                  {row.examName}
                                </td>
                                <td className="py-1.5 px-2.5 font-semibold text-slate-900">
                                  {isBn ? sub.nameBn : sub.nameEn}
                                </td>
                                <td className="py-1.5 px-2 text-center font-english text-slate-600">
                                  {sub.fullMarks}
                                </td>
                                <td className="py-1.5 px-2 text-center font-english font-extrabold text-slate-900">
                                  {sub.isAbsent
                                    ? "ABS"
                                    : sub.totalMark.toFixed(1)}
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
                                <td className="py-1.5 px-2 text-center font-english font-semibold text-slate-800">
                                  {sub.gradePoint.toFixed(2)}
                                </td>
                                <td className="py-1.5 px-2.5 text-center">
                                  <span
                                    className={`font-english text-[10px] font-bold px-2 py-0.5 rounded-full ${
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
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  )}

                  {reportType === "fees" && (
                    <table className="w-full text-left border-collapse text-[11px]">
                      <thead className="bg-emerald-brand-900 text-white table-header-group">
                        <tr>
                          <th className="py-2 px-2 font-bold w-11 text-center">
                            {isBn ? "ক্রমিক" : "SL"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "ইনভয়েস নং" : "Invoice No"}
                          </th>
                          <th className="py-2 px-2.5 font-bold">
                            {isBn ? "ফির ধরন ও মাস" : "Fee & Month"}
                          </th>
                          <th className="py-2 px-2 font-bold text-right">
                            {isBn ? "নির্ধারিত" : "Net"}
                          </th>
                          <th className="py-2 px-2 font-bold text-right">
                            {isBn ? "পরিশোধিত" : "Paid"}
                          </th>
                          <th className="py-2 px-2 font-bold text-right">
                            {isBn ? "বকেয়া" : "Due"}
                          </th>
                          <th className="py-2 px-2 font-bold text-center">
                            {isBn ? "স্ট্যাটাস" : "Status"}
                          </th>
                          <th className="py-2 px-2 font-bold">
                            {isBn ? "শেষ তারিখ" : "Due Date"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {(feePages[pageIdx] ?? []).length === 0 ? (
                          <tr>
                            <td
                              colSpan={8}
                              className="py-6 text-center text-slate-500"
                            >
                              {isBn
                                ? "কোনো ফি ইনভয়েস পাওয়া যায়নি।"
                                : "No fee invoices found."}
                            </td>
                          </tr>
                        ) : (
                          (feePages[pageIdx] ?? []).map((row, idx) => {
                            const serial =
                              (isFirstPage
                                ? 0
                                : FIRST_PAGE_ROWS +
                                  (pageIdx - 1) * CONTINUATION_PAGE_ROWS) +
                              idx +
                              1;
                            return (
                              <tr
                                key={row.invoiceNo}
                                className="break-inside-avoid even:bg-slate-50/70"
                              >
                                <td className="py-1.5 px-2 text-center font-english text-slate-500 font-semibold">
                                  {String(serial).padStart(2, "0")}
                                </td>
                                <td className="py-1.5 px-2.5 font-english font-bold text-emerald-brand-800 whitespace-nowrap">
                                  {row.invoiceNo}
                                </td>
                                <td className="py-1.5 px-2.5 font-english font-semibold text-slate-900">
                                  {row.title}{" "}
                                  <span className="text-[10px] text-slate-500">
                                    ({row.billingMonthLabel})
                                  </span>
                                </td>
                                <td className="py-1.5 px-2 text-right font-english font-bold text-slate-800 whitespace-nowrap">
                                  {formatMoney(row.netPayable)}
                                </td>
                                <td className="py-1.5 px-2 text-right font-english font-bold text-emerald-brand-700 whitespace-nowrap">
                                  {formatMoney(row.paidAmount)}
                                </td>
                                <td
                                  className={`py-1.5 px-2 text-right font-english font-bold whitespace-nowrap ${
                                    row.dueAmount > 0
                                      ? "text-rose-600"
                                      : "text-slate-400"
                                  }`}
                                >
                                  {formatMoney(row.dueAmount)}
                                </td>
                                <td className="py-1.5 px-2 text-center">
                                  <span
                                    className={`font-english text-[9.5px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                                      row.status === "Paid"
                                        ? "bg-emerald-brand-100 text-emerald-brand-800"
                                        : row.status === "Partial"
                                          ? "bg-amber-brand-100 text-amber-brand-800"
                                          : "bg-rose-100 text-rose-700"
                                    }`}
                                  >
                                    {row.status.toUpperCase()}
                                  </span>
                                </td>
                                <td className="py-1.5 px-2 font-english text-[10.5px] text-slate-600 whitespace-nowrap">
                                  {row.dueDate || "—"}
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* BOTTOM SIGNATURES (Last Page Only) + REPEATING COPYRIGHT & PAGE COUNTER ON EVERY PAGE */}
              <div className="pt-4 space-y-3">
                {isLastPage && (
                  <div className="pt-6 flex items-center justify-between text-[11px] text-slate-600 px-2">
                    <div className="border-t border-slate-400 pt-1 px-4 text-center">
                      {isBn
                        ? "শ্রেণি শিক্ষকের স্বাক্ষর"
                        : "Class Teacher's Signature"}
                    </div>
                    <div className="border-t border-slate-400 pt-1 px-4 text-center">
                      {isBn ? "হিসাব/অফিস কর্মকর্তা" : "Office / Accounts"}
                    </div>
                    <div className="border-t border-slate-400 pt-1 px-4 text-center">
                      {isBn ? "অধ্যক্ষের স্বাক্ষর" : "Principal's Signature"}
                    </div>
                  </div>
                )}

                <footer className="border-t border-emerald-brand-200 pt-2 flex items-center justify-between gap-2 text-[10px] text-slate-600">
                  <p className="font-english-secondary">
                    Copyright © {currentYear} MACS School &amp; College • All
                    Rights Reserved • Developed by{" "}
                    <strong className="font-english text-emerald-brand-800">
                      {SITE_INFO.developerName}
                    </strong>
                  </p>
                  <span className="font-heading font-bold text-emerald-brand-900 bg-emerald-brand-50 border border-emerald-brand-200 px-2.5 py-0.5 rounded-full shrink-0 tabular-nums">
                    {isBn
                      ? `পৃষ্ঠা ${fmtNum(pageNumber)} / ${fmtNum(totalPages)}`
                      : `Page ${pageNumber} of ${totalPages}`}
                  </span>
                </footer>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
