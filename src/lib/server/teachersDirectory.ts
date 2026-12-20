import { TEACHERS_FALLBACK_DIRECTORY } from "@/data/teachersData";
import type {
  LocalizedText,
  TeacherStaffMember,
  TeacherStaffRole,
  TeacherStaffStatus,
  TeachersDirectoryData,
  TeachersDirectorySummary,
} from "@/types";
import { fetchErpJson } from "./erpClient";
import { buildSafeMediaProxyUrl } from "./websiteSecurity";

if (typeof window !== "undefined") {
  throw new Error(
    "teachersDirectory is server-only and must never be imported in client bundles.",
  );
}

type RawLocalizedOrString =
  | string
  | {
      bn?: unknown;
      en?: unknown;
    }
  | null
  | undefined;

interface RawTeacherStaffItem {
  id?: unknown;
  employeeCode?: unknown;
  employee_code?: unknown;
  role?: unknown;
  type?: unknown;
  status?: unknown;
  isActive?: unknown;
  is_active?: unknown;
  name?: RawLocalizedOrString;
  designation?: RawLocalizedOrString;
  professionalRank?: RawLocalizedOrString;
  professional_rank?: RawLocalizedOrString;
  department?: RawLocalizedOrString;
  subjectOrDuty?: RawLocalizedOrString;
  subject_or_duty?: RawLocalizedOrString;
  qualification?: RawLocalizedOrString;
  branch?: RawLocalizedOrString;
  shift?: RawLocalizedOrString;
  assignedShift?: RawLocalizedOrString;
  assigned_shift?: RawLocalizedOrString;
  joiningDate?: RawLocalizedOrString;
  joining_date?: RawLocalizedOrString;
  joiningYear?: RawLocalizedOrString;
  joining_year?: RawLocalizedOrString;
  experienceYears?: unknown;
  experience_years?: unknown;
  email?: unknown;
  emailAddress?: unknown;
  email_address?: unknown;
  phone?: unknown;
  mobile?: unknown;
  mobilePhone?: unknown;
  mobile_phone?: unknown;
  gender?: RawLocalizedOrString;
  bloodGroup?: unknown;
  blood_group?: unknown;
  isVerified?: unknown;
  is_verified?: unknown;
  verifiedStaff?: unknown;
  verified_staff?: unknown;
  systemAccount?: unknown;
  system_account?: unknown;
  address?: RawLocalizedOrString;
  residentialAddress?: RawLocalizedOrString;
  residential_address?: RawLocalizedOrString;
  mediaKey?: unknown;
  media_key?: unknown;
  isLeadership?: unknown;
  is_leadership?: unknown;
  sortOrder?: unknown;
  sort_order?: unknown;
  bio?: RawLocalizedOrString;
}

interface RawTeachersSummary {
  totalWorkforce?: unknown;
  total_workforce?: unknown;
  totalTeachers?: unknown;
  total_teachers?: unknown;
  totalStaff?: unknown;
  total_staff?: unknown;
  branchCount?: unknown;
  branch_count?: unknown;
  departmentCount?: unknown;
  department_count?: unknown;
}

interface RawTeachersResponse {
  data?: RawTeacherStaffItem[];
  summary?: RawTeachersSummary;
  meta?: {
    total?: number;
    generatedAt?: string;
    updatedAt?: string;
  };
}

const BANGLA_MONTHS = [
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

const EN_SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

function toBnDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function toLocalizedText(
  value: RawLocalizedOrString,
  fallbackBn = "",
  fallbackEn = "",
): LocalizedText {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return {
      bn: trimmed || fallbackBn || fallbackEn,
      en: trimmed || fallbackEn || fallbackBn,
    };
  }

  if (value && typeof value === "object") {
    const bn = typeof value.bn === "string" ? value.bn.trim() : "";
    const en = typeof value.en === "string" ? value.en.trim() : "";
    return {
      bn: bn || en || fallbackBn || fallbackEn,
      en: en || bn || fallbackEn || fallbackBn,
    };
  }

  return {
    bn: fallbackBn || fallbackEn,
    en: fallbackEn || fallbackBn,
  };
}

