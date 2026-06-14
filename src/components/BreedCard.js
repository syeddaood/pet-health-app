import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow, spacing, typography } from '../theme';

const CARD_WIDTH = 168;

export default function BreedCard({ breed, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={{ uri: breed.image }} style={styles.image} />
      {breed.familyFriendly && (
        <View style={styles.heartBadge}>
          <Ionicons name="people" size={12} color={colors.secondary} />
        </View>
      )}
      <View style={styles.body}>
        <Text style={[typography.cardTitle, { color: colors.textPrimary }]} numberOfLines={1}>
          {breed.name}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
          {breed.size} · {breed.lifeSpan}
        </Text>
        <View style={styles.tagRow}>
          {breed.traits.slice(0, 2).map((trait) => (
            <View key={trait} style={styles.tag}>
              <Text style={[typography.caption, { color: colors.primaryDark, fontSize: 11 }]}>
                {trait}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginRight: spacing.sm,
    ...shadow.card,
  },
  pressed: {
    opacity: 0.9,
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: colors.surfaceAlt,
  },
  heartBadge: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.circle,
    padding: 5,
  },
  body: {
    padding: spacing.sm,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.xs,
    gap: 4,
  },
  tag: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
});
