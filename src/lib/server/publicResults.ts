import { fetchErpJson } from "./erpClient";
import type {
  PublicResultClassOption,
  PublicResultExamOption,
  PublicResultFiltersData,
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
  sections?: unknown;
}

interface RawExam {
  id?: unknown;
  name?: unknown;
  startDate?: unknown;
  publishedAt?: unknown;
  classes?: unknown;
}

interface RawSession {
  id?: unknown;
  name?: unknown;
  exams?: unknown;
}

interface RawPublicResultFiltersEnvelope {
  data?: {
    sessions?: unknown;
    defaultSessionId?: unknown;
    defaultExamId?: unknown;
  };
}

const EMPTY_FILTERS: PublicResultFiltersData = {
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

function sanitizeClasses(raw: unknown): PublicResultClassOption[] {
  if (!Array.isArray(raw)) return [];
  const items: PublicResultClassOption[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const obj = entry as RawClass;
    const id = toPositiveInt(obj.id);
    const name = toTrimmedString(obj.name);
    if (id !== null && name !== "") {
      items.push({
        id,
        name,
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
    const classes = sanitizeClasses(obj.classes);

    if (id !== null && name !== "" && classes.length > 0) {
      items.push({
        id,
        name,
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

  const rawSessions = payload?.data?.sessions;
  if (!Array.isArray(rawSessions) || rawSessions.length === 0) {
    return EMPTY_FILTERS;
  }

  const sessions: PublicResultSessionOption[] = [];
  for (const entry of rawSessions) {
    if (!entry || typeof entry !== "object") continue;
    const obj = entry as RawSession;
    const id = toPositiveInt(obj.id);
    const name = toTrimmedString(obj.name);
    const exams = sanitizeExams(obj.exams);
    if (id !== null && name !== "" && exams.length > 0) {
      sessions.push({ id, name, exams });
    }
  }

  if (sessions.length === 0) {
    return EMPTY_FILTERS;
  }

  const rawDefaultSessionId = toPositiveInt(payload?.data?.defaultSessionId);
  const resolvedSession =
    sessions.find((s) => s.id === rawDefaultSessionId) ?? sessions[0];

  const rawDefaultExamId = toPositiveInt(payload?.data?.defaultExamId);
  const resolvedExam =
    resolvedSession.exams.find((e) => e.id === rawDefaultExamId) ??
    resolvedSession.exams[0];

  return {
    sessions,
    defaultSessionId: resolvedSession.id,
    defaultExamId: resolvedExam?.id ?? null,
  };
}
