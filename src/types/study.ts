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
