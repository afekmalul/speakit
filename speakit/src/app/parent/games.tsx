import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";
import { weeklyAssignment } from "@/lib/data";
import { colors, shadows } from "@/lib/theme";

export default function ParentGamesScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScreenFade>
      <Screen>
        <ScrollView
          contentContainerClassName="w-full max-w-3xl self-center px-6 pb-8"
          contentContainerStyle={{ paddingTop: insets.top + 24 }}
        >
          <View className="mb-8">
            <Text className="font-display text-3xl text-ink">משחקים</Text>
            <Text className="font-sans text-base text-ink-soft">
              כאן מוסרים את המכשיר לידיים הקטנות — המשחק נפתח במסך מלא וללא
              הסחות
            </Text>
          </View>

          <View className="gap-6">
            {/* This week's game */}
            <Animated.View
              entering={FadeInUp.duration(350)}
              className="overflow-hidden rounded-blob"
              style={{ boxShadow: shadows.toy }}
            >
              <LinearGradient
                colors={[`${colors.sky}66`, colors.paper]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                className="p-7"
              >
                <Text className="mb-2 self-start rounded-full bg-tangerine px-3 py-1 font-sans-bold text-xs text-white">
                  המשימה של השבוע
                </Text>
                <Text className="font-display text-3xl text-ink">
                  רכבת ההברות
                </Text>
                <Text className="mt-1 font-sans text-base text-ink-soft">
                  {weeklyAssignment.weekLabel} ·{" "}
                  {weeklyAssignment.exercises.length} תחנות
                </Text>
                <View className="mt-4 flex-row flex-wrap gap-2">
                  {weeklyAssignment.exercises.map((exercise) => (
                    <Text
                      key={exercise.id}
                      className="rounded-full bg-paper px-3 py-1 font-display text-base text-ink"
                      style={{ boxShadow: shadows.toySm }}
                    >
                      {exercise.display}
                    </Text>
                  ))}
                </View>
                <Link href="/play" asChild>
                  <Pressable
                    accessibilityRole="button"
                    className="mt-6 self-start rounded-full bg-tangerine px-10 py-4"
                    style={{ boxShadow: shadows.pop }}
                  >
                    <Text className="font-display text-2xl text-white">
                      יוצאים לדרך!
                    </Text>
                  </Pressable>
                </Link>
              </LinearGradient>
            </Animated.View>

            {/* Coming soon */}
            <Animated.View
              entering={FadeInUp.delay(100).duration(350)}
              className="rounded-card bg-paper p-6 opacity-70"
              style={{ boxShadow: shadows.toySm }}
            >
              <Text className="mb-1 self-start rounded-full bg-cloud px-3 py-1 font-sans-bold text-xs text-berry">
                בקרוב
              </Text>
              <Text className="font-display text-xl text-ink">גן המילים</Text>
              <Text className="font-sans text-sm text-ink-soft">
                משחק חדש: משקים פרחים עם כל מילה שנאמרת נכון
              </Text>
            </Animated.View>
          </View>
        </ScrollView>
      </Screen>
    </ScreenFade>
  );
}
