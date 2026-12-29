import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Circle,
  Printer,
  Lightbulb,
  Eye,
  EyeOff,
  AlertTriangle,
  Sparkles,
  BookOpen,
  FileCheck2,
  ChevronLeft,
  ChevronRight,
  StickyNote,
} from 'lucide-react';
import type { StudyTopic } from '../types/study';
import { subjectMeta } from '../data';
import { RichText } from './RichText';

interface TopicDetailViewProps {
  topic: StudyTopic;
  isCompleted: boolean;
  isBookmarked: boolean;
  completedProblems: string[];
  topicNote: string;
  onToggleComplete: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  onToggleProblemComplete: (problemId: string) => void;
  onChangeTopicNote: (topicId: string, note: string) => void;
  prevTopic?: StudyTopic;
  nextTopic?: StudyTopic;
  onSelectTopic: (topicId: string) => void;
}

type DetailTab = 'theory' | 'practice' | 'tips';

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  isCompleted,
  isBookmarked,
  completedProblems,
  topicNote,
  onToggleComplete,
  onToggleBookmark,
  onToggleProblemComplete,
  onChangeTopicNote,
  prevTopic,
  nextTopic,
  onSelectTopic,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('theory');
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const meta = subjectMeta[topic.subject];

  const toggleHint = (id: string) => {
    setOpenHints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSolution = (id: string) => {
    setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <article className="print-full mx-auto max-w-3xl pb-16">
      {/* Header */}
      <header className="border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${meta.badgeBg}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${meta.dotColor}`} />
              {meta.name} · Chuyên đề {topic.order}
            </span>
            <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
              Trọng số đề thi: {topic.examWeight}
            </span>
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleBookmark(topic.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isBookmarked
                  ? 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
              {isBookmarked ? 'Đã lưu' : 'Lưu bài'}
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(topic.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isCompleted
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
              {isCompleted ? 'Đã ôn xong' : 'Đánh dấu đã ôn'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              title="In hoặc lưu chuyên đề ra PDF"
            >
              <Printer className="h-4 w-4" />
              In / PDF
            </button>
          </div>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          <RichText text={topic.title} inline />
        </h1>
        <p className="mt-2 text-base text-slate-600">
          <RichText text={topic.subtitle} inline />
        </p>

        <div className="mt-4 rounded-xl border border-slate-200/80 bg-white p-4 text-sm text-slate-700">
          <RichText text={topic.summary} />
        </div>
      </header>

      {/* Section Tabs */}
      <div className="no-print mt-6 flex gap-1 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab('theory')}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === 'theory'
              ? `${meta.accentBorder} ${meta.accentText}`
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          Lý thuyết & Công thức
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('practice')}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === 'practice'
              ? `${meta.accentBorder} ${meta.accentText}`
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileCheck2 className="h-4 w-4" />
          Bài tập & Lời giải ({topic.problems.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('tips')}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === 'tips'
              ? `${meta.accentBorder} ${meta.accentText}`
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <AlertTriangle className="h-4 w-4" />
          Lỗi sai & Mẹo thi
        </button>
      </div>

      {/* Tab 1: Theory & Formulas */}
      <div className={`mt-6 space-y-6 ${activeTab === 'theory' ? 'block' : 'hidden print:block'}`}>
          {topic.theorySections.map((section, idx) => (
            <section
              key={idx}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <h2 className="text-base font-bold text-[#0F172A]">
                <RichText text={section.heading} inline />
              </h2>
              <ul className="mt-3.5 space-y-3">
                {section.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex gap-3 text-[15px] text-slate-700">
                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${meta.dotColor}`}
                    />
                    <div className="min-w-0 flex-1">
                      <RichText text={point} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {topic.keyFormulas.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
              <h2 className="text-base font-bold text-[#0F172A]">
                Công thức & Cấu trúc cần ghi nhớ
              </h2>
              <div className="mt-4 space-y-3">
                {topic.keyFormulas.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200 bg-white p-4"
                  >
                    <div className="text-xs font-semibold text-slate-500">
                      <RichText text={item.title} inline />
                    </div>
                    <div className="mt-1.5 text-[15px] font-medium text-[#0F172A]">
                      <RichText text={item.formula} />
                    </div>
                    {item.note && (
                      <div className="mt-2 border-t border-slate-100 pt-2 text-xs text-slate-600">
                        <RichText text={item.note} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
      </div>

      {/* Tab 2: Practice Problems */}
      <div className={`mt-6 space-y-6 ${activeTab === 'practice' ? 'block' : 'hidden print:block'}`}>
          {topic.problems.map((problem, idx) => {
            const showHint = !!openHints[problem.id];
            const showSolution = !!openSolutions[problem.id];

            return (
              <section
                key={problem.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                      Bài {idx + 1}
                    </span>
                    <span className="rounded border border-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600">
                      {problem.difficulty}
                    </span>
                  </div>
                  {problem.source && (
                    <span className="text-xs text-slate-500">{problem.source}</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleProblemComplete(problem.id)}
                    className={`no-print inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      completedProblems.includes(problem.id)
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {completedProblems.includes(problem.id) ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã làm bài này
                      </>
                    ) : (
                      <>
                        <Circle className="h-3.5 w-3.5" />
                        Đánh dấu đã làm
                      </>
                    )}
                  </button>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#0F172A]">
                  <RichText text={problem.title} inline />
                </h3>

                {problem.excerpt && (
                  <blockquote className="font-reading mt-3 whitespace-pre-line rounded-lg border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-[15px] italic leading-relaxed text-slate-800">
                    {problem.excerpt}
                  </blockquote>
                )}

                <div className="mt-3 text-[15px] text-slate-800">
                  <RichText text={problem.prompt} />
                </div>

                {/* Action buttons */}
                <div className="no-print mt-5 flex flex-wrap items-center gap-2.5">
                  {problem.hints.length > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleHint(problem.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý hướng giải'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleSolution(problem.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 ${meta.accentBg}`}
                  >
                    {showSolution ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Ẩn lời giải chi tiết
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        Xem lời giải chi tiết
                      </>
                    )}
                  </button>
                </div>

                {/* Hints Box */}
                {showHint && (
                  <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/60 p-4 text-sm text-amber-950">
                    <div className="font-semibold">Gợi ý tư duy:</div>
                    <ul className="mt-2 space-y-1.5">
                      {problem.hints.map((hint, hIdx) => (
                        <li key={hIdx} className="flex gap-2">
                          <span className="font-bold">•</span>
                          <RichText text={hint} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Solution Box */}
                {showSolution && (
                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
                    <div className="text-xs font-bold text-slate-500">
                      Lời giải tham khảo chi tiết
                    </div>
                    <div className="mt-3 space-y-3 text-[15px] text-slate-800">
                      {problem.solution.map((step, sIdx) => (
                        <RichText key={sIdx} text={step} />
                      ))}
                    </div>
                    <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-900">
                      <span className="font-bold">Đáp số / Kết luận: </span>
                      <RichText text={problem.answer} inline />
                    </div>
                  </div>
                )}
              </section>
            );
          })}
      </div>

      {/* Tab 3: Common Mistakes & Exam Tips */}
      <div className={`mt-6 grid gap-5 sm:grid-cols-2 ${activeTab === 'tips' ? 'grid' : 'hidden print:grid'}`}>
          <section className="rounded-xl border border-rose-200 bg-rose-50/40 p-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-rose-900">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              Lỗi sai dễ mất điểm
            </h2>
            <ul className="mt-3.5 space-y-3 text-sm text-slate-700">
              {topic.commonMistakes.map((mistake, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-bold text-rose-600">✕</span>
                  <RichText text={mistake} />
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-emerald-900">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              Mẹo làm bài phòng thi
            </h2>
            <ul className="mt-3.5 space-y-3 text-sm text-slate-700">
              {topic.examTips.map((tip, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-bold text-emerald-600">✓</span>
                  <RichText text={tip} />
                </li>
              ))}
            </ul>
          </section>
      </div>

      {/* Personal Study Note (Saved locally on device) */}
      <section className="no-print mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
            <StickyNote className="h-4 w-4 text-amber-600" />
            Ghi chú cá nhân cho chuyên đề này (tự động lưu trên máy)
          </h2>
          {topicNote.trim() && (
            <span className="text-[11px] font-medium text-emerald-700">Đã lưu trên trình duyệt</span>
          )}
        </div>
        <textarea
          value={topicNote}
          onChange={(e) => onChangeTopicNote(topic.id, e.target.value)}
          rows={3}
          placeholder="Ghi lại điểm cần nhớ, lỗi hay sai hoặc trạng thái ôn tập (VD: Đã nắm chắc công thức, cần làm thêm bài câu c)..."
          className="mt-3 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none"
        />
      </section>

      {/* Bottom Prev / Next Navigation */}
      <nav className="no-print mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => {
              onSelectTopic(prevTopic.id);
              setActiveTab('theory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex max-w-[48%] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-left transition-colors hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4 shrink-0 text-slate-400" />
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500">Chuyên đề trước</div>
              <div className="truncate text-sm font-semibold text-slate-800">
                <RichText text={prevTopic.title} inline />
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTopic ? (
          <button
            type="button"
            onClick={() => {
              onSelectTopic(nextTopic.id);
              setActiveTab('theory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex max-w-[48%] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-right transition-colors hover:bg-slate-50"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500">Chuyên đề tiếp theo</div>
              <div className="truncate text-sm font-semibold text-slate-800">
                <RichText text={nextTopic.title} inline />
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
          </button>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
};
