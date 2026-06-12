import { RoleGuard } from "@/components/auth/role-guard";
import { BottomNav, type NavTab } from "@/components/nav/bottom-nav";

const PARENT_TABS: NavTab[] = [
  { href: "/parent", label: "בית", icon: "home", exact: true },
  { href: "/parent/games", label: "משחקים", icon: "game" },
  { href: "/parent/progress", label: "התקדמות", icon: "chart" },
  { href: "/parent/messages", label: "הודעות", icon: "chat" },
  { href: "/parent/profile", label: "אזור אישי", icon: "user" },
];

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard role="parent">
      <div className="flex flex-1 flex-col pb-28">{children}</div>
      <BottomNav tabs={PARENT_TABS} />
    </RoleGuard>
  );
}
