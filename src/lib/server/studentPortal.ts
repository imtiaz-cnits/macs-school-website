import { headers } from "next/headers";
import { requestErpJson } from "./erpClient";
import { getServerStudentSessionToken } from "./studentSession";
import {
  extractClientIpFromHeaders,
  isValidAttendanceMonth,
} from "./websiteSecurity";
import type {
  StudentPortalAttendanceData,
  StudentPortalFeesData,
  StudentPortalMeMeta,
  StudentPortalMeResponse,
  StudentPortalProfile,
  StudentPortalResultsData,
} from "@/types/studentPortal";

if (typeof window !== "undefined") {
  throw new Error(
    "studentPortal is server-only and must never be imported in client bundles.",
  );
}

export type {
  StudentPortalAttendanceData,
  StudentPortalFeesData,
  StudentPortalMeMeta,
  StudentPortalMeResponse,
  StudentPortalProfile,
  StudentPortalResultsData,
};

export type StudentPortalSessionResult =
  | {
      status: "authenticated";
      profile: StudentPortalProfile;
      meta: StudentPortalMeMeta;
    }
  | {
      status: "unauthenticated";
    }
  | {
      status: "unavailable";
      errorCode: string | null;
    };

export type StudentPortalModuleResult<T> =
  | {
      status: "ok";
      data: T;
    }
  | {
      status: "unauthenticated";
    }
  | {
      status: "invalid";
      error: string;
    }
  | {
      status: "unavailable";
      errorCode: string | null;
    };

function toNullableNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return null;
}

function toNumberOrZero(value: unknown): number {
  return toNullableNumber(value) ?? 0;
}

function normalizeProfilePayload(
  raw: StudentPortalProfile,
): StudentPortalProfile {
  return {
    studentIdentity: raw.studentIdentity,
    nameEn: raw.nameEn,
    nameBn: raw.nameBn ?? null,
    status: raw.status || "Active",
    roll: raw.roll ?? null,
    className: raw.className ?? null,
    section: raw.section ?? null,
    branch: raw.branch ?? null,
    shift: raw.shift ?? null,
    sessionYear: raw.sessionYear ?? null,
    dob: raw.dob ?? null,
    gender: raw.gender ?? null,
    bloodGroup: raw.bloodGroup ?? null,
    religion: raw.religion ?? null,
    hasPhoto: Boolean(raw.hasPhoto),
    // Strictly enforce same-origin authenticated photo endpoint; never accept external URLs
    photoUrl: raw.hasPhoto ? "/api/student/photo" : null,
    family: {
      fatherNameEn: raw.family?.fatherNameEn ?? null,
      fatherNameBn: raw.family?.fatherNameBn ?? null,
      motherNameEn: raw.family?.motherNameEn ?? null,
      motherNameBn: raw.family?.motherNameBn ?? null,
      guardianName: raw.family?.guardianName ?? null,
      emergencyContactMasked: raw.family?.emergencyContactMasked ?? null,
    },
    address: {
      presentSummary: raw.address?.presentSummary ?? null,
      permanentSummary: raw.address?.permanentSummary ?? null,
    },
    identitySummary: {
      birthCertificateMasked:
        raw.identitySummary?.birthCertificateMasked ?? null,
      rfidCardMasked: raw.identitySummary?.rfidCardMasked ?? null,
    },
    academicHistory: Array.isArray(raw.academicHistory)
      ? raw.academicHistory.map((item) => ({
          sessionYear: item?.sessionYear ?? null,
          className: item?.className ?? null,
          section: item?.section ?? null,
          roll: item?.roll ?? null,
          status: item?.status ?? null,
        }))
      : [],
    kpis: {
      attendanceRate: toNullableNumber(raw.kpis?.attendanceRate),
      avgGpa: toNullableNumber(raw.kpis?.avgGpa),
      dueFee: toNumberOrZero(raw.kpis?.dueFee),
    },
  };
}

async function resolveServerContext(
  providedToken?: string | null,
  providedClientIp?: string,
): Promise<{ token: string | null; clientIp: string | undefined }> {
  const token =
    providedToken !== undefined
      ? providedToken
      : await getServerStudentSessionToken();

  let clientIp = providedClientIp;
  if (clientIp === undefined) {
    try {
      const headerStore = await headers();
      clientIp = extractClientIpFromHeaders(headerStore);
    } catch {
      clientIp = undefined;
    }
  }

  return { token, clientIp };
}

/**
 * Load the authenticated student's own digital profile strictly from the
 * HttpOnly session cookie via Laravel `GET /api/v1/website/student/me`.
 */
