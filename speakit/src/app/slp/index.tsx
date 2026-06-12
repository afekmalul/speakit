import { Link } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";
import { useAuth } from "@/lib/auth/auth-provider";
import { feedbackInbox, patients } from "@/lib/data";
import { shadows } from "@/lib/theme";

export default function SlpHomeScreen() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const unread = feedbackInbox.filter((f) => f.unread).length;
  const avgCompletion = Math.round(
    patients.reduce((sum, p) => sum + p.weeklyCompletion, 0) / patients.length
  );
  const needsAttention = patients.filter(
    (p) => p.flagged || p.weeklyCompletion < 50
  );

  const stats = [
    {
      label: "מטופלים פעילים",
      value: String(patients.length),
      href: "/slp/patients",
    },
    {
      label: "השלמת תרגול שבועית",
      value: `${avgCompletion}%`,
      href: "/slp/patients",
    },
    {
      label: "משובים חדשים",
      value: String(unread),
      href: "/slp/messages",
    },
  ] as const;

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
                שלום{user ? `, ${user.name.split(" ")[0]}` : ""}
              </Text>
              <Text className="font-sans text-base text-ink-soft">
                הנה מה שקורה בקליניקה השבוע
              </Text>
            </View>
            <Link href="/slp/assignments" asChild>
              <Pressable
                accessibilityRole="button"
                className="rounded-full bg-berry px-6 py-3"
                style={{ boxShadow: shadows.toySm }}
              >
                <Text className="font-sans-bold text-base text-white">
                  משימה שבועית חדשה
                </Text>
              </Pressable>
            </Link>
          </View>

          <View className="gap-6">
            {/* Stats */}
            <View className="gap-4">
              {stats.map((stat, index) => (
                <Animated.View
                  key={stat.label}
                  entering={FadeInUp.delay(index * 80).duration(350)}
                >
                  <Link href={stat.href} asChild>
                    <Pressable
                      accessibilityRole="button"
                      className="rounded-card bg-paper p-5"
                      style={{ boxShadow: shadows.toySm }}
                    >
                      <Text className="font-display text-4xl text-berry">
                        {stat.value}
                      </Text>
                      <Text className="font-sans text-base text-ink-soft">
                        {stat.label}
                      </Text>
                    </Pressable>
                  </Link>
                </Animated.View>
              ))}
            </View>

            {/* Needs attention */}
            {needsAttention.length > 0 && (
              <Animated.View
                entering={FadeInUp.delay(240).duration(350)}
                className="rounded-card border-s-4 border-tangerine bg-paper p-5"
                style={{ boxShadow: shadows.toySm }}
              >
                <Text className="mb-3 font-display text-xl text-ink">
                  דורשים תשומת לב
                </Text>
                <View className="gap-3">
                  {needsAttention.map((patient) => (
                    <View
                      key={patient.id}
                      className="flex-row items-center justify-between gap-3 rounded-xl bg-cream/60 px-4 py-3"
                    >
                      <View className="flex-1 flex-row flex-wrap items-center gap-2">
                        <Text className="font-sans-bold text-base text-ink">
                          {patient.name}
                        </Text>
                        <Text className="font-sans text-sm text-ink-soft">
                          השלמה שבועית {patient.weeklyCompletion}%
                        </Text>
                      </View>
                      <Link href="/slp/patients" asChild>
                        <Pressable accessibilityRole="button">
                          <Text className="font-sans-bold text-sm text-berry">
                            לתיק המטופל
                          </Text>
                        </Pressable>
                      </Link>
                    </View>
                  ))}
                </View>
              </Animated.View>
            )}

            {/* Latest feedback teaser */}
            {feedbackInbox[0] && (
              <Animated.View
                entering={FadeInUp.delay(320).duration(350)}
                className="rounded-card bg-paper p-5"
                style={{ boxShadow: shadows.toySm }}
              >
                <View className="mb-2 flex-row items-center justify-between">
                  <Text className="font-display text-xl text-ink">
                    משוב אחרון
                  </Text>
                  <Link href="/slp/messages" asChild>
                    <Pressable accessibilityRole="button">
                      <Text className="font-sans-bold text-sm text-berry">
                        לכל ההודעות
                      </Text>
                    </Pressable>
                  </Link>
                </View>
                <Text className="font-sans-bold text-sm text-ink">
                  {feedbackInbox[0].childName} · {feedbackInbox[0].date}
                </Text>
                <Text className="mt-1 font-sans text-base leading-relaxed text-ink-soft">
                  {feedbackInbox[0].text}
                </Text>
              </Animated.View>
            )}
          </View>
        </ScrollView>
      </Screen>
    </ScreenFade>
  );
}
