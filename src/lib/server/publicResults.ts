import { fetchErpJson } from "./erpClient";
import type {
  PublicResultBranch,
  PublicResultClassOption,
  PublicResultExamOption,
  PublicResultFiltersData,
  PublicResultMode,
  PublicResultSectionOption,
  PublicResultSessionOption,
} from "@/types/publicResults";

if (typeof window !== "undefined") {
  throw new Error(
    "publicResults is server-only and must never be imported in client bundles.",
  );
}

interface RawSection {
  id?: unknown;
  name?: unknown;
}

interface RawClass {
  id?: unknown;
  name?: unknown;
  resultMode?: unknown;
  sections?: unknown;
}

interface RawExam {
  id?: unknown;
  name?: unknown;
  resultMode?: unknown;
  startDate?: unknown;
  publishedAt?: unknown;
  classes?: unknown;
}

interface RawSession {
  id?: unknown;
  name?: unknown;
  exams?: unknown;
}

interface RawBranch {
  id?: unknown;
  name?: unknown;
  sessions?: unknown;
}

interface RawPublicResultFiltersEnvelope {
  data?: {
    defaultBranchId?: unknown;
    branches?: unknown;
    sessions?: unknown;
    defaultSessionId?: unknown;
    defaultExamId?: unknown;
  };
}

const EMPTY_FILTERS: PublicResultFiltersData = {
  defaultBranchId: null,
  branches: [],
  sessions: [],
  defaultSessionId: null,
  defaultExamId: null,
};

function toPositiveInt(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1) {
    return null;
  }
  return value;
}

function toTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeResultMode(value: unknown): PublicResultMode {
  return value === "combined" ? "combined" : "single";
}

function sanitizeSections(raw: unknown): PublicResultSectionOption[] {
  if (!Array.isArray(raw)) return [];
  const items: PublicResultSectionOption[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const obj = entry as RawSection;
    const id = toPositiveInt(obj.id);
    const name = toTrimmedString(obj.name);
    if (id !== null && name !== "") {
      items.push({ id, name });
    }
  }

  return items;
}

function sanitizeClasses(
  raw: unknown,
  fallbackMode: PublicResultMode,
): PublicResultClassOption[] {
  if (!Array.isArray(raw)) return [];
  const items: PublicResultClassOption[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const obj = entry as RawClass;
    const id = toPositiveInt(obj.id);
    const name = toTrimmedString(obj.name);
    if (id !== null && name !== "") {
      const classMode =
        obj.resultMode === "combined" || obj.resultMode === "single"
          ? obj.resultMode
          : fallbackMode;
      items.push({
        id,
        name,
        resultMode: classMode,
        sections: sanitizeSections(obj.sections),
      });
    }
  }

  return items;
}

function sanitizeExams(raw: unknown): PublicResultExamOption[] {
  if (!Array.isArray(raw)) return [];
  const items: PublicResultExamOption[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const obj = entry as RawExam;
    const id = toPositiveInt(obj.id);
    const name = toTrimmedString(obj.name);
    const examMode = normalizeResultMode(obj.resultMode);
    const classes = sanitizeClasses(obj.classes, examMode);

    if (id !== null && name !== "" && classes.length > 0) {
      items.push({
        id,
        name,
        resultMode: examMode,
        startDate:
          typeof obj.startDate === "string" && obj.startDate.trim() !== ""
            ? obj.startDate.trim()
            : null,
        publishedAt:
          typeof obj.publishedAt === "string" && obj.publishedAt.trim() !== ""
            ? obj.publishedAt.trim()
            : null,
        classes,
      });
    }
  }

  return items;
}

function sanitizeSessions(raw: unknown): PublicResultSessionOption[] {
  if (!Array.isArray(raw)) return [];
  const sessions: PublicResultSessionOption[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const obj = entry as RawSession;
    const id = toPositiveInt(obj.id);
    const name = toTrimmedString(obj.name);
    const exams = sanitizeExams(obj.exams);
    if (id !== null && name !== "" && exams.length > 0) {
      sessions.push({ id, name, exams });
    }
  }

  return sessions;
}

function sanitizeBranches(raw: unknown): PublicResultBranch[] {
  if (!Array.isArray(raw)) return [];
  const branches: PublicResultBranch[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const obj = entry as RawBranch;
    const id = toPositiveInt(obj.id);
    const name = toTrimmedString(obj.name);
    if (id !== null && name !== "") {
      // Preserve ALL active branches — including unpublished branches with `sessions: []` (Option 2A)
      branches.push({
        id,
        name,
        sessions: sanitizeSessions(obj.sessions),
      });
    }
  }

  return branches;
}

/**
 * Fetch published-only cascading filters for the homepage Dynamic Result Search.
 * Cached via Next.js ISR (`tags: ["results-filters"]`, `revalidate: 300`) so `/`
 * remains 100% static ISR and updates instantly when ERP publishes/unpublishes a class.
 */
export async function getPublicResultFilters(): Promise<PublicResultFiltersData> {
  const payload = await fetchErpJson<RawPublicResultFiltersEnvelope>(
    "/api/v1/website/results/filters",
    {
      tags: ["results-filters"],
      revalidate: 300,
    },
  );

  if (!payload?.data) {
    return EMPTY_FILTERS;
  }

  const branches = sanitizeBranches(payload.data.branches);

  if (branches.length > 0) {
    const rawDefaultBranchId = toPositiveInt(payload.data.defaultBranchId);
    const resolvedBranch =
      branches.find((b) => b.id === rawDefaultBranchId) ??
      branches.find((b) => b.sessions.length > 0) ??
      branches[0];

    const sessions = resolvedBranch.sessions;
    const rawDefaultSessionId = toPositiveInt(payload.data.defaultSessionId);
    const resolvedSession =
      sessions.find((s) => s.id === rawDefaultSessionId) ??
      sessions[0] ??
      null;

    const rawDefaultExamId = toPositiveInt(payload.data.defaultExamId);
    const resolvedExam = resolvedSession
      ? (resolvedSession.exams.find((e) => e.id === rawDefaultExamId) ??
        resolvedSession.exams[0] ??
        null)
      : null;

    return {
      defaultBranchId: resolvedBranch.id,
      branches,
      sessions,
      defaultSessionId: resolvedSession?.id ?? null,
      defaultExamId: resolvedExam?.id ?? null,
    };
  }

  // Safe backwards-compatible fallback if legacy backend payload omits `branches[]`
  const legacySessions = sanitizeSessions(payload.data.sessions);
  if (legacySessions.length === 0) {
    return EMPTY_FILTERS;
  }

  const rawDefaultSessionId = toPositiveInt(payload.data.defaultSessionId);
  const resolvedSession =
    legacySessions.find((s) => s.id === rawDefaultSessionId) ??
    legacySessions[0];

  const rawDefaultExamId = toPositiveInt(payload.data.defaultExamId);
  const resolvedExam =
    resolvedSession.exams.find((e) => e.id === rawDefaultExamId) ??
    resolvedSession.exams[0];

  return {
    defaultBranchId: null,
    branches: [],
    sessions: legacySessions,
    defaultSessionId: resolvedSession.id,
    defaultExamId: resolvedExam?.id ?? null,
  };
}
