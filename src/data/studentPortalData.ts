import type { LocalizedText } from "@/types";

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

export const DEMO_STUDENT_CREDENTIALS = {
  userId: "12345",
  password: "12345678",
} as const;

export const STUDENT_PROFILE_SUMMARY = {
  nameEn: "Atifa Tanzim",
  nameBn: "আতিফা তানজীম",
  userId: "12345",
  status: "ACTIVE",
  className: "Class Six",
  section: "Section A",
  roll: "01",
  bloodGroup: "B+",
  branch: "Jalalpur",
  shift: "Morning",
  rfid: "0009544276",
  fatherName: "Md. Aslam Uddin",
  motherName: "Ayesha Khatun",
  attendanceRate: "78.0%",
  avgGpa: "3.33",
  dueFee: "৳900",
  defaultAttendanceTotals: {
    total: 41,
    present: 32,
    absent: 6,
    late: 2,
    leave: 1,
  },
  resultSummary: {
    avgGpa: "3.33",
    highestMarks: "99.0",
    highestSubject: {
      bn: "(আরবী / ধর্মশিক্ষা)",
      en: "(Arabic / Religion)",
    },
    passedSubjects: 15,
    totalExams: 3,
  },
  feeSummary: {
    totalBilled: "৳5,850.00",
    totalPaid: "৳4,950.00",
    totalDue: "৳900.00",
  },
} as const;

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

export const STUDENT_INFO_ROWS: StudentInfoRow[] = [
  {
    sl: "01",
    category: "ব্যক্তিগত ও একাডেমিক",
    categoryEn: "Personal & Academic",
    field: {
      bn: "শিক্ষার্থীর নাম (Student Name)",
      en: "Student Name",
    },
    value: {
      bn: "Atifa Tanzim (আতিফা তানজীম)",
      en: "Atifa Tanzim (আতিফা তানজীম)",
    },
  },
  {
    sl: "02",
    category: "ব্যক্তিগত ও একাডেমিক",
    categoryEn: "Personal & Academic",
    field: {
      bn: "ইউজার আইডি ও রোল (User ID & Roll)",
      en: "User ID & Roll",
    },
    value: {
      bn: "User ID: 12345 • Class Roll: 01",
      en: "User ID: 12345 • Class Roll: 01",
    },
  },
  {
    sl: "03",
    category: "ব্যক্তিগত ও একাডেমিক",
    categoryEn: "Personal & Academic",
    field: {
      bn: "শ্রেণি, শাখা ও শিফট (Class & Shift)",
      en: "Class, Section & Shift",
    },
    value: {
      bn: "Class Six • Section A • Morning Shift (Jalalpur Branch)",
      en: "Class Six • Section A • Morning Shift (Jalalpur Branch)",
    },
  },
  {
    sl: "04",
    category: "ব্যক্তিগত ও একাডেমিক",
    categoryEn: "Personal & Academic",
    field: {
      bn: "জন্ম তারিখ ও লিঙ্গ (DOB & Gender)",
      en: "DOB, Gender & Blood Group",
    },
    value: {
      bn: "2015-03-01 • Gender: Female • Religion: Islam • Blood Group: B+",
      en: "2015-03-01 • Gender: Female • Religion: Islam • Blood Group: B+",
    },
  },
  {
    sl: "05",
    category: "পরিবার ও অভিভাবক",
    categoryEn: "Family & Guardian",
    field: {
      bn: "পিতার নাম ও মোবাইল (Father Info)",
      en: "Father's Name & Mobile",
    },
    value: {
      bn: "Md. Aslam Uddin (মোঃ আসলাম উদ্দিন) • Mobile: 01786344362",
      en: "Md. Aslam Uddin • Mobile: 01786344362",
    },
  },
  {
    sl: "06",
    category: "পরিবার ও অভিভাবক",
    categoryEn: "Family & Guardian",
    field: {
      bn: "মাতার নাম ও মোবাইল (Mother Info)",
      en: "Mother's Name & Mobile",
    },
    value: {
      bn: "Ayesha Khatun (আয়েশা খাতুন) • Mobile: 01786344362",
      en: "Ayesha Khatun • Mobile: 01786344362",
    },
  },
  {
    sl: "07",
    category: "পরিবার ও অভিভাবক",
    categoryEn: "Family & Guardian",
    field: {
      bn: "স্থানীয় অভিভাবক (Local Guardian)",
      en: "Local Guardian",
    },
    value: {
      bn: "Md. Aslam Uddin • Contact: 01786344362",
      en: "Md. Aslam Uddin • Contact: 01786344362",
    },
  },
  {
    sl: "08",
    category: "ঠিকানা ও পরিচয়পত্র",
    categoryEn: "Address & Identity",
    field: {
      bn: "বর্তমান ও স্থায়ী ঠিকানা (Address)",
      en: "Present & Permanent Address",
    },
    value: {
      bn: "গ্রাম চকদক্ষিণপুর, ডাক পুষ্পপাড়া, উপজেলা পাবনা সদর, জেলা পাবনা, PO: Jalalpur, Code: 6600",
      en: "Chok Dokkhinpur, Pushpopara, Pabna Sadar, Pabna, PO: Jalalpur, Code: 6600",
    },
  },
  {
    sl: "09",
    category: "ঠিকানা ও পরিচয়পত্র",
    categoryEn: "Address & Identity",
    field: {
      bn: "জন্ম নিবন্ধন ও RFID কার্ড নম্বর",
      en: "Birth Registration & RFID Card",
    },
    value: {
      bn: "Birth Cert No: 20157615509104825 • RFID Card: 0009544276",
      en: "Birth Cert No: 20157615509104825 • RFID Card: 0009544276",
    },
  },
];

