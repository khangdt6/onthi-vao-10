import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Eye,
  EyeOff,
  FileCheck,
  Image as ImageIcon,
  LayoutGrid,
  Lightbulb,
  List,
  Loader2,
  MapPin,
  Printer,
  Search,
  Sparkles,
  StickyNote,
} from 'lucide-react';
import { subjectMeta } from '../data';
import type { PastExam, SubjectId } from '../types/study';
import { RichText } from './RichText';
import { ExamDiagram } from './ExamDiagram';

type RegionGroup =
  | 'all'
  | 'Hà Nội'
  | 'TP.HCM'
  | 'Đà Nẵng'
  | 'Tỉnh/thành khác'
  | 'Chuyên Toán'
  | 'Chuyên Anh'
  | 'Toàn quốc';

type StatusFilter = 'all' | 'with-svg' | 'bookmarked' | 'completed' | 'pending';

interface PastExamsViewProps {
  allExams: PastExam[];
  loadingExtra: boolean;
  selectedExamId: string | null;
  onSelectExam: (examId: string | null) => void;
  completedExamIds: string[];
  bookmarkedExamIds: string[];
  examNotes: Record<string, string>;
  onToggleExamComplete: (examId: string) => void;
  onToggleExamBookmark: (examId: string) => void;
  onChangeExamNote: (examId: string, note: string) => void;
}

const PAGE_SIZE = 24;

