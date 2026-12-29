import { useState, useEffect, useCallback } from 'react';

interface StudyProgressState {
  completedTopics: string[];
  bookmarkedTopics: string[];
  completedExams: string[];
  bookmarkedExams: string[];
}

const STORAGE_KEY = 'onthi10_workspace_state_v2';
const LEGACY_TOPICS_KEY = 'onthi10_completed_topics_v1';

function loadInitialState(): StudyProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
      return {
        completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
        bookmarkedTopics: Array.isArray(parsed.bookmarkedTopics) ? parsed.bookmarkedTopics : [],
        completedExams: Array.isArray(parsed.completedExams) ? parsed.completedExams : [],
        bookmarkedExams: Array.isArray(parsed.bookmarkedExams) ? parsed.bookmarkedExams : [],
      };
    }
    const legacy = localStorage.getItem(LEGACY_TOPICS_KEY);
    if (legacy) {
      const legacyIds = JSON.parse(legacy);
      return {
        completedTopics: Array.isArray(legacyIds) ? legacyIds : [],
        bookmarkedTopics: [],
        completedExams: [],
        bookmarkedExams: [],
      };
    }
  } catch {
    // ignore storage read errors
  }
  return {
    completedTopics: [],
    bookmarkedTopics: [],
    completedExams: [],
    bookmarkedExams: [],
  };
}

function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function useStudyProgress() {
  const [state, setState] = useState<StudyProgressState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage write errors
    }
  }, [state]);

  const toggleTopicComplete = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      completedTopics: toggleInList(prev.completedTopics, id),
    }));
  }, []);

  const toggleTopicBookmark = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedTopics: toggleInList(prev.bookmarkedTopics, id),
    }));
  }, []);

  const toggleExamComplete = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      completedExams: toggleInList(prev.completedExams, id),
    }));
  }, []);

  const toggleExamBookmark = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedExams: toggleInList(prev.bookmarkedExams, id),
    }));
  }, []);

  return {
    ...state,
    toggleTopicComplete,
    toggleTopicBookmark,
    toggleExamComplete,
    toggleExamBookmark,
  };
}
