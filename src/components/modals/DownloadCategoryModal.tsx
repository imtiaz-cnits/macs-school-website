"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Download,
  DownloadCloud,
  FileText,
  PlayCircle,
  Search,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { useSiteUI } from "@/context/SiteUIContext";
import { tText } from "@/data/siteData";
import { triggerResourceDownload } from "@/lib/api";
import type { DownloadSubItem } from "@/types";

export function DownloadCategoryModal() {
  const { activeDownloadCategory, closeDownloadCategoryModal, language } =
    useSiteUI();
  const [query, setQuery] = useState("");
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const isBn = language === "bn";

  const filteredItems = useMemo(() => {
    if (!activeDownloadCategory) return [];
    const normalized = query.trim().toLowerCase();
    if (!normalized) return activeDownloadCategory.items;

    return activeDownloadCategory.items.filter((item) => {
      const title = tText(item.title, language).toLowerCase();
      const cls = tText(item.classOrGroup, language).toLowerCase();
      return title.includes(normalized) || cls.includes(normalized);
    });
  }, [activeDownloadCategory, language, query]);

  if (!activeDownloadCategory) return null;

  const handleClose = () => {
    setQuery("");
    setDownloadedId(null);
    closeDownloadCategoryModal();
  };

  const handleItemAction = (item: DownloadSubItem) => {
    triggerResourceDownload({
      fileName: item.fileName,
      title: tText(item.title, language),
      categoryLabel: tText(activeDownloadCategory.label, language),
      date: tText(item.publishedDate, language),
      downloadUrl: item.downloadUrl,
    });
    setDownloadedId(item.id);
    setTimeout(() => {
      setDownloadedId((curr) => (curr === item.id ? null : curr));
    }, 2400);
  };

  return (
    <Modal
      isOpen={Boolean(activeDownloadCategory)}
      onClose={handleClose}
      title={tText(activeDownloadCategory.label, language)}
      subtitle={tText(activeDownloadCategory.subtitle, language)}
      icon={<DownloadCloud className="w-5 h-5 text-amber-brand-400" />}
      maxWidth="2xl"
      footer={
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            {isBn
              ? `মোট ${activeDownloadCategory.items.length}টি আইটেম পাওয়া গেছে`
              : `${activeDownloadCategory.items.length} item(s) available`}
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            {isBn ? "বন্ধ করুন" : "Close"}
          </button>
        </div>
      }
    >
      <div className="p-5 sm:p-6 space-y-4">
        {activeDownloadCategory.items.length > 2 && (
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isBn ? "এই ক্যাটাগরিতে খুঁজুন..." : "Filter files in this category..."
              }
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-brand-600 focus:bg-white transition"
            />
          </div>
        )}

        <div className="space-y-2.5 max-h-[54vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {filteredItems.length === 0 ? (
            <div className="text-center py-8 text-sm text-slate-500 bg-slate-50 rounded-2xl">
              {isBn ? "কোনো আইটেম পাওয়া যায়নি।" : "No matching items found."}
            </div>
          ) : (
            filteredItems.map((item) => {
              const isDone = downloadedId === item.id;
              const isVideo = item.fileType === "VIDEO";

              return (
                <div
                  key={item.id}
                  className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-emerald-brand-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isVideo
                          ? "bg-amber-brand-100 text-amber-brand-700"
                          : "bg-emerald-brand-100 text-emerald-brand-800"
                      }`}
                    >
                      {isVideo ? (
                        <PlayCircle className="w-5 h-5" />
                      ) : (
                        <FileText className="w-5 h-5" />
                      )}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <h4 className="font-heading font-bold text-slate-900 text-sm leading-snug">
                        {tText(item.title, language)}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                        <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-emerald-brand-800 font-semibold">
                          {tText(item.classOrGroup, language)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{tText(item.publishedDate, language)}</span>
                        </span>
                        <span className="font-english font-semibold text-slate-600">
                          {tText(item.meta, language)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleItemAction(item)}
                    className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl font-heading font-bold text-xs transition-colors cursor-pointer ${
                      isDone
                        ? "bg-emerald-brand-100 text-emerald-brand-900"
                        : isVideo
                          ? "bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950"
                          : "bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white"
                    }`}
                  >
                    {isDone ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{isBn ? "সম্পন্ন" : "Ready"}</span>
                      </>
                    ) : isVideo ? (
                      <>
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>{isBn ? "ক্লাস দেখুন" : "Watch"}</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>{isBn ? "ডাউনলোড" : "Download"}</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </Modal>
  );
}
