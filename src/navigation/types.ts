import { Lesson } from '../types/models';

/**
 * Single source of truth for every route and its params.
 * Screens, navigation calls and useNavigation are all typed from this,
 * so a wrong param name is a compile error, not a runtime crash.
 */
export type RootStackParamList = {
  Welcome: undefined;
  CourseList: undefined;
  LessonList: { courseId: string; courseTitle: string };
  LessonDetail: { courseId: string; lesson: Lesson };
};
