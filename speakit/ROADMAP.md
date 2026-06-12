# SpeakIt (ספיקיט) — Product & Technical Roadmap

A home-practice companion for a Speech-Language Pathologist (SLP): the therapist assigns weekly pronunciation exercises in-clinic, the child practices at home through a voice-driven train game, and parents close the loop with feedback. Hebrew-only, RTL-first, tablet-first.

---

## 1. The Voice-Recognition Game Mechanic

The core loop: show a target (syllable/word) → child speaks into the mic → app judges → train advances + celebration.

### Recognition tiers (build in this order)

**Tier 1 — Native speech engines (shipped in this app).**
`expo-speech-recognition` (iOS SFSpeechRecognizer / Android SpeechRecognizer) with `lang: "he-IL"`, `maxAlternatives: 5`. Free, zero infrastructure, on-device APIs (network-backed for Hebrew). Limitations: it's a *speech-to-text* engine, not a pronunciation scorer — it normalizes child speech toward real words, and isolated syllables ("שָׁה") are hit-or-miss. We compensate with deliberately lenient Hebrew matching (`src/lib/speech/match.ts`): niqqud stripped, final letters folded, length-scaled Levenshtein tolerance, and a 3-miss "advance anyway" escape hatch so frustration never kills a session.

**Tier 2 — Record + server-side ASR.**
Capture audio with `expo-audio` (metering for a live level meter / "did the child actually speak" energy gate), upload the blob to Supabase Storage, transcribe server-side with a Whisper-class model or Google STT (`he-IL`). Two wins: better accuracy than the on-device engines, and — clinically more important — **every attempt is stored so the SLP can audit real audio**. The game gate stays lenient; the clinical judgment moves to the therapist.

**Tier 3 — Phoneme-level scoring.**
Forced alignment / phoneme classifiers (e.g. wav2vec2-based models fine-tuned for Hebrew, or Azure Speech *Pronunciation Assessment* if/where Hebrew support fits) to score the specific target phoneme (e.g. is the שׁ produced as /ʃ/ or substituted with /s/). This is the differentiator long-term, but it requires validation with the SLP before it gates anything the child sees.

> Design principle baked into the code: **recognition gates the game, never the diagnosis.** The app errs toward encouragement; the SLP reviews recordings for truth.

### Where 21st.dev Magic fits

21st.dev (connected via MCP) generates production-grade React components — web-oriented, so in this native app its patterns serve as design reference rather than drop-in code:

- **SLP dashboard & parent portal** — tables, stat cards, forms, calendars, auth screens: generate polished admin components fast instead of hand-building them.
- **Not for the child game.** The game surface (train, mic, celebrations) is bespoke, branded, and motion-heavy — generic components would dilute it. Keep 21st.dev for the "grown-up" surfaces.

---

## 2. Four Innovative Features

1. **Therapist Voice Models (הקול של המטפלת).** During the clinic session, the SLP records each target word in her own voice. At home, the "listen" button plays *her* familiar voice instead of robotic TTS. Clinically meaningful (correct Hebrew model, correct prosody) and emotionally anchoring for the child. (TTS via `expo-speech` is the fallback, already wired.)

2. **Phoneme Progress Heatmap + auto clinical summary.** Every attempt logs target, result, score, and recording. The SLP sees a per-sound, per-position (initial/medial/final) heatmap over weeks, and gets an auto-drafted weekly summary she can paste into her clinical notes. Turns homework from a black box into longitudinal data.

3. **Adaptive Difficulty Ladder.** Engine moves each target along הברה → מילה → צירוף → משפט based on rolling success rate (e.g. 80% over last 10 attempts promotes; two hard sessions demote). The SLP sets the ladder; the engine paces it. Keeps the child in the flow channel — never bored, never overwhelmed.

4. **Async Review Loop with timestamped comments.** Parents attach recordings/videos to feedback; the SLP replies with comments pinned to moments in the audio ("שניה 0:07 — שמעי את ההצלחה הזו!"). Compresses the week-long feedback gap to a day, and praise from the therapist mid-week is rocket fuel for kids.

(Reward economy — collectible train cars per completed session, weekly station themes — is treated as core gamification, not a separate feature.)

---

## 3. Product Roadmap

### Phase 0 — Foundation ✅ (this boilerplate)
RTL Hebrew shell, design system, role-based routes, voice game loop (Tier 1), SLP/parent mock dashboards, Reanimated micro-interactions.

### Phase 1 — Real accounts & data (3–4 weeks)
- Supabase: Auth (SLP invites parents by email/phone), Postgres + RLS, tables: `profiles`, `children`, `exercises`, `assignments`, `attempts`, `feedback`
- SLP: patient CRUD, weekly assignment builder (pick exercises from a Hebrew word bank by phoneme/position)
- Parent: real progress data, feedback submission
- EAS Build + store distribution (TestFlight / Play internal testing)

### Phase 2 — Audio pipeline (3–4 weeks)
- expo-audio capture, Supabase Storage upload, attempt history with playback
- Therapist Voice Models (record in clinic, serve at home)
- Server-side ASR (Tier 2), parental consent flow + retention policy (children's voice data — treat as sensitive from day one)

### Phase 3 — Intelligence & engagement (4–6 weeks)
- Phoneme heatmap, weekly auto-summaries
- Adaptive difficulty ladder
- Reward economy: train car collection, streaks, weekly themes
- Async review loop with timestamped comments

### Phase 4 — Polish & pilot (ongoing)
- Pilot with the SLP's real caseload, sound design (recorded praise, train sounds)
- Accessibility pass (touch targets ≥ 44px, reduced motion — partly done)
- Tier 3 phoneme scoring research

---

## 4. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Expo SDK 56 + Expo Router + TypeScript** | File-based routing, native APIs, OTA updates via EAS Update |
| Styling | **NativeWind v4 (Tailwind 3.4)** | Logical properties (`ms-*`, `border-s-*`) make RTL nearly free |
| Animation | **react-native-reanimated 4** | UI-thread springs, entering/exiting, repeat loops — the game feel |
| Backend | **Supabase** | Auth + Postgres/RLS (role separation: SLP/parent/child) + Storage (recordings) + Realtime (feedback inbox) |
| Speech | **expo-speech-recognition → Whisper/Google STT → phoneme models** | Tiered: ship now, deepen later |
| TTS | `expo-speech` (he-IL) → therapist recordings | Fallback → feature |
| Distribution | **EAS Build + Update** | Store builds for iOS/Android; OTA JS updates between therapy sessions |
| Quality | Vitest/Jest (match logic is pure & testable), Maestro (device flows) | The matching module especially needs a test net |

**Why native over web/PWA:** real microphone + speech APIs on iOS (Safari's
Web Speech support is unreliable for children's Hebrew), store presence for
parents, home-screen-first tablet experience — while EAS Update keeps the
"instant updates between sessions" advantage.

---

## 5. Project Structure & Conventions

See `README.md` for the full project map, run instructions (including the
dev-build requirement for the mic), and the RTL conventions used throughout.
