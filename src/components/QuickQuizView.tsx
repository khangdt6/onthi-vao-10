import React, { useState, useMemo } from 'react';
import { CheckCircle2, XCircle, RotateCcw, BookOpen } from 'lucide-react';
import { quizQuestions, subjectMeta } from '../data';
import type { SubjectId } from '../types/study';
import { RichText } from './RichText';

interface QuickQuizViewProps {
  onOpenTopic: (topicId: string) => void;
}

export const QuickQuizView: React.FC<QuickQuizViewProps> = ({ onOpenTopic }) => {
  const [filter, setFilter] = useState<'all' | SubjectId>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const filteredQuestions = useMemo(() => {
    if (filter === 'all') return quizQuestions;
    return quizQuestions.filter((q) => q.subject === filter);
  }, [filter]);

  const answeredCount = filteredQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = filteredQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (answers[questionId] !== undefined) return; // Lock after answering
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <div className="mx-auto max-w-4xl pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Luyện đề nhanh theo chuẩn GDPT 2018
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Chọn đáp án để nhận chấm điểm tức thì, xem giải thích chi tiết và mở nhanh lại chuyên đề gốc.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Làm lại từ đầu
        </button>
      </div>

      {/* Filter & Score bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `Tất cả (${quizQuestions.length})` },
              { id: 'toan', label: 'Toán học' },
              { id: 'van', label: 'Ngữ Văn' },
              { id: 'anh', label: 'Tiếng Anh' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                filter === item.id
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm">
          <span className="text-slate-500">
            Đã làm: <strong className="text-[#0F172A]">{answeredCount}/{filteredQuestions.length}</strong>
          </span>
          <span className="h-4 w-px bg-slate-200" />
          <span className="text-emerald-700">
            Đúng: <strong>{correctCount}</strong>
          </span>
        </div>
      </div>

      {/* Question List */}
      <div className="mt-6 space-y-5">
        {filteredQuestions.map((q, qIdx) => {
          const userChoice = answers[q.id];
          const isAnswered = userChoice !== undefined;
          const meta = subjectMeta[q.subject];

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400">Câu {qIdx + 1}</span>
                  <span
                    className={`rounded border px-2 py-0.5 text-xs font-semibold ${meta.badgeBg}`}
                  >
                    {meta.shortName}
                  </span>
                  <span className="text-xs text-slate-500">{q.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTopic(q.topicId)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0F172A]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Xem lại chuyên đề
                </button>
              </div>

              {q.passage && (
                <div className="mt-3 whitespace-pre-line rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                  {q.passage}
                </div>
              )}

              <div className="mt-3 text-[15px] font-semibold text-[#0F172A]">
                <RichText text={q.question} />
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => {
                  const isCorrect = oIdx === q.correctIndex;
                  const isSelected = userChoice === oIdx;

                  let style =
                    'border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50';
                  if (isAnswered) {
                    if (isCorrect) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                    } else if (isSelected && !isCorrect) {
                      style = 'border-rose-400 bg-rose-50 text-rose-950';
                    } else {
                      style = 'border-slate-200 bg-slate-50/50 text-slate-400';
                    }
                  }

                  const letter = String.fromCharCode(65 + oIdx);

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelect(q.id, oIdx)}
                      className={`flex items-start gap-3 rounded-lg border px-3.5 py-3 text-left text-sm transition-colors ${style}`}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 text-xs font-bold">
                        {letter}
                      </span>
                      <div className="min-w-0 flex-1">
                        <RichText text={opt} />
                      </div>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-700">
                  <span className="font-semibold text-[#0F172A]">Giải thích: </span>
                  <RichText text={q.explanation} className="mt-1" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
