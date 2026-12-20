"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  ChevronRight,
  Droplets,
  GraduationCap,
  Home,
  IdCard,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Table2,
  Users,
} from "lucide-react";
import principalPhoto from "@/assets/leadership/principal.jpg";
import ictPhoto from "@/assets/leadership/ict.jpg";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  ResponsiveTable,
  type TableColumn,
} from "@/components/ui/ResponsiveTable";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { TabList, type TabOption } from "@/components/ui/TabList";
import { TeachersHeroSceneBg } from "./TeachersHeroSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import { tText } from "@/data/siteData";
import { toBengaliDigits } from "@/lib/dateUtils";
import type {
  Language,
  SelectOption,
  TeacherStaffMember,
  TeacherStaffStatus,
  TeachersDirectoryData,
} from "@/types";

type RoleFilter = "all" | "teacher" | "staff";
type ViewMode = "grid" | "table";

const STATIC_PORTRAIT_MAP: Record<"principal" | "ict", StaticImageData> = {
  principal: principalPhoto,
  ict: ictPhoto,
};

function toTelHref(rawPhone: string): string {
  const bnToEn: Record<string, string> = {
    "০": "0",
    "১": "1",
    "২": "2",
    "৩": "3",
    "৪": "4",
    "৫": "5",
    "৬": "6",
    "৭": "7",
    "৮": "8",
    "৯": "9",
  };
  const ascii = rawPhone.replace(/[০-৯]/g, (d) => bnToEn[d] ?? d);
  return `tel:${ascii.replace(/[^\d+]/g, "")}`;
}

function getStatusMeta(status: TeacherStaffStatus | undefined, isBn: boolean) {
  if (status === "on_leave") {
    return {
      label: isBn ? "ছুটিতে" : "ON LEAVE",
      dotClass: "bg-amber-brand-500",
      badgeClass:
        "bg-amber-brand-50 text-amber-brand-900 border border-amber-brand-300",
    };
  }
  if (status === "inactive") {
    return {
      label: isBn ? "নিষ্ক্রিয়" : "INACTIVE",
      dotClass: "bg-slate-400",
      badgeClass: "bg-slate-100 text-slate-600 border border-slate-200",
    };
  }
  return {
    label: isBn ? "সক্রিয়" : "ACTIVE",
    dotClass: "bg-emerald-brand-500",
    badgeClass:
      "bg-emerald-brand-50 text-emerald-brand-900 border border-emerald-brand-200",
  };
}

function getInitials(name: string, lang: Language): string {
  const cleaned = name
    .replace(/^(মোঃ|মোসাঃ|ড\.|ডা\.|Md\.?|Mr\.?|Ms\.?|Mrs\.?)\s*/i, "")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return lang === "bn" ? "ম" : "M";
  if (lang === "bn") {
    return Array.from(parts[0])[0] ?? "ম";
  }
  const first = parts[0]?.[0] ?? "M";
  const second = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + second).toUpperCase();
}

