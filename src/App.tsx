import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  BookOpen,
  LayoutDashboard,
  ClipboardCheck,
  FileText,
  CheckCircle2,
  Menu,
  X,
} from 'lucide-react';
import { allTopics, pastExams, subjectMeta } from './data';
import type { SubjectId } from './types/study';
import { OverviewView } from './components/OverviewView';
import { TopicDetailView } from './components/TopicDetailView';
import { QuickQuizView } from './components/QuickQuizView';
import { PastExamsView } from './components/PastExamsView';
import { RichText } from './components/RichText';

type ActiveMode = 'overview' | 'topics' | 'exams' | 'quiz';

const STORAGE_KEY = 'onthi10_completed_topics_v1';

export default function App() {
  const [mode, setMode] = useState<ActiveMode>('overview');
  const [selectedSubject, setSelectedSubject] = useState<'all' | SubjectId>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(allTopics[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  const toggleComplete = (topicId: string) => {
    setCompletedIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTopics.filter((topic) => {
      const matchSubject = selectedSubject === 'all' || topic.subject === selectedSubject;
      if (!matchSubject) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedSubject, searchQuery]);

  const currentTopic = useMemo(() => {
    return allTopics.find((t) => t.id === selectedTopicId) ?? allTopics[0];
  }, [selectedTopicId]);

  const currentIndexInFiltered = filteredTopics.findIndex((t) => t.id === currentTopic.id);
  const prevTopic =
    currentIndexInFiltered > 0 ? filteredTopics[currentIndexInFiltered - 1] : undefined;
  const nextTopic =
    currentIndexInFiltered >= 0 && currentIndexInFiltered < filteredTopics.length - 1
      ? filteredTopics[currentIndexInFiltered + 1]
      : undefined;

  const openTopic = (topicId: string) => {
    const found = allTopics.find((t) => t.id === topicId);
    if (found) {
      setSelectedTopicId(found.id);
      setMode('topics');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const startSubject = (subject: SubjectId) => {
    setSelectedSubject(subject);
    const first = allTopics.find((t) => t.subject === subject);
    if (first) setSelectedTopicId(first.id);
    setMode('topics');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            {mode === 'topics' && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 lg:hidden"
                aria-label="Mở mục lục chuyên đề"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => setMode('overview')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] text-xs font-extrabold text-white">
                10
              </span>
              <div className="leading-tight">
                <div className="text-sm font-bold text-[#0F172A]">Ôn Thi Vào 10</div>
                <div className="text-[11px] font-medium text-slate-500">GDPT 2018 · Toán · Văn · Anh</div>
              </div>
            </button>
          </div>

          {/* Primary Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              onClick={() => setMode('overview')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                mode === 'overview'
                  ? 'bg-slate-100 text-[#0F172A]'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Tổng quan
            </button>
            <button
              type="button"
              onClick={() => setMode('topics')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                mode === 'topics'
                  ? 'bg-slate-100 text-[#0F172A]'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Chuyên đề ({allTopics.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('exams')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                mode === 'exams'
                  ? 'bg-slate-100 text-[#0F172A]'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <FileText className="h-4 w-4" />
              Đề thi 2024–2026 ({pastExams.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('quiz')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                mode === 'quiz'
                  ? 'bg-slate-100 text-[#0F172A]'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <ClipboardCheck className="h-4 w-4" />
              Luyện nhanh
            </button>
          </nav>

          {/* Search box */}
          <div className="relative w-44 sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim() && mode !== 'topics') {
                  setMode('topics');
                }
              }}
              placeholder="Tìm chuyên đề, Vi-ét, biển báo..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Mobile Bottom-of-Header Nav */}
        <div className="flex border-t border-slate-100 px-2 py-1 md:hidden">
          {(
            [
              { id: 'overview', label: 'Tổng quan' },
              { id: 'topics', label: 'Chuyên đề' },
              { id: 'exams', label: 'Đề 2 năm' },
              { id: 'quiz', label: 'Luyện nhanh' },
            ] as const
          ).map((nav) => (
            <button
              key={nav.id}
              type="button"
              onClick={() => setMode(nav.id)}
              className={`flex-1 rounded-md py-1.5 text-xs font-semibold ${
                mode === nav.id ? 'bg-slate-100 text-[#0F172A]' : 'text-slate-500'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        {mode === 'overview' && (
          <OverviewView
            completedIds={completedIds}
            onStartSubject={startSubject}
            onOpenTopic={openTopic}
            onOpenExams={() => setMode('exams')}
            onStartQuiz={() => setMode('quiz')}
          />
        )}

        {mode === 'exams' && <PastExamsView />}

        {mode === 'quiz' && <QuickQuizView onOpenTopic={openTopic} />}

        {mode === 'topics' && (
          <div className="grid gap-8 lg:grid-cols-[290px_1fr]">
            {/* Sidebar Topic Index */}
            <aside
              className={`no-print ${
                mobileMenuOpen ? 'block' : 'hidden'
              } lg:sticky lg:top-20 lg:block lg:h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-2`}
            >
              {/* Subject Filter Pills */}
              <div className="flex flex-wrap gap-1.5 pb-4">
                {(
                  [
                    { id: 'all', label: 'Tất cả' },
                    { id: 'toan', label: 'Toán' },
                    { id: 'van', label: 'Ngữ Văn' },
                    { id: 'anh', label: 'Tiếng Anh' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedSubject(tab.id)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      selectedSubject === tab.id
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {filteredTopics.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-500">
                  Không tìm thấy chuyên đề phù hợp với từ khóa "{searchQuery}". Hãy thử từ khóa khác như "Vi-ét", "xác suất", "nghị luận" hoặc "biển báo".
                </div>
              ) : (
                <div className="space-y-1.5 pb-8">
                  {filteredTopics.map((topic) => {
                    const meta = subjectMeta[topic.subject];
                    const isActive = topic.id === currentTopic.id;
                    const isDone = completedIds.includes(topic.id);

                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => openTopic(topic.id)}
                        className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'border-slate-300 bg-white shadow-xs'
                            : 'border-transparent hover:bg-white/70'
                        }`}
                      >
                        <span
                          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${meta.dotColor}`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-slate-500">
                              {meta.shortName} · CĐ {topic.order}
                            </span>
                            {isDone && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            )}
                          </div>
                          <div
                            className={`mt-0.5 text-xs leading-snug ${
                              isActive
                                ? 'font-bold text-[#0F172A]'
                                : 'font-medium text-slate-700'
                            }`}
                          >
                            <RichText text={topic.title} inline />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </aside>

            {/* Topic Reader */}
            <div className="min-w-0">
              <TopicDetailView
                key={currentTopic.id}
                topic={currentTopic}
                isCompleted={completedIds.includes(currentTopic.id)}
                onToggleComplete={toggleComplete}
                prevTopic={prevTopic}
                nextTopic={nextTopic}
                onSelectTopic={openTopic}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
