"use client";

import { useRef } from "react";
import {
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Printer,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, tText } from "@/data/siteData";
import type {
  PublicResultMode,
  PublicResultPdfPreview,
} from "@/types/publicResults";

interface ResultMarksheetModalProps {
  preview: PublicResultPdfPreview | null;
  resultMode?: PublicResultMode;
  branchName?: string;
  onClose: () => void;
}

export function ResultMarksheetModal({
  preview,
  resultMode = "single",
  branchName,
  onClose,
}: ResultMarksheetModalProps) {
  const { language } = useSiteUI();
  const isBn = language === "bn";
  const iframeRef = useRef<HTMLIFrameElement>(null);

  if (!preview) return null;

  const effectiveMode: PublicResultMode =
    preview.resultMode ?? resultMode ?? "single";
  const isCombined = effectiveMode === "combined";
  const effectiveBranch = branchName ?? preview.branchName ?? undefined;

  const subtitleParts = [
    effectiveBranch,
    preview.examName,
    isCombined ? (isBn ? "সমন্বিত ৩ টার্ম" : "Combined 3-Terms") : null,
    preview.sectionName
      ? `${preview.className} (${preview.sectionName})`
      : preview.className,
    preview.identifier,
  ].filter(Boolean);

  const modalTitle = isCombined
    ? isBn
      ? "সমন্বিত বার্ষিক অগ্রগতি প্রতিবেদন (৩ টার্ম)"
      : "Academic Progress Report (Combined 3-Terms)"
    : isBn
      ? "একাডেমিক প্রগ্রেস রিপোর্ট (অফিশিয়াল পিডিএফ)"
      : "Academic Progress Report (Official PDF)";

  const safeFallbackName = isCombined
    ? `progress-report-combined-3terms-${preview.identifier.replace(/[^A-Za-z0-9_-]/g, "_")}.pdf`
    : preview.filename;
  const downloadFilename = preview.filename || safeFallbackName;

  const handleOpenNewTab = () => {
    window.open(preview.blobUrl, "_blank", "noopener,noreferrer");
  };

  const handlePrint = () => {
    try {
      const frameWindow = iframeRef.current?.contentWindow;
      if (frameWindow) {
        frameWindow.focus();
        frameWindow.print();
        return;
      }
    } catch {
      // Fallback to new tab when browser blocks cross-plugin iframe printing
    }
    handleOpenNewTab();
  };

  return (
    <Modal
      isOpen={Boolean(preview)}
      onClose={onClose}
      title={modalTitle}
      subtitle={subtitleParts.join(" · ")}
      icon={<FileText className="w-5 h-5 text-amber-brand-400" />}
      maxWidth="5xl"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-xs text-slate-500 hidden sm:inline">
            {tText(SITE_INFO.name, language)}
          </span>
          <div className="flex flex-wrap items-center gap-2 ml-auto w-full sm:w-auto justify-end">
            <a
              href={preview.blobUrl}
              download={downloadFilename}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{isBn ? "PDF ডাউনলোড করুন" : "Download PDF"}</span>
            </a>
            <button
              type="button"
              onClick={handleOpenNewTab}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <ExternalLink className="w-4 h-4 text-emerald-brand-700" />
              <span>{isBn ? "নতুন ট্যাবে খুলুন" : "Open in New Tab"}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-600 text-slate-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{isBn ? "প্রিন্ট করুন" : "Print"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              {isBn ? "বন্ধ করুন" : "Close"}
            </button>
          </div>
        </div>
      }
    >
      <div className="p-3 sm:p-4 bg-slate-50/70 space-y-2.5">
        {isCombined && (
          <div className="hidden sm:flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200/80 text-indigo-900 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold tracking-wide shrink-0">
                {isBn ? "সমন্বিত ৩ টার্ম" : "Combined 3-Terms"}
              </span>
              <span className="truncate font-medium">
                {isBn
                  ? "১ম, ২য় ও বার্ষিক পরীক্ষার সমন্বিত অফিশিয়াল অগ্রগতি প্রতিবেদন (A4 ল্যান্ডস্কেপ)"
                  : "Consolidated 1st, 2nd & Annual Term official progress report (A4 Landscape)"}
              </span>
            </div>
            {effectiveBranch && (
              <span className="font-semibold text-indigo-800 shrink-0">
                {effectiveBranch}
              </span>
            )}
          </div>
        )}

        {/* Desktop Embedded Same-Origin Blob PDF Preview */}
        <div className="hidden sm:block">
          <iframe
            ref={iframeRef}
            src={preview.blobUrl}
            title={
              isCombined
                ? isBn
                  ? "সমন্বিত বার্ষিক অগ্রগতি প্রতিবেদন পিডিএফ"
                  : "Combined 3-Terms Academic Progress Report PDF"
                : isBn
                  ? "অফিশিয়াল একাডেমিক প্রগ্রেস রিপোর্ট পিডিএফ"
                  : "Official Academic Progress Report PDF"
            }
            className="w-full h-[74vh] rounded-xl border border-slate-200 bg-slate-100"
          />
        </div>

        {/* Mobile Friendly Official PDF Ready Card (avoids mobile blank iframe issues) */}
        <div className="sm:hidden bg-white rounded-2xl border border-emerald-brand-200/80 p-5 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-brand-50 border border-emerald-brand-200 flex items-center justify-center text-emerald-brand-700">
            <FileCheck2 className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            {isCombined && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-bold">
                {isBn ? "সমন্বিত ৩ টার্ম" : "Combined 3-Terms"}
              </span>
            )}
            <h4 className="font-heading text-base font-bold text-slate-900">
              {isCombined
                ? isBn
                  ? "সমন্বিত বার্ষিক অগ্রগতি প্রতিবেদন প্রস্তুত"
                  : "Combined 3-Terms Report Ready"
                : isBn
                  ? "অফিশিয়াল প্রগ্রেস রিপোর্ট প্রস্তুত"
                  : "Official Progress Report Ready"}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isCombined
                ? isBn
                  ? "১ম, ২য় ও বার্ষিক পরীক্ষার সমন্বিত অফিশিয়াল A4 ল্যান্ডস্কেপ প্রগ্রেস রিপোর্ট PDF তৈরি হয়েছে। নিচের বাটন থেকে ডাউনলোড বা সম্পূর্ণ স্ক্রিনে খুলুন।"
                  : "Your official consolidated 1st, 2nd & Annual Term A4 Landscape Progress Report PDF is ready. Download or open it full-screen below."
                : isBn
                  ? "আপনার অফিশিয়াল A4 একাডেমিক প্রগ্রেস রিপোর্ট PDF তৈরি হয়েছে। নিচের বাটন থেকে সরাসরি ডাউনলোড বা সম্পূর্ণ স্ক্রিনে খুলুন।"
                  : "Your official A4 Academic Progress Report PDF is ready. Download or open it full-screen using the buttons below."}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-left text-xs space-y-1">
            {effectiveBranch && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">
                  {isBn ? "শাখা:" : "Branch:"}
                </span>
                <span className="font-semibold text-slate-800 truncate">
                  {effectiveBranch}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">{isBn ? "পরীক্ষা:" : "Exam:"}</span>
              <span className="font-english font-bold text-slate-800 truncate">
                {preview.examName}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">
                {isBn ? "শ্রেণি:" : "Class:"}
              </span>
              <span className="font-semibold text-slate-800 truncate">
                {preview.sectionName
                  ? `${preview.className} (${preview.sectionName})`
                  : preview.className}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">
                {isBn ? "রোল / আইডি:" : "Roll / ID:"}
              </span>
              <span className="font-english font-bold text-emerald-brand-800">
                {preview.identifier}
              </span>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <a
              href={preview.blobUrl}
              download={downloadFilename}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{isBn ? "PDF ডাউনলোড করুন" : "Download Official PDF"}</span>
            </a>
            <button
              type="button"
              onClick={handleOpenNewTab}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{isBn ? "অফিশিয়াল PDF খুলুন" : "Open Official PDF"}</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
