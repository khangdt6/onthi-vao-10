import React, { useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  StickyNote,
  Upload,
} from 'lucide-react';
import { allTopics, subjectMeta } from '../data';
import type { PastExam } from '../types/study';
import { RichText } from './RichText';

interface SavedManagerViewProps {
  allExams: PastExam[];
  completedTopics: string[];
  bookmarkedTopics: string[];
  completedProblems: string[];
  completedExams: string[];
  bookmarkedExams: string[];
  topicNotes: Record<string, string>;
  examNotes: Record<string, string>;
  onOpenTopic: (topicId: string) => void;
  onOpenExam: (examId: string) => void;
  onToggleTopicBookmark: (topicId: string) => void;
  onToggleExamBookmark: (examId: string) => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => boolean;
}

export const SavedManagerView: React.FC<SavedManagerViewProps> = ({
  allExams,
  completedTopics,
  bookmarkedTopics,
  completedProblems,
  completedExams,
  bookmarkedExams,
  topicNotes,
  examNotes,
  onOpenTopic,
  onOpenExam,
  onToggleTopicBookmark,
  onToggleExamBookmark,
  onExportJson,
  onImportJson,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMessage, setImportMessage] = useState<string | null>(null);

  const totalProblems = allTopics.reduce((acc, t) => acc + t.problems.length, 0);
  const okTopics = allTopics.filter((t) => completedTopics.includes(t.id));
  const doneExams = allExams.filter((e) => completedExams.includes(e.id));
  const savedTopics = allTopics.filter((t) => bookmarkedTopics.includes(t.id));
  const savedExams = allExams.filter((e) => bookmarkedExams.includes(e.id));

  const notedTopics = allTopics.filter((t) => (topicNotes[t.id] ?? '').trim().length > 0);
  const notedExams = allExams.filter((e) => (examNotes[e.id] ?? '').trim().length > 0);
  const totalNotes = notedTopics.length + notedExams.length;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result ?? ''));
      setImportMessage(
        ok
          ? 'Đã khôi phục toàn bộ tiến độ & ghi chú thành công!'
          : 'File không hợp lệ. Hãy chọn đúng file sao lưu .json đã xuất từ ứng dụng.'
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-5xl pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Quản lý tiến độ, Ghi chú & Sổ tay trên máy
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Theo dõi những chuyên đề đã OK, từng bài tập & đề thi đã làm, cùng sổ tay ghi chú cá
            nhân được lưu trực tiếp trên máy tính của bạn.
          </p>
        </div>

        {/* Backup / Restore on Local Machine */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#115E59]"
          >
            <Download className="h-3.5 w-3.5" />
            Lưu bản sao lưu (.json)
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
          >
            <Upload className="h-3.5 w-3.5" />
            Khôi phục từ máy
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {importMessage && (
        <div className="mt-4 rounded-lg border border-teal-200 bg-teal-50 px-4 py-2.5 text-xs font-medium text-teal-900">
          {importMessage}
        </div>
      )}

      {/* 4 Stat Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">Chuyên đề đã OK</div>
          <div className="mt-1.5 text-2xl font-extrabold text-[#0F766E]">
            {completedTopics.length}
            <span className="text-sm font-medium text-slate-400"> / {allTopics.length}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">Bài tập chuyên đề đã làm</div>
          <div className="mt-1.5 text-2xl font-extrabold text-[#1D4ED8]">
            {completedProblems.length}
            <span className="text-sm font-medium text-slate-400"> / {totalProblems}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">Đề thi đã hoàn thành</div>
          <div className="mt-1.5 text-2xl font-extrabold text-emerald-700">
            {completedExams.length}
            <span className="text-sm font-medium text-slate-400"> / {allExams.length}</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">Ghi chú cá nhân đã lưu</div>
          <div className="mt-1.5 text-2xl font-extrabold text-amber-600">{totalNotes}</div>
        </div>
      </div>

      {/* Personal Take-Notes Notebook */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
          <StickyNote className="h-4 w-4 text-amber-600" />
          Sổ tay Ghi chú cá nhân ({totalNotes})
        </h2>
        {totalNotes === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Chưa có ghi chú nào. Bạn có thể ghi chú trực tiếp ở cuối mỗi <strong>Chuyên đề</strong>{' '}
            hoặc mỗi <strong>Đề thi</strong> để tổng hợp lỗi hay sai tại đây.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {notedTopics.map((topic) => (
              <div
                key={`note-${topic.id}`}
                className="rounded-lg border border-amber-200/80 bg-amber-50/40 p-3.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenTopic(topic.id)}
                  className="text-xs font-bold text-[#0F172A] hover:text-[#0F766E]"
                >
                  [{subjectMeta[topic.subject].shortName} · CĐ {topic.order}]{' '}
                  <RichText text={topic.title} inline />
                </button>
                <p className="mt-1.5 whitespace-pre-line text-sm text-slate-700">
                  {topicNotes[topic.id]}
                </p>
              </div>
            ))}
            {notedExams.map((exam) => (
              <div
                key={`note-${exam.id}`}
                className="rounded-lg border border-teal-200/80 bg-teal-50/40 p-3.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenExam(exam.id)}
                  className="text-xs font-bold text-[#0F172A] hover:text-[#0F766E]"
                >
                  [Đề thi · {exam.region}] {exam.title}
                </button>
                <p className="mt-1.5 whitespace-pre-line text-sm text-slate-700">
                  {examNotes[exam.id]}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Completed Topics & Completed Exams */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Chuyên đề đã OK ({okTopics.length}/{allTopics.length})
          </h2>
          {okTopics.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Chưa đánh dấu chuyên đề nào đã OK. Mở từng chuyên đề và bấm nút{' '}
              <strong>Đánh dấu đã ôn</strong> sau khi nắm vững.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {okTopics.map((topic) => (
                <li key={topic.id} className="py-2">
                  <button
                    type="button"
                    onClick={() => onOpenTopic(topic.id)}
                    className="flex w-full items-center gap-2 text-left text-xs font-semibold text-slate-700 hover:text-[#0F766E]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span className="truncate">
                      {subjectMeta[topic.subject].shortName} CĐ {topic.order}:{' '}
                      <RichText text={topic.title} inline />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
            <FileText className="h-4 w-4 text-emerald-600" />
            Đề thi đã làm ({doneExams.length}/{allExams.length})
          </h2>
          {doneExams.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Chưa có đề thi nào được đánh dấu đã làm.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {doneExams.map((exam) => (
                <li key={exam.id} className="py-2">
                  <button
                    type="button"
                    onClick={() => onOpenExam(exam.id)}
                    className="flex w-full items-center gap-2 text-left text-xs font-semibold text-slate-700 hover:text-[#0F766E]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span className="truncate">
                      [{exam.region}] {exam.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Saved Bookmarks */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
          <BookOpen className="h-4 w-4 text-slate-500" />
          Danh sách đã lưu ({savedTopics.length + savedExams.length})
        </h2>
        {savedTopics.length === 0 && savedExams.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Chưa có mục nào được lưu. Bấm biểu tượng Bookmark ở chuyên đề hoặc đề thi để ghim vào
            đây.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {savedTopics.map((topic) => (
              <div
                key={topic.id}
                className="flex flex-wrap items-center justify-between gap-3 py-2.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenTopic(topic.id)}
                  className="text-left text-sm font-semibold text-[#0F172A] hover:text-[#0F766E]"
                >
                  [{subjectMeta[topic.subject].shortName} · CĐ {topic.order}]{' '}
                  <RichText text={topic.title} inline />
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
            ))}
            {savedExams.map((exam) => (
              <div
                key={exam.id}
                className="flex flex-wrap items-center justify-between gap-3 py-2.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenExam(exam.id)}
                  className="text-left text-sm font-semibold text-[#0F172A] hover:text-[#0F766E]"
                >
                  [Đề · {exam.region}] {exam.title}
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
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