export const STUDENT_ATTENDANCE_ROWS: StudentAttendanceRow[] = [
  {
    id: "att-1",
    date: "2026-12-10",
    month: "2026-12",
    day: { bn: "বৃহস্পতিবার", en: "Thursday" },
    checkIn: "07:51 AM",
    checkOut: "01:30 PM",
    status: "Present",
    remarks: { bn: "On Time (RFID Verified)", en: "On Time (RFID Verified)" },
  },
  {
    id: "att-2",
    date: "2026-12-09",
    month: "2026-12",
    day: { bn: "বুধবার", en: "Wednesday" },
    checkIn: "07:54 AM",
    checkOut: "01:30 PM",
    status: "Present",
    remarks: { bn: "On Time (RFID Verified)", en: "On Time (RFID Verified)" },
  },
  {
    id: "att-3",
    date: "2026-12-08",
    month: "2026-12",
    day: { bn: "মঙ্গলবার", en: "Tuesday" },
    checkIn: "08:16 AM",
    checkOut: "01:30 PM",
    status: "Late",
    remarks: { bn: "16 mins Late Arrival", en: "16 mins Late Arrival" },
  },
  {
    id: "att-4",
    date: "2026-12-07",
    month: "2026-12",
    day: { bn: "সোমবার", en: "Monday" },
    checkIn: "--",
    checkOut: "--",
    status: "Leave",
    remarks: {
      bn: "Approved Medical Leave (অসুস্থতাজনিত ছুটি)",
      en: "Approved Medical Leave",
    },
  },
  {
    id: "att-5",
    date: "2026-12-06",
    month: "2026-12",
    day: { bn: "রবিবার", en: "Sunday" },
    checkIn: "07:48 AM",
    checkOut: "01:30 PM",
    status: "Present",
    remarks: { bn: "On Time (RFID Verified)", en: "On Time (RFID Verified)" },
  },
  {
    id: "att-6",
    date: "2026-11-26",
    month: "2026-11",
    day: { bn: "বৃহস্পতিবার", en: "Thursday" },
    checkIn: "07:50 AM",
    checkOut: "01:30 PM",
    status: "Present",
    remarks: { bn: "On Time", en: "On Time" },
  },
  {
    id: "att-7",
    date: "2026-11-25",
    month: "2026-11",
    day: { bn: "বুধবার", en: "Wednesday" },
    checkIn: "--",
    checkOut: "--",
    status: "Absent",
    remarks: {
      bn: "Unexcused Absence (Guardian Notified)",
      en: "Unexcused Absence (Guardian Notified)",
    },
  },
  {
    id: "att-8",
    date: "2026-11-24",
    month: "2026-11",
    day: { bn: "মঙ্গলবার", en: "Tuesday" },
    checkIn: "08:12 AM",
    checkOut: "01:30 PM",
    status: "Late",
    remarks: { bn: "12 mins Late Arrival", en: "12 mins Late Arrival" },
  },
  {
    id: "att-9",
    date: "2026-11-23",
    month: "2026-11",
    day: { bn: "সোমবার", en: "Monday" },
    checkIn: "07:53 AM",
    checkOut: "01:30 PM",
    status: "Present",
    remarks: { bn: "On Time", en: "On Time" },
  },
  {
    id: "att-10",
    date: "2026-11-22",
    month: "2026-11",
    day: { bn: "রবিবার", en: "Sunday" },
    checkIn: "--",
    checkOut: "--",
    status: "Absent",
    remarks: { bn: "Absent", en: "Absent" },
  },
  {
    id: "att-11",
    date: "2026-10-22",
    month: "2026-10",
    day: { bn: "বৃহস্পতিবার", en: "Thursday" },
    checkIn: "07:49 AM",
    checkOut: "01:30 PM",
    status: "Present",
    remarks: { bn: "On Time", en: "On Time" },
  },
  {
    id: "att-12",
    date: "2026-10-21",
    month: "2026-10",
    day: { bn: "বুধবার", en: "Wednesday" },
    checkIn: "--",
    checkOut: "--",
    status: "Absent",
    remarks: { bn: "Absent", en: "Absent" },
  },
  {
    id: "att-13",
    date: "2026-10-20",
    month: "2026-10",
    day: { bn: "মঙ্গলবার", en: "Tuesday" },
    checkIn: "07:55 AM",
    checkOut: "01:30 PM",
    status: "Present",
    remarks: { bn: "On Time", en: "On Time" },
  },
  {
    id: "att-14",
    date: "2026-10-19",
    month: "2026-10",
    day: { bn: "সোমবার", en: "Monday" },
    checkIn: "--",
    checkOut: "--",
    status: "Absent",
    remarks: { bn: "Absent", en: "Absent" },
  },
];

