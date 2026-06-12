import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";
import { feedbackInbox } from "@/lib/data";
import { shadows } from "@/lib/theme";

const MOOD_LABEL: Record<string, { text: string; cls: string }> = {
  great: { text: "הלך מצוין", cls: "bg-grass/20 text-grass-deep" },
  ok: { text: "הלך בסדר", cls: "bg-sun/30 text-ink" },
  hard: { text: "היה קשה", cls: "bg-blush/20 text-train" },
};

export default function SlpMessagesScreen() {
  const insets = useSafeAreaInsets();
  const unread = feedbackInbox.filter((f) => f.unread).length;

  return (
    <ScreenFade>
      <Screen>
        <ScrollView
          contentContainerClassName="w-full max-w-3xl self-center px-6 pb-8"
          contentContainerStyle={{ paddingTop: insets.top + 24 }}
        >
          <View className="mb-8">
            <View className="flex-row items-center gap-3">
              <Text className="font-display text-3xl text-ink">הודעות</Text>
              {unread > 0 && (
                <Text className="rounded-full bg-tangerine px-3 py-1 font-sans text-base text-white">
                  {unread} חדשות
                </Text>
              )}
            </View>
            <Text className="font-sans text-base text-ink-soft">
              משוב מההורים על התרגול הביתי
            </Text>
          </View>

          <View className="gap-4">
            {feedbackInbox.map((feedback, index) => {
              const mood = MOOD_LABEL[feedback.mood];
              return (
                <Animated.View
                  key={feedback.id}
                  entering={FadeInUp.delay(index * 70).duration(350)}
                  className={`rounded-card bg-paper p-5 ${
                    feedback.unread ? "border-s-4 border-tangerine" : ""
                  }`}
                  style={{ boxShadow: shadows.toySm }}
                >
                  <View className="mb-1 flex-row items-center justify-between gap-2">
                    <Text className="font-sans-bold text-base text-ink">
                      {feedback.childName}
                    </Text>
                    <Text className="font-sans text-xs text-ink-soft">
                      {feedback.date}
                    </Text>
                  </View>
                  <Text
                    className={`mb-2 self-start rounded-full px-2.5 py-0.5 font-sans-bold text-xs ${mood.cls}`}
                  >
                    {mood.text}
                  </Text>
                  <Text className="font-sans text-sm leading-relaxed text-ink-soft">
                    {feedback.text}
                  </Text>
                  <View className="mt-3 flex-row gap-4">
                    {feedback.hasRecording && (
                      <Pressable accessibilityRole="button">
                        <Text className="font-sans-bold text-sm text-berry">
                          האזנה להקלטה מהבית
                        </Text>
                      </Pressable>
                    )}
                    <Pressable accessibilityRole="button">
                      <Text className="font-sans-bold text-sm text-berry">
                        מענה להורה
                      </Text>
                    </Pressable>
                  </View>
                </Animated.View>
              );
            })}
          </View>
        </ScrollView>
      </Screen>
    </ScreenFade>
  );
}
