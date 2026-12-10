"use client";

import { FileSpreadsheet, Printer } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ResponsiveTable, type TableColumn } from "@/components/ui/ResponsiveTable";
import { useSiteUI } from "@/context/SiteUIContext";
import { RESULT_CATEGORY_ITEMS, SITE_INFO, tText } from "@/data/siteData";
import type { SubjectMark } from "@/types";

export function ResultMarksheetModal() {
  const { marksheetData, closeMarksheetModal, language } = useSiteUI();
  const isBn = language === "bn";

  if (!marksheetData) return null;

  const { categoryKey, className, year, student } = marksheetData;
  const categoryObj = RESULT_CATEGORY_ITEMS.find((c) => c.key === categoryKey);
  const categoryLabel = categoryObj ? tText(categoryObj.label, language) : "";

  const subjectColumns: TableColumn<SubjectMark>[] = [
    {
      key: "code",
      header: isBn ? "কোড" : "Code",
      cellClassName: "font-english text-slate-500",
      render: (row) => row.code,
    },
    {
      key: "name",
      header: isBn ? "বিষয়ের নাম" : "Subject Name",
      cellClassName: "font-medium text-slate-800",
      render: (row) => tText(row.name, language),
    },
    {
      key: "marks",
      header: isBn ? "নম্বর" : "Marks",
      align: "center",
      cellClassName: "font-english font-semibold",
      render: (row) => row.marks,
    },
    {
      key: "grade",
      header: isBn ? "গ্রেড" : "Grade",
      align: "center",
      cellClassName: "font-english font-bold text-emerald-brand-700",
      render: (row) => row.grade,
    },
    {
      key: "gp",
      header: isBn ? "পয়েন্ট" : "GPA",
      align: "right",
      cellClassName: "font-english",
      render: (row) => row.gp,
    },
  ];

  return (
    <Modal
      isOpen={Boolean(marksheetData)}
      onClose={closeMarksheetModal}
      title={
        isBn
          ? "একাডেমিক মার্কশিট ও ফলাফল বিবরণী"
          : "Academic Marksheet & Result Transcript"
      }
      icon={<FileSpreadsheet className="w-5 h-5 text-amber-brand-400" />}
      maxWidth="2xl"
      printable
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            {tText(SITE_INFO.name, language)}
          </span>
          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-600 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{isBn ? "মার্কশিট প্রিন্ট / পিডিএফ" : "Print / PDF"}</span>
            </button>
            <button
              type="button"
              onClick={closeMarksheetModal}
              className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-sm transition-colors cursor-pointer"
            >
              {isBn ? "বন্ধ করুন" : "Close"}
            </button>
          </div>
        </div>
      }
    >
      <div className="p-4 sm:p-6 print:p-0 max-h-[72vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] print:max-h-none print:overflow-visible [-webkit-print-color-adjust:exact] [print-color-adjust:exact]">
        <div className="border-2 border-emerald-brand-800 rounded-2xl p-4 sm:p-5 print:border-0 print:rounded-none print:p-0 space-y-4 bg-white">
          <div className="text-center border-b border-slate-200 pb-3">
            <h4 className="font-english font-extrabold text-lg sm:text-xl text-emerald-brand-900">
              MACS SCHOOL &amp; COLLEGE
            </h4>
            <p className="font-english text-xs text-slate-600">
              {SITE_INFO.location.en} | Institute Code: {SITE_INFO.instituteCode}
            </p>
            <span className="inline-block mt-2 px-3 py-1 rounded-full bg-emerald-brand-100 text-emerald-brand-900 text-xs font-bold">
              {categoryLabel} ({className}) — {year}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl text-xs">
            <div>
              <span className="text-slate-500 block">
                {isBn ? "শিক্ষার্থীর নাম" : "Student Name"}
              </span>
              <strong className="text-slate-900 text-sm">
                {tText(student.name, language)}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">
                {isBn ? "রোল নম্বর" : "Roll No"}
              </span>
              <strong className="font-english text-slate-900 text-sm">
                {student.roll}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">
                {isBn ? "প্রাপ্ত জিপিএ" : "Obtained GPA"}
              </span>
              <strong className="font-english text-emerald-brand-700 text-base">
                {student.gpa} ({student.grade})
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">
                {isBn ? "ফলাফল" : "Status"}
              </span>
              <strong className="text-emerald-brand-700 text-sm">
                {tText(student.status, language)}
              </strong>
            </div>
          </div>

          <ResponsiveTable
            columns={subjectColumns}
            data={student.subjects}
            keyExtractor={(row) => row.code}
            desktopBreakpoint="sm"
            headerVariant="emerald"
            tableClassName="text-xs sm:text-sm"
            forcePrintTable
          />
        </div>
      </div>
    </Modal>
  );
}
