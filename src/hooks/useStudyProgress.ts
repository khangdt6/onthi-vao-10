import { useState, useEffect, useCallback } from 'react';

export interface StudyProgressState {
  completedTopics: string[];
  bookmarkedTopics: string[];
  completedProblems: string[];
  completedExams: string[];
  bookmarkedExams: string[];
  topicNotes: Record<string, string>;
  examNotes: Record<string, string>;
}

const STORAGE_KEY = 'onthi10_workspace_state_v3';
const LEGACY_V2_KEY = 'onthi10_workspace_state_v2';
const LEGACY_V1_KEY = 'onthi10_completed_topics_v1';

const EMPTY_STATE: StudyProgressState = {
  completedTopics: [],
  bookmarkedTopics: [],
  completedProblems: [],
  completedExams: [],
  bookmarkedExams: [],
  topicNotes: {},
  examNotes: {},
};

function sanitizeState(parsed: Partial<StudyProgressState>): StudyProgressState {
  return {
    completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
    bookmarkedTopics: Array.isArray(parsed.bookmarkedTopics) ? parsed.bookmarkedTopics : [],
    completedProblems: Array.isArray(parsed.completedProblems) ? parsed.completedProblems : [],
    completedExams: Array.isArray(parsed.completedExams) ? parsed.completedExams : [],
    bookmarkedExams: Array.isArray(parsed.bookmarkedExams) ? parsed.bookmarkedExams : [],
    topicNotes: parsed.topicNotes && typeof parsed.topicNotes === 'object' ? parsed.topicNotes : {},
    examNotes: parsed.examNotes && typeof parsed.examNotes === 'object' ? parsed.examNotes : {},
  };
}

function loadInitialState(): StudyProgressState {
  try {
    const rawV3 = localStorage.getItem(STORAGE_KEY);
    if (rawV3) return sanitizeState(JSON.parse(rawV3));

    const rawV2 = localStorage.getItem(LEGACY_V2_KEY);
    if (rawV2) return sanitizeState(JSON.parse(rawV2));

    const rawV1 = localStorage.getItem(LEGACY_V1_KEY);
    if (rawV1) {
      const legacyIds = JSON.parse(rawV1);
      return {
        ...EMPTY_STATE,
        completedTopics: Array.isArray(legacyIds) ? legacyIds : [],
      };
    }
  } catch {
    // ignore storage read errors
  }
  return EMPTY_STATE;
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

  const toggleProblemComplete = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      completedProblems: toggleInList(prev.completedProblems, id),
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

  const setTopicNote = useCallback((id: string, note: string) => {
    setState((prev) => {
      const next = { ...prev.topicNotes };
      if (note.trim()) next[id] = note;
      else delete next[id];
      return { ...prev, topicNotes: next };
    });
  }, []);

  const setExamNote = useCallback((id: string, note: string) => {
    setState((prev) => {
      const next = { ...prev.examNotes };
      if (note.trim()) next[id] = note;
      else delete next[id];
      return { ...prev, examNotes: next };
    });
  }, []);

  const exportStateJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onthi10-tien-do-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importStateJson = useCallback((rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson);
      setState(sanitizeState(parsed));
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    ...state,
    toggleTopicComplete,
    toggleTopicBookmark,
    toggleProblemComplete,
    toggleExamComplete,
    toggleExamBookmark,
    setTopicNote,
    setExamNote,
    exportStateJson,
    importStateJson,
  };
}
