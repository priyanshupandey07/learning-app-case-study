/**
 * Design tokens for the app.
 * Centralising these means a future dark mode (or brand change)
 * only requires edits in this one file.
 */
export const colors = {
  primary: '#4F46E5',
  primarySoft: '#EEF2FF',
  background: '#F8FAFC',
  card: '#FFFFFF',
  text: '#0F172A',
  textMuted: '#64748B',
  border: '#E2E8F0',
  success: '#10B981',
  successSoft: '#ECFDF5',
  danger: '#EF4444',
  skeleton: '#E2E8F0',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const typography = {
  title: 22,
  heading: 18,
  body: 15,
  caption: 13,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
} as const;
