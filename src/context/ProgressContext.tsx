import React, { createContext, useCallback, useContext, useMemo, useReducer } from 'react';

/**
 * Lesson-completion state, kept in React Context.
 *
 * The assignment specifies completion is local state only, so Context +
 * useReducer is the right-sized tool — a state library (Redux/Zustand)
 * would add a dependency without adding value at this scale.
 *
 * Shape: { [courseId]: { [lessonId]: true } }
 * Nesting by course makes per-course progress lookups O(1).
 */
type ProgressState = Record<string, Record<string, true>>;

type ProgressAction = { type: 'TOGGLE_LESSON'; courseId: string; lessonId: string };

function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'TOGGLE_LESSON': {
      const { courseId, lessonId } = action;
      const courseProgress = { ...(state[courseId] ?? {}) };
      if (courseProgress[lessonId]) {
        delete courseProgress[lessonId];
      } else {
        courseProgress[lessonId] = true;
      }
      return { ...state, [courseId]: courseProgress };
    }
    default:
      return state;
  }
}

interface ProgressContextValue {
  toggleLesson: (courseId: string, lessonId: string) => void;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  completedCountForCourse: (courseId: string) => number;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(progressReducer, {});

  const toggleLesson = useCallback((courseId: string, lessonId: string) => {
    dispatch({ type: 'TOGGLE_LESSON', courseId, lessonId });
  }, []);

  const isLessonCompleted = useCallback(
    (courseId: string, lessonId: string) => Boolean(state[courseId]?.[lessonId]),
    [state]
  );

  const completedCountForCourse = useCallback(
    (courseId: string) => Object.keys(state[courseId] ?? {}).length,
    [state]
  );

  const value = useMemo(
    () => ({ toggleLesson, isLessonCompleted, completedCountForCourse }),
    [toggleLesson, isLessonCompleted, completedCountForCourse]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

/** Throws if used outside the provider — fail fast instead of silently misbehaving. */
export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used inside a <ProgressProvider>');
  }
  return context;
}