function TeacherAvatar({
  member,
  lang,
  sizeClass = "w-24 h-24 sm:w-28 sm:h-28",
  textClass = "text-2xl sm:text-3xl",
  sizes = "112px",
}: {
  member: TeacherStaffMember;
  lang: Language;
  sizeClass?: string;
  textClass?: string;
  sizes?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const displayName = tText(member.name, lang);
  const staticSrc = member.photoKey ? STATIC_PORTRAIT_MAP[member.photoKey] : null;
  const remoteSrc = !imgFailed && member.photoUrl ? member.photoUrl : null;
  const isTeacher = member.role === "teacher";

  const ringClass = member.isLeadership
    ? "from-amber-brand-400 via-amber-brand-300 to-emerald-brand-500"
    : isTeacher
      ? "from-emerald-brand-600 via-emerald-brand-500 to-amber-brand-300"
      : "from-slate-400 via-emerald-brand-600 to-amber-brand-400";

  const avatarBgClass = isTeacher
    ? "from-emerald-brand-900 via-emerald-brand-800 to-emerald-brand-700 text-amber-brand-300"
    : "from-slate-800 via-slate-700 to-emerald-brand-900 text-emerald-brand-100";

  return (
    <div
      className={`${sizeClass} rounded-full p-1 bg-gradient-to-tr ${ringClass} shadow-md shrink-0`}
    >
      <div
        className={`relative w-full h-full rounded-full overflow-hidden bg-gradient-to-br ${avatarBgClass} flex items-center justify-center`}
      >
        {staticSrc ? (
          <OptimizedImage
            src={staticSrc}
            alt={displayName}
            fill
            placeholder="blur"
            sizes={sizes}
            className="object-cover object-top"
          />
        ) : remoteSrc ? (
          <OptimizedImage
            src={remoteSrc}
            alt={displayName}
            fill
            unoptimized
            sizes={sizes}
            onError={() => setImgFailed(true)}
            className="object-cover object-top"
          />
        ) : (
          <span className={`font-heading font-extrabold ${textClass} select-none`}>
            {getInitials(displayName, lang)}
          </span>
        )}
      </div>
    </div>
  );
}

interface TeachersPageClientProps {
  directory: TeachersDirectoryData;
}

export function TeachersPageClient({ directory }: TeachersPageClientProps) {
  const { language } = useSiteUI();
  const isBn = language === "bn";
  const directorySectionRef = useRef<HTMLDivElement>(null);

  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedMember, setSelectedMember] =
    useState<TeacherStaffMember | null>(null);

  const fmtNum = (n: number) => (isBn ? toBengaliDigits(n) : String(n));

  const roleCounts = useMemo(() => {
    const teachers = directory.members.filter((m) => m.role === "teacher").length;
    const staff = directory.members.filter((m) => m.role === "staff").length;
    return {
      all: directory.members.length,
      teacher: teachers,
      staff,
    };
  }, [directory.members]);

  const roleTabs: TabOption<RoleFilter>[] = useMemo(
    () => [
      {
        key: "all",
        label: isBn
          ? `সবাই (${toBengaliDigits(roleCounts.all)})`
          : `All (${roleCounts.all})`,
      },
      {
        key: "teacher",
        label: isBn
          ? `শিক্ষকমণ্ডলী (${toBengaliDigits(roleCounts.teacher)})`
          : `Teachers (${roleCounts.teacher})`,
      },
      {
        key: "staff",
        label: isBn
          ? `কর্মচারীবৃন্দ (${toBengaliDigits(roleCounts.staff)})`
          : `Staff (${roleCounts.staff})`,
      },
    ],
    [isBn, roleCounts],
  );

  // Branch filter dropdown (SearchableSelect)
  const branchOptions: SelectOption[] = useMemo(() => {
    const unique = new Map<string, string>();
    for (const member of directory.members) {
      const key = member.branch.en.trim();
      if (!key || unique.has(key)) continue;
      unique.set(key, tText(member.branch, language));
    }
    return [
      { value: "all", label: isBn ? "সকল শাখা" : "All Branches" },
      ...Array.from(unique.entries()).map(([value, label]) => ({
        value,
        label,
      })),
    ];
  }, [directory.members, isBn, language]);

  // Department filter dropdown (8+ departments -> auto-search activates > 5 rule)
  const departmentOptions: SelectOption[] = useMemo(() => {
    const unique = new Map<string, string>();
    for (const member of directory.members) {
      const key = member.department.en.trim();
      if (!key || unique.has(key)) continue;
      unique.set(key, tText(member.department, language));
    }
    return [
      { value: "all", label: isBn ? "সকল বিভাগ ও শাখা" : "All Departments" },
      ...Array.from(unique.entries()).map(([value, label]) => ({
        value,
        label,
      })),
    ];
  }, [directory.members, isBn, language]);

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return directory.members.filter((member) => {
      if (roleFilter !== "all" && member.role !== roleFilter) return false;
      if (
        selectedBranch !== "all" &&
        member.branch.en.trim() !== selectedBranch
      ) {
        return false;
      }
      if (
        selectedDepartment !== "all" &&
        member.department.en.trim() !== selectedDepartment
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        member.name.bn,
        member.name.en,
        member.designation.bn,
        member.designation.en,
        member.department.bn,
        member.department.en,
        member.subjectOrDuty.bn,
        member.subjectOrDuty.en,
        member.qualification.bn,
        member.qualification.en,
        member.branch.bn,
        member.branch.en,
        member.employeeCode ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [
    directory.members,
    roleFilter,
    selectedBranch,
    selectedDepartment,
    searchQuery,
  ]);

  const hasActiveFilters =
    roleFilter !== "all" ||
    selectedBranch !== "all" ||
    selectedDepartment !== "all" ||
    searchQuery.trim() !== "";

  const resetFilters = () => {
    setRoleFilter("all");
    setSelectedBranch("all");
    setSelectedDepartment("all");
    setSearchQuery("");
  };

  const scrollToDirectory = () => {
    directorySectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleHeroStatClick = (targetRole: RoleFilter | "departments") => {
    if (targetRole === "departments") {
      setRoleFilter("all");
    } else if (targetRole === "all") {
      resetFilters();
    } else {
      setRoleFilter(targetRole);
      setSelectedBranch("all");
      setSelectedDepartment("all");
    }
    scrollToDirectory();
  };

  const tableColumns: TableColumn<TeacherStaffMember>[] = useMemo(
    () => [
      {
        key: "sl",
        header: isBn ? "ক্রমিক" : "SL",
        align: "center",
        headerClassName: "w-14",
        cellClassName: "font-bold text-slate-500 tabular-nums",
        render: (_row, idx) => {
          const padded = String(idx + 1).padStart(2, "0");
          return isBn ? toBengaliDigits(padded) : padded;
        },
      },
      {
        key: "name",
        header: isBn ? "নাম ও পরিচয়" : "Name & Profile",
        align: "left",
        sortValue: (row) => tText(row.name, language),
        render: (row) => (
          <div className="flex items-center gap-3 min-w-[200px]">
            <TeacherAvatar
              member={row}
              lang={language}
              sizeClass="w-11 h-11"
              textClass="text-sm"
              sizes="44px"
            />
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => setSelectedMember(row)}
                className="font-heading font-bold text-slate-900 hover:text-emerald-brand-800 transition-colors text-left cursor-pointer block truncate"
              >
                {tText(row.name, language)}
              </button>
              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    row.role === "teacher"
                      ? "bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200/80"
                      : "bg-amber-brand-50 text-amber-brand-900 border border-amber-brand-300/70"
                  }`}
                >
                  {row.role === "teacher"
                    ? isBn
                      ? "শিক্ষক"
                      : "Teacher"
                    : isBn
                      ? "কর্মচারী"
                      : "Staff"}
                </span>
                {row.employeeCode && (
                  <span className="font-english text-[11px] font-semibold text-slate-500">
                    {row.employeeCode}
                  </span>
                )}
              </div>
            </div>
          </div>
        ),
      },
      {
        key: "designation",
        header: isBn ? "পদবি ও যোগ্যতা" : "Designation & Qualification",
        align: "left",
        sortValue: (row) => tText(row.designation, language),
        render: (row) => (
          <div>
            <p className="font-semibold text-slate-800">
              {tText(row.designation, language)}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {tText(row.qualification, language)}
            </p>
          </div>
        ),
      },
      {
        key: "department",
        header: isBn ? "বিভাগ ও দায়িত্ব" : "Department & Assigned Role",
        align: "left",
        sortValue: (row) => tText(row.department, language),
        render: (row) => (
          <div className="max-w-[260px]">
            <p className="font-semibold text-emerald-brand-900">
              {tText(row.department, language)}
            </p>
            <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
              {tText(row.subjectOrDuty, language)}
            </p>
          </div>
        ),
      },
      {
        key: "branch",
        header: isBn ? "শাখা" : "Branch",
        align: "center",
        sortValue: (row) => tText(row.branch, language),
        render: (row) => (
          <div className="inline-flex flex-col items-center gap-0.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold whitespace-nowrap">
              <MapPin className="w-3 h-3 text-emerald-brand-700" />
              <span>{tText(row.branch, language)}</span>
            </span>
            {row.shift && (
              <span className="text-[11px] text-slate-500 whitespace-nowrap">
                {tText(row.shift, language)}
              </span>
            )}
          </div>
        ),
      },
      {
        key: "experience",
        header: isBn ? "অভিজ্ঞতা" : "Experience",
        align: "center",
        sortValue: (row) => row.experienceYears ?? 0,
        render: (row) =>
          row.experienceYears !== undefined ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-brand-50 text-emerald-brand-900 text-xs font-bold tabular-nums whitespace-nowrap">
              {isBn
                ? `${toBengaliDigits(row.experienceYears)}+ বছর`
                : `${row.experienceYears}+ yrs`}
            </span>
          ) : (
            <span className="text-xs text-slate-400">—</span>
          ),
      },
      {
        key: "action",
        header: isBn ? "প্রোফাইল" : "Profile",
        align: "center",
        render: (row) => (
          <button
            type="button"
            onClick={() => setSelectedMember(row)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-700 text-white font-heading text-xs font-bold transition cursor-pointer whitespace-nowrap"
          >
            <span>{isBn ? "বিস্তারিত" : "Details"}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        ),
      },
    ],
    [isBn, language, setSelectedMember],
  );

  const heroStatCards = [
    {
      id: "total",
      action: "all" as const,
      active: roleFilter === "all" && selectedBranch === "all" && selectedDepartment === "all",
      label: isBn ? "মোট জনবল" : "Total Workforce",
      value: fmtNum(directory.summary.totalWorkforce),
      sub: isBn ? "শিক্ষক ও কর্মচারী" : "Faculty & Staff",
      icon: Users,
      iconBg: "bg-amber-brand-500 text-slate-950",
    },
    {
      id: "teachers",
      action: "teacher" as const,
      active: roleFilter === "teacher",
      label: isBn ? "শিক্ষকমণ্ডলী" : "Faculty Members",
      value: fmtNum(directory.summary.totalTeachers),
      sub: isBn ? "দক্ষ ও অভিজ্ঞ শিক্ষক" : "Dedicated Educators",
      icon: GraduationCap,
      iconBg: "bg-emerald-brand-500/25 text-emerald-brand-100 border border-emerald-brand-200/30",
    },
    {
      id: "staff",
      action: "staff" as const,
      active: roleFilter === "staff",
      label: isBn ? "কর্মচারীবৃন্দ" : "Support Staff",
      value: fmtNum(directory.summary.totalStaff),
      sub: isBn ? "অফিস ও সহায়ক টিম" : "Admin & Campus Care",
      icon: Briefcase,
      iconBg: "bg-sky-400/20 text-sky-100 border border-sky-200/30",
    },
    {
      id: "branches",
      action: "departments" as const,
      active: false,
      label: isBn ? "বিভাগ ও শাখা" : "Depts & Branches",
      value: isBn
        ? `${fmtNum(directory.summary.departmentCount)} • ${fmtNum(directory.summary.branchCount)}`
        : `${directory.summary.departmentCount} • ${directory.summary.branchCount}`,
      sub: isBn ? "জালালপুর ও একদন্ত" : "Jalalpur & Ekdanta",
      icon: Building2,
      iconBg: "bg-white/15 text-amber-brand-300 border border-white/20",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Animated Academic Faculty Hero Banner */}
      <section className="relative overflow-hidden bg-emerald-brand-950 text-white py-9 sm:py-14 border-b border-emerald-brand-900">
        <TeachersHeroSceneBg />

        <Container className="relative z-10">
          {/* Breadcrumb */}
          <nav
            aria-label={isBn ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
            className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-emerald-brand-100/90 bg-white/10 backdrop-blur-xs border border-white/15 rounded-full px-3.5 py-1.5 mb-5"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-amber-brand-300 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isBn ? "হোম" : "Home"}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="opacity-85">
              {isBn ? "তথ্যাবলি" : "Information"}
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-amber-brand-300 font-semibold">
              {isBn ? "শিক্ষক ও কর্মচারীবৃন্দ" : "Teachers & Staff"}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            <div className="lg:col-span-7 space-y-3.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-brand-500/20 border border-amber-brand-400/40 text-amber-brand-300 font-heading text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {isBn
                    ? "ম্যাকস স্কুল এন্ড কলেজ • দক্ষ জনবল পরিচিতি"
                    : "MACS School & College • Faculty & Staff Directory"}
                </span>
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
                {isBn ? "শিক্ষক ও কর্মচারীবৃন্দ" : "Teachers & Staff"}
              </h1>
              <p className="text-sm sm:text-base text-emerald-brand-100/90 max-w-2xl leading-relaxed">
                {isBn
                  ? "শিক্ষার্থীদের মেধা, নৈতিকতা ও সৃজনশীল বিকাশে নিবেদিত আমাদের দক্ষ শিক্ষকমণ্ডলী এবং দাপ্তরিক ও ক্যাম্পাস সহায়তায় নিয়োজিত কর্মচারীবৃন্দের পূর্ণাঙ্গ পরিচিতি।"
                  : "Meet our dedicated faculty and campus support staff committed to nurturing academic excellence, moral integrity, and holistic student growth."}
              </p>
            </div>

            {/* 4 Clickable Summary KPI Cards */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3">
              {heroStatCards.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleHeroStatClick(card.action)}
                    className={`group text-left rounded-2xl p-3.5 sm:p-4 backdrop-blur-md border transition-all duration-200 cursor-pointer ${
                      card.active
                        ? "bg-white/20 border-amber-brand-400/70 shadow-lg ring-1 ring-amber-brand-300/50"
                        : "bg-white/10 border-white/15 hover:bg-white/15 hover:border-amber-brand-300/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-heading text-2xl sm:text-[26px] font-extrabold text-white tabular-nums leading-none">
                          {card.value}
                        </p>
                        <p className="font-heading text-xs sm:text-[13px] font-bold text-amber-brand-300 mt-1.5">
                          {card.label}
                        </p>
                      </div>
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${card.iconBg}`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </span>
                    </div>
                    <p className="text-[11px] text-emerald-brand-100/80 mt-1 truncate">
                      {card.sub}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Main Directory Section */}
      <div
        ref={directorySectionRef}
        className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12"
      >
        <Container className="space-y-6">
          {/* Interactive Filter & View Toolbar (z-30 so SearchableSelect menus float cleanly above cards) */}
          <div className="relative z-30 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-3.5 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <TabList
                tabs={roleTabs}
                activeTab={roleFilter}
                onChange={setRoleFilter}
              />

              <div className="flex flex-wrap items-center gap-2 justify-between sm:justify-end">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading text-xs font-bold transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isBn ? "রিসেট" : "Reset"}</span>
                  </button>
                )}

                {/* Card Grid / Table Switcher */}
                <div className="inline-flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-pressed={viewMode === "grid"}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-heading text-xs font-bold transition cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-emerald-brand-800 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>{isBn ? "কার্ড" : "Cards"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("table")}
                    aria-pressed={viewMode === "table"}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-heading text-xs font-bold transition cursor-pointer ${
                      viewMode === "table"
                        ? "bg-emerald-brand-800 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" />
                    <span>{isBn ? "টেবিল" : "Table"}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 pt-1 border-t border-slate-100">
              {/* Search Box */}
              <div className="sm:col-span-2 lg:col-span-5">
                <label
                  htmlFor="teacher-search-input"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  {isBn ? "অনুসন্ধান" : "Search"}
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="teacher-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isBn
                        ? "নাম, পদবি, বিষয় বা বিভাগ দিয়ে খুঁজুন..."
                        : "Search by name, designation, subject or dept..."
                    }
                    className="w-full h-[46px] pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-emerald-brand-600 focus:ring-2 focus:ring-emerald-brand-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition"
                  />
                </div>
              </div>

              {/* Branch Select */}
              <div className="lg:col-span-3">
                <SearchableSelect
                  label={isBn ? "শাখা" : "Branch"}
                  options={branchOptions}
                  value={selectedBranch}
                  onChange={setSelectedBranch}
                  isEnglish={!isBn}
                />
              </div>

              {/* Department Select (> 5 options -> auto-search filter enabled) */}
              <div className="lg:col-span-4">
                <SearchableSelect
                  label={isBn ? "বিভাগ ও ইউনিট" : "Department & Wing"}
                  options={departmentOptions}
                  value={selectedDepartment}
                  onChange={setSelectedDepartment}
                  isEnglish={!isBn}
                />
              </div>
            </div>

            {/* Subtle Result Counter Line */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
              <p className="font-medium">
                {isBn
                  ? `প্রদর্শিত হচ্ছে ${fmtNum(filteredMembers.length)} জন সদস্য`
                  : `Showing ${filteredMembers.length} member${filteredMembers.length === 1 ? "" : "s"}`}
              </p>
              {directory.isSampleDirectory && (
                <p className="text-[11px] sm:text-xs text-emerald-brand-800/90 font-medium">
                  {isBn
                    ? "পূর্ণাঙ্গ তালিকা নিয়মিত হালনাগাদ করা হচ্ছে।"
                    : "The complete institutional roster is updated regularly."}
                </p>
              )}
            </div>
          </div>

          {/* Directory Results */}
          {filteredMembers.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-10 text-center space-y-3 animate-fade-in">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                <Users className="w-7 h-7" />
              </div>
              <h2 className="font-heading text-lg font-bold text-slate-800">
                {isBn
                  ? "কোনো শিক্ষক বা কর্মচারী পাওয়া যায়নি"
                  : "No matching faculty or staff found"}
              </h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                {isBn
                  ? "অনুগ্রহ করে ভিন্ন নাম, শাখা বা বিভাগ নির্বাচন করে আবার চেষ্টা করুন।"
                  : "Please try adjusting your search text, branch, or department filter."}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-700 text-white font-heading text-sm font-bold transition cursor-pointer mt-1"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{isBn ? "সব ফিল্টার মুছুন" : "Clear All Filters"}</span>
                </button>
              )}
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {filteredMembers.map((member, index) => {
                const isTeacher = member.role === "teacher";
                const revealDelay = ((index % 4) * 75) as 0 | 75 | 150 | 225;
                return (
                  <ScrollReveal key={member.id} delay={revealDelay} variant="up">
                    <article className="group h-full bg-white rounded-3xl border border-slate-200/80 shadow-card hover:shadow-soft hover:border-emerald-brand-300/80 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
                      {/* Top Accent Header Stripe */}
                      <div
                        className={`relative h-20 bg-gradient-to-br ${
                          member.isLeadership
                            ? "from-emerald-brand-950 via-emerald-brand-800 to-emerald-brand-700"
                            : isTeacher
                              ? "from-emerald-brand-900 to-emerald-brand-700"
                              : "from-slate-800 to-emerald-brand-900"
                        } px-4 pt-3 flex items-start justify-between gap-2`}
                      >
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-heading font-bold ${
                            member.isLeadership
                              ? "bg-amber-brand-500 text-slate-950 shadow-xs"
                              : isTeacher
                                ? "bg-white/15 text-emerald-brand-50 border border-white/20"
                                : "bg-amber-brand-400/20 text-amber-brand-200 border border-amber-brand-300/30"
                          }`}
                        >
                          {member.isLeadership ? (
                            <Award className="w-3 h-3" />
                          ) : isTeacher ? (
                            <GraduationCap className="w-3 h-3" />
                          ) : (
                            <Briefcase className="w-3 h-3" />
                          )}
                          <span>
                            {isTeacher
                              ? isBn
                                ? "শিক্ষক"
                                : "Teacher"
                              : isBn
                                ? "কর্মচারী"
                                : "Staff"}
                          </span>
                          {member.status === "on_leave" && (
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-amber-brand-300 ml-0.5"
                              title={isBn ? "ছুটিতে" : "On Leave"}
                            />
                          )}
                        </span>

                        {member.employeeCode && (
                          <span className="font-english text-[10px] font-bold text-white/80 bg-black/20 px-2 py-0.5 rounded-full">
                            {member.employeeCode}
                          </span>
                        )}
                      </div>

                      {/* Overlapping Circular Portrait */}
                      <div className="px-5 -mt-12 flex flex-col items-center text-center flex-1">
                        <TeacherAvatar
                          member={member}
                          lang={language}
                          sizeClass="w-24 h-24"
                          textClass="text-2xl"
                          sizes="96px"
                        />

                        <h2 className="font-heading text-lg font-bold text-slate-900 mt-3 leading-snug group-hover:text-emerald-brand-800 transition-colors">
                          {tText(member.name, language)}
                        </h2>
                        <p className="text-xs font-bold text-emerald-brand-700 mt-0.5">
                          {tText(member.designation, language)}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {tText(member.qualification, language)}
                        </p>

                        {/* Compact Assignment Box */}
                        <div className="w-full mt-4 rounded-2xl bg-slate-50 border border-slate-100 p-3 text-left space-y-2 text-xs flex-1">
                          <div className="flex items-start gap-2">
                            <Layers className="w-3.5 h-3.5 text-emerald-brand-700 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                {isBn ? "বিভাগ" : "Department"}
                              </p>
                              <p className="font-semibold text-slate-800 truncate">
                                {tText(member.department, language)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <BookOpen className="w-3.5 h-3.5 text-amber-brand-600 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                {isBn ? "বিষয় / দায়িত্ব" : "Subject / Duty"}
                              </p>
                              <p className="text-slate-700 line-clamp-2 leading-snug">
                                {tText(member.subjectOrDuty, language)}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Branch & Experience Meta Row */}
                        <div className="w-full flex items-center justify-between gap-2 mt-3.5 text-[11px] font-semibold text-slate-600">
                          <span className="inline-flex items-center gap-1 truncate">
                            <MapPin className="w-3.5 h-3.5 text-emerald-brand-700 shrink-0" />
                            <span className="truncate">
                              {tText(member.branch, language)}
                            </span>
                          </span>
                          {member.experienceYears !== undefined && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-brand-50 text-emerald-brand-900 shrink-0 tabular-nums">
                              <CalendarDays className="w-3 h-3" />
                              {isBn
                                ? `${toBengaliDigits(member.experienceYears)}+ বছর`
                                : `${member.experienceYears}+ yrs`}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Card Footer Action */}
                      <div className="px-5 pb-4 pt-3 mt-auto">
                        <button
                          type="button"
                          onClick={() => setSelectedMember(member)}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-emerald-brand-50 hover:bg-emerald-brand-800 text-emerald-brand-900 hover:text-white border border-emerald-brand-200/70 hover:border-emerald-brand-800 font-heading text-xs font-bold transition-all duration-200 cursor-pointer"
                        >
                          <span>
                            {isBn ? "পূর্ণাঙ্গ পরিচিতি দেখুন" : "View Full Profile"}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-3 sm:p-5">
              <ResponsiveTable
                columns={tableColumns}
                data={filteredMembers}
                keyExtractor={(row) => row.id}
                desktopBreakpoint="lg"
                headerVariant="emerald"
                animateRows
                enablePagination
                defaultPageSize={15}
                language={language}
                mobileGridClassName="grid grid-cols-1 sm:grid-cols-2 gap-3"
                emptyText={
                  isBn
                    ? "কোনো শিক্ষক বা কর্মচারী পাওয়া যায়নি।"
                    : "No faculty or staff found."
                }
                renderMobileCard={(row, idx) => (
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs flex flex-col gap-2.5">
                    <div className="flex items-start gap-3">
                      <TeacherAvatar
                        member={row}
                        lang={language}
                        sizeClass="w-12 h-12"
                        textClass="text-sm"
                        sizes="48px"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[11px] font-bold text-slate-400 tabular-nums">
                            #{isBn ? toBengaliDigits(String(idx + 1).padStart(2, "0")) : String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              row.role === "teacher"
                                ? "bg-emerald-brand-50 text-emerald-brand-800"
                                : "bg-amber-brand-50 text-amber-brand-900"
                            }`}
                          >
                            {row.role === "teacher"
                              ? isBn
                                ? "শিক্ষক"
                                : "Teacher"
                              : isBn
                                ? "কর্মচারী"
                                : "Staff"}
                          </span>
                        </div>
                        <p className="font-heading font-bold text-sm text-slate-900 truncate mt-0.5">
                          {tText(row.name, language)}
                        </p>
                        <p className="text-xs font-semibold text-emerald-brand-700 truncate">
                          {tText(row.designation, language)}
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-2.5 text-xs space-y-1">
                      <p className="text-slate-700 font-semibold truncate">
                        {tText(row.department, language)}
                      </p>
                      <p className="text-slate-500 line-clamp-2">
                        {tText(row.subjectOrDuty, language)}
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 truncate">
                        <MapPin className="w-3 h-3 text-emerald-brand-700 shrink-0" />
                        <span className="truncate">
                          {tText(row.branch, language)}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedMember(row)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-brand-800 text-white font-heading text-[11px] font-bold cursor-pointer shrink-0"
                      >
                        <span>{isBn ? "বিস্তারিত" : "Details"}</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}
              />
            </div>
          )}

          {/* Institutional Callout Banner */}
          <ScrollReveal variant="up">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-brand-950 via-emerald-brand-900 to-emerald-brand-800 text-white p-6 sm:p-8 shadow-soft border border-emerald-brand-800/80">
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div className="space-y-2 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-brand-500/20 border border-amber-brand-400/40 text-amber-brand-300 font-heading text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {isBn
                        ? "আমাদের সাথে যুক্ত হোন"
                        : "Connect With Our Institution"}
                    </span>
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold">
                    {isBn
                      ? "নিয়োগ বিজ্ঞপ্তি বা দাপ্তরিক যোগাযোগের প্রয়োজন?"
                      : "Looking for Recruitment Notices or Campus Contact?"}
                  </h2>
                  <p className="text-sm text-emerald-brand-100/90 leading-relaxed">
                    {isBn
                      ? "আমাদের সর্বশেষ শিক্ষক-কর্মচারী নিয়োগ বিজ্ঞপ্তি দেখতে নোটিশ বোর্ড ভিজিট করুন অথবা সরাসরি অফিস ডেস্কে যোগাযোগ করুন।"
                      : "Visit our official notice board for recruitment announcements or contact our campus administrative office directly."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href="/notices"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-sm shadow-sm transition-colors"
                  >
                    <span>
                      {isBn ? "নিয়োগ বিজ্ঞপ্তি দেখুন" : "View Notices"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-heading font-bold text-sm transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-amber-brand-300" />
                    <span>{isBn ? "যোগাযোগ করুন" : "Contact Office"}</span>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </div>

      {/* Staff Profile & Credentials Detail Modal */}
      <Modal
        isOpen={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        title={
          isBn ? "শিক্ষক / কর্মচারী প্রোফাইল ও তথ্য" : "Staff Profile & Credentials"
        }
        subtitle={
          isBn
            ? "অফিশিয়াল পরিচিতি, পেশাগত ও ব্যক্তিগত তথ্য বিবরণী"
            : "Official faculty record, employment summary, and profile details"
        }
        maxWidth="4xl"
        panelClassName="h-[90vh] max-h-[90vh] flex flex-col lg:h-auto lg:max-h-none overflow-hidden"
        headerClassName="px-4 py-2.5 sm:px-5 sm:py-3.5"
        bodyClassName="flex-1 min-h-0 flex flex-col overflow-hidden"
        footerClassName="px-4 py-2.5 sm:px-5 sm:py-3"
        icon={
          selectedMember?.role === "staff" ? (
            <Briefcase className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-amber-brand-300" />
          ) : (
            <GraduationCap className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-amber-brand-300" />
          )
        }
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-slate-500 font-medium">
              {selectedMember?.employeeCode
                ? `${isBn ? "আইডি" : "ID"}: ${selectedMember.employeeCode}`
                : isBn
                  ? "ম্যাকস স্কুল এন্ড কলেজ"
                  : "MACS School & College"}
            </p>
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-700 text-white font-heading text-xs font-bold transition cursor-pointer"
            >
              {isBn ? "বন্ধ করুন" : "Close"}
            </button>
          </div>
        }
      >
        {selectedMember && (() => {
          const statusMeta = getStatusMeta(selectedMember.status, isBn);
          return (
            <div className="flex-1 min-h-0 bg-slate-50/80 p-2.5 sm:p-4 lg:p-5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:overflow-visible">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3.5 lg:gap-4 items-stretch">
                {/* Left Column: Identity Card + Contact + Verification */}
                <div className="lg:col-span-4 flex flex-col gap-2 sm:gap-3">
                  <div className="relative overflow-hidden bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3 sm:p-4 lg:p-5 flex-1 flex flex-col items-center text-center">
                    <div
                      aria-hidden="true"
                      className="absolute -top-8 -right-8 w-20 h-20 rounded-full bg-emerald-brand-50"
                    />

                    {/* Compact Horizontal Header on Mobile, Centered Stack on Desktop */}
                    <div className="relative z-10 w-full flex flex-row lg:flex-col items-center gap-3 lg:gap-0 text-left lg:text-center">
                      <div className="relative inline-flex flex-col items-center shrink-0">
                        <TeacherAvatar
                          member={selectedMember}
                          lang={language}
                          sizeClass="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24"
                          textClass="text-xl sm:text-2xl lg:text-3xl"
                          sizes="96px"
                        />
                        <span
                          className={`relative z-10 -mt-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-heading font-extrabold tracking-wide shadow-xs whitespace-nowrap ${statusMeta.badgeClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`}
                          />
                          {statusMeta.label}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 lg:w-full">
                        <h3 className="font-heading text-base sm:text-lg font-extrabold text-slate-900 lg:mt-2.5 leading-snug truncate">
                          {tText(selectedMember.name, language)}
                        </h3>
                        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wide text-emerald-brand-700 mt-0.5 truncate">
                          {tText(selectedMember.designation, language)}
                        </p>

                        {/* ID & DEPT Pills */}
                        <div className="flex flex-wrap items-center justify-start lg:justify-center gap-1 mt-1.5 lg:mt-2.5">
                          {selectedMember.employeeCode && (
                            <span className="font-english text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/80">
                              ID: {selectedMember.employeeCode}
                            </span>
                          )}
                          <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200/70">
                            {isBn ? "বিভাগ" : "DEPT"}:{" "}
                            {tText(selectedMember.department, language)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Email & Mobile Contact Boxes (2-col on mobile/tablet, stacked on desktop) */}
                    <div className="relative z-10 w-full mt-2.5 lg:mt-3.5 grid grid-cols-2 lg:grid-cols-1 gap-1.5 sm:gap-2 text-left">
                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2 sm:p-2.5 flex items-center gap-2 min-w-0">
                        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-brand-100 text-emerald-brand-800 flex items-center justify-center shrink-0">
                          <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                            {isBn ? "ইমেইল ঠিকানা" : "Email Address"}
                          </p>
                          {selectedMember.email ? (
                            <a
                              href={`mailto:${selectedMember.email}`}
                              title={selectedMember.email}
                              className="font-english-secondary text-[11px] sm:text-xs font-semibold text-slate-900 hover:text-emerald-brand-800 transition-colors block truncate"
                            >
                              {selectedMember.email}
                            </a>
                          ) : (
                            <p className="text-[11px] sm:text-xs font-semibold text-slate-400">
                              —
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2 sm:p-2.5 flex items-center gap-2 min-w-0">
                        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-brand-100 text-amber-brand-900 flex items-center justify-center shrink-0">
                          <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                            {isBn ? "মোবাইল নম্বর" : "Mobile Phone"}
                          </p>
                          {selectedMember.phone ? (
                            <a
                              href={toTelHref(selectedMember.phone)}
                              className="font-english text-[11px] sm:text-xs font-semibold text-slate-900 hover:text-emerald-brand-800 transition-colors tabular-nums block truncate"
                            >
                              {isBn
                                ? toBengaliDigits(selectedMember.phone)
                                : selectedMember.phone}
                            </a>
                          ) : (
                            <p className="text-[11px] sm:text-xs font-semibold text-slate-400">
                              —
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Campus & Record Summary Card */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-2.5 sm:p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                        <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-emerald-brand-50 text-emerald-brand-800 flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </span>
                        <p className="font-heading text-xs font-extrabold text-slate-800 truncate">
                          {isBn ? "ক্যাম্পাস ও রেকর্ড" : "Campus & Record"}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-brand-50 border border-emerald-brand-200/70 text-emerald-brand-800 text-[9px] sm:text-[10px] font-bold shrink-0">
                        <BadgeCheck className="w-3 h-3" />
                        {selectedMember.isVerified === false
                          ? isBn
                            ? "অপেক্ষমাণ"
                            : "PENDING"
                          : isBn
                            ? "যাচাইকৃত"
                            : "VERIFIED"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-[11px] sm:text-xs">
                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 px-2.5 py-1.5 sm:py-2">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "শাখা" : "Branch"}
                        </p>
                        <p className="font-bold text-slate-800 truncate mt-0.5">
                          {tText(selectedMember.branch, language)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 px-2.5 py-1.5 sm:py-2">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "অভিজ্ঞতা" : "Experience"}
                        </p>
                        <p className="font-bold text-emerald-brand-800 tabular-nums mt-0.5">
                          {selectedMember.experienceYears !== undefined
                            ? isBn
                              ? `${toBengaliDigits(selectedMember.experienceYears)}+ বছর`
                              : `${selectedMember.experienceYears}+ Years`
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Employment & Credentials + Personal & Demographic */}
                <div className="lg:col-span-8 flex flex-col gap-2 sm:gap-3">
                  {/* Card 1: Employment & Professional Credentials */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3 sm:p-4 lg:p-5 space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-brand-50 text-emerald-brand-800 flex items-center justify-center shrink-0">
                        <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-heading text-xs sm:text-sm font-extrabold text-slate-900">
                          {isBn
                            ? "চাকরি ও পেশাগত তথ্য"
                            : "Employment & Professional Credentials"}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">
                          {isBn
                            ? "প্রাতিষ্ঠানিক পদবি, বিভাগ ও দায়িত্বের বিবরণ"
                            : "Official institutional position, department, and service setup"}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5 sm:gap-2.5 text-[11px] sm:text-xs">
                      <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "কর্মী কোড" : "Employee Code"}
                        </p>
                        <p className="font-english font-bold text-slate-900 mt-0.5 truncate">
                          {selectedMember.employeeCode ?? "—"}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "পদবি / র‍্যাংক" : "Professional Rank"}
                        </p>
                        <p className="font-bold text-emerald-brand-800 mt-0.5 leading-tight">
                          {tText(selectedMember.designation, language)}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "বিভাগ" : "Department"}
                        </p>
                        <p className="font-bold text-slate-900 mt-0.5 leading-tight">
                          {tText(selectedMember.department, language)}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "যোগদানের তারিখ" : "Joining Date"}
                        </p>
                        <p className="font-bold text-slate-900 mt-0.5 tabular-nums leading-tight">
                          {selectedMember.joiningDate
                            ? tText(selectedMember.joiningDate, language)
                            : selectedMember.joiningYear
                              ? tText(selectedMember.joiningYear, language)
                              : "—"}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "নির্ধারিত শিফট" : "Assigned Shift"}
                        </p>
                        <p className="font-bold text-slate-900 mt-0.5 leading-tight">
                          {selectedMember.shift
                            ? tText(selectedMember.shift, language)
                            : "—"}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "শিক্ষাগত যোগ্যতা" : "Qualification"}
                        </p>
                        <p className="font-bold text-slate-900 mt-0.5 leading-tight">
                          {tText(selectedMember.qualification, language)}
                        </p>
                      </div>

                      <div className="col-span-2 md:col-span-3 rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn
                            ? "নির্ধারিত বিষয় / দায়িত্ব"
                            : "Assigned Subjects / Duties"}
                        </p>
                        <p className="font-semibold text-slate-900 mt-0.5 leading-snug">
                          {tText(selectedMember.subjectOrDuty, language)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Personal & Demographic Details */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3 sm:p-4 lg:p-5 space-y-2.5 sm:space-y-3 flex-1">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-brand-50 text-emerald-brand-800 flex items-center justify-center shrink-0">
                        <IdCard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-heading text-xs sm:text-sm font-extrabold text-slate-900">
                          {isBn
                            ? "ব্যক্তিগত ও পরিচিতিমূলক তথ্য"
                            : "Personal & Demographic Details"}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">
                          {isBn
                            ? "পরিচয়, রক্তের গ্রুপ ও ঠিকানা বিবরণী"
                            : "Identity, blood group, and contact address"}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5 sm:gap-2.5 text-[11px] sm:text-xs">
                      <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "লিঙ্গ" : "Gender"}
                        </p>
                        <p className="font-bold text-slate-900 mt-0.5">
                          {selectedMember.gender
                            ? tText(selectedMember.gender, language)
                            : "—"}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "রক্তের গ্রুপ" : "Blood Group"}
                        </p>
                        {selectedMember.bloodGroup ? (
                          <span className="inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-english font-bold text-[11px]">
                            <Droplets className="w-3 h-3" />
                            {selectedMember.bloodGroup}
                          </span>
                        ) : (
                          <p className="font-bold text-slate-400 mt-0.5">—</p>
                        )}
                      </div>

                      <div className="col-span-2 md:col-span-1 rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3 flex md:block items-center justify-between gap-2">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "সিস্টেম অ্যাকাউন্ট" : "System Account"}
                        </p>
                        {selectedMember.isVerified === true ? (
                          <span className="inline-flex items-center gap-1 md:mt-0.5 px-2 py-0.5 rounded-full bg-emerald-brand-50 border border-emerald-brand-200 text-emerald-brand-900 font-heading font-bold text-[10px] whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand-500" />
                            {isBn ? "ভেরিফায়েড স্টাফ" : "VERIFIED STAFF"}
                          </span>
                        ) : selectedMember.isVerified === false ? (
                          <span className="inline-flex items-center gap-1 md:mt-0.5 px-2 py-0.5 rounded-full bg-amber-brand-50 border border-amber-brand-300 text-amber-brand-900 font-heading font-bold text-[10px] whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-brand-500" />
                            {isBn ? "অপেক্ষমাণ" : "PENDING"}
                          </span>
                        ) : (
                          <p className="font-bold text-slate-400 md:mt-0.5">—</p>
                        )}
                      </div>

                      <div className="col-span-2 md:col-span-3 rounded-xl bg-slate-50/80 border border-slate-200/70 p-2 sm:p-2.5 lg:p-3">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {isBn ? "ঠিকানা" : "Residential Full Address"}
                        </p>
                        <p className="font-semibold text-slate-900 mt-0.5 leading-snug">
                          {selectedMember.address
                            ? tText(selectedMember.address, language)
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {selectedMember.bio && (
                    <div className="rounded-2xl bg-emerald-brand-50/70 border border-emerald-brand-200/70 px-3 py-2.5 text-[11px] sm:text-xs text-slate-700 leading-relaxed">
                      {tText(selectedMember.bio, language)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
