"use client";

import { useState } from "react";
import { Building2, Calendar, Check, CheckCircle2, Download, FileText, Users } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { useSiteUI } from "@/context/SiteUIContext";
import { triggerResourceDownload } from "@/lib/api";

export function InfoModal() {
  const { infoModal, closeInfoModal, language } = useSiteUI();
  const [downloaded, setDownloaded] = useState(false);
  const isBn = language === "bn";

  if (!infoModal) return null;

  const handleClose = () => {
    setDownloaded(false);
    closeInfoModal();
  };

  const handleNoticeDownload = () => {
    if (!infoModal.noticeMeta) return;
    triggerResourceDownload({
      fileName: infoModal.noticeMeta.fileName ?? "macs-official-notice.txt",
      title: infoModal.title,
      categoryLabel: infoModal.noticeMeta.categoryLabel,
      date: infoModal.noticeMeta.date,
      downloadUrl: infoModal.noticeMeta.downloadUrl,
    });
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <Modal
      isOpen={Boolean(infoModal)}
      onClose={handleClose}
      title={infoModal.title}
      maxWidth="lg"
      footer={
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {isBn ? "বন্ধ করুন" : "Close"}
          </button>
        </div>
      }
    >
      <div className="p-5 sm:p-6 text-sm text-slate-700 leading-relaxed space-y-4">
        {infoModal.noticeMeta ? (
          <>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-brand-100 text-emerald-brand-800 font-bold">
                {infoModal.noticeMeta.categoryLabel}
              </span>
              {infoModal.noticeMeta.memoNo && (
                <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-english font-semibold">
                  {infoModal.noticeMeta.memoNo}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-brand-600" />
                <span>
                  {isBn ? "প্রকাশ:" : "Published:"} {infoModal.noticeMeta.date}
                </span>
              </span>
            </div>

            {(infoModal.noticeMeta.issuedBy ||
              infoModal.noticeMeta.targetAudience) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                {infoModal.noticeMeta.issuedBy && (
                  <div className="flex items-start gap-2">
                    <Building2 className="w-3.5 h-3.5 text-emerald-brand-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-500 block">
                        {isBn ? "প্রকাশক কর্তৃপক্ষ" : "Issued By"}
                      </span>
                      <span className="font-semibold text-slate-800">
                        {infoModal.noticeMeta.issuedBy}
                      </span>
                    </div>
                  </div>
                )}
                {infoModal.noticeMeta.targetAudience && (
                  <div className="flex items-start gap-2">
                    <Users className="w-3.5 h-3.5 text-amber-brand-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-500 block">
                        {isBn ? "সংশ্লিষ্ট ব্যক্তিবর্গ" : "Target Audience"}
                      </span>
                      <span className="font-semibold text-slate-800">
                        {infoModal.noticeMeta.targetAudience}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <p className="text-slate-700 leading-relaxed">
              {infoModal.noticeMeta.summary}
            </p>

            {infoModal.noticeMeta.details &&
              infoModal.noticeMeta.details.length > 0 && (
                <div className="rounded-xl bg-emerald-brand-50/50 border border-emerald-brand-100 p-3.5 space-y-2">
                  <p className="font-heading font-bold text-xs text-emerald-brand-900">
                    {isBn ? "গুরুত্বপূর্ণ নির্দেশনাবলী:" : "Key Instructions:"}
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {infoModal.noticeMeta.details.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-brand-700 shrink-0 mt-1" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-8 h-8 rounded-lg bg-emerald-brand-100 text-emerald-brand-800 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="font-semibold text-slate-700 block truncate">
                    {isBn
                      ? "সংযুক্ত অফিশিয়াল নোটিশ (পিডিএফ)"
                      : "Attached Official Notice (PDF)"}
                  </span>
                  {infoModal.noticeMeta.fileSize && (
                    <span className="font-english text-[11px] text-slate-500">
                      PDF • {infoModal.noticeMeta.fileSize}
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={handleNoticeDownload}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-bold transition-colors cursor-pointer shrink-0"
              >
                {downloaded ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-amber-brand-300" />
                    <span>{isBn ? "ডাউনলোড হয়েছে" : "Downloaded"}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>{isBn ? "ডাউনলোড করুন" : "Download"}</span>
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          <p>{infoModal.description}</p>
        )}
      </div>
    </Modal>
  );
}
