import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

interface ProgressBarProps {
  /** 0 to 1 */
  progress: number;
}

/** Thin horizontal progress indicator. */
export function ProgressBar({ progress }: ProgressBarProps) {
  const clamped = Math.min(Math.max(progress, 0), 1);
  return (
    <View style={styles.track} accessibilityRole="progressbar">
      <View style={[styles.fill, { width: `${clamped * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: colors.success,
  },
});
