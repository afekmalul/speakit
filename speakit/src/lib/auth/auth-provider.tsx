"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Role, SessionUser } from "@/lib/types";
import { MOCK_ACCOUNTS } from "./mock-users";

/**
 * Auth store — the single Supabase swap point.
 *
 * Implemented as a module-level external store (useSyncExternalStore) so the
 * session hydrates from localStorage without setState-in-effect cascades and
 * every consumer sees the same state. When we move to Supabase Auth, only the
 * internals of login/logout/init change; the useAuth() interface stays.
 */

const STORAGE_KEY = "speakit.session";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthState {
  status: AuthStatus;
  user: SessionUser | null;
}

const LOADING_STATE: AuthState = { status: "loading", user: null };

let state: AuthState = LOADING_STATE;
let initialized = false;
const listeners = new Set<() => void>();

function setState(next: AuthState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function initFromStorage() {
  if (initialized) return;
  initialized = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const user = JSON.parse(raw) as SessionUser;
      if (user && user.id && user.role) {
        setState({ status: "authenticated", user });
        return;
      }
    }
  } catch {
    // Corrupt/blocked storage → treat as signed out.
  }
  setState({ status: "unauthenticated", user: null });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  initFromStorage();
  return () => listeners.delete(listener);
}

function getSnapshot(): AuthState {
  return state;
}

function getServerSnapshot(): AuthState {
  return LOADING_STATE;
}

export type LoginResult =
  | { ok: true; user: SessionUser }
  | { ok: false; error: string };

export function roleHome(role: Role): string {
  return role === "slp" ? "/slp" : "/parent";
}

export function useAuth() {
  const { status, user } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const login = useCallback(
    async (email: string, password: string): Promise<LoginResult> => {
      // Simulated network latency so the loading state is honest UX.
      await new Promise((resolve) => setTimeout(resolve, 450));

      const account = MOCK_ACCOUNTS.find(
        (candidate) =>
          candidate.email === email.trim().toLowerCase() &&
          candidate.password === password
      );
      if (!account) {
        return { ok: false, error: "האימייל או הסיסמה שגויים. נסו שוב." };
      }

      const sessionUser: SessionUser = {
        id: account.id,
        name: account.name,
        email: account.email,
        role: account.role,
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
      } catch {
        // Private mode etc. — session still works for this tab.
      }
      setState({ status: "authenticated", user: sessionUser });
      return { ok: true, user: sessionUser };
    },
    []
  );

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState({ status: "unauthenticated", user: null });
  }, []);

  return { status, user, login, logout };
}