export async function getAuthenticatedStudentProfile(
  providedToken?: string | null,
  providedClientIp?: string,
): Promise<StudentPortalSessionResult> {
  const { token, clientIp } = await resolveServerContext(
    providedToken,
    providedClientIp,
  );

  if (!token) {
    return { status: "unauthenticated" };
  }

  const upstream = await requestErpJson<StudentPortalMeResponse>({
    method: "GET",
    path: "/api/v1/website/student/me",
    studentToken: token,
    clientIp,
    timeoutMs: 6000,
  });

  if (upstream.ok && upstream.data?.data) {
    const profile = normalizeProfilePayload(upstream.data.data);
    const meta: StudentPortalMeMeta = {
      phase: upstream.data.meta?.phase ?? "2A",
      modulesAvailable: {
        profile: Boolean(upstream.data.meta?.modulesAvailable?.profile ?? true),
        attendance: Boolean(
          upstream.data.meta?.modulesAvailable?.attendance ?? false,
        ),
        results: Boolean(
          upstream.data.meta?.modulesAvailable?.results ?? false,
        ),
        fees: Boolean(upstream.data.meta?.modulesAvailable?.fees ?? false),
      },
    };

    return {
      status: "authenticated",
      profile,
      meta,
    };
  }

  if (upstream.status === 401) {
    return { status: "unauthenticated" };
  }

  return {
    status: "unavailable",
    errorCode: upstream.errorCode,
  };
}

/**
 * Load the authenticated student's monthly attendance records, KPI summary,
 * and today's resolved schedule via Laravel `GET /api/v1/website/student/attendance`.
 */
export async function getAuthenticatedStudentAttendance(options?: {
  token?: string | null;
  month?: string;
  clientIp?: string;
}): Promise<StudentPortalModuleResult<StudentPortalAttendanceData>> {
  const { token, clientIp } = await resolveServerContext(
    options?.token,
    options?.clientIp,
  );

  if (!token) {
    return { status: "unauthenticated" };
  }

  let path = "/api/v1/website/student/attendance";
  if (options?.month !== undefined && options.month !== "") {
    if (!isValidAttendanceMonth(options.month)) {
      return {
        status: "invalid",
        error: "Invalid month parameter. Expected YYYY-MM.",
      };
    }
    path = `${path}?month=${encodeURIComponent(options.month)}`;
  }

  const upstream = await requestErpJson<{ data?: StudentPortalAttendanceData }>(
    {
      method: "GET",
      path,
      studentToken: token,
      clientIp,
      timeoutMs: 6000,
    },
  );

  if (upstream.ok && upstream.data?.data) {
    return { status: "ok", data: upstream.data.data };
  }

  if (upstream.status === 401) {
    return { status: "unauthenticated" };
  }

  if (upstream.status === 422) {
    return {
      status: "invalid",
      error: "Invalid month parameter. Expected YYYY-MM.",
    };
  }

  return { status: "unavailable", errorCode: upstream.errorCode };
}

/**
 * Load the authenticated student's exam results & subject marks via Laravel
 * `GET /api/v1/website/student/results`.
 */
export async function getAuthenticatedStudentResults(options?: {
  token?: string | null;
  clientIp?: string;
}): Promise<StudentPortalModuleResult<StudentPortalResultsData>> {
  const { token, clientIp } = await resolveServerContext(
    options?.token,
    options?.clientIp,
  );

  if (!token) {
    return { status: "unauthenticated" };
  }

  const upstream = await requestErpJson<{ data?: StudentPortalResultsData }>({
    method: "GET",
    path: "/api/v1/website/student/results",
    studentToken: token,
    clientIp,
    timeoutMs: 6000,
  });

  if (upstream.ok && upstream.data?.data) {
    return { status: "ok", data: upstream.data.data };
  }

  if (upstream.status === 401) {
    return { status: "unauthenticated" };
  }

  return { status: "unavailable", errorCode: upstream.errorCode };
}

/**
 * Load the authenticated student's fee invoices & consolidated payment receipts
 * via Laravel `GET /api/v1/website/student/fees`.
 */
export async function getAuthenticatedStudentFees(options?: {
  token?: string | null;
  clientIp?: string;
}): Promise<StudentPortalModuleResult<StudentPortalFeesData>> {
  const { token, clientIp } = await resolveServerContext(
    options?.token,
    options?.clientIp,
  );

  if (!token) {
    return { status: "unauthenticated" };
  }

  const upstream = await requestErpJson<{ data?: StudentPortalFeesData }>({
    method: "GET",
    path: "/api/v1/website/student/fees",
    studentToken: token,
    clientIp,
    timeoutMs: 6000,
  });

  if (upstream.ok && upstream.data?.data) {
    return { status: "ok", data: upstream.data.data };
  }

  if (upstream.status === 401) {
    return { status: "unauthenticated" };
  }

  return { status: "unavailable", errorCode: upstream.errorCode };
}
