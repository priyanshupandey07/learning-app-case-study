import React, { useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { useCourses } from '../hooks/useCourses';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useProgress } from '../context/ProgressContext';
import { searchCourses } from '../utils/searchCourses';
import { SearchBar } from '../components/SearchBar';
import { CourseCard } from '../components/CourseCard';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { colors, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseList'>;

export function CourseListScreen({ navigation }: Props) {
  const { data: courses, status, errorMessage, refreshing, refetch, refresh } = useCourses();
  const { completedCountForCourse } = useProgress();

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query);

  const visibleCourses = useMemo(
    () => searchCourses(courses ?? [], debouncedQuery),
    [courses, debouncedQuery]
  );

  if (status === 'loading') {
    return <LoadingState />;
  }

  if (status === 'error') {
    return <ErrorState message={errorMessage} onRetry={refetch} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search courses…" />
      </View>

      <FlatList
        data={visibleCourses}
        keyExtractor={(course) => course.id}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            completedCount={completedCountForCourse(item.id)}
            onPress={() =>
              navigation.navigate('LessonList', { courseId: item.id, courseTitle: item.title })
            }
          />
        )}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={Separator}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={
          debouncedQuery.trim().length > 0 ? (
            <EmptyState
              emoji="🔎"
              title="No courses found"
              message={`Nothing matches “${debouncedQuery}”. Try a different keyword.`}
            />
          ) : (
            <EmptyState
              emoji="📭"
              title="No courses available"
              message="There are no courses right now. Pull down to refresh."
            />
          )
        }
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  listContent: {
    padding: spacing.lg,
    paddingTop: spacing.sm,
    flexGrow: 1,
  },
  separator: {
    height: spacing.md,
  },
});
