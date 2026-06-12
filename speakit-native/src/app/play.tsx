import { Text } from "react-native";

import { RoleGuard } from "@/components/auth/role-guard";
import { Screen } from "@/components/ui/screen";

/** Placeholder — the game is ported in phase 7. */
export default function PlayScreen() {
  return (
    <RoleGuard role="parent">
      <Screen className="items-center justify-center">
        <Text className="font-sans-bold text-xl text-ink">play</Text>
      </Screen>
    </RoleGuard>
  );
}
