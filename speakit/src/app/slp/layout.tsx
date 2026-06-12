import { RoleGuard } from "@/components/auth/role-guard";
import { BottomNav, type NavTab } from "@/components/nav/bottom-nav";

const SLP_TABS: NavTab[] = [
  { href: "/slp", label: "בית", icon: "home", exact: true },
  { href: "/slp/patients", label: "מטופלים", icon: "patients" },
  { href: "/slp/assignments", label: "משימות", icon: "clipboard" },
  { href: "/slp/messages", label: "הודעות", icon: "chat" },
  { href: "/slp/profile", label: "אזור אישי", icon: "user" },
];

export default function SlpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard role="slp">
      <div className="flex flex-1 flex-col pb-28">{children}</div>
      <BottomNav tabs={SLP_TABS} />
    </RoleGuard>
  );
}
