import { Redirect, type Href } from "expo-router";

import { AuthSplash } from "@/components/auth/role-guard";
import { roleHome, useAuth } from "@/lib/auth/auth-provider";

/**
 * Smart entry point: signed-in devices go straight to their role home
 * (the persistent-session promise), everyone else to the login screen.
 */
export default function HomePage() {
  const { status, user } = useAuth();

  if (status === "authenticated" && user) {
    return <Redirect href={roleHome(user.role) as Href} />;
  }
  if (status === "unauthenticated") {
    return <Redirect href="/login" />;
  }
  return <AuthSplash />;
}
