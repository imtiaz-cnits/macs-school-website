"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Calendar, FileText, Loader2, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { ResultMarksheetModal } from "@/components/modals/ResultMarksheetModal";
import { ResultSearchSceneBg } from "./ResultSearchSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import { UI_LABELS, tText } from "@/data/siteData";
import type {
  PublicResultFiltersData,
  PublicResultMode,
  PublicResultPdfPreview,
} from "@/types/publicResults";

const EMPTY_FILTERS: PublicResultFiltersData = {
  defaultBranchId: null,
  branches: [],
  sessions: [],
  defaultSessionId: null,
  defaultExamId: null,
};

const BRANCH_LABEL_BN: Record<string, string> = {
  "jalalpur branch": "জালালপুর শাখা",
  "ekdanto branch": "একদন্ত শাখা",
};

const CLASS_LABEL_BN: Record<string, string> = {
  play: "প্লে",
  nursery: "নার্সারি",
  kg: "কেজি",
  one: "প্রথম শ্রেণি (১ম)",
  two: "দ্বিতীয় শ্রেণি (২য়)",
  three: "তৃতীয় শ্রেণি (৩য়)",
  four: "চতুর্থ শ্রেণি (৪র্থ)",
  five: "পঞ্চম শ্রেণি (৫ম)",
  six: "ষষ্ঠ শ্রেণি (৬ষ্ঠ)",
  seven: "সপ্তম শ্রেণি (৭ম)",
  eight: "অষ্টম শ্রেণি (৮ম)",
  nine: "নবম শ্রেণি (৯ম)",
  ten: "দশম শ্রেণি (১০ম)",
  eleven: "একাদশ শ্রেণি",
  twelve: "দ্বাদশ শ্রেণি",
};

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBanglaNumber(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

function formatBranchLabel(name: string, isBn: boolean): string {
  const key = name.trim().toLowerCase();
  if (isBn && BRANCH_LABEL_BN[key]) {
    return BRANCH_LABEL_BN[key];
  }
  return name;
}

function formatClassLabel(name: string, isBn: boolean): string {
  const key = name.trim().toLowerCase();
  if (isBn && CLASS_LABEL_BN[key]) {
    return CLASS_LABEL_BN[key];
  }
  return name;
}

function extractFilenameFromHeader(
  contentDisposition: string | null,
  fallback: string,
): string {
  if (!contentDisposition) return fallback;
  const match =
    /filename\s*=\s*"([^"]+)"/i.exec(contentDisposition) ??
    /filename\s*=\s*([^;\s]+)/i.exec(contentDisposition);
  const candidate = (match?.[1] ?? "").trim();
  if (candidate !== "" && /^[A-Za-z0-9._-]+\.pdf$/i.test(candidate)) {
    return candidate;
  }
  return fallback;
}

interface ResultSearchSectionProps {
  resultFilters?: PublicResultFiltersData;
}

