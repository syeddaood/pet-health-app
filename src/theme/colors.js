// Core palette — approved app color scheme
// Primary: Soft Teal (trust, health, care)
// Secondary: Warm Orange (energy, friendliness, CTAs)

export const colors = {
  // Brand
  primary: '#2CB1A1',
  primaryDark: '#1F8C7F',
  primaryLight: '#E3F6F3',

  secondary: '#FF9F43',
  secondaryDark: '#F2862A',
  secondaryLight: '#FFF1E0',

  // Surfaces
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F5F4',

  // Text
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textOnPrimary: '#FFFFFF',
  textOnSecondary: '#FFFFFF',

  // Borders / dividers
  border: '#E5E7EB',
  borderSoft: '#EEF2F1',

  // Status (used for diagnosis severity + wellness ring)
  success: '#10B981',
  successLight: '#DDF7EE',
  warning: '#F4A23C',
  warningLight: '#FFF1DE',
  danger: '#EF5757',
  dangerLight: '#FDE8E8',

  // Misc
  shadow: 'rgba(31, 41, 55, 0.08)',
  overlay: 'rgba(17, 24, 28, 0.55)',
  white: '#FFFFFF',
  black: '#000000',
};

// Maps a 0-100 wellness score to a status color, used by the WellnessRing
// and StatusBadge so "health state" reads consistently across the app.
export const getWellnessColor = (score) => {
  if (score >= 75) return colors.success;
  if (score >= 45) return colors.warning;
  return colors.danger;
};

export const getWellnessLabel = (score) => {
  if (score >= 75) return 'Healthy';
  if (score >= 45) return 'Monitor';
  return 'Needs care';
};
