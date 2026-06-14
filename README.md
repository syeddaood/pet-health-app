# Pet Health & Breed Discovery App

A React Native (Expo) starter implementing the approved color system for a
pet health diagnosis + breed discovery app.

## Screens included

- **Home** — greeting, search, "My Pets" with wellness rings, quick actions
  (Health Scan / Identify Breed), Popular Dog Breeds, Popular Cat Breeds, and
  a "Great with Families" section for human-friendly breeds.
- **Scan** — Health Check / Identify Breed toggle, camera + gallery capture
  with a scan-frame viewfinder, tips, and recent scans.
- **Add Pet** — profile form (photo, species, name, breed, age, weight, gender).
- **Breed Result** — adapts to either a breed-discovery profile or a scan
  result (health diagnosis with a wellness score + findings, or breed
  identification with a confidence match).

## Getting started

```bash
npm install
npx expo start
```

Open in Expo Go on your phone, or run `i` / `a` for iOS / Android simulators.

## Design tokens (`src/theme`)

| Token | Value | Use |
| --- | --- | --- |
| `primary` (Soft Teal) | `#2CB1A1` | Headers, primary buttons, scan UI, trust/health cues |
| `secondary` (Warm Orange) | `#FF9F43` | "Add Pet", "Identify Breed" CTAs, energetic accents |
| `background` | `#F8FAFC` | Screen background |
| `surface` | `#FFFFFF` | Cards (pet profiles, breed cards, diagnosis results) |
| `textPrimary` | `#1F2937` | Headings, primary copy |
| `textSecondary` | `#6B7280` | Supporting copy, captions |
| `success` / `warning` / `danger` | `#10B981` / `#F4A23C` / `#EF5757` | Diagnosis severity + wellness ring |

All tokens live in `src/theme/colors.js`, `typography.js`, and `spacing.js` —
update them in one place to restyle the whole app.

## Signature elements

- **WellnessRing** (`src/components/WellnessRing.js`) — a circular health
  score ring around each pet's photo. Color shifts teal/green → orange → red
  based on score, tying "trust & health" into one recognizable shape. Used on
  pet cards and the diagnosis result screen.
- **ScanFrame** (`src/components/ScanFrame.js`) — rounded corner-bracket
  viewfinder overlay for the Scan screen, reinforcing the AI scan moment.

## Typography

- Display face: **Baloo 2** (rounded, warm — headings, section titles, card
  titles)
- Body face: **Inter** (clean, legible — body copy, labels, buttons)

Fonts are loaded via `@expo-google-fonts/*` in `App.js`.

## Where to plug in real data

- `src/data/breeds.js` — replace mock pets, popular breeds, and the sample
  scan result with API responses.
- `src/screens/ScanScreen.js` — `runScan()` has a `TODO` where you should
  call your diagnosis/breed-ID API with the captured photo.
- `src/screens/AddPetScreen.js` — `handleSave()` has a `TODO` for persisting
  the new pet (local storage, backend, etc.).

## Notes

- Breed/pet images use `picsum.photos` placeholders — swap in real photos or
  CDN URLs.
- Accessibility: text colors meet WCAG AA contrast against both
  `background` and `surface`. Buttons use a minimum 44px touch target.
