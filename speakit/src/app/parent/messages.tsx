import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, { FadeInUp, ZoomIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";
import { weeklyAssignment } from "@/lib/data";
import { colors, shadows } from "@/lib/theme";

type Mood = "great" | "ok" | "hard";

const MOODS: { value: Mood; label: string }[] = [
  { value: "great", label: "הלך מצוין" },
  { value: "ok", label: "הלך בסדר" },
  { value: "hard", label: "היה קשה" },
];

export default function ParentMessagesScreen() {
  const insets = useSafeAreaInsets();
  const [mood, setMood] = useState<Mood | null>(null);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <ScreenFade>
      <Screen>
        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerClassName="w-full max-w-3xl self-center px-6 pb-8"
            contentContainerStyle={{ paddingTop: insets.top + 24 }}
            keyboardShouldPersistTaps="handled"
          >
            <View className="mb-8">
              <Text className="font-display text-3xl text-ink">הודעות</Text>
              <Text className="font-sans text-base text-ink-soft">
                שיחה פתוחה עם הקלינאית של {weeklyAssignment.childName}
              </Text>
            </View>

            <View className="gap-6">
              {/* Latest message from the SLP */}
              {weeklyAssignment.slpNote && (
                <Animated.View
                  entering={FadeInUp.duration(350)}
                  className="rounded-card border-s-4 border-berry bg-cloud p-5"
                >
                  <View className="mb-1 flex-row items-center justify-between">
                    <Text className="font-sans-bold text-base text-berry">
                      מהקלינאית מיכל
                    </Text>
                    <Text className="font-sans text-xs text-ink-soft">
                      יום ראשון
                    </Text>
                  </View>
                  <Text className="font-sans text-base leading-relaxed text-ink">
                    {weeklyAssignment.slpNote}
                  </Text>
                </Animated.View>
              )}

              {/* Feedback form */}
              <Animated.View
                entering={FadeInUp.delay(100).duration(350)}
                className="rounded-card bg-paper p-6"
                style={{ boxShadow: shadows.toySm }}
              >
                <Text className="mb-4 font-display text-xl text-ink">
                  איך הלך התרגול בבית?
                </Text>

                {sent ? (
                  <Animated.View
                    entering={ZoomIn.duration(250)}
                    className="rounded-card bg-grass/15 p-4"
                  >
                    <Text className="text-center font-sans-bold text-base text-grass-deep">
                      המשוב נשלח לקלינאית. תודה רבה!
                    </Text>
                  </Animated.View>
                ) : (
                  <View className="gap-4">
                    <View className="flex-row flex-wrap gap-3">
                      {MOODS.map((option) => {
                        const selected = mood === option.value;
                        return (
                          <Pressable
                            key={option.value}
                            accessibilityRole="button"
                            accessibilityState={{ selected }}
                            onPress={() => setMood(option.value)}
                            className={`rounded-full px-5 py-2.5 ${
                              selected ? "bg-berry" : "bg-cloud"
                            }`}
                            style={selected ? { boxShadow: shadows.toySm } : undefined}
                          >
                            <Text
                              className={`font-sans-bold text-base ${
                                selected ? "text-white" : "text-ink-soft"
                              }`}
                            >
                              {option.label}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>

                    <TextInput
                      value={text}
                      onChangeText={setText}
                      multiline
                      numberOfLines={4}
                      textAlignVertical="top"
                      placeholder="ספרו לקלינאית איך הלך: מה היה קל, מה היה מאתגר, ומה שמעתם השבוע..."
                      placeholderTextColor={`${colors.inkSoft}99`}
                      className="min-h-28 w-full rounded-card border-2 border-cloud bg-cream/50 p-4 font-sans text-base text-ink"
                    />

                    <View className="flex-row flex-wrap items-center gap-4">
                      <Pressable
                        accessibilityRole="button"
                        disabled={!mood && !text.trim()}
                        onPress={() => setSent(true)}
                        className={`rounded-full bg-berry px-8 py-3 ${
                          !mood && !text.trim() ? "opacity-40" : ""
                        }`}
                        style={{ boxShadow: shadows.toySm }}
                      >
                        <Text className="font-sans-bold text-base text-white">
                          שליחת משוב
                        </Text>
                      </Pressable>
                      <Pressable accessibilityRole="button">
                        <Text className="font-sans-bold text-base text-berry">
                          צירוף הקלטה או סרטון
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                )}
              </Animated.View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Screen>
    </ScreenFade>
  );
}
