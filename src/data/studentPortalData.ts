import type { LocalizedText } from "@/types";
import type { StudentPortalProfile } from "@/types/studentPortal";

export type StudentPortalSectionId =
  | "section-info"
  | "section-attendance"
  | "section-result"
  | "section-fee";

export type StudentInfoCategory =
  | "all"
  | "ব্যক্তিগত ও একাডেমিক"
  | "পরিবার ও অভিভাবক"
  | "ঠিকানা ও পরিচয়পত্র";

export interface StudentInfoRow {
  sl: string;
  category: Exclude<StudentInfoCategory, "all">;
  categoryEn: string;
  field: LocalizedText;
  value: LocalizedText;
}

export type AttendanceStatus = "Present" | "Absent" | "Late" | "Leave";

export interface StudentAttendanceRow {
  id: string;
  date: string; // ISO YYYY-MM-DD
  month: string; // YYYY-MM
  day: LocalizedText;
  checkIn: string;
  checkOut: string;
  status: AttendanceStatus;
  remarks: LocalizedText;
}

export interface StudentExamResultRow {
  id: string;
  exam: string;
  subject: LocalizedText;
  full: number;
  marks: number;
  grade: string;
  gpa: string;
  status: "PASSED" | "FAILED";
}

export type FeePaymentStatus = "Paid" | "Partial / Due" | "Unpaid";

export interface StudentFeeInvoiceRow {
  inv: string;
  type: "Monthly Fee" | "Term Exam Fee" | "Session / Admission Fee";
  month: string;
  net: number;
  paid: number;
  due: number;
  status: FeePaymentStatus;
  date: LocalizedText;
}

export const STUDENT_INFO_CATEGORIES: Array<{
  key: StudentInfoCategory;
  label: LocalizedText;
}> = [
  { key: "all", label: { bn: "সব তথ্য", en: "All Info" } },
  {
    key: "ব্যক্তিগত ও একাডেমিক",
    label: { bn: "ব্যক্তিগত ও একাডেমিক", en: "Personal & Academic" },
  },
  {
    key: "পরিবার ও অভিভাবক",
    label: { bn: "পরিবার ও অভিভাবক", en: "Family & Guardian" },
  },
  {
    key: "ঠিকানা ও পরিচয়পত্র",
    label: { bn: "ঠিকানা ও পরিচয়পত্র", en: "Address & Identity" },
  },
];

export const FEE_MONTH_VALUES = [
  "December 2026",
  "November 2026",
  "October 2026",
  "September 2026",
  "August 2026",
  "July 2026",
  "June 2026",
  "April 2026",
  "March 2026",
  "January 2026",
] as const;

function fallbackDash(value: string | null | undefined): string {
  const trimmed = (value ?? "").trim();
  return trimmed !== "" ? trimmed : "—";
}

function joinParts(parts: Array<string | null | undefined>, sep = " • "): string {
  const cleaned = parts
    .map((part) => (part ?? "").trim())
    .filter((part) => part !== "");
  return cleaned.length > 0 ? cleaned.join(sep) : "—";
}

function formatBilingualName(
  en: string | null | undefined,
  bn: string | null | undefined,
): LocalizedText {
  const cleanEn = (en ?? "").trim();
  const cleanBn = (bn ?? "").trim();

  if (cleanEn && cleanBn && cleanEn !== cleanBn) {
    return {
      bn: `${cleanEn} (${cleanBn})`,
      en: `${cleanEn} (${cleanBn})`,
    };
  }

  const single = cleanEn || cleanBn || "—";
  return { bn: single, en: single };
}

/**
 * Build structured, privacy-masked Student Information rows strictly from the
 * authenticated student's live ERP profile payload.
 */
