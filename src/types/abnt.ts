export type SectionType =
  | 'capa'
  | 'folha_rosto'
  | 'introducao'
  | 'secao'
  | 'subsecao'
  | 'subsubsecao'
  | 'conclusao'
  | 'referencias'
  | 'anexo'
  | 'apendice'
  | 'outro';

export interface Student {
  id: string;
  name: string;
}

export interface Section {
  id: string;
  title: string;
  level: 1 | 2 | 3; // 1 = Seção Principal, 2 = Subseção, 3 = Subsubseção
  type: SectionType;
  order: number;
  content: string; // HTML or structured text content
  numbering?: string; // Calculated automatically (e.g., "1", "1.1", "2.1.1")
  isPreTextual?: boolean;
}

export type ReferenceType = 'livro' | 'artigo' | 'site' | 'tese' | 'outro';

export interface ReferenceItem {
  id: string;
  type: ReferenceType;
  author: string; // e.g. "SILVA, João Paulo da"
  title: string;
  subtitle?: string;
  edition?: string;
  city: string;
  publisher?: string;
  year: string;
  url?: string;
  accessDate?: string;
  journal?: string;
  volume?: string;
  number?: string;
  pages?: string;
  manualReference?: string;
}

export interface DocumentSettings {
  paperSize: 'A4';
  marginTopCm: number; // 3cm
  marginBottomCm: number; // 2cm
  marginLeftCm: number; // 3cm
  marginRightCm: number; // 2cm
  fontFamily: 'Times New Roman' | 'Arial';
  fontSizePt: number; // 12pt
  lineSpacing: '1.5' | '1.0' | '1.15' | '2.0';
  firstLineIndentCm: number; // 1.25cm
  pageNumberPosition: 'top-right' | 'bottom-right' | 'none';
  showPageNumbersOnPreTextual: boolean; // false default
  natureText: string;
}

export interface InstitutionInfo {
  name: string;
  course: string;
  logoUrl?: string;
  city: string;
  state: string;
}

export interface AcademicDetails {
  discipline: string;
  advisor: string;
  title: string;
  subtitle?: string;
  workType: 'Trabalho acadêmico' | 'Seminário' | 'Relatório' | 'Projeto' | 'Artigo' | 'Pesquisa' | 'TCC' | 'Outro';
  day?: string;
  month?: string;
  year: string;
  useOnlyYear: boolean;
}

export interface ImageElement {
  id: string;
  url: string;
  caption: string;
  source: string;
  figureNumber: number;
}

export interface TableElement {
  id: string;
  title: string;
  source: string;
  rows: number;
  cols: number;
  data: string[][];
  tableNumber: number;
}

export interface AbntProject {
  id: string;
  title: string;
  updatedAt: string;
  createdAt: string;
  institution: InstitutionInfo;
  students: Student[];
  academic: AcademicDetails;
  sections: Section[];
  references: ReferenceItem[];
  settings: DocumentSettings;
}

export interface ValidationIssue {
  id: string;
  severity: 'warning' | 'error' | 'success';
  title: string;
  description: string;
  autoFixable: boolean;
  fixAction?: () => void;
}