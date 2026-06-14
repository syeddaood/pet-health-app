import React from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, getWellnessColor, getWellnessLabel, radius, shadow, spacing, typography } from '../theme';
import WellnessRing from '../components/WellnessRing';
import StatusBadge from '../components/StatusBadge';
import Button from '../components/Button';
import { sampleScanResult, popularDogBreeds } from '../data/breeds';

export default function BreedResultScreen({ navigation, route }) {
  const params = route?.params || {};
  const isScan = params.type === 'scan';
  const result = params.result || sampleScanResult;
  const breed = params.breed || popularDogBreeds[0];

  const heroImage = isScan ? result.image : breed.image;
  const breedInfo = isScan ? result.breed : breed;
  const showHealth = isScan && result.type === 'health';
  const showBreedConfidence = isScan && result.type === 'breed';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <View style={styles.heroWrapper}>
          <Image source={{ uri: heroImage }} style={styles.hero} />
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
          </Pressable>
          {showBreedConfidence && (
            <View style={styles.confidencePill}>
              <Ionicons name="sparkles" size={14} color={colors.primary} />
              <Text style={[typography.bodyMedium, { color: colors.primary, marginLeft: 4 }]}>
                {breedInfo.confidence}% match
              </Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          <Text style={[typography.screenTitle, { color: colors.textPrimary }]}>
            {breedInfo.name}
          </Text>
          {breedInfo.size && (
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: 2 }]}>
              {breedInfo.size} breed · Life span {breedInfo.lifeSpan}
            </Text>
          )}

          {/* Trait tags */}
          {breedInfo.traits && (
            <View style={styles.tagRow}>
              {breedInfo.traits.map((trait) => (
                <View key={trait} style={styles.tag}>
                  <Text style={[typography.caption, { color: colors.primaryDark }]}>{trait}</Text>
                </View>
              ))}
            </View>
          )}

          {showHealth && <HealthSection health={result.health} />}

          {!showHealth && (
            <View style={styles.infoCard}>
              <Text style={[typography.cardTitle, { color: colors.textPrimary, marginBottom: spacing.xs }]}>
                About this breed
              </Text>
              <Text style={[typography.body, { color: colors.textSecondary }]}>
                {breedInfo.name} pets are well-suited to a range of homes. Regular vet
                check-ins, balanced nutrition, and daily activity go a long way toward keeping
                them happy and healthy.
              </Text>
            </View>
          )}

          {/* Actions */}
          <View style={{ marginTop: spacing.xl }}>
            <Button
              label="Save to My Pets"
              variant="primary"
              onPress={() => navigation.navigate('Main', { screen: 'Home' })}
            />
            <Button
              label={isScan ? 'Scan Again' : 'Back to Discover'}
              variant="outline"
              style={{ marginTop: spacing.sm }}
              onPress={() =>
                isScan ? navigation.navigate('Main', { screen: 'Scan' }) : navigation.goBack()
              }
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function HealthSection({ health }) {
  return (
    <View>
      <View style={styles.scoreCard}>
        <WellnessRing score={health.wellnessScore} size={88} strokeWidth={6} />
        <View style={{ marginLeft: spacing.md, flex: 1 }}>
          <Text style={[typography.cardTitle, { color: colors.textPrimary }]}>
            Wellness score
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
            Based on the photo you scanned
          </Text>
          <View style={{ marginTop: spacing.xs }}>
            <StatusBadge
              severity={health.wellnessScore >= 75 ? 'success' : health.wellnessScore >= 45 ? 'warning' : 'danger'}
              label={getWellnessLabel(health.wellnessScore)}
            />
          </View>
        </View>
      </View>

      <Text style={[typography.cardTitle, { color: colors.textPrimary, marginTop: spacing.lg, marginBottom: spacing.xs }]}>
        Findings
      </Text>
      {health.findings.map((finding) => (
        <View key={finding.id} style={styles.findingRow}>
          <View style={[styles.findingDot, { backgroundColor: getStatusColor(finding.severity) }]} />
          <View style={{ flex: 1 }}>
            <Text style={[typography.bodyMedium, { color: colors.textPrimary }]}>
              {finding.title}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              {finding.description}
            </Text>
          </View>
        </View>
      ))}

      <View style={[styles.infoCard, { backgroundColor: colors.primaryLight, marginTop: spacing.sm }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs }}>
          <Ionicons name="medkit-outline" size={18} color={colors.primary} />
          <Text style={[typography.cardTitle, { color: colors.textPrimary, marginLeft: spacing.xs }]}>
            Recommendation
          </Text>
        </View>
        <Text style={[typography.body, { color: colors.textSecondary }]}>
          {health.recommendation}
        </Text>
        <Text style={[typography.caption, { color: colors.textMuted, marginTop: spacing.sm }]}>
          This is not a substitute for veterinary advice. When in doubt, contact your vet.
        </Text>
      </View>
    </View>
  );
}

function getStatusColor(severity) {
  if (severity === 'success') return colors.success;
  if (severity === 'warning') return colors.warning;
  return colors.danger;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingBottom: spacing.xxl,
  },
  heroWrapper: {
    height: 280,
    backgroundColor: colors.surfaceAlt,
  },
  hero: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    width: 40,
    height: 40,
    borderRadius: radius.circle,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  confidencePill: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    ...shadow.card,
  },
  content: {
    padding: spacing.lg,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  tag: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
    ...shadow.card,
  },
  scoreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
    ...shadow.card,
  },
  findingRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  findingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.sm,
    marginTop: 6,
  },
});
