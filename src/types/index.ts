export type Language = "bn" | "en";

export interface LocalizedText {
  bn: string;
  en: string;
}

export type NoticeCategory = "all" | "important" | "holiday" | "exam" | "others";

export type ResultCategoryKey = "board" | "admission" | "institute" | "online";

export type MessageTabKey = "principal" | "president" | "ict";

export type RecordTabKey = "principals" | "presidents" | "staff" | "codes";

export type GalleryCategory = "all" | "photo" | "video";

export type NavMenuKey =
  | "home"
  | "activities"
  | "info"
  | "gallery"
  | "results"
  | "links"
  | "notices"
  | "login"
  | "contact";

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

export interface TickerItem {
  id: string;
  date: LocalizedText;
  text: LocalizedText;
  badgeTone: "amber" | "emerald" | "blue";
  actionType: "admission" | "anchor";
  href?: string;
}

export interface HeroSlide {
  id: string;
  slideNumber: LocalizedText;
  badge: LocalizedText;
  slogan: LocalizedText;
  subtitle: LocalizedText;
  shortLabel: LocalizedText;
  imageAlt: LocalizedText;
  imageKey: "hero-1" | "hero-2" | "hero-3";
  imageUrl?: string;
}

export interface HeroStat {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
  accent?: "emerald" | "amber";
}

export interface AboutFeature {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: "shield-check" | "monitor-play" | "graduation-cap" | "trophy";
  tone: "emerald" | "amber" | "blue" | "purple";
}

export interface NewsEventItem {
  id: string;
  day: LocalizedText;
  monthYear: LocalizedText;
  tag: LocalizedText;
  tagTone: "amber" | "emerald" | "blue";
  dateBoxTone: "amber" | "emerald" | "slate";
  title: LocalizedText;
  subtitle: LocalizedText;
  modalTitle: LocalizedText;
  modalBody: LocalizedText;
  mediaUrl?: string;
}

export interface NoticeItem {
  id: number;
  memoNo: string;
  title: LocalizedText;
  category: Exclude<NoticeCategory, "all">;
  catLabel: LocalizedText;
  date: LocalizedText;
  isoDate: string;
  issuedBy: LocalizedText;
  targetAudience: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText[];
  isPinned?: boolean;
  isUrgent?: boolean;
  fileSize: string;
  attachmentName?: string;
  downloadUrl?: string;
}

export interface SubjectMark {
  code: string;
  name: LocalizedText;
  marks: number;
  grade: string;
  gp: string;
}

export interface StudentResult {
  name: LocalizedText;
  roll: string;
  gpa: string;
  grade: string;
  status: LocalizedText;
  subjects: SubjectMark[];
}

export interface MarksheetViewData {
  categoryKey: ResultCategoryKey;
  className: string;
  year: string;
  student: StudentResult;
}

export interface SscStatRow {
  id: string;
  exam: string;
  year: string;
  total: number;
  appeared: number;
  passed: number;
  aPlus: number;
  a: number;
  aMinus: number;
  bPlus: number;
  b: number;
  bMinus: number;
  cPlus: number;
  c: number;
  cMinus: number;
  dPlus: number;
  d: number;
  f: number;
  passRate: string;
  highlightPassRate?: boolean;
}

export interface LeadershipProfile {
  key: MessageTabKey;
  tabLabel: LocalizedText;
  badge: LocalizedText;
  name: LocalizedText;
  qualification: LocalizedText;
  tenure: LocalizedText;
  institution: LocalizedText;
  heading: LocalizedText;
  quote: LocalizedText;
  signature: LocalizedText;
  cardGradient: string;
  avatarAccent: string;
  photoUrl?: string;
}

export interface PrincipalRecord {
  serial: string;
  name: LocalizedText;
  qualification: LocalizedText;
  designation: LocalizedText;
  tenure: LocalizedText;
  status: LocalizedText;
}

export interface PresidentRecord {
  serial: string;
  name: LocalizedText;
  tenure: LocalizedText;
  status: LocalizedText;
}

export interface StaffMember {
  id: string;
  serial: string;
  name: LocalizedText;
  qualification: LocalizedText;
  roleType: "teacher" | "staff";
  designation: LocalizedText;
  departmentOrClass: LocalizedText;
  subjectOrDuty: LocalizedText;
  joined: LocalizedText;
  status: LocalizedText;
}

export interface ApprovalCodeCard {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
  highlighted?: boolean;
}

export interface GalleryItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: Exclude<GalleryCategory, "all">;
  catName: LocalizedText;
  eventTag: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  location: LocalizedText;
  bg: string;
  icon: "atom" | "book-open-check" | "building-2" | "play-circle";
  duration?: LocalizedText;
  mediaUrl?: string;
}

export interface DownloadSubItem {
  id: string;
  title: LocalizedText;
  classOrGroup: LocalizedText;
  publishedDate: LocalizedText;
  meta: LocalizedText;
  fileType: "PDF" | "VIDEO";
  fileName: string;
  downloadUrl?: string;
}

export interface DownloadCategory {
  id: string;
  slug: string;
  label: LocalizedText;
  subtitle: LocalizedText;
  icon: "download" | "play-circle";
  fullSpan?: boolean;
  items: DownloadSubItem[];
}

export interface ExternalPortalLink {
  id: string;
  label: LocalizedText;
  href: string;
}

export interface InfoModalContent {
  title: string;
  description?: string;
  noticeMeta?: {
    categoryLabel: string;
    date: string;
    summary: string;
    memoNo?: string;
    issuedBy?: string;
    targetAudience?: string;
    details?: string[];
    fileSize?: string;
    fileName?: string;
    downloadUrl?: string;
  };
}
