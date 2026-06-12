import { Text } from "react-native";

import { ScreenFade } from "@/components/nav/screen-fade";
import { Screen } from "@/components/ui/screen";

/** Placeholder — full content ported in phase 6. */
export default function PlaceholderScreen() {
  return (
    <ScreenFade>
      <Screen className="items-center justify-center">
        <Text className="font-sans-bold text-xl text-ink">parent/progress</Text>
      </Screen>
    </ScreenFade>
  );
}
