import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { ChevronIcon } from "@/components/ui/chevron-icon";
import { Screen } from "@/components/ui/screen";
import { useAuth } from "@/lib/auth/auth-provider";
import { patients } from "@/lib/data";
import { shadows } from "@/lib/theme";

export default function SlpProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScreenFade>
      <Screen>
        <ScrollView
          contentContainerClassName="w-full max-w-3xl self-center px-6 pb-8"
          contentContainerStyle={{ paddingTop: insets.top + 24 }}
        >
          <View className="mb-8">
            <Text className="font-display text-3xl text-ink">אזור אישי</Text>
            <Text className="font-sans text-base text-ink-soft">
              פרטי החשבון והגדרות הקליניקה
            </Text>
          </View>

          <View className="gap-6">
            <Animated.View
              entering={FadeInUp.duration(350)}
              className="flex-row items-center gap-4 rounded-card bg-paper p-6"
              style={{ boxShadow: shadows.toySm }}
            >
              <View className="size-16 shrink-0 items-center justify-center rounded-full bg-cloud">
                <Text className="font-display text-2xl text-berry">
                  {user?.name[0] ?? ""}
                </Text>
              </View>
              <View>
                <Text className="font-display text-xl text-ink">
                  {user?.name}
                </Text>
                <Text className="font-sans text-sm text-ink-soft">
                  קלינאית תקשורת · {patients.length} מטופלים פעילים
                </Text>
                <Text className="font-sans text-sm text-ink-soft">
                  {user?.email}
                </Text>
              </View>
            </Animated.View>

            <Animated.View
              entering={FadeInUp.delay(100).duration(350)}
              className="gap-2 rounded-card bg-paper p-3"
              style={{ boxShadow: shadows.toySm }}
            >
              {[
                "מאגר המילים והתרגילים שלי",
                "תבניות משוב להורים",
                "התראות",
                "פרטיות ואבטחת מידע",
              ].map((label) => (
                <Pressable
                  key={label}
                  accessibilityRole="button"
                  className="flex-row items-center justify-between rounded-xl px-4 py-3.5 active:bg-cloud"
                >
                  <Text className="font-sans-bold text-base text-ink">
                    {label}
                  </Text>
                  <ChevronIcon />
                </Pressable>
              ))}
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(200).duration(350)}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  logout();
                  router.replace("/login");
                }}
                className="items-center rounded-full bg-blush/15 px-8 py-3.5 active:bg-blush/25"
              >
                <Text className="font-sans-bold text-base text-train">
                  התנתקות מהמכשיר
                </Text>
              </Pressable>
            </Animated.View>
          </View>
        </ScrollView>
      </Screen>
    </ScreenFade>
  );
}
