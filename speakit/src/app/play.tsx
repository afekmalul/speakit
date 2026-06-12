import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  FadeIn,
  FadeInUp,
  FadeOutUp,
  ZoomIn,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Rect } from "react-native-svg";

import { RoleGuard } from "@/components/auth/role-guard";
import { Celebration } from "@/components/game/celebration";
import { MicButton } from "@/components/game/mic-button";
import { SyllableTrain } from "@/components/game/syllable-train";
import { weeklyAssignment } from "@/lib/data";
import { matchPronunciation } from "@/lib/speech/match";
import {
  speakHebrew,
  useSpeechRecognition,
  type SpeechError,
} from "@/lib/speech/use-speech-recognition";
import { colors, shadows } from "@/lib/theme";

type GameStatus = "idle" | "listening" | "success" | "retry" | "finished";

const ENCOURAGEMENTS = [
  "כמעט! בואו ננסה שוב",
  "עוד ניסיון קטן, אתם אלופים",
  "כל ניסיון מקרב אותנו לתחנה",
];

export default function PlayScreen() {
  return (
    <RoleGuard role="parent">
      <Game />
    </RoleGuard>
  );
}

function Game() {
  const insets = useSafeAreaInsets();
  const exercises = weeklyAssignment.exercises;
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [attempts, setAttempts] = useState(0);
  const [micError, setMicError] = useState(false);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = exercises[index];

  const handleResult = useCallback(
    (transcript: string) => {
      if (!current) return;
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
    <LinearGradient
      colors={[`${colors.sky}4D`, colors.cream, colors.cream]}
      locations={[0, 0.5, 1]}
      className="flex-1"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      {/* Top bar — small, out of the child's way */}
      <View className="flex-row items-center justify-between p-4">
        <Link href="/parent/games" asChild>
          <Pressable
            accessibilityRole="button"
            className="rounded-full bg-paper px-4 py-2"
            style={{ boxShadow: shadows.toySm }}
          >
            <Text className="font-sans-bold text-sm text-ink-soft">יציאה</Text>
          </Pressable>
        </Link>
        <Text
          className="rounded-full bg-paper px-4 py-2 font-sans-bold text-sm text-berry"
          style={{ boxShadow: shadows.toySm }}
        >
          {weeklyAssignment.weekLabel}
        </Text>
      </View>

      <SyllableTrain total={exercises.length} current={index} />

      <View className="flex-1 items-center justify-center gap-8 px-6 pb-12">
        <Celebration show={status === "success"} />

        {status === "finished" ? (
          <FinishedScreen
            onRestart={() => {
              setIndex(0);
              setStatus("idle");
            }}
          />
        ) : (
          <>
            {/* Target card */}
            <Animated.View
              key={current.id}
              entering={FadeInUp.springify().stiffness(200).damping(20)}
              exiting={FadeOutUp.duration(250)}
              className="items-center rounded-blob bg-paper px-14 py-10"
              style={{ boxShadow: shadows.toy }}
            >
              <Text className="text-center font-display text-7xl text-ink">
                {current.display}
              </Text>
              {current.hint && (
                <Text className="mt-3 text-center font-sans text-lg text-ink-soft">
                  {current.hint}
                </Text>
              )}
            </Animated.View>

            {/* Status line */}
            <View className="h-8 items-center" accessibilityLiveRegion="polite">
              {status === "listening" && (
                <Animated.Text
                  entering={FadeIn.duration(200)}
                  className="font-sans-bold text-xl text-berry"
                >
                  מקשיבים... דברו עכשיו
                </Animated.Text>
              )}
              {status === "retry" && !micError && (
                <Animated.Text
                  entering={FadeInUp.duration(250)}
                  className="font-sans-bold text-xl text-tangerine-deep"
                >
                  {ENCOURAGEMENTS[
                    Math.min(attempts, ENCOURAGEMENTS.length) - 1
                  ] ?? ENCOURAGEMENTS[0]}
                </Animated.Text>
              )}
            </View>

            {/* Controls */}
            <View className="flex-row items-center gap-8">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="השמיעו לי את המילה"
                onPress={() => speakHebrew(current.plain)}
                className="size-16 items-center justify-center rounded-full bg-sky active:scale-90"
                style={{ boxShadow: shadows.toySm }}
              >
                <SpeakerIcon />
              </Pressable>

              <MicButton
                listening={listening || status === "listening"}
                disabled={status === "success" || (!supported && micError)}
                onPress={onMicPress}
              />

              {allowSkip ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="לתחנה הבאה"
                  onPress={skipForward}
                  className="size-16 items-center justify-center rounded-full bg-grass active:scale-90"
                  style={{ boxShadow: shadows.toySm }}
                >
                  <ArrowIcon />
                </Pressable>
              ) : (
                <View className="size-16" />
              )}
            </View>

            {(!supported || micError) && (
              <View
                className="max-w-md rounded-card bg-paper p-4"
                style={{ boxShadow: shadows.toySm }}
              >
                <Text className="text-center font-sans text-sm text-ink-soft">
                  {!supported
                    ? "המכשיר הזה לא תומך בזיהוי דיבור (באנדרואיד ודאו שאפליקציית Google מותקנת). אפשר לתרגל בקול רם ולהתקדם עם כפתור החץ."
                    : "אין גישה למיקרופון. אשרו את ההרשאה בהגדרות המכשיר, או תרגלו בקול רם והתקדמו ידנית."}
                </Text>
                {!allowSkip && (
                  <Pressable
                    accessibilityRole="button"
                    onPress={skipForward}
                    className="mt-3 w-full items-center rounded-full bg-grass px-4 py-2"
                  >
                    <Text className="font-sans-bold text-base text-white">
                      תרגלנו! לתחנה הבאה
                    </Text>
                  </Pressable>
                )}
              </View>
            )}
          </>
        )}
      </View>
    </LinearGradient>
  );
}

function FinishedScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <Animated.View
      entering={ZoomIn.springify().stiffness(180).damping(16)}
      className="items-center gap-6 rounded-blob bg-paper px-12 py-10"
      style={{ boxShadow: shadows.pop }}
    >
      <TrophySvg />
      <Text className="text-center font-display text-5xl text-berry">
        הגעתם לתחנה הסופית!
      </Text>
      <Text className="text-center font-sans text-xl text-ink-soft">
        כל ההברות הושלמו. הרכבת גאה בכם מאוד.
      </Text>
      <View className="flex-row gap-4">
        <Pressable
          accessibilityRole="button"
          onPress={onRestart}
          className="rounded-full bg-tangerine px-8 py-3 active:scale-95"
          style={{ boxShadow: shadows.toySm }}
        >
          <Text className="font-sans-bold text-lg text-white">עוד פעם!</Text>
        </Pressable>
        <Link href="/parent/games" asChild>
          <Pressable
            accessibilityRole="button"
            className="rounded-full bg-cloud px-8 py-3 active:scale-95"
            style={{ boxShadow: shadows.toySm }}
          >
            <Text className="font-sans-bold text-lg text-berry">
              סיימנו להיום
            </Text>
          </Pressable>
        </Link>
      </View>
    </Animated.View>
  );
}

function SpeakerIcon() {
  return (
    <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
      <Path d="M4 9v6h4l5 4V5L8 9H4z" fill="#ffffff" />
      <Path
        d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function ArrowIcon() {
  /* Left-pointing chevron = forward (travel direction) in RTL */
  return (
    <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14 6l-6 6 6 6"
        stroke="#ffffff"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function TrophySvg() {
  return (
    <Svg width={96} height={96} viewBox="0 0 64 64">
      <Path
        d="M20 8h24v14a12 12 0 0 1-24 0V8z"
        fill="#facc15"
        stroke="#ea580c"
        strokeWidth={3}
      />
      <Path
        d="M20 12h-8a8 8 0 0 0 8 10M44 12h8a8 8 0 0 1-8 10"
        fill="none"
        stroke="#ea580c"
        strokeWidth={3}
      />
      <Rect x="28" y="32" width="8" height="10" fill="#ea580c" />
      <Rect x="20" y="42" width="24" height="8" rx="3" fill="#4f46e5" />
      <Path
        d="M32 13l2 4.5 5 .4-3.8 3.3 1.2 4.8L32 23.4 27.6 26l1.2-4.8L25 17.9l5-.4L32 13z"
        fill="#fff7e6"
      />
    </Svg>
  );
}
