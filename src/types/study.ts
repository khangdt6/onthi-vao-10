export type SubjectId = 'toan' | 'van' | 'anh';

export type Difficulty = 'Cơ bản' | 'Thông hiểu' | 'Vận dụng' | 'Vận dụng cao';

export interface FormulaItem {
  title: string;
  formula: string; // Supports LaTeX wrapped in $...$ or $$...$$
  note?: string;
}

export interface PracticeProblem {
  id: string;
  title: string;
  difficulty: Difficulty;
  source?: string; // e.g., "Định hướng GDPT 2018 - Hà Nội / TP.HCM"
  prompt: string; // Markdown-like text with $...$ and $$...$$
  excerpt?: string; // Optional literary excerpt or English passage
  hints: string[];
  solution: string[]; // Step-by-step paragraphs with LaTeX support
  answer: string;
}

export interface TopicSection {
  heading: string;
  points: string[];
}

export interface StudyTopic {
  id: string;
  subject: SubjectId;
  order: number;
  title: string;
  subtitle: string;
  examWeight: string; // e.g. "1,5 – 2,0 điểm"
  tags: string[];
  summary: string;
  theorySections: TopicSection[];
  keyFormulas: FormulaItem[];
  commonMistakes: string[];
  examTips: string[];
  problems: PracticeProblem[];
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  topicId: string;
  category: string;
  question: string;
  passage?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamBlueprint {
  region: string;
  subject: SubjectId;
  duration: string;
  format: string;
  highlights: string[];
  breakdown: { part: string; score: string; detail: string }[];
}

export type DiagramId =
  | 'hn2025-cylinder'
  | 'hn2025-geometry'
  | 'hcm2025-parabola'
  | 'hcm2025-piechart'
  | 'hcm2025-tennis'
  | 'hcm2025-square'
  | 'hcm2025-geometry'
  | 'dn2025-buildings'
  | 'dn2025-barchart'
  | 'dn2025-parabola'
  | 'dn2025-geometry'
  | 'dn2025-crow-cylinder'
  | 'anh-hn-signs'
  | 'ag2025-coil'
  | 'na2025-bowl'
  | 'chuyen-khtn-2025'
  | 'chuyen-ptnk-2025'
  | 'chuyen-haiphong-2025'
  | 'chuyen-hue-2025';

export interface PastExamSection {
  partTitle: string;
  score: string;
  excerpt?: string;
  question: string;
  diagrams?: { id: DiagramId; caption: string }[];
  hints?: string[];
  takeNotes?: string[];
  solution: string[];
  finalAnswer?: string;
}

export interface PastExam {
  id: string;
  subject: SubjectId;
  year: string; // e.g., "2026–2027", "2025–2026", "2024–2025"
  examDate: string; // e.g., "08/06/2025"
  region: string;
  sourcePdf?: string;
  title: string;
  duration: string;
  badge: string; // e.g., "Đề chính thức · GDPT 2018"
  overview: string;
  sections: PastExamSection[];
}
