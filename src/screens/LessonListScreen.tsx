import React from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { useLessons } from '../hooks/useLessons';
import { useProgress } from '../context/ProgressContext';
import { LessonRow } from '../components/LessonRow';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { colors, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'LessonList'>;

export function LessonListScreen({ route, navigation }: Props) {
  const { courseId } = route.params;
  const { data: lessons, status, errorMessage, refreshing, refetch, refresh } = useLessons(courseId);
  const { isLessonCompleted, toggleLesson } = useProgress();

  if (status === 'loading') {
    return <LoadingState cardCount={4} />;
  }

  if (status === 'error') {
    return <ErrorState message={errorMessage} onRetry={refetch} />;
  }

  return (
    <FlatList
      data={lessons ?? []}
      keyExtractor={(lesson) => lesson.id}
      renderItem={({ item, index }) => (
        <LessonRow
          lesson={item}
          index={index}
          completed={isLessonCompleted(courseId, item.id)}
          onPress={() => navigation.navigate('LessonDetail', { courseId, lesson: item })}
          onToggleCompleted={() => toggleLesson(courseId, item.id)}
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
        <EmptyState
          emoji="📚"
          title="No lessons yet"
          message="This course doesn't have any lessons yet. Check back soon!"
        />
      }
    />
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  listContent: {
    padding: spacing.lg,
    flexGrow: 1,
  },
  separator: {
    height: spacing.md,
  },
});
