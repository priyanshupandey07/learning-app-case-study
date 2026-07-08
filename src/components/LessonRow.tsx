import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Lesson } from '../types/models';
import { colors, radius, spacing, typography } from '../theme';

interface LessonRowProps {
  lesson: Lesson;
  index: number;
  completed: boolean;
  onPress: () => void;
  onToggleCompleted: () => void;
}

/**
 * One lesson in a course. Tapping the row opens the lesson;
 * tapping the circle toggles completion without navigating.
 */
export function LessonRow({ lesson, index, completed, onPress, onToggleCompleted }: LessonRowProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Lesson ${index + 1}: ${lesson.title}`}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <Pressable
        onPress={onToggleCompleted}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
        accessibilityLabel={completed ? 'Mark lesson as not completed' : 'Mark lesson as completed'}
        hitSlop={spacing.sm}
        style={[styles.checkbox, completed && styles.checkboxDone]}
      >
        {completed ? (
          <Text style={styles.checkmark}>✓</Text>
        ) : (
          <Text style={styles.lessonNumber}>{index + 1}</Text>
        )}
      </Pressable>

      <View style={styles.textContainer}>
        <Text style={[styles.title, completed && styles.titleDone]}>{lesson.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {lesson.shortDescription}
        </Text>
      </View>

      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  rowPressed: {
    opacity: 0.85,
  },
  checkbox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  checkboxDone: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  checkmark: {
    color: colors.card,
    fontSize: typography.body,
    fontWeight: '700',
  },
  lessonNumber: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: '600',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: typography.body,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  titleDone: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  description: {
    fontSize: typography.caption,
    color: colors.textMuted,
    lineHeight: 18,
  },
  chevron: {
    fontSize: 24,
    color: colors.textMuted,
  },
});
