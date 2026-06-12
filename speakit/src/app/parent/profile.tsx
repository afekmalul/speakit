import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFade } from "@/components/nav/screen-fade";
import { ChevronIcon } from "@/components/ui/chevron-icon";
import { Screen } from "@/components/ui/screen";
import { useAuth } from "@/lib/auth/auth-provider";
import { weeklyAssignment } from "@/lib/data";
import { shadows } from "@/lib/theme";

export default function ParentProfileScreen() {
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
              פרטי החשבון וההגדרות
            </Text>
          </View>

          <View className="gap-6">
            {/* Account */}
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
                  {user?.email}
                </Text>
              </View>
            </Animated.View>

            {/* Child */}
            <Animated.View
              entering={FadeInUp.delay(100).duration(350)}
              className="rounded-card bg-paper p-6"
              style={{ boxShadow: shadows.toySm }}
            >
              <Text className="mb-3 font-display text-xl text-ink">
                הילדים שלי
              </Text>
              <View className="flex-row items-center gap-4 rounded-card bg-cream/60 p-4">
                <View className="size-12 shrink-0 items-center justify-center rounded-full bg-sun/40">
                  <Text className="font-display text-xl text-ink">
                    {weeklyAssignment.childName[0]}
                  </Text>
                </View>
                <View>
                  <Text className="font-sans-bold text-base text-ink">
                    {weeklyAssignment.childName}
                  </Text>
                  <Text className="font-sans text-sm text-ink-soft">
                    צליל מטרה: {weeklyAssignment.targetSound}
                  </Text>
                </View>
              </View>
            </Animated.View>

            {/* Settings stubs */}
            <Animated.View
              entering={FadeInUp.delay(200).duration(350)}
              className="gap-2 rounded-card bg-paper p-3"
              style={{ boxShadow: shadows.toySm }}
            >
              {["התראות ותזכורות תרגול", "שפת הממשק", "פרטיות והקלטות"].map(
                (label) => (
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
                )
              )}
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(300).duration(350)}>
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
