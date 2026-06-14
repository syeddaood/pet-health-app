// Type system
// Display face: Baloo 2 — rounded, warm, friendly (paw-print energy without being childish)
// Body face: Inter — clean, highly legible, great for data-dense health info

export const fontFamily = {
  display: 'Baloo2_700Bold',
  displaySemiBold: 'Baloo2_600SemiBold',
  displayMedium: 'Baloo2_500Medium',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
};

export const fontSize = {
  xs: 12,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
};

export const lineHeight = {
  xs: 16,
  sm: 18,
  base: 22,
  md: 24,
  lg: 28,
  xl: 32,
  xxl: 38,
};

export const typography = {
  screenTitle: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.xxl,
    lineHeight: lineHeight.xxl,
  },
  sectionTitle: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
  },
  cardTitle: {
    fontFamily: fontFamily.displaySemiBold,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
  body: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
  },
  bodyMedium: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
  },
  caption: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
  },
  label: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: fontSize.xs,
    lineHeight: lineHeight.xs,
    letterSpacing: 0.4,
  },
  button: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
  },
};
