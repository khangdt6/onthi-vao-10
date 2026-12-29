import React from 'react';
import { Bookmark, BookOpen, CheckCircle2, FileText } from 'lucide-react';
import { allTopics, subjectMeta } from '../data';
import type { PastExam } from '../types/study';
import { RichText } from './RichText';

interface SavedManagerViewProps {
  allExams: PastExam[];
  completedTopics: string[];
  bookmarkedTopics: string[];
  completedExams: string[];
  bookmarkedExams: string[];
  onOpenTopic: (topicId: string) => void;
  onOpenExam: (examId: string) => void;
  onToggleTopicBookmark: (topicId: string) => void;
  onToggleExamBookmark: (examId: string) => void;
}

export const SavedManagerView: React.FC<SavedManagerViewProps> = ({
  allExams,
  completedTopics,
  bookmarkedTopics,
  completedExams,
  bookmarkedExams,
  onOpenTopic,
  onOpenExam,
  onToggleTopicBookmark,
  onToggleExamBookmark,
}) => {
  const savedTopics = allTopics.filter((t) => bookmarkedTopics.includes(t.id));
  const savedExams = allExams.filter((e) => bookmarkedExams.includes(e.id));

  return (
    <div className="mx-auto max-w-5xl pb-16">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
          Quản lý học tập & Danh sách đã lưu
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Theo dõi toàn bộ chuyên đề, đề thi đã đánh dấu để ôn lại trước ngày thi. Dữ liệu tự động
          lưu trên trình duyệt của bạn.
        </p>
      </div>

      {/* 4 Stat Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">Chuyên đề đã ôn xong</div>
          <div className="mt-1.5 text-2xl font-extrabold text-[#0F172A]">
            {completedTopics.length}
            <span className="text-sm font-medium text-slate-400"> / {allTopics.length}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">Đề thi đã luyện xong</div>
          <div className="mt-1.5 text-2xl font-extrabold text-emerald-700">
            {completedExams.length}
            <span className="text-sm font-medium text-slate-400"> / {allExams.length}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">Chuyên đề đã lưu</div>
          <div className="mt-1.5 text-2xl font-extrabold text-amber-600">
            {savedTopics.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">Đề thi đã lưu</div>
          <div className="mt-1.5 text-2xl font-extrabold text-amber-600">
            {savedExams.length}
          </div>
        </div>
      </div>

      {/* Saved Topics */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
          <BookOpen className="h-4 w-4 text-slate-500" />
          Chuyên đề đã lưu ({savedTopics.length})
        </h2>
        {savedTopics.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Chưa có chuyên đề nào được lưu. Bấm nút <strong>Lưu chuyên đề</strong> ở góc trên khi
            đọc bài để ghim lại những phần cần ôn kỹ.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {savedTopics.map((topic) => {
              const meta = subjectMeta[topic.subject];
              const done = completedTopics.includes(topic.id);
              return (
                <div
                  key={topic.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenTopic(topic.id)}
                    className="flex items-center gap-2.5 text-left hover:text-[#0F766E]"
                  >
                    <span
                      className={`rounded border px-2 py-0.5 text-xs font-semibold ${meta.badgeBg}`}
                    >
                      {meta.shortName} · CĐ {topic.order}
                    </span>
                    <span className="text-sm font-semibold text-[#0F172A]">
                      <RichText text={topic.title} inline />
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleTopicBookmark(topic.id)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-rose-600"
                  >
                    <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    Bỏ lưu
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Saved Exams */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
          <FileText className="h-4 w-4 text-slate-500" />
          Đề thi đã lưu ({savedExams.length})
        </h2>
        {savedExams.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Chưa có đề thi nào được lưu. Bấm biểu tượng đánh dấu trong <strong>Kho đề thi</strong>{' '}
            để tạo danh sách đề cần làm tuần này.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {savedExams.map((exam) => {
              const meta = subjectMeta[exam.subject];
              const done = completedExams.includes(exam.id);
              return (
                <div
                  key={exam.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenExam(exam.id)}
                    className="flex items-center gap-2.5 text-left hover:text-[#0F766E]"
                  >
                    <span
                      className={`rounded border px-2 py-0.5 text-xs font-semibold ${meta.badgeBg}`}
                    >
                      {meta.shortName} · {exam.region}
                    </span>
                    <span className="text-sm font-semibold text-[#0F172A]">{exam.title}</span>
                    {done && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleExamBookmark(exam.id)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-rose-600"
                  >
                    <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    Bỏ lưu
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
