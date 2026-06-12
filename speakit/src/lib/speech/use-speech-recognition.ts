"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/**
 * Thin wrapper around the Web Speech API tuned for Hebrew (he-IL).
 *
 * This is the MVP recognition tier (free, on-device/browser). It works in
 * Chrome, Edge and Safari (incl. iPadOS). Tier 2 — server-side ASR over a
 * MediaRecorder blob — slots in behind the same interface (see ROADMAP.md).
 */

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult:
    | ((event: {
        results: ArrayLike<ArrayLike<SpeechRecognitionAlternativeLike>>;
      }) => void)
    | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  }
}

export type SpeechError = "not-supported" | "mic-denied" | "no-speech" | "unknown";

interface UseSpeechRecognitionOptions {
  lang?: string;
  /** Called once per listening session with the best transcript heard. */
  onResult: (transcript: string) => void;
  onError?: (error: SpeechError) => void;
}

const noopSubscribe = () => () => {};

function getSupportSnapshot() {
  return Boolean(window.SpeechRecognition ?? window.webkitSpeechRecognition);
}

export function useSpeechRecognition({
  lang = "he-IL",
  onResult,
  onError,
}: UseSpeechRecognitionOptions) {
  // SSR snapshot says "supported" so the fallback UI never flashes on hydration.
  const supported = useSyncExternalStore(
    noopSubscribe,
    getSupportSnapshot,
    () => true
  );
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const callbacksRef = useRef({ onResult, onError });

  useEffect(() => {
    callbacksRef.current = { onResult, onError };
  });

  useEffect(() => {
    const Ctor = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Ctor) return;

    const recognition = new Ctor();
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 5;

    recognition.onresult = (event) => {
      const alternatives = event.results[0];
      const best = alternatives?.[0]?.transcript ?? "";
      // Hand all alternatives joined — matching is lenient downstream.
      const all = Array.from(
        { length: alternatives?.length ?? 0 },
        (_, i) => alternatives[i].transcript
      ).join(" ");
      callbacksRef.current.onResult(best || all);
    };

    recognition.onend = () => setListening(false);

    recognition.onerror = (event) => {
      setListening(false);
      const mapped: SpeechError =
        event.error === "not-allowed" || event.error === "service-not-allowed"
          ? "mic-denied"
          : event.error === "no-speech"
            ? "no-speech"
            : "unknown";
      callbacksRef.current.onError?.(mapped);
    };

    recognitionRef.current = recognition;
    return () => {
      recognition.onresult = null;
      recognition.onend = null;
      recognition.onerror = null;
      recognition.abort();
      recognitionRef.current = null;
    };
  }, [lang]);

  const start = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) {
      callbacksRef.current.onError?.("not-supported");
      return;
    }
    try {
      recognition.start();
      setListening(true);
    } catch {
      // start() throws if already running — restart cleanly.
      recognition.abort();
    }
  }, []);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  return { supported, listening, start, stop };
}

/** Speak the target out loud in Hebrew (model audio for the child). */
export function speakHebrew(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "he-IL";
  utterance.rate = 0.8;
  const hebrewVoice = window.speechSynthesis
    .getVoices()
    .find((voice) => voice.lang.startsWith("he"));
  if (hebrewVoice) utterance.voice = hebrewVoice;
  window.speechSynthesis.speak(utterance);
}
