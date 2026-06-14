import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { colors, radius, spacing, typography } from '../theme';
import TextField from '../components/TextField';
import SegmentedControl from '../components/SegmentedControl';
import Button from '../components/Button';

const SPECIES_OPTIONS = [
  { label: 'Dog', value: 'Dog' },
  { label: 'Cat', value: 'Cat' },
];

const GENDER_OPTIONS = [
  { label: 'Female', value: 'Female' },
  { label: 'Male', value: 'Male' },
];

export default function AddPetScreen({ navigation }) {
  const [photoUri, setPhotoUri] = useState(null);
  const [species, setSpecies] = useState('Dog');
  const [gender, setGender] = useState('Female');
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');

  const pickPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!name.trim() || !breed.trim()) {
      Alert.alert('Almost there', 'Please add a name and breed for your pet.');
      return;
    }
    // TODO: persist the new pet (local storage / API) then navigate home.
    Alert.alert('Pet added', `${name} has been added to your pets.`, [
      { text: 'OK', onPress: () => navigation.navigate('Main', { screen: 'Home' }) },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[typography.screenTitle, { color: colors.textPrimary }]}>Add a Pet</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4, marginBottom: spacing.lg }]}>
          Tell us about your companion so we can personalize health insights.
        </Text>

        {/* Photo */}
        <Pressable style={styles.photoPicker} onPress={pickPhoto}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.photo} />
          ) : (
            <View style={[styles.photo, styles.photoPlaceholder]}>
              <Ionicons name="camera-outline" size={28} color={colors.textMuted} />
            </View>
          )}
          <View style={styles.editBadge}>
            <Ionicons name="pencil" size={14} color={colors.textOnPrimary} />
          </View>
        </Pressable>
        <Text style={[typography.caption, { color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.lg }]}>
          Add a photo
        </Text>

        {/* Species toggle */}
        <Text style={[typography.label, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
          SPECIES
        </Text>
        <SegmentedControl options={SPECIES_OPTIONS} value={species} onChange={setSpecies} />

        <View style={{ height: spacing.md }} />

        <TextField label="Pet name" value={name} onChangeText={setName} placeholder="e.g. Biscuit" />
        <TextField
          label="Breed"
          value={breed}
          onChangeText={setBreed}
          placeholder={species === 'Dog' ? 'e.g. Golden Retriever' : 'e.g. Maine Coon'}
        />

        <View style={styles.row}>
          <TextField
            label="Age"
            value={age}
            onChangeText={setAge}
            placeholder="e.g. 2 yrs"
            style={{ flex: 1, marginRight: spacing.sm }}
          />
          <TextField
            label="Weight"
            value={weight}
            onChangeText={setWeight}
            placeholder="e.g. 28 lb"
            keyboardType="numeric"
            style={{ flex: 1 }}
          />
        </View>

        <Text style={[typography.label, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
          GENDER
        </Text>
        <SegmentedControl options={GENDER_OPTIONS} value={gender} onChange={setGender} />

        <Button
          label="Add Pet"
          variant="secondary"
          style={{ marginTop: spacing.xl }}
          onPress={handleSave}
        />
        <Button
          label="Cancel"
          variant="ghost"
          style={{ marginTop: spacing.sm }}
          onPress={() => navigation.goBack()}
        />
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
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  photoPicker: {
    alignSelf: 'center',
    marginTop: spacing.sm,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  photoPlaceholder: {
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.background,
  },
  row: {
    flexDirection: 'row',
  },
});
