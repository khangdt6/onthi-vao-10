import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  BookOpen,
  LayoutDashboard,
  ClipboardCheck,
  FileText,
  Bookmark,
  CheckCircle2,
  Menu,
  X,
  Command,
  ChevronRight,
} from 'lucide-react';
import { allTopics, pastExams as flagshipExams, subjectMeta } from './data';
import type { PastExam, SubjectId } from './types/study';
import { useStudyProgress } from './hooks/useStudyProgress';
import { OverviewView } from './components/OverviewView';
import { TopicDetailView } from './components/TopicDetailView';
import { QuickQuizView } from './components/QuickQuizView';
import { PastExamsView } from './components/PastExamsView';
import { SavedManagerView } from './components/SavedManagerView';
import { CommandSearchModal } from './components/CommandSearchModal';
import { RichText } from './components/RichText';

type ActiveMode = 'overview' | 'topics' | 'exams' | 'quiz' | 'saved';

export default function App() {
  const [mode, setMode] = useState<ActiveMode>('overview');
  const [selectedSubject, setSelectedSubject] = useState<'all' | SubjectId>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(allTopics[0].id);
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [topicSearch, setTopicSearch] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  // Lazy-load 130 extracted PDF exams once at App level so Command Search + Exam Bank + Saved Manager share them
  const [extraExams, setExtraExams] = useState<PastExam[]>([]);
  const [loadingExtra, setLoadingExtra] = useState(true);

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
        // Fallback to flagship exams
      })
      .finally(() => {
        if (active) setLoadingExtra(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const allExams = useMemo(() => [...flagshipExams, ...extraExams], [extraExams]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const {
    completedTopics,
    bookmarkedTopics,
    completedProblems,
    completedExams,
    bookmarkedExams,
    topicNotes,
    examNotes,
    toggleTopicComplete,
    toggleTopicBookmark,
    toggleProblemComplete,
    toggleExamComplete,
    toggleExamBookmark,
    setTopicNote,
    setExamNote,
    exportStateJson,
    importStateJson,
  } = useStudyProgress();

  const filteredTopics = useMemo(() => {
    const q = topicSearch.trim().toLowerCase();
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
  }, [selectedSubject, topicSearch]);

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
      setMobileNavOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openExam = (examId: string | null) => {
    setSelectedExamId(examId);
    setMode('exams');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startSubject = (subject: SubjectId) => {
    setSelectedSubject(subject);
    const first = allTopics.find((t) => t.subject === subject);
    if (first) setSelectedTopicId(first.id);
    setMode('topics');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalSaved = bookmarkedTopics.length + bookmarkedExams.length;
  const topicPct = Math.round((completedTopics.length / allTopics.length) * 100);

  const navItems: { id: ActiveMode; label: string; count?: number; icon: typeof LayoutDashboard }[] =
    [
      { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
      { id: 'topics', label: 'Chuyên đề', count: allTopics.length, icon: BookOpen },
      { id: 'exams', label: 'Kho đề thi', count: allExams.length, icon: FileText },
      { id: 'quiz', label: 'Luyện nhanh', count: 18, icon: ClipboardCheck },
      { id: 'saved', label: 'Đã lưu & Tiến độ', count: totalSaved, icon: Bookmark },
    ];

  const breadcrumbLabel = (() => {
    if (mode === 'overview') return 'Tổng quan lộ trình';
    if (mode === 'topics') return `Chuyên đề · ${subjectMeta[currentTopic.subject].shortName}`;
    if (mode === 'exams') return selectedExamId ? 'Kho đề thi · Đang làm đề' : 'Quản lý kho đề thi';
    if (mode === 'quiz') return 'Luyện đề trắc nghiệm nhanh';
    return 'Quản lý học tập & Đã lưu';
  })();

  const SidebarContent = (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      <div className="flex h-15 items-center justify-between border-b border-slate-200 px-4">
        <button
          type="button"
          onClick={() => {
            setMode('overview');
            setMobileNavOpen(false);
          }}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E] text-xs font-extrabold text-white">
            10
          </span>
          <div className="leading-tight">
            <div className="text-sm font-bold text-[#0F172A]">Ôn Thi Vào 10</div>
            <div className="text-[11px] font-medium text-slate-500">GDPT 2018 Workspace</div>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 lg:hidden"
          aria-label="Đóng thanh điều hướng"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Điều hướng chính">
        <div className="px-2 pb-2 text-[11px] font-semibold text-slate-400">Không gian học tập</div>
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'exams') setSelectedExamId(null);
                  setMode(item.id);
                  setMobileNavOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-teal-50 text-[#0F766E]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.count !== undefined && (
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                      active ? 'bg-teal-100 text-[#0F766E]' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Quick Subject Shortcuts */}
        <div className="mt-6 px-2 pb-2 text-[11px] font-semibold text-slate-400">
          Truy cập nhanh môn học
        </div>
        <div className="space-y-1">
          {(['toan', 'van', 'anh'] as SubjectId[]).map((sub) => {
            const meta = subjectMeta[sub];
            const list = allTopics.filter((t) => t.subject === sub);
            const done = list.filter((t) => completedTopics.includes(t.id)).length;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => startSubject(sub)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
              >
                <span className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${meta.dotColor}`} />
                  <span>{meta.name}</span>
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  {done}/{list.length}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Progress Footer */}
      <div className="border-t border-slate-200 p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
          <span>Tiến độ chuyên đề</span>
          <span className="text-[#0F766E]">{topicPct}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
            style={{ width: `${topicPct}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
          <span>{completedTopics.length}/{allTopics.length} chuyên đề</span>
          <span>{completedExams.length}/{allExams.length} đề</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Desktop Left Sidebar */}
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileNavOpen && (
        <div
          className="no-print fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="h-full w-72 border-r border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Sticky Top Utility Header */}
        <header className="no-print sticky top-0 z-20 flex h-15 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 lg:hidden"
              aria-label="Mở menu điều hướng"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-slate-500">
              <span className="hidden sm:inline">Ôn Thi Vào 10</span>
              <ChevronRight className="hidden h-3.5 w-3.5 text-slate-300 sm:inline" />
              <span className="truncate font-semibold text-[#0F172A]">{breadcrumbLabel}</span>
            </div>
          </div>

          {/* Global Command Search Trigger */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="flex w-48 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:border-slate-300 hover:bg-white sm:w-80"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span className="truncate">Tìm nhanh {allTopics.length} chuyên đề & {allExams.length} đề...</span>
            </span>
            <kbd className="hidden shrink-0 items-center gap-0.5 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 sm:inline-flex">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 pt-6 sm:px-6 lg:px-8">
          {mode === 'overview' && (
            <OverviewView
              completedIds={completedTopics}
              completedExamCount={completedExams.length}
              totalExamCount={allExams.length}
              onStartSubject={startSubject}
              onOpenTopic={openTopic}
              onOpenExams={() => openExam(null)}
              onStartQuiz={() => setMode('quiz')}
              onOpenSearch={() => setCommandOpen(true)}
            />
          )}

          {mode === 'exams' && (
            <PastExamsView
              allExams={allExams}
              loadingExtra={loadingExtra}
              selectedExamId={selectedExamId}
              onSelectExam={setSelectedExamId}
              completedExamIds={completedExams}
              bookmarkedExamIds={bookmarkedExams}
              examNotes={examNotes}
              onToggleExamComplete={toggleExamComplete}
              onToggleExamBookmark={toggleExamBookmark}
              onChangeExamNote={setExamNote}
            />
          )}

          {mode === 'quiz' && <QuickQuizView onOpenTopic={openTopic} />}

          {mode === 'saved' && (
            <SavedManagerView
              allExams={allExams}
              completedTopics={completedTopics}
              bookmarkedTopics={bookmarkedTopics}
              completedProblems={completedProblems}
              completedExams={completedExams}
              bookmarkedExams={bookmarkedExams}
              topicNotes={topicNotes}
              examNotes={examNotes}
              onOpenTopic={openTopic}
              onOpenExam={(id) => openExam(id)}
              onToggleTopicBookmark={toggleTopicBookmark}
              onToggleExamBookmark={toggleExamBookmark}
              onExportJson={exportStateJson}
              onImportJson={importStateJson}
            />
          )}

          {mode === 'topics' && (
            <div className="mx-auto grid max-w-6xl gap-8 xl:grid-cols-[280px_1fr]">
              {/* Topic Sub-Index */}
              <aside className="no-print xl:sticky xl:top-20 xl:h-[calc(100vh-6rem)] xl:overflow-y-auto xl:pr-1">
                <div className="relative mb-3">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={topicSearch}
                    onChange={(e) => setTopicSearch(e.target.value)}
                    placeholder="Lọc nhanh chuyên đề..."
                    className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5 pb-3">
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
                    Không tìm thấy chuyên đề phù hợp với "{topicSearch}".
                  </div>
                ) : (
                  <div className="space-y-1.5 pb-6">
                    {filteredTopics.map((topic) => {
                      const meta = subjectMeta[topic.subject];
                      const isActive = topic.id === currentTopic.id;
                      const isDone = completedTopics.includes(topic.id);
                      const isSaved = bookmarkedTopics.includes(topic.id);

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
                              <span className="flex items-center gap-1">
                                {isSaved && (
                                  <Bookmark className="h-3 w-3 fill-amber-500 text-amber-500" />
                                )}
                                {isDone && (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                                )}
                              </span>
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
                  isCompleted={completedTopics.includes(currentTopic.id)}
                  isBookmarked={bookmarkedTopics.includes(currentTopic.id)}
                  completedProblems={completedProblems}
                  topicNote={topicNotes[currentTopic.id] ?? ''}
                  onToggleComplete={toggleTopicComplete}
                  onToggleBookmark={toggleTopicBookmark}
                  onToggleProblemComplete={toggleProblemComplete}
                  onChangeTopicNote={setTopicNote}
                  prevTopic={prevTopic}
                  nextTopic={nextTopic}
                  onSelectTopic={openTopic}
                />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Global Command Search Modal */}
      <CommandSearchModal
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        allExams={allExams}
        onSelectTopic={openTopic}
        onSelectExam={(id) => openExam(id)}
      />
    </div>
  );
}
