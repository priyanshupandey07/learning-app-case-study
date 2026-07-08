import { Course, Lesson } from '../types/models';
import { LESSONS, RAW_COURSES } from './mockData';
import { SIMULATED_LATENCY_MS, SIMULATE_ERROR } from './config';

/**
 * Mock API layer.
 *
 * Deliberately shaped like a real HTTP client (async functions returning
 * promises, throwing on failure) so swapping in a real backend later means
 * changing ONLY this file — no screen or hook needs to know.
 */

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function simulateRequest(): Promise<void> {
  await delay(SIMULATED_LATENCY_MS);
  if (SIMULATE_ERROR) {
    throw new Error('Network request failed. Please check your connection.');
  }
}

export async function fetchCourses(): Promise<Course[]> {
  await simulateRequest();
  // lessonCount is derived from the lessons dataset so it can never drift.
  return RAW_COURSES.map((course) => ({
    ...course,
    lessonCount: LESSONS.filter((l) => l.courseId === course.id).length,
  }));
}

export async function fetchLessonsByCourseId(courseId: string): Promise<Lesson[]> {
  await simulateRequest();
  return LESSONS.filter((lesson) => lesson.courseId === courseId);
}
