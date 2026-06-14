import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow, spacing, typography } from '../theme';
import {
  myPets,
  popularDogBreeds,
  popularCatBreeds,
  familyFriendlyBreeds,
} from '../data/breeds';
import SectionHeader from '../components/SectionHeader';
import BreedCard from '../components/BreedCard';
import PetCard, { AddPetCard } from '../components/PetCard';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              Good afternoon
            </Text>
            <Text style={[typography.screenTitle, { color: colors.textPrimary }]}>
              Hi, Alex 👋
            </Text>
          </View>
          <Pressable style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={22} color={colors.textPrimary} />
          </Pressable>
        </View>

        {/* Search */}
        <Pressable style={styles.searchBar}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <Text style={[typography.body, { color: colors.textMuted, marginLeft: spacing.xs }]}>
            Search breeds, symptoms…
          </Text>
        </Pressable>

        {/* Quick actions */}
        <View style={styles.quickRow}>
          <Pressable
            style={[styles.quickCard, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate('Scan', { mode: 'health' })}
          >
            <Ionicons name="medkit-outline" size={26} color={colors.textOnPrimary} />
            <Text style={[typography.cardTitle, styles.quickTitle]}>Health Scan</Text>
            <Text style={[typography.caption, styles.quickSubtitle]}>
              Spot issues early
            </Text>
          </Pressable>
          <Pressable
            style={[styles.quickCard, { backgroundColor: colors.secondary }]}
            onPress={() => navigation.navigate('Scan', { mode: 'breed' })}
          >
            <Ionicons name="paw-outline" size={26} color={colors.textOnSecondary} />
            <Text style={[typography.cardTitle, styles.quickTitle]}>Identify Breed</Text>
            <Text style={[typography.caption, styles.quickSubtitle]}>
              Snap a quick photo
            </Text>
          </Pressable>
        </View>

        {/* My Pets */}
        <SectionHeader title="My Pets" actionLabel="See all" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
        >
          {myPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} onPress={() => {}} />
          ))}
          <AddPetCard onPress={() => navigation.navigate('AddPet')} />
        </ScrollView>

        {/* Popular dog breeds */}
        <SectionHeader title="Popular Dog Breeds in the US" actionLabel="See all" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
        >
          {popularDogBreeds.map((breed) => (
            <BreedCard
              key={breed.id}
              breed={breed}
              onPress={() =>
                navigation.navigate('BreedResult', { breed, type: 'breed' })
              }
            />
          ))}
        </ScrollView>

        {/* Popular cat breeds */}
        <SectionHeader title="Popular Cat Breeds in the US" actionLabel="See all" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
        >
          {popularCatBreeds.map((breed) => (
            <BreedCard
              key={breed.id}
              breed={breed}
              onPress={() =>
                navigation.navigate('BreedResult', { breed, type: 'breed' })
              }
            />
          ))}
        </ScrollView>

        {/* Family friendly */}
        <View style={styles.familyBanner}>
          <Image
            source={{ uri: 'https://picsum.photos/seed/familypets/300/300' }}
            style={styles.familyImage}
          />
          <View style={{ flex: 1, marginLeft: spacing.sm }}>
            <Text style={[typography.cardTitle, { color: colors.textPrimary }]}>
              Great with families
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              Dogs and cats known for being gentle with kids and easy to live with.
            </Text>
          </View>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.hList, { marginBottom: spacing.xl }]}
        >
          {familyFriendlyBreeds.map((breed) => (
            <BreedCard
              key={breed.id}
              breed={breed}
              onPress={() =>
                navigation.navigate('BreedResult', { breed, type: 'breed' })
              }
            />
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    marginBottom: spacing.md,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: radius.circle,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  quickRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  quickCard: {
    flex: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    minHeight: 104,
    justifyContent: 'space-between',
  },
  quickTitle: {
    color: colors.white,
    marginTop: spacing.xs,
  },
  quickSubtitle: {
    color: 'rgba(255,255,255,0.85)',
  },
  hList: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  familyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  familyImage: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
  },
});
