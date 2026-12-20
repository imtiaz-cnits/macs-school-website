export type PublicResultMode = "single" | "combined";

export interface PublicResultSectionOption {
  id: number;
  name: string;
}

export interface PublicResultClassOption {
  id: number;
  name: string;
  resultMode: PublicResultMode;
  sections: PublicResultSectionOption[];
}

export interface PublicResultExamOption {
  id: number;
  name: string;
  resultMode: PublicResultMode;
  startDate: string | null;
  publishedAt: string | null;
  classes: PublicResultClassOption[];
}

export interface PublicResultSessionOption {
  id: number;
  name: string;
  exams: PublicResultExamOption[];
}

export interface PublicResultBranch {
  id: number;
  name: string;
  sessions: PublicResultSessionOption[];
}

export interface PublicResultFiltersData {
  defaultBranchId: number | null;
  branches: PublicResultBranch[];
  sessions: PublicResultSessionOption[];
  defaultSessionId: number | null;
  defaultExamId: number | null;
}

export interface PublicResultReportRequest {
  branchId?: number;
  sessionYearId: number;
  examId: number;
  classId: number;
  sectionId?: number | null;
  identifier: string;
  disposition?: "inline" | "attachment";
  website_hp?: string;
}

export interface PublicResultPdfPreview {
  blobUrl: string;
  filename: string;
  examName: string;
  sessionName: string;
  className: string;
  sectionName?: string | null;
  identifier: string;
  resultMode?: PublicResultMode;
  branchName?: string | null;
}
