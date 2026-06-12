# ספיקיט (SpeakIt) — רכבת ההברות

A home-practice companion for a Speech-Language Pathologist (SLP): the therapist
assigns weekly pronunciation exercises in-clinic, the child practices at home
through a voice-driven train game, and parents close the loop with feedback.
Hebrew-only, RTL-first, built for phones and tablets.

**Stack:** Expo SDK 56 · Expo Router · React Native 0.85 · NativeWind v4
(Tailwind 3.4) · react-native-reanimated 4 · expo-speech-recognition +
expo-speech · AsyncStorage (mock auth tier).

## Run it

```bash
npm install
npx expo start        # UI/auth/navigation work in Expo Go
```

### Speech recognition needs a dev build

The mic does **not** work in Expo Go or emulators — native speech recognition
requires a development build on a physical device:

```bash
npx expo run:android            # Android device over USB (local build)
eas build --profile development --platform ios   # iPhone/iPad (cloud build; no Mac needed)
```

Hebrew (he-IL) recognition is network-based on iOS and requires Google speech
services on Android. Forced RTL is also only honored in dev builds, not Expo Go.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| קלינאית (SLP) | `slp@speakit.app` | `1234` |
| הורה (Parent) | `parent@speakit.app` | `1234` |

The login screen also has one-tap demo entry buttons.

## Project map

```
src/
├─ app/                      # Expo Router routes
│  ├─ _layout.tsx            # Fonts, splash, RTL setup, root Stack
│  ├─ index.tsx              # Role-based redirect
│  ├─ login.tsx              # Mock email/password + demo accounts
│  ├─ play.tsx               # Child game — distraction-free, full-screen
│  ├─ parent/                # Parent tabs: home, games, progress, messages, profile
│  └─ slp/                   # SLP tabs: home, patients, assignments, messages, profile
├─ components/
│  ├─ auth/role-guard.tsx    # Role gate + hydration splash
│  ├─ nav/bottom-nav.tsx     # Custom RTL tab bar with sliding pill
│  ├─ nav/screen-fade.tsx    # Per-tab-focus fade (ports Next.js template.tsx)
│  ├─ game/                  # syllable-train, mic-button, celebration
│  └─ ui/                    # screen (confetti texture), chevron-icon
└─ lib/
   ├─ types.ts               # Domain model (mirrors future Supabase schema)
   ├─ data.ts                # Mock seed data (Hebrew)
   ├─ theme.ts               # Toy-Box tokens for SVG/gradients/shadows
   ├─ auth/                  # AsyncStorage-backed mock auth (Supabase swap point)
   └─ speech/
      ├─ use-speech-recognition.ts  # Native ASR hook (he-IL) + speakHebrew TTS
      └─ match.ts                   # Niqqud-stripping lenient Hebrew matcher
```

## RTL conventions used throughout

- RTL is **forced at build time** (`app.json` → `extra.supportsRTL/forcesRTL`);
  flex rows flow right-to-left automatically
- `I18nManager.swapLeftAndRightInRTL(false)` — `left/right` styles are always
  **physical**; use `start/end` (`ps-`, `border-s-`, `text-start`) for logical
  positioning, and physical `left` + `translateX` for measured animation math
  (train, nav pill)
- Static font files don't synthesize bold — use `font-sans-bold`, never
  `font-bold`, on `Text`
- The train travels **right-to-left** — matching Hebrew reading direction

See `ROADMAP.md` for the recognition-tier strategy and product phases.