export function buildStudentInfoRows(
  profile: StudentPortalProfile,
): StudentInfoRow[] {
  const idAndRollBn = joinParts([
    `আইডি: ${profile.studentIdentity}`,
    profile.roll ? `রোল: ${profile.roll}` : null,
    profile.sessionYear ? `সেশন: ${profile.sessionYear}` : null,
  ]);
  const idAndRollEn = joinParts([
    `Student ID: ${profile.studentIdentity}`,
    profile.roll ? `Roll: ${profile.roll}` : null,
    profile.sessionYear ? `Session: ${profile.sessionYear}` : null,
  ]);

  const classParts = joinParts([
    profile.className ? `Class: ${profile.className}` : null,
    profile.section ? `Section: ${profile.section}` : null,
    profile.shift ? `Shift: ${profile.shift}` : null,
    profile.branch ? `Branch: ${profile.branch}` : null,
  ]);

  const personalMeta = joinParts([
    profile.dob ? `DOB: ${profile.dob}` : null,
    profile.gender ? `Gender: ${profile.gender}` : null,
    profile.religion ? `Religion: ${profile.religion}` : null,
    profile.bloodGroup ? `Blood Group: ${profile.bloodGroup}` : null,
  ]);

  const guardianValueEn = joinParts([
    profile.family.guardianName,
    profile.family.emergencyContactMasked
      ? `Emergency / SMS: ${profile.family.emergencyContactMasked}`
      : null,
  ]);
  const guardianValueBn = joinParts([
    profile.family.guardianName,
    profile.family.emergencyContactMasked
      ? `জরুরি / SMS নম্বর: ${profile.family.emergencyContactMasked}`
      : null,
  ]);

  const presentAddr = (profile.address.presentSummary ?? "").trim();
  const permanentAddr = (profile.address.permanentSummary ?? "").trim();
  const addressesMatch =
    presentAddr !== "" &&
    permanentAddr !== "" &&
    presentAddr.replace(/\s+/g, " ").toLowerCase() ===
      permanentAddr.replace(/\s+/g, " ").toLowerCase();

  const presentAddressBn = presentAddr || "—";
  const presentAddressEn = presentAddr || "—";
  const permanentAddressBn = addressesMatch
    ? "বর্তমান ঠিকানার অনুরূপ"
    : permanentAddr || "—";
  const permanentAddressEn = addressesMatch
    ? "Same as Present Address"
    : permanentAddr || "—";

  const identityMaskedEn = joinParts([
    profile.identitySummary.birthCertificateMasked
      ? `Birth Cert: ${profile.identitySummary.birthCertificateMasked}`
      : null,
    profile.identitySummary.rfidCardMasked
      ? `RFID Card: ${profile.identitySummary.rfidCardMasked}`
      : null,
  ]);
  const identityMaskedBn = joinParts([
    profile.identitySummary.birthCertificateMasked
      ? `জন্ম নিবন্ধন: ${profile.identitySummary.birthCertificateMasked}`
      : null,
    profile.identitySummary.rfidCardMasked
      ? `RFID কার্ড: ${profile.identitySummary.rfidCardMasked}`
      : null,
  ]);

  return [
    {
      sl: "01",
      category: "ব্যক্তিগত ও একাডেমিক",
      categoryEn: "Personal & Academic",
      field: {
        bn: "শিক্ষার্থীর নাম (Student Name)",
        en: "Student Name",
      },
      value: formatBilingualName(profile.nameEn, profile.nameBn),
    },
    {
      sl: "02",
      category: "ব্যক্তিগত ও একাডেমিক",
      categoryEn: "Personal & Academic",
      field: {
        bn: "শিক্ষার্থী আইডি, রোল ও সেশন",
        en: "Student ID, Roll & Session",
      },
      value: {
        bn: idAndRollBn,
        en: idAndRollEn,
      },
    },
    {
      sl: "03",
      category: "ব্যক্তিগত ও একাডেমিক",
      categoryEn: "Personal & Academic",
      field: {
        bn: "শ্রেণি, শাখা, শিফট ও ক্যাম্পাস",
        en: "Class, Section, Shift & Branch",
      },
      value: {
        bn: classParts,
        en: classParts,
      },
    },
    {
      sl: "04",
      category: "ব্যক্তিগত ও একাডেমিক",
      categoryEn: "Personal & Academic",
      field: {
        bn: "জন্ম তারিখ, লিঙ্গ, ধর্ম ও রক্তের গ্রুপ",
        en: "DOB, Gender, Religion & Blood Group",
      },
      value: {
        bn: personalMeta,
        en: personalMeta,
      },
    },
    {
      sl: "05",
      category: "পরিবার ও অভিভাবক",
      categoryEn: "Family & Guardian",
      field: {
        bn: "পিতার নাম (Father's Name)",
        en: "Father's Name",
      },
      value: formatBilingualName(
        profile.family.fatherNameEn,
        profile.family.fatherNameBn,
      ),
    },
    {
      sl: "06",
      category: "পরিবার ও অভিভাবক",
      categoryEn: "Family & Guardian",
      field: {
        bn: "মাতার নাম (Mother's Name)",
        en: "Mother's Name",
      },
      value: formatBilingualName(
        profile.family.motherNameEn,
        profile.family.motherNameBn,
      ),
    },
    {
      sl: "07",
      category: "পরিবার ও অভিভাবক",
      categoryEn: "Family & Guardian",
      field: {
        bn: "অভিভাবক ও জরুরি SMS যোগাযোগ",
        en: "Guardian & Emergency SMS Contact",
      },
      value: {
        bn: guardianValueBn,
        en: guardianValueEn,
      },
    },
    {
      sl: "08",
      category: "ঠিকানা ও পরিচয়পত্র",
      categoryEn: "Address & Identity",
      field: {
        bn: "বর্তমান ঠিকানা (Present Address)",
        en: "Present Address",
      },
      value: {
        bn: presentAddressBn,
        en: presentAddressEn,
      },
    },
    {
      sl: "09",
      category: "ঠিকানা ও পরিচয়পত্র",
      categoryEn: "Address & Identity",
      field: {
        bn: "স্থায়ী ঠিকানা (Permanent Address)",
        en: "Permanent Address",
      },
      value: {
        bn: permanentAddressBn,
        en: permanentAddressEn,
      },
    },
    {
      sl: "10",
      category: "ঠিকানা ও পরিচয়পত্র",
      categoryEn: "Address & Identity",
      field: {
        bn: "জন্ম নিবন্ধন ও RFID কার্ড (মাস্কড)",
        en: "Birth Registration & RFID Card (Masked)",
      },
      value: {
        bn: fallbackDash(identityMaskedBn),
        en: fallbackDash(identityMaskedEn),
      },
    },
  ];
}
