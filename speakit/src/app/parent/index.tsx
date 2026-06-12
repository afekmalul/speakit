import { Link } from "expo-router";
import { useEffect } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, {
  Easing,
  FadeInUp,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle } from "react-native-svg";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";
import { useAuth } from "@/lib/auth/auth-provider";
import { weeklyAssignment } from "@/lib/data";
import { colors, shadows } from "@/lib/theme";

export default function ParentHomeScreen() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const progress = Math.round(
    (weeklyAssignment.sessionsDone / weeklyAssignment.sessionsGoal) * 100
  );

  return (
    <ScreenFade>
      <Screen>
        <ScrollView
          contentContainerClassName="w-full max-w-3xl self-center px-6 pb-8"
          contentContainerStyle={{ paddingTop: insets.top + 24 }}
        >
          <View className="mb-8">
            <Text className="font-display text-3xl text-ink">
              שלום{user ? `, ${user.name.split(" ")[0]}` : ""}
            </Text>
            <Text className="font-sans text-base text-ink-soft">
              המעקב השבועי של {weeklyAssignment.childName}
            </Text>
          </View>

          <View className="gap-6">
            {/* Weekly progress */}
            <Animated.View
              entering={FadeInUp.duration(350)}
              className="flex-row items-center gap-6 rounded-card bg-paper p-6"
              style={{ boxShadow: shadows.toySm }}
            >
              <ProgressRing percent={progress} />
              <View className="flex-1">
                <Text className="font-display text-xl text-ink">
                  {weeklyAssignment.weekLabel}
                </Text>
                <Text className="mt-1 font-sans text-base text-ink-soft">
                  {weeklyAssignment.sessionsDone} מתוך{" "}
                  {weeklyAssignment.sessionsGoal} תרגולים הושלמו השבוע
                </Text>
                <Link href="/parent/games" asChild>
                  <Pressable
                    accessibilityRole="button"
                    className="mt-3 self-start rounded-full bg-tangerine px-6 py-2.5"
                    style={{ boxShadow: shadows.toySm }}
                  >
                    <Text className="font-sans-bold text-base text-white">
                      להתחיל תרגול עכשיו
                    </Text>
                  </Pressable>
                </Link>
              </View>
            </Animated.View>

            {/* SLP note */}
            {weeklyAssignment.slpNote && (
              <Animated.View
                entering={FadeInUp.delay(100).duration(350)}
                className="rounded-card border-s-4 border-berry bg-cloud p-5"
              >
                <Text className="mb-1 font-sans-bold text-base text-berry">
                  הנחיות מהקלינאית
                </Text>
                <Text className="font-sans text-base leading-relaxed text-ink">
                  {weeklyAssignment.slpNote}
                </Text>
              </Animated.View>
            )}

            {/* Homework list */}
            <Animated.View entering={FadeInUp.delay(200).duration(350)}>
              <Text className="mb-3 font-display text-xl text-ink">
                שיעורי הבית של השבוע
              </Text>
              <View className="flex-row flex-wrap gap-3">
                {weeklyAssignment.exercises.map((exercise) => (
                  <View
                    key={exercise.id}
                    className="min-w-[30%] flex-1 items-center rounded-card bg-paper p-4"
                    style={{ boxShadow: shadows.toySm }}
                  >
                    <Text className="font-display text-2xl text-ink">
                      {exercise.display}
                    </Text>
                    <Text className="mt-1 font-sans text-xs text-ink-soft">
                      {exercise.type === "syllable" ? "הברה" : "מילה"}
                    </Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            {/* Feedback CTA → messages tab */}
            <Animated.View
              entering={FadeInUp.delay(300).duration(350)}
              className="flex-row items-center justify-between gap-4 rounded-card bg-paper p-5"
              style={{ boxShadow: shadows.toySm }}
            >
              <View className="flex-1">
                <Text className="font-sans-bold text-base text-ink">
                  איך הלך התרגול השבוע?
                </Text>
                <Text className="font-sans text-sm text-ink-soft">
                  הקלינאית מחכה לשמוע מכם
                </Text>
              </View>
              <Link href="/parent/messages" asChild>
                <Pressable
                  accessibilityRole="button"
                  className="shrink-0 rounded-full bg-berry px-6 py-2.5"
                  style={{ boxShadow: shadows.toySm }}
                >
                  <Text className="font-sans-bold text-base text-white">
                    שליחת משוב
                  </Text>
                </Pressable>
              </Link>
            </Animated.View>
          </View>
        </ScrollView>
      </Screen>
    </ScreenFade>
  );
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

function ProgressRing({ percent }: { percent: number }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = useSharedValue(circumference);

  useEffect(() => {
    dashOffset.value = withDelay(
      300,
      withTiming(circumference * (1 - percent / 100), {
        duration: 1000,
        easing: Easing.out(Easing.ease),
      })
    );
  }, [circumference, dashOffset, percent]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: dashOffset.value,
  }));

  return (
    <View className="size-28 shrink-0 items-center justify-center">
      <Svg
        width={112}
        height={112}
        viewBox="0 0 100 100"
        style={{ transform: [{ rotate: "-90deg" }] }}
      >
        <Circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={colors.cloud}
          strokeWidth={10}
        />
        <AnimatedCircle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={colors.grass}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={`${circumference}`}
          animatedProps={animatedProps}
        />
      </Svg>
      <Text className="absolute font-display text-2xl text-ink">
        {percent}%
      </Text>
    </View>
  );
}
