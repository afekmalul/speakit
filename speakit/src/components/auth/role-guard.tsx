"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import type { Role } from "@/lib/types";
import { roleHome, useAuth } from "@/lib/auth/auth-provider";

interface RoleGuardProps {
  role: Role;
  children: React.ReactNode;
}

/**
 * Client-side gate for a role area. Unauthenticated → /login;
 * wrong role → that user's own home. Shows a splash while hydrating
 * so guarded content never flashes.
 */
export function RoleGuard({ role, children }: RoleGuardProps) {
  const { status, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    } else if (status === "authenticated" && user && user.role !== role) {
      router.replace(roleHome(user.role));
    }
  }, [status, user, role, router]);

  if (status !== "authenticated" || user?.role !== role) {
    return <AuthSplash />;
  }

  return <>{children}</>;
}

export function AuthSplash() {
  return (
    <div className="grid min-h-dvh flex-1 place-items-center">
      <motion.span
        className="font-display text-4xl text-berry"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        ספיקיט
      </motion.span>
    </div>
  );
}
