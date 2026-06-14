// Mock data — swap image URIs for your own assets / API responses.
// Images use a placeholder service so the UI renders without bundling assets.

export const myPets = [
  {
    id: 'pet-1',
    name: 'Biscuit',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: '3 yrs',
    wellnessScore: 88,
    image: 'https://picsum.photos/seed/biscuit/300/300',
  },
  {
    id: 'pet-2',
    name: 'Mochi',
    species: 'Cat',
    breed: 'British Shorthair',
    age: '1.5 yrs',
    wellnessScore: 62,
    image: 'https://picsum.photos/seed/mochi/300/300',
  },
];

export const popularDogBreeds = [
  {
    id: 'dog-1',
    name: 'Labrador Retriever',
    image: 'https://picsum.photos/seed/labrador/400/400',
    traits: ['Friendly', 'Active', 'Loyal'],
    size: 'Large',
    lifeSpan: '10–12 yrs',
    familyFriendly: true,
  },
  {
    id: 'dog-2',
    name: 'French Bulldog',
    image: 'https://picsum.photos/seed/frenchie/400/400',
    traits: ['Playful', 'Easygoing', 'Affectionate'],
    size: 'Small',
    lifeSpan: '10–14 yrs',
    familyFriendly: true,
  },
  {
    id: 'dog-3',
    name: 'German Shepherd',
    image: 'https://picsum.photos/seed/gsd/400/400',
    traits: ['Confident', 'Smart', 'Protective'],
    size: 'Large',
    lifeSpan: '9–13 yrs',
    familyFriendly: true,
  },
  {
    id: 'dog-4',
    name: 'Poodle',
    image: 'https://picsum.photos/seed/poodle/400/400',
    traits: ['Clever', 'Active', 'Hypoallergenic'],
    size: 'Medium',
    lifeSpan: '12–15 yrs',
    familyFriendly: true,
  },
  {
    id: 'dog-5',
    name: 'Bulldog',
    image: 'https://picsum.photos/seed/bulldog/400/400',
    traits: ['Calm', 'Courageous', 'Friendly'],
    size: 'Medium',
    lifeSpan: '8–10 yrs',
    familyFriendly: true,
  },
];

export const popularCatBreeds = [
  {
    id: 'cat-1',
    name: 'Domestic Shorthair',
    image: 'https://picsum.photos/seed/dsh/400/400',
    traits: ['Adaptable', 'Easygoing', 'Playful'],
    size: 'Medium',
    lifeSpan: '12–15 yrs',
    familyFriendly: true,
  },
  {
    id: 'cat-2',
    name: 'Maine Coon',
    image: 'https://picsum.photos/seed/mainecoon/400/400',
    traits: ['Gentle', 'Large', 'Sociable'],
    size: 'Large',
    lifeSpan: '12–15 yrs',
    familyFriendly: true,
  },
  {
    id: 'cat-3',
    name: 'Persian',
    image: 'https://picsum.photos/seed/persian/400/400',
    traits: ['Calm', 'Quiet', 'Affectionate'],
    size: 'Medium',
    lifeSpan: '12–17 yrs',
    familyFriendly: true,
  },
  {
    id: 'cat-4',
    name: 'Siamese',
    image: 'https://picsum.photos/seed/siamese/400/400',
    traits: ['Vocal', 'Social', 'Smart'],
    size: 'Medium',
    lifeSpan: '12–16 yrs',
    familyFriendly: true,
  },
  {
    id: 'cat-5',
    name: 'Ragdoll',
    image: 'https://picsum.photos/seed/ragdoll/400/400',
    traits: ['Relaxed', 'Affectionate', 'Gentle'],
    size: 'Large',
    lifeSpan: '12–17 yrs',
    familyFriendly: true,
  },
];

// Curated subset shown in the "Great with Families" section
export const familyFriendlyBreeds = [
  ...popularDogBreeds.filter((b) => b.familyFriendly).slice(0, 3),
  ...popularCatBreeds.filter((b) => b.familyFriendly).slice(0, 2),
];

// Used by BreedResultScreen as a placeholder result
export const sampleScanResult = {
  type: 'health', // 'health' | 'breed'
  image: 'https://picsum.photos/seed/scanresult/500/500',
  breed: {
    name: 'Golden Retriever',
    confidence: 96,
    traits: ['Friendly', 'Active', 'Loyal', 'Great with kids'],
    size: 'Large',
    lifeSpan: '10–12 yrs',
  },
  health: {
    wellnessScore: 72,
    findings: [
      {
        id: 'f1',
        title: 'Mild skin irritation',
        severity: 'warning',
        description:
          'Slight redness near the left ear. Likely a minor allergic reaction — keep the area clean and dry.',
      },
      {
        id: 'f2',
        title: 'Healthy coat condition',
        severity: 'success',
        description: 'Coat density and shine are within a normal, healthy range.',
      },
      {
        id: 'f3',
        title: 'Weight looks balanced',
        severity: 'success',
        description: 'Body shape suggests a healthy weight for this breed and age.',
      },
    ],
    recommendation:
      'Keep an eye on the ear area for two to three days. If redness spreads or your pet seems uncomfortable, book a vet visit.',
  },
};
