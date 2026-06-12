# SpeakIt (ספיקיט) — Product & Technical Roadmap

A home-practice companion for a Speech-Language Pathologist (SLP): the therapist assigns weekly pronunciation exercises in-clinic, the child practices at home through a voice-driven train game, and parents close the loop with feedback. Hebrew-only, RTL-first, tablet-first.

---

## 1. The Voice-Recognition Game Mechanic

The core loop: show a target (syllable/word) → child speaks into the mic → app judges → train advances + celebration.

### Recognition tiers (build in this order)

**Tier 1 — Web Speech API (shipped in this boilerplate).**
`SpeechRecognition` with `lang: "he-IL"`, `maxAlternatives: 5`. Free, zero infrastructure, works in Chrome/Edge/Safari including iPadOS. Limitations: it's a *speech-to-text* engine, not a pronunciation scorer — it normalizes child speech toward real words, and isolated syllables ("שָׁה") are hit-or-miss. We compensate with deliberately lenient Hebrew matching (`src/lib/speech/match.ts`): niqqud stripped, final letters folded, length-scaled Levenshtein tolerance, and a 3-miss "advance anyway" escape hatch so frustration never kills a session.

**Tier 2 — Record + server-side ASR.**
Capture audio with `MediaRecorder` (Web Audio API for a live level meter / "did the child actually speak" energy gate), upload the blob to Supabase Storage, transcribe server-side with a Whisper-class model or Google STT (`he-IL`). Two wins: better accuracy than the browser engine, and — clinically more important — **every attempt is stored so the SLP can audit real audio**. The game gate stays lenient; the clinical judgment moves to the therapist.

**Tier 3 — Phoneme-level scoring.**
Forced alignment / phoneme classifiers (e.g. wav2vec2-based models fine-tuned for Hebrew, or Azure Speech *Pronunciation Assessment* if/where Hebrew support fits) to score the specific target phoneme (e.g. is the שׁ produced as /ʃ/ or substituted with /s/). This is the differentiator long-term, but it requires validation with the SLP before it gates anything the child sees.

> Design principle baked into the code: **recognition gates the game, never the diagnosis.** The app errs toward encouragement; the SLP reviews recordings for truth.

### Where 21st.dev Magic fits

21st.dev (connected via MCP) is a component-generation library of production-grade React blocks. Best use here:

- **SLP dashboard & parent portal** — tables, stat cards, forms, calendars, auth screens: generate polished admin components fast instead of hand-building them.
- **Not for the child game.** The game surface (train, mic, celebrations) is bespoke, branded, and motion-heavy — generic components would dilute it. Keep 21st.dev for the "grown-up" surfaces.

---

## 2. Four Innovative Features

1. **Therapist Voice Models (הקול של המטפלת).** During the clinic session, the SLP records each target word in her own voice. At home, the "listen" button plays *her* familiar voice instead of robotic TTS. Clinically meaningful (correct Hebrew model, correct prosody) and emotionally anchoring for the child. (TTS via `speechSynthesis` is the fallback, already wired.)

2. **Phoneme Progress Heatmap + auto clinical summary.** Every attempt logs target, result, score, and recording. The SLP sees a per-sound, per-position (initial/medial/final) heatmap over weeks, and gets an auto-drafted weekly summary she can paste into her clinical notes. Turns homework from a black box into longitudinal data.

3. **Adaptive Difficulty Ladder.** Engine moves each target along הברה → מילה → צירוף → משפט based on rolling success rate (e.g. 80% over last 10 attempts promotes; two hard sessions demote). The SLP sets the ladder; the engine paces it. Keeps the child in the flow channel — never bored, never overwhelmed.

4. **Async Review Loop with timestamped comments.** Parents attach recordings/videos to feedback; the SLP replies with comments pinned to moments in the audio ("שניה 0:07 — שמעי את ההצלחה הזו!"). Compresses the week-long feedback gap to a day, and praise from the therapist mid-week is rocket fuel for kids.

