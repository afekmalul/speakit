import * as Speech from "expo-speech";
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Thin wrapper around the native speech engines (iOS SFSpeechRecognizer /
 * Android SpeechRecognizer via expo-speech-recognition), tuned for Hebrew
 * (he-IL). Same interface as the original Web Speech API wrapper, so the
 * game code is unchanged. Tier 2 — server-side ASR — slots in behind the
 * same interface (see ROADMAP.md).
 *
 * Hebrew recognition is network-based on iOS and needs Google speech
 * services on Android — neither works in Expo Go or most emulators.
 */

export type SpeechError = "not-supported" | "mic-denied" | "no-speech" | "unknown";

interface UseSpeechRecognitionOptions {
  lang?: string;
  /** Called once per listening session with the best transcript heard. */
  onResult: (transcript: string) => void;
  onError?: (error: SpeechError) => void;
}

export function useSpeechRecognition({
  lang = "he-IL",
  onResult,
  onError,
}: UseSpeechRecognitionOptions) {
  const [supported] = useState(() =>
    ExpoSpeechRecognitionModule.isRecognitionAvailable()
  );
  const [listening, setListening] = useState(false);
  const callbacksRef = useRef({ onResult, onError });

  useEffect(() => {
    callbacksRef.current = { onResult, onError };
  });

  useSpeechRecognitionEvent("result", (event) => {
    if (!event.isFinal) return;
    const transcripts = event.results.map((r) => r.transcript);
    const best = transcripts[0] ?? "";
    // Hand all alternatives joined — matching is lenient downstream.
    callbacksRef.current.onResult(best || transcripts.join(" "));
  });

  useSpeechRecognitionEvent("end", () => setListening(false));

  useSpeechRecognitionEvent("error", (event) => {
    setListening(false);
    const mapped: SpeechError =
      event.error === "not-allowed" || event.error === "service-not-allowed"
        ? "mic-denied"
        : event.error === "no-speech"
          ? "no-speech"
          : event.error === "language-not-supported"
            ? "not-supported"
            : "unknown";
    callbacksRef.current.onError?.(mapped);
  });

  const start = useCallback(async () => {
    if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) {
      callbacksRef.current.onError?.("not-supported");
      return;
    }
    const permissions =
      await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    if (!permissions.granted) {
      callbacksRef.current.onError?.("mic-denied");
      return;
    }
    ExpoSpeechRecognitionModule.start({
      lang,
      continuous: false,
      interimResults: false,
      maxAlternatives: 5,
    });
    setListening(true);
  }, [lang]);

  const stop = useCallback(() => {
    ExpoSpeechRecognitionModule.stop();
    setListening(false);
  }, []);

  return { supported, listening, start, stop };
}

/** Speak the target out loud in Hebrew (model audio for the child). */
export function speakHebrew(text: string) {
  Speech.stop();
  Speech.speak(text, { language: "he-IL", rate: 0.8 });
}