export const PastExamsView: React.FC<PastExamsViewProps> = ({
  allExams,
  loadingExtra,
  selectedExamId,
  onSelectExam,
  completedExamIds,
  bookmarkedExamIds,
  examNotes,
  onToggleExamComplete,
  onToggleExamBookmark,
  onChangeExamNote,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [regionFilter, setRegionFilter] = useState<RegionGroup>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allExams.filter((exam) => {
      if (subjectFilter !== 'all' && exam.subject !== subjectFilter) return false;

      if (regionFilter === 'Hà Nội' && exam.region !== 'Hà Nội') return false;
      if (regionFilter === 'TP.HCM' && exam.region !== 'TP.HCM') return false;
      if (regionFilter === 'Đà Nẵng' && exam.region !== 'Đà Nẵng') return false;
      if (regionFilter === 'Chuyên Toán' && exam.region !== 'Chuyên Toán') return false;
      if (regionFilter === 'Chuyên Anh' && exam.region !== 'Chuyên Anh') return false;
      if (regionFilter === 'Toàn quốc' && exam.region !== 'Toàn quốc') return false;
      if (
        regionFilter === 'Tỉnh/thành khác' &&
        ['Hà Nội', 'TP.HCM', 'Đà Nẵng', 'Chuyên Toán', 'Chuyên Anh', 'Toàn quốc'].includes(
          exam.region
        )
      ) {
        return false;
      }

      const hasSvg = exam.sections.some((s) => s.diagrams && s.diagrams.length > 0);
      if (statusFilter === 'with-svg' && !hasSvg) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedExamIds.includes(exam.id)) return false;
      if (statusFilter === 'completed' && !completedExamIds.includes(exam.id)) return false;
      if (statusFilter === 'pending' && completedExamIds.includes(exam.id)) return false;

      if (!q) return true;
      return (
        exam.title.toLowerCase().includes(q) ||
        exam.region.toLowerCase().includes(q) ||
        exam.year.toLowerCase().includes(q) ||
        exam.overview.toLowerCase().includes(q) ||
        (exam.sourcePdf ?? '').toLowerCase().includes(q)
      );
    });
  }, [allExams, subjectFilter, regionFilter, statusFilter, searchQuery, bookmarkedExamIds, completedExamIds]);

  const currentExam = selectedExamId
    ? allExams.find((e) => e.id === selectedExamId) ?? null
    : null;

  // --- MODE 2: FOCUSED EXAM READER ---
  if (currentExam) {
    const meta = subjectMeta[currentExam.subject];
    const isDone = completedExamIds.includes(currentExam.id);
    const isBookmarked = bookmarkedExamIds.includes(currentExam.id);
    const idxInList = filteredExams.findIndex((e) => e.id === currentExam.id);
    const prevExam = idxInList > 0 ? filteredExams[idxInList - 1] : undefined;
    const nextExam =
      idxInList >= 0 && idxInList < filteredExams.length - 1
        ? filteredExams[idxInList + 1]
        : undefined;

    const toggleSectionSolution = (key: string) => {
      setOpenSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const setAllSolutions = (open: boolean) => {
      const next: Record<string, boolean> = { ...openSolutions };
      currentExam.sections.forEach((_, idx) => {
        next[`${currentExam.id}-${idx}`] = open;
      });
      setOpenSolutions(next);
    };

    return (
      <article className="print-full mx-auto max-w-4xl pb-16">
        {/* Top Action Bar */}
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectExam(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách ({filteredExams.length} đề)
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleExamBookmark(currentExam.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                isBookmarked
                  ? 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
              {isBookmarked ? 'Đã lưu' : 'Lưu đề'}
            </button>
            <button
              type="button"
              onClick={() => onToggleExamComplete(currentExam.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                isDone
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
              {isDone ? 'Đã làm xong' : 'Đánh dấu đã làm'}
            </button>
            <button
              type="button"
              onClick={() => setAllSolutions(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Eye className="h-3.5 w-3.5" />
              Mở đáp án
            </button>
            <button
              type="button"
              onClick={() => setAllSolutions(false)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <EyeOff className="h-3.5 w-3.5" />
              Ẩn hết
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" />
              In đề
            </button>
          </div>
        </div>

        {/* Exam Header Card */}
        <header className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${meta.badgeBg}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${meta.dotColor}`} />
            {meta.name} · {currentExam.badge}
          </span>

          <h1 className="mt-3 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
            {currentExam.title}
          </h1>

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
              Trích từ: {currentExam.sourcePdf}
            </div>
          )}
        </header>

        {/* Sections */}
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
                  <h2 className="text-base font-bold text-[#0F172A]">
                    <RichText text={sec.partTitle} inline />
                  </h2>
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

                <div className="no-print mt-4 flex flex-wrap items-center gap-2.5">
                  {sec.hints && sec.hints.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHints((prev) => ({ ...prev, [solKey]: !prev[solKey] }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      {openHints[solKey] ? 'Ẩn gợi ý hướng làm' : 'Xem gợi ý hướng làm'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleSectionSolution(solKey)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 ${meta.accentBg}`}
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

                {sec.hints && sec.hints.length > 0 && openHints[solKey] && (
                  <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/60 p-4 text-sm text-amber-950">
                    <div className="font-semibold">Gợi ý tư duy trước khi giải:</div>
                    <ul className="mt-2 space-y-1.5">
                      {sec.hints.map((h, hIdx) => (
                        <li key={hIdx} className="flex gap-2">
                          <span className="font-bold">•</span>
                          <RichText text={h} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {sec.takeNotes && sec.takeNotes.length > 0 && (
                  <div className="mt-4 rounded-lg border border-teal-200 bg-teal-50/50 p-4 text-sm text-teal-950">
                    <div className="flex items-center gap-1.5 font-semibold text-[#0F766E]">
                      <Sparkles className="h-4 w-4" />
                      Take-note sư phạm · Lưu ý ăn điểm
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {sec.takeNotes.map((n, nIdx) => (
                        <li key={nIdx} className="flex gap-2">
                          <span className="font-bold text-[#0F766E]">✓</span>
                          <RichText text={n} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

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

        {/* Personal Exam Note (Saved on device) */}
        <section className="no-print mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
              <StickyNote className="h-4 w-4 text-amber-600" />
              Ghi chú cá nhân cho đề thi này (tự động lưu trên máy)
            </h2>
            {(examNotes[currentExam.id] ?? '').trim() && (
              <span className="text-[11px] font-medium text-emerald-700">Đã lưu trên trình duyệt</span>
            )}
          </div>
          <textarea
            value={examNotes[currentExam.id] ?? ''}
            onChange={(e) => onChangeExamNote(currentExam.id, e.target.value)}
            rows={3}
            placeholder="Ghi lại điểm tự chấm, thời gian làm bài hoặc câu làm sai để rút kinh nghiệm (VD: Đạt 8,5/10, cần ôn lại câu 4c hình học)..."
            className="mt-3 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none"
          />
        </section>

        {/* Prev / Next Exam Navigation */}
        <nav className="no-print mt-8 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
          {prevExam ? (
            <button
              type="button"
              onClick={() => {
                onSelectExam(prevExam.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex max-w-[48%] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 text-slate-400" />
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500">Đề trước</div>
                <div className="truncate text-xs font-semibold text-slate-800">
                  {prevExam.title}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextExam ? (
            <button
              type="button"
              onClick={() => {
                onSelectExam(nextExam.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex max-w-[48%] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-right hover:bg-slate-50"
            >
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500">Đề tiếp theo</div>
                <div className="truncate text-xs font-semibold text-slate-800">
                  {nextExam.title}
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
  }

  // --- MODE 1: MANAGEMENT CATALOG (TABLE / GRID) ---
  const visibleExams = filteredExams.slice(0, visibleCount);
  const doneCount = completedExamIds.length;
  const savedCount = bookmarkedExamIds.length;

  return (
    <div className="mx-auto max-w-6xl pb-16">
      {/* Header & KPI strip */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Quản lý kho đề tuyển sinh ({allExams.length} bộ đề)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Lọc nhanh theo môn, tỉnh/thành, đề có hình vẽ SVG hoặc trạng thái luyện tập của bạn.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          {loadingExtra && (
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Đang nạp 130 đề...
            </span>
          )}
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700">
            Đã làm: <strong className="text-emerald-700">{doneCount}</strong>/{allExams.length}
          </span>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700">
            Đã lưu: <strong className="text-amber-600">{savedCount}</strong>
          </span>
        </div>
      </div>

      {/* Unified Filter Toolbar */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search input */}
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Tìm tên đề, tỉnh/thành, trường THCS, năm học..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Region Select */}
          <select
            value={regionFilter}
            onChange={(e) => {
              setRegionFilter(e.target.value as RegionGroup);
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Lọc theo khu vực"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-slate-400 focus:outline-none"
          >
            <option value="all">Khu vực: Tất cả</option>
            <option value="Hà Nội">Hà Nội</option>
            <option value="TP.HCM">TP. Hồ Chí Minh</option>
            <option value="Đà Nẵng">Đà Nẵng</option>
            <option value="Tỉnh/thành khác">Tỉnh/thành khác (An Giang, Nghệ An, Huế...)</option>
            <option value="Chuyên Toán">Hệ Chuyên Toán (KHTN, PTNK, Trần Phú, Huế)</option>
            <option value="Chuyên Anh">Hệ Chuyên Anh</option>
            <option value="Toàn quốc">Bộ luyện thi toàn quốc</option>
          </select>

          {/* Status Select */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as StatusFilter);
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Lọc theo trạng thái"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-slate-400 focus:outline-none"
          >
            <option value="all">Trạng thái: Tất cả</option>
            <option value="with-svg">Chỉ đề có hình vẽ SVG</option>
            <option value="bookmarked">Đề đã lưu (Bookmark)</option>
            <option value="completed">Đề đã làm xong</option>
            <option value="pending">Đề chưa làm</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Dạng bảng quản lý"
            >
              <List className="h-3.5 w-3.5" />
              Bảng
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Dạng thẻ lưới"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Thẻ
            </button>
          </div>
        </div>

        {/* Subject Pills Row */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Tất cả (${allExams.length})` },
                { id: 'toan', label: `Toán (${allExams.filter((e) => e.subject === 'toan').length})` },
                { id: 'van', label: `Ngữ Văn (${allExams.filter((e) => e.subject === 'van').length})` },
                { id: 'anh', label: `Tiếng Anh (${allExams.filter((e) => e.subject === 'anh').length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSubjectFilter(tab.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  subjectFilter === tab.id
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-medium text-slate-500">
            Tìm thấy <strong className="text-[#0F172A]">{filteredExams.length}</strong> bộ đề
          </span>
        </div>
      </div>

      {/* Results Area */}
      {filteredExams.length === 0 ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            Không có bộ đề nào khớp điều kiện lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubjectFilter('all');
              setRegionFilter('all');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="mt-3 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : viewMode === 'table' ? (
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="w-10 px-3 py-3 text-center">Xong</th>
                  <th className="px-4 py-3">Tên bộ đề & Nguồn</th>
                  <th className="whitespace-nowrap px-3 py-3">Môn</th>
                  <th className="whitespace-nowrap px-3 py-3">Khu vực</th>
                  <th className="whitespace-nowrap px-3 py-3">Năm học</th>
                  <th className="w-28 px-3 py-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleExams.map((exam) => {
                  const meta = subjectMeta[exam.subject];
                  const isDone = completedExamIds.includes(exam.id);
                  const isSaved = bookmarkedExamIds.includes(exam.id);
                  const hasSvg = exam.sections.some((s) => s.diagrams && s.diagrams.length > 0);
                  return (
                    <tr
                      key={exam.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-3 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => onToggleExamComplete(exam.id)}
                          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-emerald-600"
                          aria-label={isDone ? 'Bỏ đánh dấu đã làm' : 'Đánh dấu đã làm'}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <Circle className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectExam(exam.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="group text-left"
                        >
                          <div className="flex flex-wrap items-center gap-2 font-semibold text-[#0F172A] group-hover:text-[#0F766E]">
                            <span>{exam.title}</span>
                            {hasSvg && (
                              <span className="inline-flex items-center gap-1 rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                                <ImageIcon className="h-3 w-3" />
                                Hình vẽ SVG
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500">{exam.badge}</div>
                        </button>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-semibold ${meta.badgeBg}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${meta.dotColor}`} />
                          {meta.shortName}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-xs font-medium text-slate-700">
                        {exam.region}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-500">
                        {exam.year}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onToggleExamBookmark(exam.id)}
                            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-amber-600"
                            aria-label={isSaved ? 'Bỏ lưu đề' : 'Lưu đề'}
                          >
                            <Bookmark
                              className={`h-4 w-4 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectExam(exam.id);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
                          >
                            Mở đề
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleExams.map((exam) => {
            const meta = subjectMeta[exam.subject];
            const isDone = completedExamIds.includes(exam.id);
            const isSaved = bookmarkedExamIds.includes(exam.id);
            const hasSvg = exam.sections.some((s) => s.diagrams && s.diagrams.length > 0);
            return (
              <div
                key={exam.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeBg}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${meta.dotColor}`} />
                    {meta.shortName} · {exam.region}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleExamBookmark(exam.id)}
                      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-amber-600"
                      aria-label="Lưu đề"
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleExamComplete(exam.id)}
                      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-emerald-600"
                      aria-label="Đánh dấu đã làm"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Circle className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <h3 className="mt-2.5 line-clamp-2 text-sm font-bold text-[#0F172A]">
                  {exam.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
                  {exam.overview}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span>{exam.year}</span>
                    {hasSvg && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-blue-50 px-1.5 py-0.5 font-semibold text-blue-700">
                        <ImageIcon className="h-3 w-3" /> SVG
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectExam(exam.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="rounded-md bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Làm đề
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Load More */}
      {visibleCount < filteredExams.length && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
          >
            Xem thêm {Math.min(PAGE_SIZE, filteredExams.length - visibleCount)} bộ đề (còn{' '}
            {filteredExams.length - visibleCount} đề)
          </button>
        </div>
      )}
    </div>
  );
};