function toOptionalLocalizedText(
  value: RawLocalizedOrString,
): LocalizedText | undefined {
  const mapped = toLocalizedText(value);
  return mapped.bn || mapped.en ? mapped : undefined;
}

function toPositiveInt(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return Math.floor(value);
  }
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    return Number.parseInt(value.trim(), 10);
  }
  return undefined;
}

function normalizeRole(raw: RawTeacherStaffItem): TeacherStaffRole {
  const candidate = String(raw.role ?? raw.type ?? "")
    .trim()
    .toLowerCase();
  if (
    candidate === "staff" ||
    candidate === "employee" ||
    candidate === "support" ||
    candidate === "non_teaching" ||
    candidate === "non-teaching"
  ) {
    return "staff";
  }
  return "teacher";
}

function normalizeStatus(raw: RawTeacherStaffItem): TeacherStaffStatus {
  if (raw.isActive === false || raw.is_active === false) {
    return "inactive";
  }
  const candidate = String(raw.status ?? "")
    .trim()
    .toLowerCase();
  if (
    candidate === "inactive" ||
    candidate === "disabled" ||
    candidate === "resigned"
  ) {
    return "inactive";
  }
  if (
    candidate === "on_leave" ||
    candidate === "on-leave" ||
    candidate === "leave"
  ) {
    return "on_leave";
  }
  return "active";
}

function normalizeGender(raw: RawLocalizedOrString): LocalizedText | undefined {
  if (raw && typeof raw === "object") {
    return toOptionalLocalizedText(raw);
  }
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const lower = trimmed.toLowerCase();
  if (lower === "male" || lower === "m" || lower === "পুরুষ") {
    return { bn: "পুরুষ", en: "Male" };
  }
  if (lower === "female" || lower === "f" || lower === "মহিলা" || lower === "নারী") {
    return { bn: "মহিলা", en: "Female" };
  }
  if (lower === "other" || lower === "অন্যান্য") {
    return { bn: "অন্যান্য", en: "Other" };
  }
  return { bn: trimmed, en: trimmed };
}

function sanitizeEmail(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (
    trimmed.length > 3 &&
    trimmed.length <= 160 &&
    /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(trimmed)
  ) {
    return trimmed;
  }
  return undefined;
}

function sanitizePhone(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (
    trimmed.length >= 6 &&
    trimmed.length <= 32 &&
    /^[0-9০-৯+\-\s()]+$/.test(trimmed)
  ) {
    return trimmed;
  }
  return undefined;
}

function sanitizeBloodGroup(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const upper = value.trim().toUpperCase().replace(/\s+/g, "");
  if (/^(A|B|AB|O)[+-]$/.test(upper)) {
    return upper;
  }
  return undefined;
}

function formatJoiningDate(
  rawDate: RawLocalizedOrString,
): { localized?: LocalizedText; year?: LocalizedText; expYears?: number } {
  if (rawDate && typeof rawDate === "object") {
    return { localized: toOptionalLocalizedText(rawDate) };
  }
  if (typeof rawDate !== "string") return {};
  const trimmed = rawDate.trim();
  if (!trimmed) return {};

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
  if (isoMatch) {
    const yearNum = Number.parseInt(isoMatch[1], 10);
    const monthNum = Number.parseInt(isoMatch[2], 10);
    const dayNum = Number.parseInt(isoMatch[3], 10);
    if (monthNum >= 1 && monthNum <= 12 && dayNum >= 1 && dayNum <= 31) {
      const enDate = `${String(dayNum).padStart(2, "0")} ${EN_SHORT_MONTHS[monthNum - 1]} ${yearNum}`;
      const bnDate = `${toBnDigits(String(dayNum).padStart(2, "0"))} ${BANGLA_MONTHS[monthNum - 1]} ${toBnDigits(yearNum)}`;
      const nowYear = new Date().getFullYear();
      const exp =
        yearNum <= nowYear && nowYear - yearNum <= 60
          ? Math.max(0, nowYear - yearNum)
          : undefined;
      return {
        localized: { bn: bnDate, en: enDate },
        year: { bn: toBnDigits(yearNum), en: String(yearNum) },
        expYears: exp,
      };
    }
  }

  return {
    localized: { bn: toBnDigits(trimmed), en: trimmed },
  };
}

