import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

/**
 * Button
 * variant: 'primary' (teal, main actions) | 'secondary' (orange, "Add Pet" / "Scan" CTAs)
 *          | 'outline' (low-emphasis, secondary actions) | 'ghost' (text-only)
 */
export default function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
}) {
  const variantStyles = styles[variant] || styles.primary;
  const textStyles = textColor[variant] || textColor.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        variantStyles,
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textStyles.color} />
      ) : (
        <View style={styles.content}>
          {icon}
          <Text style={[styles.label, textStyles, icon && { marginLeft: spacing.xs }]}>
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.button,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.5,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  ghost: {
    backgroundColor: 'transparent',
    paddingHorizontal: spacing.xs,
  },
});

const textColor = StyleSheet.create({
  primary: { color: colors.textOnPrimary },
  secondary: { color: colors.textOnSecondary },
  outline: { color: colors.textPrimary },
  ghost: { color: colors.primary },
});
