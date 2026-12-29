import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar,
  Clock,
  Eye,
  EyeOff,
  FileCheck,
  Loader2,
  MapPin,
  Printer,
  Search,
} from 'lucide-react';
import { pastExams as flagshipExams, subjectMeta } from '../data';
import type { PastExam, SubjectId } from '../types/study';
import { RichText } from './RichText';
import { ExamDiagram } from './ExamDiagram';

type RegionGroup = 'all' | 'Hà Nội' | 'TP.HCM' | 'Đà Nẵng' | 'Tỉnh/thành khác' | 'Chuyên Anh' | 'Toàn quốc';

const PAGE_SIZE = 20;

export const PastExamsView: React.FC = () => {
  const [extraExams, setExtraExams] = useState<PastExam[]>([]);
  const [loadingExtra, setLoadingExtra] = useState(true);
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [regionFilter, setRegionFilter] = useState<RegionGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string>(flagshipExams[0].id);
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    fetch('/data/extracted-exams.json')
      .then((res) => (res.ok ? res.json() : []))
      .then((data: PastExam[]) => {
        if (active && Array.isArray(data)) {
          setExtraExams(data);
        }
      })
      .catch(() => {
        // Fallback to flagship exams if offline
      })
      .finally(() => {
        if (active) setLoadingExtra(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const allExams = useMemo(() => [...flagshipExams, ...extraExams], [extraExams]);

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allExams.filter((exam) => {
      const matchSub = subjectFilter === 'all' || exam.subject === subjectFilter;
      if (!matchSub) return false;

      let matchReg = true;
      if (regionFilter === 'Hà Nội') matchReg = exam.region === 'Hà Nội';
      else if (regionFilter === 'TP.HCM') matchReg = exam.region === 'TP.HCM';
      else if (regionFilter === 'Đà Nẵng') matchReg = exam.region === 'Đà Nẵng';
      else if (regionFilter === 'Chuyên Anh') matchReg = exam.region === 'Chuyên Anh';
      else if (regionFilter === 'Toàn quốc') matchReg = exam.region === 'Toàn quốc';
      else if (regionFilter === 'Tỉnh/thành khác') {
        matchReg = !['Hà Nội', 'TP.HCM', 'Đà Nẵng', 'Chuyên Anh', 'Toàn quốc'].includes(
          exam.region
        );
      }
      if (!matchReg) return false;

      if (!q) return true;
      return (
        exam.title.toLowerCase().includes(q) ||
        exam.region.toLowerCase().includes(q) ||
        exam.overview.toLowerCase().includes(q) ||
        (exam.sourcePdf ?? '').toLowerCase().includes(q)
      );
    });
  }, [allExams, subjectFilter, regionFilter, searchQuery]);

  const currentExam =
    filteredExams.find((e) => e.id === selectedId) ?? filteredExams[0] ?? flagshipExams[0];

  const meta = subjectMeta[currentExam.subject];

  const toggleSectionSolution = (key: string) => {
    setOpenSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const setAllSolutionsForCurrent = (open: boolean) => {
    const next: Record<string, boolean> = { ...openSolutions };
    currentExam.sections.forEach((_, idx) => {
      next[`${currentExam.id}-${idx}`] = open;
    });
    setOpenSolutions(next);
  };

  const visibleExams = filteredExams.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-7xl pb-16">
      <div className="no-print border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Kho đề thi tuyển sinh vào 10 ({allExams.length} bộ đề)
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Trích xuất đầy đủ từ 10 tài liệu PDF tuyển sinh 2024–2027 (Toán, Ngữ Văn, Tiếng Anh &
              Chuyên Anh), gồm 11 đề trọng điểm có 15 hình vẽ SVG chuẩn tọa độ + 130 đề luyện tập
              nguyên văn.
            </p>
          </div>
          {loadingExtra && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Đang tải thêm 130 bộ đề từ PDF...
            </span>
          )}
        </div>

        {/* Search & Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Tìm tỉnh, trường, tên đề, PDF..."
              className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Tất cả (${allExams.length})` },
                { id: 'toan', label: 'Toán' },
                { id: 'van', label: 'Ngữ Văn' },
                { id: 'anh', label: 'Tiếng Anh' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSubjectFilter(item.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  subjectFilter === item.id
                    ? 'border-[#0F172A] bg-[#0F172A] text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-slate-200 sm:inline-block" />

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                'all',
                'Hà Nội',
                'TP.HCM',
                'Đà Nẵng',
                'Tỉnh/thành khác',
                'Chuyên Anh',
                'Toàn quốc',
              ] as RegionGroup[]
            ).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => {
                  setRegionFilter(reg);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  regionFilter === reg
                    ? 'border-slate-800 bg-slate-100 text-[#0F172A]'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {reg === 'all' ? 'Mọi khu vực' : reg}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredExams.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Không tìm thấy đề thi khớp bộ lọc hiện tại. Hãy xóa từ khóa tìm kiếm hoặc chọn "Mọi khu
          vực".
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-[320px_1fr]">
          {/* Exam List Sidebar */}
          <aside className="no-print space-y-2 lg:sticky lg:top-20 lg:h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1">
            <div className="px-1 text-[11px] font-semibold text-slate-500">
              Hiển thị {visibleExams.length} / {filteredExams.length} đề phù hợp
            </div>
            {visibleExams.map((exam) => {
              const eMeta = subjectMeta[exam.subject];
              const isActive = exam.id === currentExam.id;
              return (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(exam.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex w-full flex-col rounded-xl border p-3.5 text-left transition-colors ${
                    isActive
                      ? 'border-slate-300 bg-white shadow-xs'
                      : 'border-transparent hover:bg-white/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-semibold ${eMeta.badgeBg}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${eMeta.dotColor}`} />
                      {eMeta.shortName} · {exam.region}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">{exam.year}</span>
                  </div>
                  <div
                    className={`mt-2 text-xs leading-snug ${
                      isActive ? 'font-bold text-[#0F172A]' : 'font-medium text-slate-700'
                    }`}
                  >
                    {exam.title}
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-500">{exam.badge}</div>
                </button>
              );
            })}

            {visibleCount < filteredExams.length && (
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Tải thêm {Math.min(PAGE_SIZE, filteredExams.length - visibleCount)} đề nữa (còn{' '}
                {filteredExams.length - visibleCount})
              </button>
            )}
          </aside>

          {/* Exam Reader */}
          <article className="print-full min-w-0">
            <header className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${meta.badgeBg}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${meta.dotColor}`} />
                  {meta.name} · {currentExam.badge}
                </span>

                <div className="no-print flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAllSolutionsForCurrent(true)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Mở hết đáp án
                  </button>
                  <button
                    type="button"
                    onClick={() => setAllSolutionsForCurrent(false)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    Ẩn hết
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    In đề
                  </button>
                </div>
              </div>

              <h2 className="mt-3 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                {currentExam.title}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {currentExam.region}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  Năm học {currentExam.year} ({currentExam.examDate})
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  Thời gian: {currentExam.duration}
                </span>
              </div>

              <p className="mt-3.5 border-t border-slate-100 pt-3.5 text-sm leading-relaxed text-slate-600">
                <RichText text={currentExam.overview} inline />
              </p>
              {currentExam.sourcePdf && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                  <FileCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Trích chuẩn từ tài liệu: {currentExam.sourcePdf}
                </div>
              )}
            </header>

            <div className="mt-5 space-y-5">
              {currentExam.sections.map((sec, idx) => {
                const solKey = `${currentExam.id}-${idx}`;
                const isOpen = !!openSolutions[solKey];
                return (
                  <section
                    key={solKey}
                    className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <h3 className="text-base font-bold text-[#0F172A]">
                        <RichText text={sec.partTitle} inline />
                      </h3>
                      <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {sec.score}
                      </span>
                    </div>

                    {sec.excerpt && (
                      <blockquote className="font-reading mt-3.5 whitespace-pre-line rounded-lg border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm italic leading-relaxed text-slate-800">
                        {sec.excerpt}
                      </blockquote>
                    )}

                    <div className="mt-3.5 text-[15px] text-slate-800">
                      <RichText text={sec.question} />
                    </div>

                    {sec.diagrams && sec.diagrams.length > 0 && (
                      <div
                        className={`mt-4 grid gap-4 ${
                          sec.diagrams.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {sec.diagrams.map((diag) => (
                          <ExamDiagram key={diag.id} id={diag.id} caption={diag.caption} />
                        ))}
                      </div>
                    )}

                    <div className="no-print mt-4">
                      <button
                        type="button"
                        onClick={() => toggleSectionSolution(solKey)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 ${meta.accentBg}`}
                      >
                        {isOpen ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            Ẩn hướng dẫn giải
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            Xem hướng dẫn giải chi tiết
                          </>
                        )}
                      </button>
                    </div>

                    <div
                      className={`mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5 ${
                        isOpen ? 'block' : 'hidden print:block'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-500">
                        Hướng dẫn giải & Gợi ý chấm điểm
                      </div>
                      <div className="mt-3 space-y-3 text-[15px] text-slate-800">
                        {sec.solution.map((step, sIdx) => (
                          <RichText key={sIdx} text={step} />
                        ))}
                      </div>
                      {sec.finalAnswer && (
                        <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-900">
                          <span className="font-bold">Đáp số / Chốt ý: </span>
                          <RichText text={sec.finalAnswer} inline />
                        </div>
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          </article>
        </div>
      )}
    </div>
  );
};
