export interface StudentPortalFamilyInfo {
  fatherNameEn: string | null;
  fatherNameBn: string | null;
  motherNameEn: string | null;
  motherNameBn: string | null;
  guardianName: string | null;
  emergencyContactMasked: string | null;
}

export interface StudentPortalAddressInfo {
  presentSummary: string | null;
  permanentSummary: string | null;
}

export interface StudentPortalIdentitySummary {
  birthCertificateMasked: string | null;
  rfidCardMasked: string | null;
}

export interface StudentAcademicHistoryItem {
  sessionYear: string | null;
  className: string | null;
  section: string | null;
  roll: string | null;
  status: string | null;
}

export interface StudentPortalKpis {
  attendanceRate: number | null;
  avgGpa: number | null;
  dueFee: number;
}

export interface StudentPortalProfile {
  studentIdentity: string;
  nameEn: string;
  nameBn: string | null;
  status: string;
  roll: string | null;
  className: string | null;
  section: string | null;
  branch: string | null;
  shift: string | null;
  sessionYear: string | null;
  dob: string | null;
  gender: string | null;
  bloodGroup: string | null;
  religion: string | null;
  hasPhoto: boolean;
  photoUrl: string | null;
  family: StudentPortalFamilyInfo;
  address: StudentPortalAddressInfo;
  identitySummary: StudentPortalIdentitySummary;
  academicHistory: StudentAcademicHistoryItem[];
  kpis: StudentPortalKpis;
}

export interface StudentPortalModulesAvailable {
  profile: boolean;
  attendance: boolean;
  results: boolean;
  fees: boolean;
}

export interface StudentPortalMeMeta {
  phase: string;
  modulesAvailable: StudentPortalModulesAvailable;
}

export interface StudentPortalMeResponse {
  data: StudentPortalProfile;
  meta: StudentPortalMeMeta;
}

// =========================================================================
// Phase 2B — Attendance Module Contract
// =========================================================================

export type StudentPortalAttendanceStatus =
  | "Present"
  | "Late"
  | "Absent"
  | "Leave"
  | "Pending";

export interface StudentPortalAttendanceSummary {
  totalDays: number;
  presentCount: number;
  lateCount: number;
  absentCount: number;
  leaveCount: number;
  pendingCount: number;
  attendanceRate: number | null;
}

export interface StudentPortalActiveSchedule {
  mode: string;
  scheduleName: string;
  slotName: string;
  onTimeStart: string | null;
  onTimeEnd: string | null;
  lateEnd: string | null;
  checkOutFrom: string | null;
  checkOutEnd: string | null;
}

export interface StudentPortalAttendanceRecord {
  date: string;
  dayName: string | null;
  status: StudentPortalAttendanceStatus;
  inTime: string | null;
  outTime: string | null;
  scheduleMode: "normal" | "exam" | null;
  scheduleSlotName: string | null;
  isMissingOut: boolean;
}

export interface StudentPortalAttendanceData {
  selectedMonth: string;
  availableMonths: string[];
  summary: StudentPortalAttendanceSummary;
  overallSummary: StudentPortalAttendanceSummary;
  activeSchedule: StudentPortalActiveSchedule | null;
  records: StudentPortalAttendanceRecord[];
}

// =========================================================================
// Phase 2B — Exam Results Module Contract
// =========================================================================

export interface StudentPortalSubjectMark {
  code: string | null;
  nameEn: string;
  nameBn: string;
  fullMarks: number;
  passMarks: number;
  ctMark: number;
  writtenMark: number;
  mcqMark: number;
  practicalMark: number;
  totalMark: number;
  grade: string;
  gradePoint: number;
  isAbsent: boolean;
  passed: boolean;
}

export interface StudentPortalExamResult {
  examKey: string;
  examName: string;
  sessionYear: string | null;
  className: string | null;
  examStatus: string;
  startDate: string | null;
  totalObtained: number;
  totalFullMarks: number;
  percentage: number;
  gpa: number;
  grade: string;
  passed: boolean;
  resultStatus: "Passed" | "Failed";
  subjectCount: number;
  failedSubjectCount: number;
  subjects: StudentPortalSubjectMark[];
}

export interface StudentPortalResultsSummary {
  avgGpa: number | null;
  totalExams: number;
  passedExams: number;
  failedExams: number;
  highestMark: number | null;
  highestSubjectEn: string | null;
  highestSubjectBn: string | null;
}

export interface StudentPortalResultsData {
  visibilityPolicy: "portal_published" | "marks_present" | "published_only";
  summary: StudentPortalResultsSummary;
  exams: StudentPortalExamResult[];
}

// =========================================================================
// Phase 2B — Fee Invoices & Payment Receipts Contract
// =========================================================================

export type StudentPortalFeeInvoiceStatus =
  | "Paid"
  | "Partial"
  | "Unpaid"
  | "Overdue";

export type StudentPortalFeeInvoiceType =
  | "monthly"
  | "admission"
  | "exam"
  | "other";

export interface StudentPortalFeeInvoiceHead {
  headName: string;
  categoryName: string;
  netAmount: number;
  paidAmount: number;
  dueAmount: number;
}

export interface StudentPortalFeeInvoice {
  invoiceNo: string;
  title: string;
  type: StudentPortalFeeInvoiceType;
  billingMonth: string;
  billingMonthLabel: string;
  dueDate: string | null;
  baseAmount: number;
  lateFine: number;
  discount: number;
  netPayable: number;
  paidAmount: number;
  dueAmount: number;
  status: StudentPortalFeeInvoiceStatus;
  heads: StudentPortalFeeInvoiceHead[];
}

export interface StudentPortalFeeReceiptItem {
  invoiceNo: string;
  title: string;
  amountPaid: number;
}

export interface StudentPortalFeeReceipt {
  receiptNo: string;
  paidAt: string;
  paidDateFormatted: string;
  paymentMethod: string;
  totalAmount: number;
  fineAmount: number;
  remarks: string | null;
  items: StudentPortalFeeReceiptItem[];
}

export interface StudentPortalFeeSummary {
  totalBilled: number;
  totalDiscount: number;
  totalLateFine: number;
  totalPaid: number;
  totalDue: number;
  currency: string;
  paidCount: number;
  partialCount: number;
  unpaidCount: number;
  overdueCount: number;
}

export interface StudentPortalFeesData {
  summary: StudentPortalFeeSummary;
  invoices: StudentPortalFeeInvoice[];
  receipts: StudentPortalFeeReceipt[];
}
