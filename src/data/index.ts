import { mathTopics } from './mathTopics';
import { literatureTopics } from './literatureTopics';
import { englishTopics } from './englishTopics';
import { examBlueprints, quizQuestions } from './blueprintsAndQuizzes';
import { pastExams } from './pastExams';
import type { StudyTopic, SubjectId } from '../types/study';

export const allTopics: StudyTopic[] = [
  ...mathTopics,
  ...literatureTopics,
  ...englishTopics,
];

export const subjectMeta: Record<
  SubjectId,
  {
    name: string;
    shortName: string;
    tagline: string;
    accentText: string;
    accentBg: string;
    accentBorder: string;
    badgeBg: string;
    dotColor: string;
  }
> = {
  toan: {
    name: 'Môn Toán',
    shortName: 'Toán học',
    tagline: 'Đại số, Vi-ét, Xác suất – Thống kê, Hình không gian & Đường tròn',
    accentText: 'text-[#1D4ED8]',
    accentBg: 'bg-[#1D4ED8]',
    accentBorder: 'border-[#1D4ED8]',
    badgeBg: 'bg-blue-50 text-[#1D4ED8] border-blue-200',
    dotColor: 'bg-[#1D4ED8]',
  },
  van: {
    name: 'Ngữ Văn',
    shortName: 'Ngữ Văn',
    tagline: 'Đọc hiểu ngoài SGK, Nghị luận Xã hội & Nghị luận Văn học',
    accentText: 'text-[#9F1239]',
    accentBg: 'bg-[#9F1239]',
    accentBorder: 'border-[#9F1239]',
    badgeBg: 'bg-rose-50 text-[#9F1239] border-rose-200',
    dotColor: 'bg-[#9F1239]',
  },
  anh: {
    name: 'Tiếng Anh',
    shortName: 'Tiếng Anh',
    tagline: 'Biển báo, Sắp xếp đoạn văn, Ngữ pháp trọng tâm & Đọc – Viết',
    accentText: 'text-[#0F766E]',
    accentBg: 'bg-[#0F766E]',
    accentBorder: 'border-[#0F766E]',
    badgeBg: 'bg-teal-50 text-[#0F766E] border-teal-200',
    dotColor: 'bg-[#0F766E]',
  },
};

export { mathTopics, literatureTopics, englishTopics, examBlueprints, quizQuestions, pastExams };
