import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { colors, radius, shadow, spacing, typography } from '../theme';
import SegmentedControl from '../components/SegmentedControl';
import ScanFrame from '../components/ScanFrame';
import Button from '../components/Button';
import { sampleScanResult } from '../data/breeds';

const MODES = [
  { label: 'Health Check', value: 'health' },
  { label: 'Identify Breed', value: 'breed' },
];

export default function ScanScreen({ navigation, route }) {
  const [mode, setMode] = useState(route?.params?.mode || 'health');
  const [photoUri, setPhotoUri] = useState(null);

  const pickImage = async (source) => {
    const permission =
      source === 'camera'
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) return;

    const result =
      source === 'camera'
        ? await ImagePicker.launchCameraAsync({ quality: 0.8, allowsEditing: true })
        : await ImagePicker.launchImageLibraryAsync({ quality: 0.8, allowsEditing: true });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const runScan = () => {
    // TODO: replace with a real API call that uploads `photoUri` and
    // returns a diagnosis / breed-identification result.
    navigation.navigate('BreedResult', {
      result: { ...sampleScanResult, type: mode, image: photoUri || sampleScanResult.image },
      type: 'scan',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[typography.screenTitle, { color: colors.textPrimary, marginBottom: spacing.xs }]}>
          Scan & Discover
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
          Take a clear photo of your pet for a quick health check or to identify their breed.
        </Text>

        <SegmentedControl options={MODES} value={mode} onChange={setMode} />

        {/* Capture area */}
        <View style={styles.frameWrapper}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.previewImage} />
          ) : (
            <View style={styles.placeholder}>
              <Ionicons name="camera-outline" size={36} color={colors.textMuted} />
              <Text style={[typography.caption, { color: colors.textMuted, marginTop: spacing.xs }]}>
                {mode === 'health'
                  ? 'Center the affected area in the frame'
                  : 'Center your pet\u2019s face and body in the frame'}
              </Text>
            </View>
          )}
          <ScanFrame />
        </View>

        <View style={styles.actionsRow}>
          <View style={{ flex: 1 }}>
            <Button
              label="Take Photo"
              variant="primary"
              icon={<Ionicons name="camera" size={18} color={colors.textOnPrimary} />}
              onPress={() => pickImage('camera')}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              label="Gallery"
              variant="outline"
              icon={<Ionicons name="image-outline" size={18} color={colors.textPrimary} />}
              onPress={() => pickImage('library')}
            />
          </View>
        </View>

        <Button
          label={mode === 'health' ? 'Run Health Scan' : 'Identify Breed'}
          variant="secondary"
          style={{ marginTop: spacing.md }}
          onPress={runScan}
        />

        {/* Tips card */}
        <View style={styles.tipsCard}>
          <View style={styles.tipsIcon}>
            <Ionicons name="bulb-outline" size={18} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[typography.cardTitle, { color: colors.textPrimary }]}>
              Tips for a great scan
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              Use natural light, hold steady, and avoid heavy filters so the result is as
              accurate as possible.
            </Text>
          </View>
        </View>

        {/* Recent scans */}
        <Text style={[typography.sectionTitle, { color: colors.textPrimary, marginTop: spacing.lg, marginBottom: spacing.sm }]}>
          Recent Scans
        </Text>
        <RecentScanRow
          title="Mochi — Skin check"
          subtitle="2 days ago · Mild irritation found"
          severity="warning"
        />
        <RecentScanRow
          title="Biscuit — Breed ID"
          subtitle="1 week ago · Golden Retriever, 96% match"
          severity="success"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function RecentScanRow({ title, subtitle, severity }) {
  const dotColor =
    severity === 'warning' ? colors.warning : severity === 'danger' ? colors.danger : colors.success;

  return (
    <Pressable style={styles.recentRow}>
      <View style={[styles.recentDot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[typography.bodyMedium, { color: colors.textPrimary }]}>{title}</Text>
        <Text style={[typography.caption, { color: colors.textSecondary }]}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  frameWrapper: {
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    height: 260,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceAlt,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewImage: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'cover',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tipsCard: {
    flexDirection: 'row',
    backgroundColor: colors.primaryLight,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  tipsIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.circle,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  recentDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.sm,
  },
});
