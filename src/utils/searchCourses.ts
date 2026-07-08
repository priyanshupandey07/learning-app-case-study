import { Course } from '../types/models';

/**
 * Case-insensitive keyword search over course title and description.
 *
 * Kept as a pure function (no React, no React Native imports) so it is
 * trivially unit-testable and could be shared as-is with a React web app.
 */
export function searchCourses(courses: Course[], query: string): Course[] {
  const keyword = query.trim().toLowerCase();
  if (keyword.length === 0) {
    return courses;
  }
  return courses.filter(
    (course) =>
      course.title.toLowerCase().includes(keyword) ||
      course.description.toLowerCase().includes(keyword)
  );
}
