import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Course } from '../types/models';
import { ProgressBar } from './ProgressBar';
import { colors, radius, spacing, typography } from '../theme';

interface CourseCardProps {
  course: Course;
  completedCount: number;
  onPress: () => void;
}

/** One course in the catalogue list. */
export function CourseCard({ course, completedCount, onPress }: CourseCardProps) {
  const hasLessons = course.lessonCount > 0;
  const progress = hasLessons ? completedCount / course.lessonCount : 0;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${course.title}, ${course.lessonCount} lessons`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {course.description}
      </Text>

      <View style={styles.footer}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {hasLessons
              ? `${course.lessonCount} lesson${course.lessonCount === 1 ? '' : 's'}`
              : 'Coming soon'}
          </Text>
        </View>
        {completedCount > 0 && (
          <Text style={styles.progressText}>
            {completedCount}/{course.lessonCount} completed
          </Text>
        )}
      </View>

      {completedCount > 0 && (
        <View style={styles.progressBar}>
          <ProgressBar progress={progress} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  title: {
    fontSize: typography.heading,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: typography.body,
    color: colors.textMuted,
    lineHeight: 21,
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  badgeText: {
    fontSize: typography.caption,
    fontWeight: '600',
    color: colors.primary,
  },
  progressText: {
    fontSize: typography.caption,
    color: colors.success,
    fontWeight: '600',
  },
  progressBar: {
    marginTop: spacing.md,
  },
});
