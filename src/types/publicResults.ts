export interface PublicResultSectionOption {
  id: number;
  name: string;
}

export interface PublicResultClassOption {
  id: number;
  name: string;
  sections: PublicResultSectionOption[];
}

export interface PublicResultExamOption {
  id: number;
  name: string;
  startDate: string | null;
  publishedAt: string | null;
  classes: PublicResultClassOption[];
}

export interface PublicResultSessionOption {
  id: number;
  name: string;
  exams: PublicResultExamOption[];
}

export interface PublicResultFiltersData {
  sessions: PublicResultSessionOption[];
  defaultSessionId: number | null;
  defaultExamId: number | null;
}

export interface PublicResultPdfPreview {
  blobUrl: string;
  filename: string;
  examName: string;
  sessionName: string;
  className: string;
  sectionName?: string | null;
  identifier: string;
}