export const STUDENT_EXAM_RESULTS: StudentExamResultRow[] = [
  // Annual Exam 2026 (7 subjects)
  {
    id: "res-1",
    exam: "Annual Exam 2026",
    subject: { bn: "বাংলা", en: "Bangla" },
    full: 100,
    marks: 91.5,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-2",
    exam: "Annual Exam 2026",
    subject: { bn: "ইংরেজী", en: "English" },
    full: 100,
    marks: 88.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-3",
    exam: "Annual Exam 2026",
    subject: { bn: "গণিত", en: "Mathematics" },
    full: 100,
    marks: 94.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-4",
    exam: "Annual Exam 2026",
    subject: { bn: "আরবী / ধর্মশিক্ষা", en: "Arabic / Religion" },
    full: 100,
    marks: 99.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-5",
    exam: "Annual Exam 2026",
    subject: { bn: "বিজ্ঞান", en: "Science" },
    full: 100,
    marks: 84.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-6",
    exam: "Annual Exam 2026",
    subject: { bn: "S.B.A", en: "S.B.A" },
    full: 100,
    marks: 95.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-7",
    exam: "Annual Exam 2026",
    subject: { bn: "শারীরিক শিক্ষা", en: "Physical Education" },
    full: 50,
    marks: 42.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },

  // 2nd Term Exam 2026 (7 subjects)
  {
    id: "res-8",
    exam: "2nd Term Exam 2026",
    subject: { bn: "বাংলা", en: "Bangla" },
    full: 100,
    marks: 94.5,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-9",
    exam: "2nd Term Exam 2026",
    subject: { bn: "ইংরেজী", en: "English" },
    full: 100,
    marks: 96.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-10",
    exam: "2nd Term Exam 2026",
    subject: { bn: "গণিত", en: "Mathematics" },
    full: 100,
    marks: 95.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-11",
    exam: "2nd Term Exam 2026",
    subject: { bn: "আরবী / ধর্মশিক্ষা", en: "Arabic / Religion" },
    full: 100,
    marks: 95.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-12",
    exam: "2nd Term Exam 2026",
    subject: { bn: "বিজ্ঞান", en: "Science" },
    full: 100,
    marks: 76.0,
    grade: "A",
    gpa: "4.00",
    status: "PASSED",
  },
  {
    id: "res-13",
    exam: "2nd Term Exam 2026",
    subject: { bn: "ড্রইং", en: "Drawing" },
    full: 50,
    marks: 49.5,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-14",
    exam: "2nd Term Exam 2026",
    subject: { bn: "S.B.A", en: "S.B.A" },
    full: 100,
    marks: 94.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },

  // 1st Term Exam 2026 (7 subjects)
  {
    id: "res-15",
    exam: "1st Term Exam 2026",
    subject: { bn: "বাংলা", en: "Bangla" },
    full: 100,
    marks: 91.0,
    grade: "A+",
    gpa: "5.00",
    status: "PASSED",
  },
  {
    id: "res-16",
    exam: "1st Term Exam 2026",
    subject: { bn: "ইংরেজী", en: "English" },
    full: 100,
    marks: 24.0,
    grade: "F",
    gpa: "0.00",
    status: "FAILED",
  },
  {
    id: "res-17",
    exam: "1st Term Exam 2026",
    subject: { bn: "গণিত", en: "Mathematics" },
    full: 100,
    marks: 21.0,
    grade: "F",
    gpa: "0.00",
    status: "FAILED",
  },
  {
    id: "res-18",
    exam: "1st Term Exam 2026",
    subject: { bn: "আরবী / ধর্মশিক্ষা", en: "Arabic / Religion" },
    full: 100,
    marks: 26.0,
    grade: "F",
    gpa: "0.00",
    status: "FAILED",
  },
  {
    id: "res-19",
    exam: "1st Term Exam 2026",
    subject: { bn: "বিজ্ঞান", en: "Science" },
    full: 100,
    marks: 18.0,
    grade: "F",
    gpa: "0.00",
    status: "FAILED",
  },
  {
    id: "res-20",
    exam: "1st Term Exam 2026",
    subject: { bn: "ড্রইং", en: "Drawing" },
    full: 50,
    marks: 11.0,
    grade: "F",
    gpa: "0.00",
    status: "FAILED",
  },
  {
    id: "res-21",
    exam: "1st Term Exam 2026",
    subject: { bn: "শারীরিক শিক্ষা", en: "Physical Education" },
    full: 50,
    marks: 12.0,
    grade: "F",
    gpa: "0.00",
    status: "FAILED",
  },
];