function normalizeVerified(raw: RawTeacherStaffItem): boolean | undefined {
  const boolCandidate = raw.isVerified ?? raw.is_verified ?? raw.verifiedStaff ?? raw.verified_staff;
  if (typeof boolCandidate === "boolean") return boolCandidate;
  if (typeof boolCandidate === "number") return boolCandidate === 1;
  if (typeof boolCandidate === "string") {
    const lower = boolCandidate.trim().toLowerCase();
    if (lower === "true" || lower === "1" || lower.includes("verified")) {
      return true;
    }
    if (lower === "false" || lower === "0" || lower.includes("unverified")) {
      return false;
    }
  }
  const sysCandidate = raw.systemAccount ?? raw.system_account;
  if (typeof sysCandidate === "string" && sysCandidate.trim() !== "") {
    return sysCandidate.toLowerCase().includes("verified");
  }
  return undefined;
}

/**
 * Strictly maps public-safe teacher/staff fields from Laravel ERP.
 * Internal infrastructure fields (biometric device ID, target IP, created_by,
 * passwords, or admin controls) are intentionally never mapped or exposed.
 */
function mapTeacherStaffItem(
  raw: RawTeacherStaffItem,
  index: number,
): TeacherStaffMember | null {
  const rawId =
    typeof raw.id === "string" || typeof raw.id === "number"
      ? String(raw.id).trim()
      : "";
  const id = rawId || `member-${index + 1}`;

  const name = toLocalizedText(raw.name);
  if (!name.bn && !name.en) {
    return null;
  }

  const role = normalizeRole(raw);
  const designation = toLocalizedText(
    raw.designation ?? raw.professionalRank ?? raw.professional_rank,
    role === "teacher" ? "শিক্ষক" : "কর্মচারী",
    role === "teacher" ? "Teacher" : "Staff",
  );
  const department = toLocalizedText(
    raw.department,
    role === "teacher" ? "একাডেমিক বিভাগ" : "অফিস ও সহায়ক শাখা",
    role === "teacher" ? "Academic Department" : "Office & Support",
  );
  const subjectOrDuty = toLocalizedText(
    raw.subjectOrDuty ?? raw.subject_or_duty,
    role === "teacher"
      ? "পাঠদান ও শিক্ষার্থী তদারকি"
      : "দাপ্তরিক ও ক্যাম্পাস সহায়তা",
    role === "teacher" ? "Teaching & Mentoring" : "Administrative Support",
  );
  const qualification = toLocalizedText(raw.qualification, "—", "—");
  const branch = toLocalizedText(
    raw.branch,
    "জালালপুর শাখা",
    "Jalalpur Branch",
  );

  const employeeCodeRaw = raw.employeeCode ?? raw.employee_code;
  const employeeCode =
    typeof employeeCodeRaw === "string" && employeeCodeRaw.trim() !== ""
      ? employeeCodeRaw.trim()
      : undefined;

  const mediaKey = raw.mediaKey ?? raw.media_key;
  const photoUrl = buildSafeMediaProxyUrl(mediaKey);

  const sortOrderRaw = raw.sortOrder ?? raw.sort_order;
  const sortOrder =
    typeof sortOrderRaw === "number" && Number.isFinite(sortOrderRaw)
      ? sortOrderRaw
      : typeof sortOrderRaw === "string" && /^-?\d+$/.test(sortOrderRaw.trim())
        ? Number.parseInt(sortOrderRaw.trim(), 10)
        : undefined;

  const parsedJoining = formatJoiningDate(raw.joiningDate ?? raw.joining_date);
  const joiningYear =
    toOptionalLocalizedText(raw.joiningYear ?? raw.joining_year) ??
    parsedJoining.year;
  const experienceYears =
    toPositiveInt(raw.experienceYears ?? raw.experience_years) ??
    parsedJoining.expYears;

  return {
    id,
    employeeCode,
    role,
    status: normalizeStatus(raw),
    name,
    designation,
    department,
    subjectOrDuty,
    qualification,
    branch,
    shift: toOptionalLocalizedText(
      raw.shift ?? raw.assignedShift ?? raw.assigned_shift,
    ),
    joiningDate: parsedJoining.localized,
    joiningYear,
    experienceYears,
    email: sanitizeEmail(raw.email ?? raw.emailAddress ?? raw.email_address),
    phone: sanitizePhone(
      raw.phone ?? raw.mobile ?? raw.mobilePhone ?? raw.mobile_phone,
    ),
    gender: normalizeGender(raw.gender),
    bloodGroup: sanitizeBloodGroup(raw.bloodGroup ?? raw.blood_group),
    isVerified: normalizeVerified(raw),
    address: toOptionalLocalizedText(
      raw.address ?? raw.residentialAddress ?? raw.residential_address,
    ),
    photoUrl,
    isLeadership: Boolean(raw.isLeadership ?? raw.is_leadership),
    sortOrder,
    bio: toOptionalLocalizedText(raw.bio),
  };
}

