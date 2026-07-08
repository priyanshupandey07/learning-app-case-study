/** Core domain models shared across the app. */

export interface Course {
  id: string;
  title: string;
  description: string;
  /** Derived from the lessons dataset by the mock API, so it can never drift. */
  lessonCount: number;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  shortDescription: string;
  /** Full text shown on the Lesson Detail screen. */
  content: string;
}
