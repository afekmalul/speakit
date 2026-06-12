import { Tabs } from "expo-router";

import { RoleGuard } from "@/components/auth/role-guard";
import { BottomNav, type NavTab } from "@/components/nav/bottom-nav";
import { colors } from "@/lib/theme";

const PARENT_TABS: NavTab[] = [
  { name: "index", label: "בית", icon: "home" },
  { name: "games", label: "משחקים", icon: "game" },
  { name: "progress", label: "התקדמות", icon: "chart" },
  { name: "messages", label: "הודעות", icon: "chat" },
  { name: "profile", label: "אזור אישי", icon: "user" },
];

export default function ParentLayout() {
  return (
    <RoleGuard role="parent">
      <Tabs
        tabBar={(props) => <BottomNav {...props} tabs={PARENT_TABS} />}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.cream },
        }}
      >
        {PARENT_TABS.map((tab) => (
          <Tabs.Screen key={tab.name} name={tab.name} />
        ))}
      </Tabs>
    </RoleGuard>
  );
}
