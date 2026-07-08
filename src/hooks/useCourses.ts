import { fetchCourses } from '../api/mockApi';
import { useFetch } from './useFetch';

/** Fetches the course catalogue. */
export function useCourses() {
  return useFetch(fetchCourses);
}
