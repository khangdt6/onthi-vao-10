import React, { useState } from 'react';
import { BookOpen, CheckCircle2, ClipboardCheck, FileText, Layers, Search } from 'lucide-react';
import { allTopics, examBlueprints, subjectMeta } from '../data';
import type { SubjectId } from '../types/study';
import { RichText } from './RichText';

interface OverviewViewProps {
  completedIds: string[];
  completedExamCount: number;
  totalExamCount: number;
  onStartSubject: (subject: SubjectId) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenExams: () => void;
  onStartQuiz: () => void;
  onOpenSearch: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  completedIds,
  completedExamCount,
  totalExamCount,
  onStartSubject,
  onOpenTopic,
  onOpenExams,
  onStartQuiz,
  onOpenSearch,
}) => {
  const [blueprintTab, setBlueprintTab] = useState<SubjectId>('toan');

  const totalTopics = allTopics.length;
  const completedCount = completedIds.length;
  const progressPercent = Math.round((completedCount / totalTopics) * 100);

  const subjectStats = (['toan', 'van', 'anh'] as SubjectId[]).map((subject) => {
    const list = allTopics.filter((t) => t.subject === subject);
    const done = list.filter((t) => completedIds.includes(t.id)).length;
    return { subject, list, done, total: list.length };
  });

  const activeBlueprints = examBlueprints.filter((b) => b.subject === blueprintTab);

  return (
    <div className="mx-auto max-w-5xl pb-16">
      {/* Focused Academic Hero */}
      <section className="border-b border-slate-200 pb-8 pt-2">
        <div className="grid gap-8 lg:grid-cols-[1fr_290px] lg:items-end">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Hệ thống chuyên đề luyện thi vào lớp 10
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Không gian ôn luyện tập trung cho kỳ thi tuyển sinh lớp 10 (GDPT 2018): {totalTopics}{' '}
              chuyên đề chuẩn KaTeX (gồm cả Toán Chuyên), kho {totalExamCount} bộ đề thi chính thức
              & thi thử kèm 19 hình vẽ SVG chi tiết, quản lý tiến độ và tìm kiếm tức thì.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onStartSubject('toan')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                <BookOpen className="h-4 w-4" />
                Mở {totalTopics} chuyên đề
              </button>
              <button
                type="button"
                onClick={onOpenExams}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
              >
                <FileText className="h-4 w-4" />
                Quản lý {totalExamCount} đề thi
              </button>
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
              >
                <ClipboardCheck className="h-4 w-4" />
                Luyện nhanh
              </button>
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200"
              >
                <Search className="h-4 w-4" />
                Tìm kiếm (Ctrl+K)
              </button>
            </div>
          </div>

          {/* Personal Progress Box */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Tiến độ ôn tập của bạn</span>
              <span className="text-[#0F766E]">{progressPercent}%</span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
              <div>
                <div className="text-slate-500">Chuyên đề</div>
                <div className="font-bold text-[#0F172A]">
                  {completedCount} / {totalTopics}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Đề đã làm</div>
                <div className="font-bold text-emerald-700">
                  {completedExamCount} / {totalExamCount}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Subject Pillars */}
      <section className="mt-8">
        <h2 className="text-lg font-bold text-[#0F172A]">Ba môn thi công lập trọng điểm</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {subjectStats.map(({ subject, list, done, total }) => {
            const meta = subjectMeta[subject];
            return (
              <div
                key={subject}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${meta.badgeBg}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${meta.dotColor}`} />
                    {meta.name}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {done}/{total} chuyên đề
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{meta.tagline}</p>

                <ul className="mt-4 flex-1 space-y-1.5 border-t border-slate-100 pt-3.5">
                  {list.slice(0, 4).map((topic) => {
                    const checked = completedIds.includes(topic.id);
                    return (
                      <li key={topic.id}>
                        <button
                          type="button"
                          onClick={() => onOpenTopic(topic.id)}
                          className="group flex w-full items-start gap-2 rounded-md py-1 text-left text-xs text-slate-700 hover:text-[#0F172A]"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              checked ? 'text-emerald-600' : 'text-slate-300 group-hover:text-slate-400'
                            }`}
                          />
                          <span className="line-clamp-1 font-medium">
                            <RichText text={topic.title} inline />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  onClick={() => onStartSubject(subject)}
                  className={`mt-4 w-full rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${meta.badgeBg} hover:opacity-85`}
                >
                  Xem đủ {total} chuyên đề {meta.shortName}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* GDPT 2018 Exam Blueprint */}
      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#0F172A]">
              <Layers className="h-5 w-5 text-slate-500" />
              Cấu trúc đề thi vào 10 theo GDPT 2018
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Cập nhật ma trận đề tham khảo Hà Nội, TP.HCM và xu hướng ra đề toàn quốc.
            </p>
          </div>
          <div className="flex gap-1.5">
            {(['toan', 'van', 'anh'] as SubjectId[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setBlueprintTab(s)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  blueprintTab === s
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {subjectMeta[s].shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {activeBlueprints.map((bp, idx) => (
            <div
              key={idx}
              className={`rounded-lg border border-slate-200 bg-slate-50/50 p-4 ${
                activeBlueprints.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Khu vực: {bp.region}
                </h3>
                <span className="text-xs font-medium text-slate-600">
                  {bp.duration} · {bp.format}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                {bp.highlights.map((h, hIdx) => (
                  <li key={hIdx}>• {h}</li>
                ))}
              </ul>

              <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Phần / Bài</th>
                      <th className="px-3 py-2 font-semibold">Điểm</th>
                      <th className="px-3 py-2 font-semibold">Nội dung trọng tâm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bp.breakdown.map((row, rIdx) => (
                      <tr key={rIdx}>
                        <td className="whitespace-nowrap px-3 py-2 font-semibold text-[#0F172A]">
                          {row.part}
                        </td>
                        <td className="whitespace-nowrap px-3 py-2 font-medium text-slate-700">
                          {row.score}
                        </td>
                        <td className="px-3 py-2 text-slate-600">
                          <RichText text={row.detail} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Stage Study Roadmap */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#0F172A]">Lộ trình ôn tập 3 giai đoạn</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="text-xs font-bold text-[#1D4ED8]">Giai đoạn 1 · Xây nền chắc</div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Hoàn thành đủ lý thuyết, công thức và bài tập cơ bản ở cả {totalTopics} chuyên đề. Mục tiêu nắm chắc 7,5–8,0 điểm không sai câu nhận biết – thông hiểu.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="text-xs font-bold text-[#9F1239]">Giai đoạn 2 · Luyện dạng mới GDPT 2018</div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Tập trung vào Xác suất – Thống kê, Toán thực tế, Đọc hiểu ngữ liệu ngoài SGK và Biển báo / Sắp xếp đoạn văn Tiếng Anh.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="text-xs font-bold text-[#0F766E]">Giai đoạn 3 · Tổng luyện đề bấm giờ</div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Làm đề trọn vẹn theo đúng khung thời gian (120p Toán/Văn, 60p Anh), rà soát lỗi trình bày và ghi sổ tay các lỗi sai hay gặp.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
