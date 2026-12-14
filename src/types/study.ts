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

export interface PastExamSection {
  partTitle: string;
  score: string;
  excerpt?: string;
  question: string;
  solution: string[];
  finalAnswer?: string;
}

export interface PastExam {
  id: string;
  subject: SubjectId;
  year: string; // e.g., "2026–2027", "2025–2026", "2024–2025"
  examDate: string; // e.g., "08/06/2025"
  region: 'Hà Nội' | 'TP.HCM';
  title: string;
  duration: string;
  badge: string; // e.g., "Đề chính thức · GDPT 2018"
  overview: string;
  sections: PastExamSection[];
}
