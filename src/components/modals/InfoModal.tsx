"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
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
      <div className="p-5 sm:p-6 text-sm text-slate-700 leading-relaxed space-y-3">
        {infoModal.noticeMeta ? (
          <>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-brand-100 text-emerald-brand-800 font-bold">
                {infoModal.noticeMeta.categoryLabel}
              </span>
              <span>
                {isBn ? "প্রকাশ:" : "Published:"} {infoModal.noticeMeta.date}
              </span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              {infoModal.noticeMeta.summary}
            </p>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs">
              <span className="font-medium text-slate-600">
                {isBn
                  ? "সংযুক্ত অফিশিয়াল নোটিশ (পিডিএফ)"
                  : "Attached Official Notice (PDF)"}
              </span>
              <button
                type="button"
                onClick={handleNoticeDownload}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-bold transition-colors cursor-pointer"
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
