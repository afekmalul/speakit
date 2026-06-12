"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthSplash } from "@/components/auth/role-guard";
import { roleHome, useAuth } from "@/lib/auth/auth-provider";

/**
 * Smart entry point: signed-in devices go straight to their role home
 * (the persistent-session promise), everyone else to the login screen.
 */
export default function HomePage() {
  const { status, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated" && user) {
      router.replace(roleHome(user.role));
    } else if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, user, router]);

  return <AuthSplash />;
}
