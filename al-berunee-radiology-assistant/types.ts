export enum ScanType {
  WHOLE_ABDOMEN = 'Whole Abdomen',
  KUB = 'KUB',
  PREGNANCY_EARLY = 'Early Pregnancy',
  PREGNANCY_LATE = 'Late Pregnancy / Fetal Profile',
  BREAST = 'Breast',
  THYROID = 'Thyroid',
  SCROTAL = 'Scrotum/Testis',
  SOFT_TISSUE = 'Soft Tissue',
  NECK = 'Neck'
}

export interface ReportSection {
  id: string;
  label: string;
  defaultText: string;
}

export interface PathologicalFinding {
  keywords: string[]; // Triggers for this finding
  sectionId: string; // Which section to replace
  text: string; // The text to replace with
  comment: string; // The comment/impression to append
  isPriority?: boolean; // If multiple comments, this one takes precedence
}

export interface TemplateData {
  id: ScanType;
  title: string;
  sections: ReportSection[];
  findings: PathologicalFinding[];
}

export interface ReportState {
  scanType: ScanType | null;
  sections: Record<string, string>; // sectionId -> current text
  comment: string;
  measurements: Record<string, string>;
}
