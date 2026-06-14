import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow, spacing, typography } from '../theme';
import WellnessRing from './WellnessRing';

export default function PetCard({ pet, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <WellnessRing score={pet.wellnessScore} image={pet.image} size={72} strokeWidth={4} />
      <Text style={[typography.cardTitle, { color: colors.textPrimary, marginTop: spacing.xs }]}>
        {pet.name}
      </Text>
      <Text style={[typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
        {pet.breed}
      </Text>
    </Pressable>
  );
}

export function AddPetCard({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, styles.addCard, pressed && styles.pressed]}
    >
      <View style={styles.addIcon}>
        <Ionicons name="add" size={28} color={colors.secondary} />
      </View>
      <Text style={[typography.bodyMedium, { color: colors.textPrimary, marginTop: spacing.xs }]}>
        Add pet
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 100,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    ...shadow.card,
  },
  addCard: {
    justifyContent: 'center',
    minHeight: 132,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderStyle: 'dashed',
    backgroundColor: colors.surfaceAlt,
    shadowOpacity: 0,
    elevation: 0,
  },
  addIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.9,
  },
});
