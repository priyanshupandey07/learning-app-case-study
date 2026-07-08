import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Skeleton } from './Skeleton';
import { colors, radius, spacing } from '../theme';

/**
 * Skeleton placeholder shown while a list is loading.
 * Mimics the card layout so content doesn't jump when data arrives.
 */
export function LoadingState({ cardCount = 5 }: { cardCount?: number }) {
  return (
    <View style={styles.container}>
      {Array.from({ length: cardCount }, (_, index) => (
        <View key={index} style={styles.card}>
          <Skeleton width="60%" height={18} />
          <Skeleton width="95%" height={13} style={styles.line} />
          <Skeleton width="40%" height={13} style={styles.line} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  line: {
    marginTop: spacing.sm,
  },
});
