"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { weeklyAssignment } from "@/lib/data";
import { matchPronunciation } from "@/lib/speech/match";
import {
  speakHebrew,
  useSpeechRecognition,
  type SpeechError,
} from "@/lib/speech/use-speech-recognition";
import { SyllableTrain } from "@/components/game/syllable-train";
import { MicButton } from "@/components/game/mic-button";
import { Celebration } from "@/components/game/celebration";

type GameStatus = "idle" | "listening" | "success" | "retry" | "finished";

const ENCOURAGEMENTS = [
  "כמעט! בואו ננסה שוב",
  "עוד ניסיון קטן, אתם אלופים",
  "כל ניסיון מקרב אותנו לתחנה",
];

export default function PlayPage() {
  const exercises = weeklyAssignment.exercises;
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [attempts, setAttempts] = useState(0);
  const [micError, setMicError] = useState(false);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = exercises[index];

  const handleResult = useCallback(
    (transcript: string) => {
      const result = matchPronunciation(transcript, current.plain);
      if (result.ok) {
        setStatus("success");
        advanceTimer.current = setTimeout(() => {
          setAttempts(0);
          if (index + 1 >= exercises.length) {
            setStatus("finished");
            setIndex(exercises.length);
          } else {
            setIndex((i) => i + 1);
            setStatus("idle");
          }
        }, 1800);
      } else {
        setAttempts((a) => a + 1);
        setStatus("retry");
      }
    },
    [current, index, exercises.length]
  );

  const handleError = useCallback((error: SpeechError) => {
    if (error === "mic-denied" || error === "not-supported") setMicError(true);
    setStatus("retry");
  }, []);

  const { supported, listening, start } = useSpeechRecognition({
    onResult: handleResult,
    onError: handleError,
  });

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  const onMicPress = () => {
    if (status === "success" || status === "finished") return;
    setStatus("listening");
    start();
  };

  // After 3 misses, let the child advance anyway — frustration kills practice.
  const allowSkip = attempts >= 3;

  const skipForward = () => {
    setAttempts(0);
    if (index + 1 >= exercises.length) {
      setStatus("finished");
      setIndex(exercises.length);
    } else {
      setIndex((i) => i + 1);
      setStatus("idle");
    }
  };

  return (
    <main className="game-surface relative flex min-h-dvh flex-col bg-gradient-to-b from-sky/30 via-cream to-cream">
      {/* Top bar — small, out of the child's way */}
      <header className="flex items-center justify-between p-4">
        <Link
          href="/parent/games"
          className="rounded-full bg-paper px-4 py-2 text-sm font-bold text-ink-soft shadow-toy-sm"
        >
          יציאה
        </Link>
        <span className="rounded-full bg-paper px-4 py-2 text-sm font-bold text-berry shadow-toy-sm">
          {weeklyAssignment.weekLabel}
        </span>
      </header>

      <SyllableTrain total={exercises.length} current={index} />

      <section className="relative flex flex-1 flex-col items-center justify-center gap-8 px-6 pb-12">
        <Celebration show={status === "success"} />

        {status === "finished" ? (
          <FinishedScreen onRestart={() => { setIndex(0); setStatus("idle"); }} />
        ) : (
          <>
            {/* Target card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ y: 40, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -40, opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="rounded-blob bg-paper px-14 py-10 text-center shadow-toy"
              >
                <span className="font-display text-7xl text-ink md:text-8xl">
                  {current.display}
                </span>
                {current.hint && (
                  <p className="mt-3 text-lg text-ink-soft">{current.hint}</p>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Status line */}
            <div className="h-8 text-center" aria-live="polite">
              {status === "listening" && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xl font-bold text-berry"
                >
                  מקשיבים... דברו עכשיו
                </motion.p>
              )}
              {status === "retry" && !micError && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl font-bold text-tangerine-deep"
                >
                  {ENCOURAGEMENTS[Math.min(attempts, ENCOURAGEMENTS.length) - 1] ??
                    ENCOURAGEMENTS[0]}
                </motion.p>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-8">
              <button
                type="button"
                onClick={() => speakHebrew(current.plain)}
                aria-label="השמיעו לי את המילה"
                className="grid size-16 place-items-center rounded-full bg-sky text-white shadow-toy-sm transition-transform active:scale-90"
              >
                <SpeakerIcon />
              </button>

              <MicButton
                listening={listening || status === "listening"}
                disabled={status === "success" || (!supported && micError)}
                onPress={onMicPress}
              />

              {allowSkip ? (
                <button
                  type="button"
                  onClick={skipForward}
                  className="grid size-16 place-items-center rounded-full bg-grass text-white shadow-toy-sm transition-transform active:scale-90"
                  aria-label="לתחנה הבאה"
                >
                  <ArrowIcon />
                </button>
              ) : (
                <span className="size-16" aria-hidden />
              )}
            </div>

            {(!supported || micError) && (
              <div className="max-w-md rounded-card bg-paper p-4 text-center text-sm text-ink-soft shadow-toy-sm">
                {!supported
                  ? "הדפדפן הזה לא תומך בזיהוי דיבור — מומלץ Chrome או Safari. אפשר לתרגל בקול רם ולהתקדם עם כפתור החץ."
                  : "אין גישה למיקרופון. בדקו את הרשאות הדפדפן, או תרגלו בקול רם והתקדמו ידנית."}
                {!allowSkip && (
                  <button
                    type="button"
                    onClick={skipForward}
                    className="mt-3 block w-full rounded-full bg-grass px-4 py-2 font-bold text-white"
                  >
                    תרגלנו! לתחנה הבאה
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

function FinishedScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 180, damping: 16 }}
      className="flex flex-col items-center gap-6 rounded-blob bg-paper px-12 py-10 text-center shadow-pop"
    >
      <TrophySvg />
      <h1 className="font-display text-5xl text-berry">הגעתם לתחנה הסופית!</h1>
      <p className="text-xl text-ink-soft">
        כל ההברות הושלמו. הרכבת גאה בכם מאוד.
      </p>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-full bg-tangerine px-8 py-3 text-lg font-bold text-white shadow-toy-sm transition-transform active:scale-95"
        >
          עוד פעם!
        </button>
        <Link
          href="/parent/games"
          className="rounded-full bg-cloud px-8 py-3 text-lg font-bold text-berry shadow-toy-sm transition-transform active:scale-95"
        >
          סיימנו להיום
        </Link>
      </div>
    </motion.div>
  );
}

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-8" fill="none">
      <path
        d="M4 9v6h4l5 4V5L8 9H4z"
        fill="currentColor"
      />
      <path
        d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-8 -scale-x-100 rtl:scale-x-100" fill="none">
      <path
        d="M14 6l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrophySvg() {
  return (
    <svg viewBox="0 0 64 64" className="size-24">
      <path
        d="M20 8h24v14a12 12 0 0 1-24 0V8z"
        fill="#facc15"
        stroke="#ea580c"
        strokeWidth="3"
      />
      <path
        d="M20 12h-8a8 8 0 0 0 8 10M44 12h8a8 8 0 0 1-8 10"
        fill="none"
        stroke="#ea580c"
        strokeWidth="3"
      />
      <rect x="28" y="32" width="8" height="10" fill="#ea580c" />
      <rect x="20" y="42" width="24" height="8" rx="3" fill="#4f46e5" />
      <path d="M32 13l2 4.5 5 .4-3.8 3.3 1.2 4.8L32 23.4 27.6 26l1.2-4.8L25 17.9l5-.4L32 13z" fill="#fff7e6" />
    </svg>
  );
}
