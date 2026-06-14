import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

const SEVERITY_MAP = {
  success: { bg: colors.successLight, fg: colors.success, label: 'Healthy' },
  warning: { bg: colors.warningLight, fg: colors.warning, label: 'Monitor' },
  danger: { bg: colors.dangerLight, fg: colors.danger, label: 'Needs care' },
};

export default function StatusBadge({ severity = 'success', label }) {
  const config = SEVERITY_MAP[severity] || SEVERITY_MAP.success;

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <View style={[styles.dot, { backgroundColor: config.fg }]} />
      <Text style={[typography.label, { color: config.fg }]}>
        {(label || config.label).toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
});
