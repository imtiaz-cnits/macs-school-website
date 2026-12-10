"use client";

import { useMemo, useState } from "react";
import type { StaticImageData } from "next/image";
import { Briefcase, GraduationCap, Search, Users } from "lucide-react";
import principalPhoto from "@/assets/leadership/principal.jpg";
import presidentPhoto from "@/assets/leadership/president.jpg";
import ictPhoto from "@/assets/leadership/ict.jpg";
import { Container } from "@/components/ui/Container";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TabList, type TabOption } from "@/components/ui/TabList";
import { ResponsiveTable, type TableColumn } from "@/components/ui/ResponsiveTable";
import { LeadershipCardSceneBg } from "./LeadershipCardSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import {
  APPROVAL_CODE_CARDS,
  LEADERSHIP_PROFILES,
  PRESIDENTS_DATA,
  PRINCIPALS_DATA,
  STAFF_MEMBERS_DATA,
  UI_LABELS,
  tText,
} from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";
import type {
  MessageTabKey,
  PresidentRecord,
  PrincipalRecord,
  RecordTabKey,
  StaffMember,
} from "@/types";

type StaffFilter = "all" | "teacher" | "staff";

const LEADER_PHOTO_MAP: Record<MessageTabKey, StaticImageData> = {
  principal: principalPhoto,
  president: presidentPhoto,
  ict: ictPhoto,
};

