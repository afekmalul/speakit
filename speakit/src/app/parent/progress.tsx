import { useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";
import { weeklyAssignment } from "@/lib/data";
import { shadows } from "@/lib/theme";

const WEEK_HISTORY = [
  { label: "לפני 3 שבועות", percent: 40 },
  { label: "לפני שבועיים", percent: 55 },
  { label: "שבוע שעבר", percent: 80 },
  {
    label: "השבוע",
    percent: Math.round(
      (weeklyAssignment.sessionsDone / weeklyAssignment.sessionsGoal) * 100
    ),
  },
];

/** Chart track height in px (web: h-48) */
const TRACK_HEIGHT = 192;

export default function ParentProgressScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScreenFade>
      <Screen>
        <ScrollView
          contentContainerClassName="w-full max-w-3xl self-center px-6 pb-8"
          contentContainerStyle={{ paddingTop: insets.top + 24 }}
        >
          <View className="mb-8">
            <Text className="font-display text-3xl text-ink">התקדמות</Text>
            <Text className="font-sans text-base text-ink-soft">
              המסע של {weeklyAssignment.childName} עם הצליל{" "}
              {weeklyAssignment.targetSound}
            </Text>
          </View>

          <View
            className="rounded-card bg-paper p-6"
            style={{ boxShadow: shadows.toySm }}
          >
            <Text className="mb-6 font-display text-xl text-ink">
              השלמת תרגול לפי שבוע
            </Text>
            <View
              className="flex-row items-end justify-around gap-4"
              style={{ height: TRACK_HEIGHT }}
            >
              {WEEK_HISTORY.map((week, index) => (
                <WeekBar
                  key={week.label}
                  label={week.label}
                  percent={week.percent}
                  highlight={index === WEEK_HISTORY.length - 1}
                  delay={index * 120}
                />
              ))}
            </View>
          </View>

          <View className="mt-6 rounded-card border-s-4 border-grass bg-grass/10 p-5">
            <Text className="mb-1 font-sans-bold text-base text-grass-deep">
              מגמה חיובית
            </Text>
            <Text className="font-sans text-base text-ink">
              ההתמדה משתפרת משבוע לשבוע. בקרוב כאן: מפת התקדמות לפי צלילים,
              היסטוריית הקלטות וסיכומים מהקלינאית.
            </Text>
          </View>
        </ScrollView>
      </Screen>
    </ScreenFade>
  );
}

function WeekBar({
  label,
  percent,
  highlight,
  delay,
}: {
  label: string;
  percent: number;
  highlight: boolean;
  delay: number;
}) {
  const height = useSharedValue(0);

  useEffect(() => {
    height.value = withDelay(
      delay,
      withTiming((percent / 100) * (TRACK_HEIGHT - 48), {
        duration: 700,
        easing: Easing.out(Easing.ease),
      })
    );
  }, [delay, height, percent]);

  const barStyle = useAnimatedStyle(() => ({ height: height.value }));

  return (
    <View className="h-full flex-1 items-center justify-end gap-2">
      <Text className="font-sans-bold text-sm text-ink">{percent}%</Text>
      <Animated.View
        className={`w-full max-w-16 rounded-t-xl ${
          highlight ? "bg-tangerine" : "bg-berry-soft"
        }`}
        style={barStyle}
      />
      <Text className="text-center font-sans text-xs text-ink-soft">
        {label}
      </Text>
    </View>
  );
}