(Reward economy — collectible train cars per completed session, weekly station themes — is treated as core gamification, not a separate feature.)

---

## 3. Product Roadmap

### Phase 0 — Foundation ✅ (this boilerplate)
RTL Hebrew shell, design system, role-based routes, voice game loop (Tier 1), SLP/parent mock dashboards, Framer Motion micro-interactions.

### Phase 1 — Real accounts & data (3–4 weeks)
- Supabase: Auth (SLP invites parents by email/phone), Postgres + RLS, tables: `profiles`, `children`, `exercises`, `assignments`, `attempts`, `feedback`
- SLP: patient CRUD, weekly assignment builder (pick exercises from a Hebrew word bank by phoneme/position)
- Parent: real progress data, feedback submission
- PWA manifest + install banner (tablet home-screen app)

### Phase 2 — Audio pipeline (3–4 weeks)
- MediaRecorder capture, Supabase Storage upload, attempt history with playback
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
| Framework | **Next.js 16 + TypeScript** | App Router, RSC, one codebase for all three surfaces |
| Styling | **Tailwind CSS v4** | Logical properties (`ms-*`, `border-s-*`) make RTL nearly free |
| Animation | **Framer Motion** | Springs, `AnimatePresence`, layout animations — the game feel |
| UI acceleration | **21st.dev Magic (MCP)** | Generate admin/portal components fast |
| Backend | **Supabase** | Auth + Postgres/RLS (role separation: SLP/parent/child) + Storage (recordings) + Realtime (feedback inbox) |
| Speech | **Web Speech API → Whisper/Google STT → phoneme models** | Tiered: ship now, deepen later |
| TTS | `speechSynthesis` (he-IL) → therapist recordings | Fallback → feature |
| Hosting | **Vercel** | Native Next.js, edge delivery |
| Quality | Vitest (match logic is pure & testable), Playwright (iPad viewport) | The matching module especially needs a test net |

**Why web/PWA over native:** instant updates between therapy sessions, no App Store friction for parents, mic + audio APIs are sufficient, one Hebrew RTL codebase.

---

## 5. Project Structure

```
speakit/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx        # RTL root: lang="he" dir="rtl", Rubik + Secular One
│  │  ├─ globals.css       # "Toy-Box" design tokens (Tailwind v4 @theme)
│  │  ├─ page.tsx          # Role-select landing
│  │  ├─ play/page.tsx     # Child game — distraction-free, full-screen
│  │  ├─ parent/page.tsx   # Parent portal — progress, homework, feedback
│  │  └─ slp/page.tsx      # SLP dashboard — patients, completion, inbox
│  ├─ components/game/
│  │  ├─ syllable-train.tsx  # RTL track: station 0 on the right, train travels leftward
│  │  ├─ mic-button.tsx      # Pulse rings, tactile spring press
│  │  └─ celebration.tsx     # Star burst + praise bubble
│  └─ lib/
│     ├─ types.ts            # Domain model (mirrors future Supabase schema)
│     ├─ data.ts             # Mock seed data (Hebrew)
│     └─ speech/
│        ├─ use-speech-recognition.ts  # Web Speech API hook (he-IL) + speakHebrew TTS
│        └─ match.ts                   # Niqqud-stripping lenient Hebrew matcher
└─ ROADMAP.md
```

### Run it

```bash
cd speakit
npm run dev
# open http://localhost:3000 — use Chrome/Edge/Safari for speech recognition
```

### RTL conventions used throughout

- `dir="rtl"` set once on `<html>`; flex/grid flow follows automatically
- Logical utilities only: `ms-/me-/ps-/pe-/border-s-/text-start` (never `ml-/left` for layout)
- The train travels **right-to-left** — matching Hebrew reading direction
- Punctuation in Hebrew strings stays logical (`כל הכבוד!`); the bidi algorithm handles display
