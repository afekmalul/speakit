import { useEffect } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, {
  Easing,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";
import { patients } from "@/lib/data";
import { shadows } from "@/lib/theme";

export default function SlpPatientsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScreenFade>
      <Screen>
        <ScrollView
          contentContainerClassName="w-full max-w-3xl self-center px-6 pb-8"
          contentContainerStyle={{ paddingTop: insets.top + 24 }}
        >
          <View className="mb-8 flex-row flex-wrap items-center justify-between gap-4">
            <View>
              <Text className="font-display text-3xl text-ink">
                המטופלים שלי
              </Text>
              <Text className="font-sans text-base text-ink-soft">
                {patients.length} מטופלים פעילים
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              className="rounded-full bg-berry px-6 py-3"
              style={{ boxShadow: shadows.toySm }}
            >
              <Text className="font-sans-bold text-base text-white">
                הוספת מטופל
              </Text>
            </Pressable>
          </View>

          <View className="gap-4">
            {patients.map((patient, index) => (
              <Animated.View
                key={patient.id}
                entering={FadeInUp.delay(index * 70).duration(350)}
                className="flex-row items-center gap-4 rounded-card bg-paper p-4"
                style={{ boxShadow: shadows.toySm }}
              >
                <View className="size-12 shrink-0 items-center justify-center rounded-full bg-cloud">
                  <Text className="font-display text-xl text-berry">
                    {patient.name[0]}
                  </Text>
                </View>
                <View className="min-w-0 flex-1">
                  <View className="flex-row flex-wrap items-center gap-2">
                    <Text className="font-sans-bold text-base text-ink">
                      {patient.name}
                    </Text>
                    <Text className="font-sans text-sm text-ink-soft">
                      גיל {patient.age} · צליל מטרה {patient.targetSound}
                    </Text>
                    {patient.flagged && (
                      <Text className="rounded-full bg-blush/20 px-2 py-0.5 font-sans-bold text-xs text-train">
                        דורש תשומת לב
                      </Text>
                    )}
                  </View>
                  <View className="mt-2 flex-row items-center gap-3">
                    <CompletionBar percent={patient.weeklyCompletion} />
                    <Text className="w-10 font-sans-bold text-sm text-ink-soft">
                      {patient.weeklyCompletion}%
                    </Text>
                  </View>
                  <Text className="mt-1 font-sans text-sm text-ink-soft">
                    מפגש אחרון: {patient.lastSession}
                  </Text>
                </View>
              </Animated.View>
            ))}
          </View>
        </ScrollView>
      </Screen>
    </ScreenFade>
  );
}

function CompletionBar({ percent }: { percent: number }) {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(percent, {
      duration: 800,
      easing: Easing.out(Easing.ease),
    });
  }, [percent, width]);

  const barStyle = useAnimatedStyle(() => ({ width: `${width.value}%` }));

  return (
    <View className="h-2.5 flex-1 overflow-hidden rounded-full bg-cloud">
      <Animated.View
        className={`h-full rounded-full ${
          percent >= 60 ? "bg-grass" : "bg-tangerine"
        }`}
        style={barStyle}
      />
    </View>
  );
}
