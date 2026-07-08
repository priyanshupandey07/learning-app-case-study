import React, { useLayoutEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { useProgress } from '../context/ProgressContext';
import { colors, radius, spacing, typography } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'LessonDetail'>;

export function LessonDetailScreen({ route, navigation }: Props) {
  const { courseId, lesson } = route.params;
  const { isLessonCompleted, toggleLesson } = useProgress();
  const completed = isLessonCompleted(courseId, lesson.id);

  // Use the lesson title as the header title.
  useLayoutEffect(() => {
    navigation.setOptions({ title: lesson.title });
  }, [navigation, lesson.title]);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.subtitle}>{lesson.shortDescription}</Text>
      <Text style={styles.body}>{lesson.content}</Text>

      <Pressable
        onPress={() => toggleLesson(courseId, lesson.id)}
        accessibilityRole="button"
        accessibilityState={{ selected: completed }}
        style={({ pressed }) => [
          styles.button,
          completed && styles.buttonDone,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={[styles.buttonText, completed && styles.buttonTextDone]}>
          {completed ? '✓ Completed — tap to undo' : 'Mark as completed'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  title: {
    fontSize: typography.title,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.body,
    color: colors.textMuted,
    marginBottom: spacing.xl,
  },
  body: {
    fontSize: typography.body,
    lineHeight: 24,
    color: colors.text,
    marginBottom: spacing.xxl,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDone: {
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.success,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: colors.card,
    fontSize: typography.body,
    fontWeight: '600',
  },
  buttonTextDone: {
    color: colors.success,
  },
});
