import type { SessionUser } from "@/lib/types";

/**
 * Demo accounts for the mock auth tier. Replaced by Supabase Auth in
 * roadmap Phase 1 — only auth-provider.tsx touches this file.
 */

export interface MockAccount extends SessionUser {
  password: string;
}

export const MOCK_ACCOUNTS: MockAccount[] = [
  {
    id: "u-slp-1",
    name: "מיכל ברק",
    email: "slp@speakit.app",
    role: "slp",
    password: "1234",
  },
  {
    id: "u-parent-1",
    name: "דנה כהן",
    email: "parent@speakit.app",
    role: "parent",
    password: "1234",
  },
];
