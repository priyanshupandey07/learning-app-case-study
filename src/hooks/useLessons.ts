import { useCallback } from 'react';
import { fetchLessonsByCourseId } from '../api/mockApi';
import { useFetch } from './useFetch';

/** Fetches the lessons for one course. Refetches if courseId changes. */
export function useLessons(courseId: string) {
  const fetcher = useCallback(() => fetchLessonsByCourseId(courseId), [courseId]);
  return useFetch(fetcher);
}
