# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before
writing any code. Notably, expo-router v56 vendors react-navigation — derive
navigator types from `expo-router` exports, never import
`@react-navigation/*` directly.

# Project conventions

- **Two interface contracts must not change** (they are the Supabase / Tier-2
  ASR swap points): `useAuth()` in `src/lib/auth/auth-provider.ts` and
  `useSpeechRecognition()` / `speakHebrew()` in
  `src/lib/speech/use-speech-recognition.ts`.
- **RTL:** the app is forced-RTL. `I18nManager.swapLeftAndRightInRTL(false)` is
  set in the root layout, so `left/right` are physical and `start/end` are
  logical. Measured animation math (train, nav pill) uses physical
  `left` + `translateX` only — never animate `left/right/start/end` offsets.
- **Fonts:** static Google-font files — `font-bold` does nothing on `Text`.
  Use `font-sans` / `font-sans-medium` / `font-sans-bold` / `font-display`.
- **Shadows:** apply via `style={{ boxShadow: shadows.* }}` from
  `src/lib/theme.ts` (NativeWind boxShadow utilities are unreliable). Keep
  `theme.ts` in sync with `tailwind.config.js`.
- **Speech testing:** the mic does not work in Expo Go or emulators — use a
  dev build on a physical device. TTS Hebrew voices are also missing on most
  emulators.