export const STUDENT_FEE_INVOICES: StudentFeeInvoiceRow[] = [
  {
    inv: "INV-202612-0098",
    type: "Monthly Fee",
    month: "December 2026",
    net: 350,
    paid: 0,
    due: 350,
    status: "Unpaid",
    date: { bn: "অপরিশোধিত", en: "Unpaid" },
  },
  {
    inv: "INV-202612-0091",
    type: "Term Exam Fee",
    month: "December 2026",
    net: 750,
    paid: 200,
    due: 550,
    status: "Partial / Due",
    date: { bn: "04 Dec 2026", en: "04 Dec 2026" },
  },
  {
    inv: "INV-202611-0585",
    type: "Term Exam Fee",
    month: "November 2026",
    net: 270,
    paid: 270,
    due: 0,
    status: "Paid",
    date: { bn: "18 Nov 2026", en: "18 Nov 2026" },
  },
  {
    inv: "INV-202611-0099",
    type: "Monthly Fee",
    month: "November 2026",
    net: 350,
    paid: 350,
    due: 0,
    status: "Paid",
    date: { bn: "07 Nov 2026", en: "07 Nov 2026" },
  },
  {
    inv: "INV-202610-0598",
    type: "Term Exam Fee",
    month: "October 2026",
    net: 150,
    paid: 150,
    due: 0,
    status: "Paid",
    date: { bn: "19 Oct 2026", en: "19 Oct 2026" },
  },
  {
    inv: "INV-202610-0103",
    type: "Monthly Fee",
    month: "October 2026",
    net: 350,
    paid: 350,
    due: 0,
    status: "Paid",
    date: { bn: "05 Oct 2026", en: "05 Oct 2026" },
  },
  {
    inv: "INV-202609-0103",
    type: "Monthly Fee",
    month: "September 2026",
    net: 350,
    paid: 350,
    due: 0,
    status: "Paid",
    date: { bn: "06 Sep 2026", en: "06 Sep 2026" },
  },
  {
    inv: "INV-202608-0599",
    type: "Term Exam Fee",
    month: "August 2026",
    net: 270,
    paid: 270,
    due: 0,
    status: "Paid",
    date: { bn: "21 Aug 2026", en: "21 Aug 2026" },
  },
  {
    inv: "INV-202607-1141",
    type: "Term Exam Fee",
    month: "July 2026",
    net: 150,
    paid: 150,
    due: 0,
    status: "Paid",
    date: { bn: "15 Jul 2026", en: "15 Jul 2026" },
  },
  {
    inv: "INV-202604-0599",
    type: "Term Exam Fee",
    month: "April 2026",
    net: 270,
    paid: 270,
    due: 0,
    status: "Paid",
    date: { bn: "14 Apr 2026", en: "14 Apr 2026" },
  },
  {
    inv: "INV-202603-0658",
    type: "Term Exam Fee",
    month: "March 2026",
    net: 150,
    paid: 150,
    due: 0,
    status: "Paid",
    date: { bn: "11 Mar 2026", en: "11 Mar 2026" },
  },
  {
    inv: "INV-202601-0103",
    type: "Session / Admission Fee",
    month: "January 2026",
    net: 2440,
    paid: 2440,
    due: 0,
    status: "Paid",
    date: { bn: "03 Jan 2026", en: "03 Jan 2026" },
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
