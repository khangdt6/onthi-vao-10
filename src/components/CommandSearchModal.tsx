import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, BookOpen, FileText, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { allTopics, subjectMeta } from '../data';
import type { PastExam } from '../types/study';

interface CommandSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  allExams: PastExam[];
  onSelectTopic: (topicId: string) => void;
  onSelectExam: (examId: string) => void;
}

type SearchResultItem =
  | { kind: 'topic'; id: string; title: string; subtitle: string; subject: 'toan' | 'van' | 'anh'; badge: string }
  | { kind: 'exam'; id: string; title: string; subtitle: string; subject: 'toan' | 'van' | 'anh'; badge: string };

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  isOpen,
  onClose,
  allExams,
  onSelectTopic,
  onSelectExam,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();

    const matchedTopics: SearchResultItem[] = allTopics
      .filter((t) => {
        if (!q) return true;
        return (
          t.title.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          subjectMeta[t.subject].name.toLowerCase().includes(q)
        );
      })
      .slice(0, q ? 8 : 4)
      .map((t) => ({
        kind: 'topic',
        id: t.id,
        title: t.title,
        subtitle: t.subtitle,
        subject: t.subject,
        badge: `${subjectMeta[t.subject].shortName} · CĐ ${t.order}`,
      }));

    const matchedExams: SearchResultItem[] = allExams
      .filter((e) => {
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          e.region.toLowerCase().includes(q) ||
          e.year.toLowerCase().includes(q) ||
          e.overview.toLowerCase().includes(q) ||
          (e.sourcePdf ?? '').toLowerCase().includes(q)
        );
      })
      .slice(0, q ? 12 : 6)
      .map((e) => ({
        kind: 'exam',
        id: e.id,
        title: e.title,
        subtitle: `${e.region} · ${e.year} · ${e.badge}`,
        subject: e.subject,
        badge: `${subjectMeta[e.subject].shortName} · Đề thi`,
      }));

    return [...matchedTopics, ...matchedExams];
  }, [query, allExams]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (item: SearchResultItem) => {
    if (item.kind === 'topic') {
      onSelectTopic(item.id);
    } else {
      onSelectExam(item.id);
    }
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-[10vh] backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm toàn bộ chuyên đề và đề thi"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm chuyên đề, đề Hà Nội, TP.HCM, Đà Nẵng, Vi-ét, biển báo, Chuyên Anh..."
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Đóng hộp tìm kiếm"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500">
              Không tìm thấy kết quả phù hợp với <strong className="text-slate-700">"{query}"</strong>.
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const meta = subjectMeta[item.subject];
                return (
                  <button
                    key={`${item.kind}-${item.id}`}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${meta.badgeBg}`}
                    >
                      {item.kind === 'topic' ? (
                        <BookOpen className="h-4 w-4" />
                      ) : (
                        <FileText className="h-4 w-4" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-[#0F172A]">
                          {item.title}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-600">{item.badge}</span>
                        <span>•</span>
                        <span className="truncate">{item.subtitle}</span>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-opacity ${
                        isSelected ? 'text-slate-700 opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" /> Mở ngay
            </span>
            <span>↑ ↓ Di chuyển</span>
            <span>ESC Đóng</span>
          </div>
          <span>{allTopics.length} chuyên đề · {allExams.length} bộ đề thi</span>
        </div>
      </div>
    </div>
  );
};