function buildSummary(
  members: TeacherStaffMember[],
  rawSummary?: RawTeachersSummary,
): TeachersDirectorySummary {
  const teacherCount = members.filter((m) => m.role === "teacher").length;
  const staffCount = members.filter((m) => m.role === "staff").length;
  const uniqueBranches = new Set(
    members.map((m) => m.branch.en.trim().toLowerCase()).filter(Boolean),
  );
  const uniqueDepartments = new Set(
    members.map((m) => m.department.en.trim().toLowerCase()).filter(Boolean),
  );

  const totalTeachers =
    toPositiveInt(rawSummary?.totalTeachers ?? rawSummary?.total_teachers) ??
    teacherCount;
  const totalStaff =
    toPositiveInt(rawSummary?.totalStaff ?? rawSummary?.total_staff) ??
    staffCount;
  const totalWorkforce =
    toPositiveInt(rawSummary?.totalWorkforce ?? rawSummary?.total_workforce) ??
    totalTeachers + totalStaff;

  return {
    totalWorkforce,
    totalTeachers,
    totalStaff,
    branchCount:
      toPositiveInt(rawSummary?.branchCount ?? rawSummary?.branch_count) ??
      uniqueBranches.size,
    departmentCount:
      toPositiveInt(
        rawSummary?.departmentCount ?? rawSummary?.department_count,
      ) ?? uniqueDepartments.size,
  };
}

/**
 * Fetch the public Teachers & Staff directory from Laravel
 * `GET /api/v1/website/teachers` with ISR tag `["teachers"]`.
 *
 * Falls back to `TEACHERS_FALLBACK_DIRECTORY` only when the ERP is
 * unconfigured or unreachable; respects an authoritative live empty list.
 */
export async function getPublicTeachersDirectory(): Promise<TeachersDirectoryData> {
  const payload = await fetchErpJson<RawTeachersResponse>(
    "/api/v1/website/teachers",
    {
      tags: ["teachers"],
      revalidate: 300,
    },
  );

  if (!payload || !Array.isArray(payload.data)) {
    return TEACHERS_FALLBACK_DIRECTORY;
  }

  const members = payload.data
    .map(mapTeacherStaffItem)
    .filter((item): item is TeacherStaffMember => item !== null)
    .sort((a, b) => {
      const orderA = a.sortOrder ?? (a.isLeadership ? 0 : 999);
      const orderB = b.sortOrder ?? (b.isLeadership ? 0 : 999);
      if (orderA !== orderB) return orderA - orderB;
      if (a.role !== b.role) return a.role === "teacher" ? -1 : 1;
      return a.name.bn.localeCompare(b.name.bn, "bn");
    });

  return {
    source: "erp",
    isSampleDirectory: false,
    updatedAt: payload.meta?.updatedAt ?? payload.meta?.generatedAt,
    summary: buildSummary(members, payload.summary),
    members,
  };
}