export function InstitutionalRecordsSection() {
  const {
    language,
    activeMessageTab,
    setActiveMessageTab,
    activeRecordTab,
    setActiveRecordTab,
    registerNavSection,
  } = useSiteUI();

  const [staffFilter, setStaffFilter] = useState<StaffFilter>("all");
  const [staffSearch, setStaffSearch] = useState("");
  const isBn = language === "bn";

  const messageTabs: TabOption<MessageTabKey>[] = useMemo(
    () =>
      LEADERSHIP_PROFILES.map((item) => ({
        key: item.key,
        label: tText(item.tabLabel, language),
      })),
    [language],
  );

  const activeLeader = useMemo(
    () =>
      LEADERSHIP_PROFILES.find((item) => item.key === activeMessageTab) ??
      LEADERSHIP_PROFILES[0],
    [activeMessageTab],
  );

  const recordTabs: TabOption<RecordTabKey>[] = useMemo(
    () => [
      {
        key: "principals",
        label: tText(UI_LABELS.records.tabPrincipals, language),
      },
      {
        key: "presidents",
        label: tText(UI_LABELS.records.tabPresidents, language),
      },
      { key: "staff", label: tText(UI_LABELS.records.tabStaff, language) },
      { key: "codes", label: tText(UI_LABELS.records.tabCodes, language) },
    ],
    [language],
  );

  const teacherCount = useMemo(
    () => STAFF_MEMBERS_DATA.filter((m) => m.roleType === "teacher").length,
    [],
  );
  const staffCount = useMemo(
    () => STAFF_MEMBERS_DATA.filter((m) => m.roleType === "staff").length,
    [],
  );
  const totalCount = STAFF_MEMBERS_DATA.length;

  const filteredStaff = useMemo(() => {
    const q = staffSearch.trim().toLowerCase();
    return STAFF_MEMBERS_DATA.filter((member) => {
      const matchRole = staffFilter === "all" || member.roleType === staffFilter;
      if (!matchRole) return false;
      if (!q) return true;
      const haystack = [
        tText(member.name, language),
        tText(member.designation, language),
        tText(member.departmentOrClass, language),
        tText(member.subjectOrDuty, language),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [staffFilter, staffSearch, language]);

  const formatCount = (n: number) => (isBn ? toBengaliDigits(n) : String(n));

  const principalColumns: TableColumn<PrincipalRecord>[] = [
    {
      key: "serial",
      header: isBn ? "ক্রমিক নং" : "SL",
      cellClassName: "font-english font-bold",
      render: (row) => (isBn ? toBengaliDigits(row.serial) : row.serial),
    },
    {
      key: "name",
      header: isBn ? "নাম" : "Name",
      cellClassName: "font-bold text-slate-900",
      render: (row) => tText(row.name, language),
    },
    {
      key: "qualification",
      header: isBn ? "শিক্ষাগত যোগ্যতা" : "Qualification",
      cellClassName: "text-slate-700",
      render: (row) => tText(row.qualification, language),
    },
    {
      key: "designation",
      header: isBn ? "পদবি" : "Designation",
      cellClassName: "font-semibold text-emerald-brand-800",
      render: (row) => tText(row.designation, language),
    },
    {
      key: "tenure",
      header: isBn ? "কার্যকাল" : "Tenure",
      cellClassName: "text-slate-600",
      render: (row) => tText(row.tenure, language),
    },
    {
      key: "status",
      header: isBn ? "মন্তব্য" : "Status",
      align: "right",
      render: (row) => (
        <span className="px-3 py-1 rounded-full bg-emerald-brand-100 text-emerald-brand-800 text-xs font-bold">
          {tText(row.status, language)}
        </span>
      ),
    },
  ];

  const presidentColumns: TableColumn<PresidentRecord>[] = [
    {
      key: "serial",
      header: isBn ? "ক্রমিক নং" : "SL",
      cellClassName: "font-english font-bold",
      render: (row) => (isBn ? toBengaliDigits(row.serial) : row.serial),
    },
    {
      key: "name",
      header: isBn ? "নাম" : "Name",
      cellClassName: "font-semibold text-slate-900",
      render: (row) => tText(row.name, language),
    },
    {
      key: "tenure",
      header: isBn ? "দায়িত্বকাল" : "Tenure",
      cellClassName: "text-slate-600",
      render: (row) => tText(row.tenure, language),
    },
    {
      key: "status",
      header: isBn ? "মন্তব্য" : "Status",
      align: "right",
      render: (row) => (
        <span className="px-3 py-1 rounded-full bg-emerald-brand-100 text-emerald-brand-800 text-xs font-bold">
          {tText(row.status, language)}
        </span>
      ),
    },
  ];

  const staffColumns: TableColumn<StaffMember>[] = [
    {
      key: "serial",
      header: isBn ? "ক্রমিক" : "SL",
      cellClassName: "font-bold text-slate-600",
      render: (row, idx) =>
        isBn
          ? toBengaliDigits(String(idx + 1).padStart(2, "0"))
          : String(idx + 1).padStart(2, "0"),
    },
    {
      key: "name",
      header: isBn ? "নাম ও যোগ্যতা" : "Name & Qualification",
      render: (row) => (
        <div>
          <p className="font-bold text-slate-900">{tText(row.name, language)}</p>
          <p className="text-xs text-slate-500">
            {tText(row.qualification, language)}
          </p>
        </div>
      ),
    },
    {
      key: "roleType",
      header: isBn ? "ক্যাটাগরি" : "Category",
      render: (row) =>
        row.roleType === "teacher" ? (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-brand-100 text-emerald-brand-800 text-xs font-bold">
            {isBn ? "শিক্ষক" : "Teacher"}
          </span>
        ) : (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-brand-100 text-amber-brand-800 text-xs font-bold">
            {isBn ? "কর্মচারী" : "Staff"}
          </span>
        ),
    },
    {
      key: "designation",
      header: isBn ? "পদবি" : "Designation",
      cellClassName: "font-semibold text-emerald-brand-900",
      render: (row) => tText(row.designation, language),
    },
    {
      key: "departmentOrClass",
      header: isBn ? "কর্মস্থল / দায়িত্বপ্রাপ্ত শ্রেণি" : "Assigned Class / Wing",
      cellClassName: "text-slate-700",
      render: (row) => tText(row.departmentOrClass, language),
    },
    {
      key: "subjectOrDuty",
      header: isBn ? "বিষয় / কাজের বিবরণ" : "Subject / Duty",
      cellClassName: "text-slate-600 text-xs sm:text-sm",
      render: (row) => tText(row.subjectOrDuty, language),
    },
    {
      key: "status",
      header: isBn ? "অবস্থা" : "Status",
      align: "right",
      render: (row) => (
        <span className="px-2.5 py-1 rounded-full bg-emerald-brand-50 border border-emerald-brand-200 text-emerald-brand-800 text-xs font-bold">
          {tText(row.status, language)}
        </span>
      ),
    },
  ];

  return (
    <section
      ref={(el) => registerNavSection("institutional-records", "info", el)}
      id="institutional-records"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 bg-white border-y border-slate-200/70"
    >
      <Container className="space-y-6 sm:space-y-10">
        {/* Part A: পরিচালনা পর্ষদ ও বাণী (ALL 3 Tabs with Full Profile Box & Name) */}
        <ScrollReveal variant="up">
          <div className="bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-200/80 overflow-hidden shadow-card">
            <div className="bg-white p-3 sm:p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <TabList
                tabs={messageTabs}
                activeTab={activeMessageTab}
                onChange={setActiveMessageTab}
              />
            </div>

            <div
              key={activeLeader.key}
              className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center animate-fade-in"
            >
              {/* Profile Card Box with Circular Portrait Photo & Header-Style Subtle Animated Background */}
              <div
                className={`relative overflow-hidden lg:col-span-4 bg-gradient-to-br ${activeLeader.cardGradient} rounded-2xl p-5 sm:p-6 text-white text-center space-y-3 shadow-lg border border-emerald-brand-700/40`}
              >
                <LeadershipCardSceneBg />

                <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 mx-auto bg-gradient-to-tr from-amber-brand-400 via-amber-brand-300 to-emerald-300 shadow-xl shadow-emerald-brand-950/40 ring-4 ring-white/15">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-emerald-brand-50">
                    <OptimizedImage
                      src={
                        activeLeader.photoUrl ??
                        LEADER_PHOTO_MAP[activeLeader.key]
                      }
                      alt={tText(activeLeader.name, language)}
                      fill
                      placeholder={activeLeader.photoUrl ? undefined : "blur"}
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="relative z-10">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-amber-brand-500 text-slate-950 font-heading text-xs font-bold shadow-sm">
                    {tText(activeLeader.badge, language)}
                  </span>
                  <h3 className="font-heading text-xl font-bold mt-2 drop-shadow-xs">
                    {tText(activeLeader.name, language)}
                  </h3>
                  <p className="text-xs text-emerald-100/95 mt-0.5">
                    {tText(activeLeader.qualification, language)}
                  </p>
                  <p className="text-xs text-emerald-200/90 mt-0.5">
                    {tText(activeLeader.institution, language)}
                  </p>
                </div>
              </div>

              {/* Message Content */}
              <div className="lg:col-span-8 space-y-3 text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                <h4 className="font-heading text-xl font-bold text-emerald-brand-900">
                  {tText(activeLeader.heading, language)}
                </h4>
                <p>{tText(activeLeader.quote, language)}</p>
                <p className="text-xs text-slate-500 pt-2 border-t border-slate-200">
                  {tText(activeLeader.signature, language)}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Part B: প্রতিষ্ঠানের তথ্যাবলি */}
        <ScrollReveal variant="up" delay={75}>
          <div className="space-y-3.5 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <h2 className="font-heading text-xl sm:text-3xl font-bold text-slate-900">
                {tText(UI_LABELS.records.heading, language)}
              </h2>
              <TabList
                tabs={recordTabs}
                activeTab={activeRecordTab}
                onChange={setActiveRecordTab}
              />
            </div>

            {activeRecordTab === "principals" && (
              <div className="animate-fade-in">
                <ResponsiveTable
                  columns={principalColumns}
                  data={PRINCIPALS_DATA}
                  keyExtractor={(row) => row.serial}
                  desktopBreakpoint="md"
                  headerVariant="slate"
                />
              </div>
            )}

            {activeRecordTab === "presidents" && (
              <div className="animate-fade-in">
                <ResponsiveTable
                  columns={presidentColumns}
                  data={PRESIDENTS_DATA}
                  keyExtractor={(row) => row.serial}
                  desktopBreakpoint="md"
                  headerVariant="slate"
                />
              </div>
            )}

            {/* Detailed Teachers & Staff Table + Live Counts (requirement #8) */}
            {activeRecordTab === "staff" && (
              <div className="space-y-3 sm:space-y-4 animate-fade-in">
                {/* Summary Count Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
                  <div className="rounded-xl sm:rounded-2xl bg-emerald-brand-50 border border-emerald-brand-200 p-3 sm:p-4 flex items-center gap-3 sm:gap-3.5">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-brand-800 text-white flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-emerald-brand-800 block">
                        {tText(UI_LABELS.records.totalTeachers, language)}
                      </span>
                      <p className="font-heading text-lg sm:text-xl font-extrabold text-emerald-brand-950">
                        {formatCount(teacherCount)}{" "}
                        <span className="text-xs font-semibold">
                          {tText(UI_LABELS.records.personUnit, language)}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl sm:rounded-2xl bg-amber-brand-50 border border-amber-brand-300/70 p-3 sm:p-4 flex items-center gap-3 sm:gap-3.5">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-amber-brand-500 text-slate-950 flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-amber-brand-900 block">
                        {tText(UI_LABELS.records.totalStaff, language)}
                      </span>
                      <p className="font-heading text-lg sm:text-xl font-extrabold text-slate-900">
                        {formatCount(staffCount)}{" "}
                        <span className="text-xs font-semibold">
                          {tText(UI_LABELS.records.personUnit, language)}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 p-3 sm:p-4 flex items-center gap-3 sm:gap-3.5">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-600 block">
                        {tText(UI_LABELS.records.totalWorkforce, language)}
                      </span>
                      <p className="font-heading text-lg sm:text-xl font-extrabold text-slate-900">
                        {formatCount(totalCount)}{" "}
                        <span className="text-xs font-semibold">
                          {tText(UI_LABELS.records.personUnit, language)}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Filter Tabs + Search */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        {
                          key: "all",
                          label: `${tText(UI_LABELS.records.filterAll, language)} (${formatCount(totalCount)})`,
                        },
                        {
                          key: "teacher",
                          label: `${tText(UI_LABELS.records.filterTeachers, language)} (${formatCount(teacherCount)})`,
                        },
                        {
                          key: "staff",
                          label: `${tText(UI_LABELS.records.filterStaff, language)} (${formatCount(staffCount)})`,
                        },
                      ] as Array<{ key: StaffFilter; label: string }>
                    ).map((btn) => (
                      <button
                        key={btn.key}
                        type="button"
                        onClick={() => setStaffFilter(btn.key)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-heading font-bold transition-colors cursor-pointer ${
                          staffFilter === btn.key
                            ? "bg-emerald-brand-800 text-white shadow-xs"
                            : "bg-white border border-slate-200 text-slate-700 hover:bg-emerald-brand-50"
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={staffSearch}
                      onChange={(e) => setStaffSearch(e.target.value)}
                      placeholder={
                        isBn
                          ? "নাম, শ্রেণি বা বিষয় খুঁজুন..."
                          : "Search name, class, subject..."
                      }
                      className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-brand-600 transition"
                    />
                  </div>
                </div>

                {/* Responsive Table (Desktop Table + Mobile Box/Card Layout) */}
                <ResponsiveTable
                  columns={staffColumns}
                  data={filteredStaff}
                  keyExtractor={(row) => row.id}
                  desktopBreakpoint="lg"
                  headerVariant="emerald"
                  emptyText={
                    isBn
                      ? "কোনো শিক্ষক বা কর্মচারী পাওয়া যায়নি।"
                      : "No matching teacher or staff found."
                  }
                />
              </div>
            )}

            {activeRecordTab === "codes" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 animate-fade-in">
                {APPROVAL_CODE_CARDS.map((card) => (
                  <div
                    key={card.id}
                    className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                      card.highlighted
                        ? "bg-emerald-brand-50 border-emerald-brand-200"
                        : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <span className="text-xs text-slate-600">
                      {tText(card.label, language)}
                    </span>
                    <p
                      className={`text-lg mt-1 ${
                        card.highlighted
                          ? "font-english font-extrabold text-emerald-brand-900"
                          : "font-heading font-bold text-slate-800"
                      }`}
                    >
                      {tText(card.value, language)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
