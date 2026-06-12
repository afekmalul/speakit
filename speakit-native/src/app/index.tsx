import { Text, View } from "react-native";

import { Screen } from "@/components/ui/screen";
import { shadows } from "@/lib/theme";

/**
 * TEMPORARY token sampler for phase-2 verification (theme + fonts).
 * Replaced in phase 5 by the role-based redirect.
 */
export default function TokenSampler() {
  return (
    <Screen className="items-center justify-center gap-4 p-6">
      <Text className="font-display text-4xl text-berry">ספיקיט</Text>
      <Text className="font-sans-bold text-xl text-ink">רכבת ההברות</Text>
      <Text className="font-sans text-base text-ink-soft">
        תרגול דיבור ביתי לילדים
      </Text>
      <View
        className="rounded-blob bg-tangerine px-8 py-4"
        style={{ boxShadow: shadows.toy }}
      >
        <Text className="font-sans-bold text-lg text-white">כפתור צעצוע</Text>
      </View>
      <View className="flex-row gap-2">
        {["bg-sun", "bg-sky", "bg-teal", "bg-grass", "bg-train", "bg-blush"].map(
          (c) => (
            <View key={c} className={`size-8 rounded-card ${c}`} />
          )
        )}
      </View>
    </Screen>
  );
}
