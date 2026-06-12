import { ScrollView, Text, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";
import { patients, weeklyAssignment } from "@/lib/data";
import { shadows } from "@/lib/theme";

export default function SlpAssignmentsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScreenFade>
      <Screen>
        <ScrollView
          contentContainerClassName="w-full max-w-3xl self-center px-6 pb-8"
          contentContainerStyle={{ paddingTop: insets.top + 24 }}
        >
          <View className="mb-8">
            <Text className="font-display text-3xl text-ink">
              משימות שבועיות
            </Text>
            <Text className="font-sans text-base text-ink-soft">
              הרכבת תרגול ביתי לכל מטופל אחרי המפגש הקליני
            </Text>
          </View>

          <View className="gap-6">
            {/* Active assignment example */}
            <Animated.View
              entering={FadeInUp.duration(350)}
              className="rounded-card bg-paper p-6"
              style={{ boxShadow: shadows.toySm }}
            >
              <View className="mb-3 flex-row flex-wrap items-center justify-between gap-2">
                <Text className="font-display text-xl text-ink">
                  {weeklyAssignment.childName} · {weeklyAssignment.weekLabel}
                </Text>
                <Text className="rounded-full bg-grass/20 px-3 py-1 font-sans-bold text-xs text-grass-deep">
                  פעילה
                </Text>
              </View>
              <View className="flex-row flex-wrap gap-2">
                {weeklyAssignment.exercises.map((exercise) => (
                  <Text
                    key={exercise.id}
                    className="rounded-full bg-cream/80 px-3 py-1 font-display text-base text-ink"
                    style={{ boxShadow: shadows.toySm }}
                  >
                    {exercise.display}
                  </Text>
                ))}
              </View>
              <Text className="mt-3 font-sans text-sm text-ink-soft">
                יעד: {weeklyAssignment.sessionsGoal} תרגולים בשבוע · הושלמו{" "}
                {weeklyAssignment.sessionsDone}
              </Text>
            </Animated.View>

            {/* Builder stub */}
            <Animated.View
              entering={FadeInUp.delay(100).duration(350)}
              className="items-center rounded-card border-2 border-dashed border-berry-soft/50 bg-cloud/50 p-8"
            >
              <Text className="font-display text-xl text-berry">
                בניית משימה חדשה
              </Text>
              <Text className="mt-2 max-w-md text-center font-sans text-base text-ink-soft">
                בקרוב: בחירת מטופל, צליל מטרה ומאגר מילים לפי מיקום הצליל במילה
                (תחילית, אמצעית, סופית) — והמשימה תופיע אצל ההורים מיד.
              </Text>
              <View className="mt-4 flex-row flex-wrap justify-center gap-2">
                {patients.map((patient) => (
                  <Text
                    key={patient.id}
                    className="rounded-full bg-paper px-4 py-1.5 font-sans-bold text-sm text-ink-soft"
                    style={{ boxShadow: shadows.toySm }}
                  >
                    {patient.name.split(" ")[0]} · {patient.targetSound}
                  </Text>
                ))}
              </View>
            </Animated.View>
          </View>
        </ScrollView>
      </Screen>
    </ScreenFade>
  );
}
