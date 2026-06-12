import { Tabs } from "expo-router";

import { RoleGuard } from "@/components/auth/role-guard";
import { BottomNav, type NavTab } from "@/components/nav/bottom-nav";
import { colors } from "@/lib/theme";

const SLP_TABS: NavTab[] = [
  { name: "index", label: "בית", icon: "home" },
  { name: "patients", label: "מטופלים", icon: "patients" },
  { name: "assignments", label: "משימות", icon: "clipboard" },
  { name: "messages", label: "הודעות", icon: "chat" },
  { name: "profile", label: "אזור אישי", icon: "user" },
];

export default function SlpLayout() {
  return (
    <RoleGuard role="slp">
      <Tabs
        tabBar={(props) => <BottomNav {...props} tabs={SLP_TABS} />}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.cream },
        }}
      >
        {SLP_TABS.map((tab) => (
          <Tabs.Screen key={tab.name} name={tab.name} />
        ))}
      </Tabs>
    </RoleGuard>
  );
}