export function ResultSearchSection({
  resultFilters = EMPTY_FILTERS,
}: ResultSearchSectionProps) {
  const { language, registerNavSection } = useSiteUI();
  const isBn = language === "bn";

  const branches = resultFilters.branches;
  const hasBranches = branches.length > 0;

  const initialBranch = hasBranches
    ? (branches.find((b) => b.id === resultFilters.defaultBranchId) ??
        branches.find((b) => b.sessions.length > 0) ??
        branches[0] ??
        null)
    : null;

  const initialSessions = initialBranch ? initialBranch.sessions : resultFilters.sessions;
  const hasAnyGlobalData = hasBranches || resultFilters.sessions.length > 0;

  const initialSession =
    initialSessions.find((s) => s.id === resultFilters.defaultSessionId) ??
    initialSessions[0] ??
    null;
  const initialExam =
    initialSession?.exams.find((e) => e.id === resultFilters.defaultExamId) ??
    initialSession?.exams[0] ??
    null;
  const initialClass = initialExam?.classes[0] ?? null;

  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    initialBranch ? String(initialBranch.id) : "",
  );
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    initialSession ? String(initialSession.id) : "",
  );
  const [selectedExamId, setSelectedExamId] = useState<string>(
    initialExam ? String(initialExam.id) : "",
  );
  const [selectedClassId, setSelectedClassId] = useState<string>(
    initialClass ? String(initialClass.id) : "",
  );
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    initialClass && initialClass.sections.length === 1
      ? String(initialClass.sections[0].id)
      : "",
  );
  const [identifier, setIdentifier] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pdfPreview, setPdfPreview] = useState<PublicResultPdfPreview | null>(
    null,
  );

  const activeBlobUrlRef = useRef<string | null>(null);

  const revokeActiveBlob = useCallback(() => {
    if (activeBlobUrlRef.current) {
      URL.revokeObjectURL(activeBlobUrlRef.current);
      activeBlobUrlRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      revokeActiveBlob();
    };
  }, [revokeActiveBlob]);

  const handleClosePreview = useCallback(() => {
    revokeActiveBlob();
    setPdfPreview(null);
  }, [revokeActiveBlob]);

  // Resolve active cascading selections cleanly
  const activeBranch = useMemo(() => {
    if (!hasBranches) return null;
    return (
      branches.find((b) => String(b.id) === selectedBranchId) ??
      branches.find((b) => b.id === resultFilters.defaultBranchId) ??
      branches[0] ??
      null
    );
  }, [hasBranches, branches, selectedBranchId, resultFilters.defaultBranchId]);

  const sessions = useMemo(
    () => (activeBranch ? activeBranch.sessions : resultFilters.sessions),
    [activeBranch, resultFilters.sessions],
  );
  const hasPublishedResultsForBranch = sessions.length > 0;

  const activeSession = useMemo(
    () =>
      sessions.find((s) => String(s.id) === selectedSessionId) ??
      sessions[0] ??
      null,
    [sessions, selectedSessionId],
  );

  const activeExam = useMemo(() => {
    const exams = activeSession?.exams ?? [];
    return exams.find((e) => String(e.id) === selectedExamId) ?? exams[0] ?? null;
  }, [activeSession, selectedExamId]);

  const activeClass = useMemo(() => {
    const classes = activeExam?.classes ?? [];
    return (
      classes.find((c) => String(c.id) === selectedClassId) ?? classes[0] ?? null
    );
  }, [activeExam, selectedClassId]);

  const availableSections = useMemo(
    () => activeClass?.sections ?? [],
    [activeClass],
  );
  const requiresSectionDropdown = availableSections.length > 1;

  const effectiveSectionId = useMemo(() => {
    if (availableSections.length === 1) {
      return String(availableSections[0].id);
    }
    if (
      availableSections.some((sec) => String(sec.id) === selectedSectionId)
    ) {
      return selectedSectionId;
    }
    return "";
  }, [availableSections, selectedSectionId]);

  const branchOptions = useMemo(
    () =>
      branches.map((b) => ({
        value: String(b.id),
        label: formatBranchLabel(b.name, isBn),
      })),
    [branches, isBn],
  );

  const sessionOptions = useMemo(
    () =>
      sessions.map((s) => ({
        value: String(s.id),
        label: isBn
          ? `শিক্ষাবর্ষ ${toBanglaNumber(s.name)}`
          : `Session ${s.name}`,
      })),
    [sessions, isBn],
  );

  const classOptions = useMemo(
    () =>
      (activeExam?.classes ?? []).map((cls) => ({
        value: String(cls.id),
        label: formatClassLabel(cls.name, isBn),
      })),
    [activeExam, isBn],
  );

  const sectionOptions = useMemo(
    () =>
      availableSections.map((sec) => ({
        value: String(sec.id),
        label: sec.name,
      })),
    [availableSections],
  );

  const handleBranchChange = (nextBranchVal: string) => {
    setSelectedBranchId(nextBranchVal);
    setErrorMessage(null);
    const nextBranch = branches.find((b) => String(b.id) === nextBranchVal);
    const nextSession = nextBranch?.sessions[0] ?? null;
    const nextExam = nextSession?.exams[0] ?? null;
    const nextClass = nextExam?.classes[0] ?? null;
    setSelectedSessionId(nextSession ? String(nextSession.id) : "");
    setSelectedExamId(nextExam ? String(nextExam.id) : "");
    setSelectedClassId(nextClass ? String(nextClass.id) : "");
    setSelectedSectionId(
      nextClass && nextClass.sections.length === 1
        ? String(nextClass.sections[0].id)
        : "",
    );
  };

  const handleSessionChange = (nextSessionVal: string) => {
    setSelectedSessionId(nextSessionVal);
    setErrorMessage(null);
    const nextSession = sessions.find((s) => String(s.id) === nextSessionVal);
    const nextExam = nextSession?.exams[0] ?? null;
    const nextClass = nextExam?.classes[0] ?? null;
    setSelectedExamId(nextExam ? String(nextExam.id) : "");
    setSelectedClassId(nextClass ? String(nextClass.id) : "");
    setSelectedSectionId(
      nextClass && nextClass.sections.length === 1
        ? String(nextClass.sections[0].id)
        : "",
    );
  };

  const handleExamSelect = (examId: number) => {
    const nextExamVal = String(examId);
    setSelectedExamId(nextExamVal);
    setErrorMessage(null);

    const nextExam = activeSession?.exams.find((e) => e.id === examId) ?? null;
    const preservedClass = nextExam?.classes.find(
      (c) => String(c.id) === selectedClassId,
    );
    const nextClass = preservedClass ?? nextExam?.classes[0] ?? null;
    setSelectedClassId(nextClass ? String(nextClass.id) : "");
    setSelectedSectionId(
      nextClass && nextClass.sections.length === 1
        ? String(nextClass.sections[0].id)
        : "",
    );
  };

  const handleClassChange = (nextClassVal: string) => {
    setSelectedClassId(nextClassVal);
    setErrorMessage(null);
    const nextClass = activeExam?.classes.find(
      (c) => String(c.id) === nextClassVal,
    );
    setSelectedSectionId(
      nextClass && nextClass.sections.length === 1
        ? String(nextClass.sections[0].id)
        : "",
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeSession || !activeExam || !activeClass || isLoading) return;

    if (hasBranches && !activeBranch) {
      setErrorMessage(
        isBn
          ? "সঠিক ফলাফল দেখতে অনুগ্রহ করে শাখা নির্বাচন করুন।"
          : "Please select a branch to view this result.",
      );
      return;
    }

    const trimmedInput = identifier.trim();
    if (!trimmedInput) {
      setErrorMessage(
        isBn
          ? "অনুগ্রহ করে রোল নম্বর অথবা শিক্ষার্থী আইডি লিখুন।"
          : "Please enter a Roll Number or Student ID.",
      );
      return;
    }

    // If multiple sections exist and user entered a numeric roll without selecting a section,
    // ask them to pick a section (alphanumeric Student IDs like 24120P00057 are globally unique).
    const isLikelyNumericRoll = /^[0-9০-৯]{1,8}$/.test(trimmedInput);
    if (requiresSectionDropdown && !effectiveSectionId && isLikelyNumericRoll) {
      setErrorMessage(
        isBn
          ? "এই শ্রেণিতে একাধিক শাখা রয়েছে। রোল নম্বর দিয়ে খুঁজতে শাখা নির্বাচন করুন অথবা শিক্ষার্থী আইডি দিন।"
          : "This class has multiple sections. Please select a Section to search by Roll Number, or enter your Student ID.",
      );
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/results/report", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/pdf, application/json",
        },
        body: JSON.stringify({
          ...(activeBranch ? { branchId: activeBranch.id } : {}),
          sessionYearId: activeSession.id,
          examId: activeExam.id,
          classId: activeClass.id,
          sectionId: effectiveSectionId ? Number(effectiveSectionId) : null,
          identifier: trimmedInput,
          disposition: "inline",
          website_hp: honeypot,
        }),
      });

      if (!response.ok) {
        let code: string | null = null;
        let retryAfterSeconds: number | null = null;
        try {
          const errJson = (await response.json()) as {
            code?: unknown;
            retryAfterSeconds?: unknown;
          };
          code = typeof errJson?.code === "string" ? errJson.code : null;
          retryAfterSeconds =
            typeof errJson?.retryAfterSeconds === "number"
              ? errJson.retryAfterSeconds
              : null;
        } catch {
          // Ignore malformed error body
        }

        if (response.status === 404 || code === "RESULT_NOT_FOUND") {
          setErrorMessage(
            isBn
              ? "প্রদত্ত শাখা, শ্রেণি ও রোল/আইডির জন্য কোনো প্রকাশিত ফলাফল পাওয়া যায়নি। তথ্য যাচাই করে আবার চেষ্টা করুন।"
              : "No published result was found for the provided branch, class, and roll/student ID. Please verify and try again.",
          );
        } else if (response.status === 409 || code === "RESULT_AMBIGUOUS_ROLL") {
          setErrorMessage(
            isBn
              ? "একই রোল নম্বরে একাধিক শিক্ষার্থী পাওয়া গেছে। সঠিক ফলাফল দেখতে শাখা/সেকশন নির্বাচন করুন অথবা আপনার শিক্ষার্থী আইডি (যেমন: 24120P00057) দিন।"
              : "Multiple students share this roll number. Please select the Section or enter your unique Student ID (e.g. 24120P00057).",
          );
        } else if (code === "RESULT_BRANCH_REQUIRED") {
          setErrorMessage(
            isBn
              ? "সঠিক ফলাফল দেখতে অনুগ্রহ করে শাখা নির্বাচন করুন।"
              : "Please select a branch to view this result.",
          );
        } else if (
          response.status === 429 ||
          code === "PUBLIC_RESULT_RATE_LIMITED"
        ) {
          const waitSec = retryAfterSeconds ?? 60;
          setErrorMessage(
            isBn
              ? `অতিরিক্ত অনুরোধের কারণে সাময়িকভাবে সীমাবদ্ধ করা হয়েছে। অনুগ্রহ করে ${toBanglaNumber(waitSec)} সেকেন্ড পর আবার চেষ্টা করুন।`
              : `Too many requests. Please wait ${waitSec} seconds before trying again.`,
          );
        } else if (
          response.status === 422 ||
          code === "WEBSITE_API_VALIDATION_ERROR"
        ) {
          setErrorMessage(
            isBn
              ? "অনুগ্রহ করে সকল আবশ্যিক ঘর সঠিকভাবে পূরণ করুন।"
              : "Please fill in all required search fields accurately.",
          );
        } else {
          setErrorMessage(
            isBn
              ? "ফলাফল সার্ভার সাময়িকভাবে ব্যস্ত রয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।"
              : "Result service is temporarily unavailable. Please try again shortly.",
          );
        }
        return;
      }

      const contentType = (response.headers.get("content-type") ?? "")
        .split(";")[0]
        ?.trim()
        .toLowerCase();
      const blob = await response.blob();

      if (contentType !== "application/pdf" || blob.size === 0) {
        setErrorMessage(
          isBn
            ? "অফিশিয়াল PDF ফলাফল লোড করা যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।"
            : "Could not load the official PDF report. Please try again shortly.",
        );
        return;
      }

      const headerMode = (response.headers.get("x-result-mode") ?? "")
        .trim()
        .toLowerCase();
      const resolvedResultMode: PublicResultMode =
        headerMode === "combined" || headerMode === "single"
          ? headerMode
          : (activeClass.resultMode ?? activeExam.resultMode ?? "single");

      const pdfBlob =
        blob.type === "application/pdf"
          ? blob
          : new Blob([blob], { type: "application/pdf" });
      const nextBlobUrl = URL.createObjectURL(pdfBlob);

      revokeActiveBlob();
      activeBlobUrlRef.current = nextBlobUrl;

      const selectedSecObj = availableSections.find(
        (s) => String(s.id) === effectiveSectionId,
      );
      const safeIdForFile = trimmedInput.replace(/[^A-Za-z0-9_-]/g, "_");
      const fallbackFilename =
        resolvedResultMode === "combined"
          ? `progress-report-combined-3terms-${safeIdForFile}.pdf`
          : `MACS_Progress_Report_${safeIdForFile}.pdf`;

      const filename = extractFilenameFromHeader(
        response.headers.get("content-disposition"),
        fallbackFilename,
      );

      setPdfPreview({
        blobUrl: nextBlobUrl,
        filename,
        examName: activeExam.name,
        sessionName: activeSession.name,
        className: formatClassLabel(activeClass.name, isBn),
        sectionName: selectedSecObj?.name ?? null,
        identifier: trimmedInput,
        resultMode: resolvedResultMode,
        branchName: activeBranch ? formatBranchLabel(activeBranch.name, isBn) : null,
      });
    } catch {
      setErrorMessage(
        isBn
          ? "সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।"
          : "Unable to connect to the result service. Please check your connection and try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      ref={(el) => registerNavSection("result-search", "results", el)}
      id="result-search-section"
      className="relative overflow-hidden scroll-mt-[114px] sm:scroll-mt-[110px] py-[72px] sm:py-20 lg:py-20 border-y border-emerald-brand-200/70 bg-gradient-to-br from-amber-brand-50 via-emerald-brand-50/70 to-sky-50"
    >
      {/* Unique Animated Academic Achievement Background Scene */}
      <ResultSearchSceneBg />

      <Container className="relative z-10">
        <ScrollReveal variant="up">
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md text-slate-900 rounded-2xl sm:rounded-3xl border border-emerald-brand-200/80 shadow-2xl shadow-emerald-brand-900/10 p-4 sm:p-8 space-y-4 sm:space-y-6">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-slate-100 pb-3 sm:pb-4">
              <div>
                <span className="text-[11px] sm:text-xs font-bold text-emerald-brand-800 bg-emerald-brand-50 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
                  {tText(UI_LABELS.resultSearch.badge, language)}
                </span>
                <h2 className="font-heading text-xl sm:text-3xl font-bold text-slate-900 mt-1.5">
                  {tText(UI_LABELS.resultSearch.heading, language)}
                </h2>
              </div>

              {hasPublishedResultsForBranch && activeSession && (
                <div className="shrink-0">
                  {sessions.length > 1 ? (
                    <SearchableSelect
                      id="inline-res-session"
                      options={sessionOptions}
                      value={String(activeSession.id)}
                      onChange={handleSessionChange}
                      isEnglish={!isBn}
                      compact
                      disabled={isLoading}
                      className="w-40 sm:w-44"
                    />
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-brand-50 border border-amber-brand-200 text-emerald-brand-900 text-xs font-bold">
                      <Calendar className="w-3.5 h-3.5 text-amber-brand-600" />
                      <span className={!isBn ? "font-english" : ""}>
                        {isBn
                          ? `শিক্ষাবর্ষ ${toBanglaNumber(activeSession.name)}`
                          : `Session ${activeSession.name}`}
                      </span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {!hasAnyGlobalData ? (
              /* Calm Official Empty State (Zero Demo Fallback) */
              <div className="rounded-2xl border border-emerald-brand-200/80 bg-emerald-brand-50/50 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-brand-200 text-emerald-brand-700 flex items-center justify-center shrink-0 shadow-xs">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading text-sm sm:text-base font-bold text-emerald-brand-950">
                    {isBn
                      ? "এখনো কোনো পরীক্ষার ফলাফল অনলাইনে প্রকাশিত হয়নি"
                      : "No Exam Results Currently Published Online"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {isBn
                      ? "বর্তমানে কোনো পরীক্ষার ফলাফল অনলাইনে প্রকাশিত নেই। বিদ্যালয় কর্তৃপক্ষ ফলাফল প্রকাশ করলে এখান থেকে রোল নম্বর বা শিক্ষার্থী আইডি দিয়ে অফিশিয়াল মার্কশিট দেখা ও ডাউনলোড করা যাবে।"
                      : "No examination results are published online at this moment. Once the school publishes term results, you can view and download official Academic Progress Report PDFs here using a Roll Number or Student ID."}
                  </p>
                </div>
              </div>
            ) : !hasPublishedResultsForBranch ? (
              /* Branch has 0 published results: keep Select Branch visible & enabled to switch effortlessly */
              <div className="space-y-4">
                {hasBranches && (
                  <div className="max-w-xs">
                    <SearchableSelect
                      id="inline-res-branch"
                      label={tText(UI_LABELS.resultSearch.branchLabel, language)}
                      options={branchOptions}
                      value={activeBranch ? String(activeBranch.id) : ""}
                      onChange={handleBranchChange}
                      placeholder={tText(
                        UI_LABELS.resultSearch.branchPlaceholder,
                        language,
                      )}
                      isEnglish={!isBn}
                      disabled={isLoading}
                    />
                  </div>
                )}

                <div className="rounded-2xl border border-emerald-brand-200/80 bg-emerald-brand-50/50 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-brand-200 text-emerald-brand-700 flex items-center justify-center shrink-0 shadow-xs">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-sm sm:text-base font-bold text-emerald-brand-950">
                      {tText(UI_LABELS.resultSearch.branchEmptyState, language)}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isBn
                        ? "অন্য শাখার প্রকাশিত ফলাফল দেখতে উপরের ড্রপডাউন থেকে শাখা পরিবর্তন করুন।"
                        : "Switch to another branch from the dropdown above to view published examination results."}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Live Published Exam / Term Pills */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-600">
                    {isBn
                      ? "প্রকাশিত পরীক্ষা নির্বাচন করুন"
                      : "Select Published Examination"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(activeSession?.exams ?? []).map((exam) => {
                      const isActive = activeExam?.id === exam.id;
                      const isCombined = exam.resultMode === "combined";
                      return (
                        <button
                          key={exam.id}
                          type="button"
                          disabled={isLoading}
                          onClick={() => handleExamSelect(exam.id)}
                          className={`py-2 sm:py-2.5 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-english font-bold transition-all duration-200 inline-flex items-center gap-2 flex-wrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                            isActive
                              ? "bg-emerald-brand-800 text-white shadow-sm"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          <span>{exam.name}</span>
                          {isCombined && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold leading-tight ${
                                isBn ? "font-sans" : "font-english"
                              } ${
                                isActive
                                  ? "bg-amber-brand-400/25 text-amber-brand-100 border border-amber-brand-300/40"
                                  : "bg-indigo-50 text-indigo-700 border border-indigo-200/80"
                              }`}
                            >
                              {tText(
                                UI_LABELS.resultSearch.combinedBadge,
                                language,
                              )}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Search Form: Branch -> Class -> [Section] -> Roll / Student ID -> Submit */}
                <form
                  onSubmit={handleSubmit}
                  className={`grid grid-cols-1 sm:grid-cols-2 ${
                    hasBranches
                      ? requiresSectionDropdown
                        ? "lg:grid-cols-3"
                        : "lg:grid-cols-4"
                      : requiresSectionDropdown
                        ? "lg:grid-cols-4"
                        : "lg:grid-cols-3"
                  } gap-2.5 sm:gap-3.5 items-end`}
                >
                  {/* Branch Selector (placed strictly BEFORE Select Class) */}
                  {hasBranches && (
                    <SearchableSelect
                      id="inline-res-branch"
                      label={tText(UI_LABELS.resultSearch.branchLabel, language)}
                      options={branchOptions}
                      value={activeBranch ? String(activeBranch.id) : ""}
                      onChange={handleBranchChange}
                      placeholder={tText(
                        UI_LABELS.resultSearch.branchPlaceholder,
                        language,
                      )}
                      isEnglish={!isBn}
                      disabled={isLoading || branchOptions.length === 0}
                    />
                  )}

                  {/* Published Class Selector */}
                  <SearchableSelect
                    id="inline-res-class"
                    label={tText(UI_LABELS.resultSearch.classLabel, language)}
                    options={classOptions}
                    value={activeClass ? String(activeClass.id) : ""}
                    onChange={handleClassChange}
                    placeholder={
                      isBn ? "শ্রেণি নির্বাচন করুন..." : "Select class..."
                    }
                    searchPlaceholder={tText(
                      UI_LABELS.resultSearch.classSearchPlaceholder,
                      language,
                    )}
                    isEnglish={!isBn}
                    disabled={isLoading || classOptions.length === 0}
                  />

                  {/* Conditional Section Selector (only when class has > 1 sections, e.g. Class Eight) */}
                  {requiresSectionDropdown && (
                    <SearchableSelect
                      id="inline-res-section"
                      label={isBn ? "শাখা/সেকশন নির্বাচন করুন" : "Select Section"}
                      options={sectionOptions}
                      value={effectiveSectionId}
                      onChange={(val) => {
                        setSelectedSectionId(val);
                        setErrorMessage(null);
                      }}
                      placeholder={
                        isBn ? "সেকশন নির্বাচন করুন..." : "Select section..."
                      }
                      isEnglish
                      disabled={isLoading}
                    />
                  )}

                  {/* Roll Number OR Student ID Input */}
                  <div
                    className={
                      hasBranches && requiresSectionDropdown
                        ? "sm:col-span-2 lg:col-span-2"
                        : ""
                    }
                  >
                    <label
                      htmlFor="inline-res-identifier"
                      className="block text-xs font-bold text-slate-600 mb-1.5"
                    >
                      {tText(UI_LABELS.resultSearch.rollLabel, language)}
                    </label>
                    <input
                      id="inline-res-identifier"
                      type="text"
                      required
                      maxLength={32}
                      value={identifier}
                      disabled={isLoading}
                      onChange={(e) => {
                        setIdentifier(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder={tText(
                        UI_LABELS.resultSearch.rollPlaceholder,
                        language,
                      )}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-english font-bold text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-emerald-brand-700 focus:bg-white focus:ring-2 focus:ring-emerald-brand-500/20 disabled:opacity-60 transition"
                    />
                  </div>

                  {/* Hidden Anti-Bot Honeypot Field */}
                  <input
                    type="text"
                    name="website_hp"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    disabled={isLoading || !activeExam || !activeClass}
                    className="w-full py-2.5 px-5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 disabled:opacity-70 disabled:cursor-not-allowed text-slate-950 font-heading font-bold text-base shadow-md inline-flex items-center justify-center gap-2 hover:-translate-y-0.5 disabled:hover:translate-y-0 transition-all duration-200 cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>
                          {isBn ? "ফলাফল তৈরি হচ্ছে..." : "Generating PDF..."}
                        </span>
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" />
                        <span>
                          {tText(UI_LABELS.resultSearch.submitBtn, language)}
                        </span>
                      </>
                    )}
                  </button>
                </form>

                {/* Inline Bilingual Error Alert */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="font-medium leading-relaxed">
                      {errorMessage}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </ScrollReveal>
      </Container>

      {/* Official Academic Progress Report PDF Preview / Download Modal */}
      <ResultMarksheetModal
        preview={pdfPreview}
        resultMode={pdfPreview?.resultMode ?? "single"}
        branchName={pdfPreview?.branchName ?? undefined}
        onClose={handleClosePreview}
      />
    </section>
  );
}
