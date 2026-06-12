import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useSyncExternalStore } from "react";

import type { Role, SessionUser } from "@/lib/types";

import { MOCK_ACCOUNTS } from "./mock-users";

/**
 * Auth store — the single Supabase swap point.
 *
 * Implemented as a module-level external store (useSyncExternalStore) so the
 * session hydrates from AsyncStorage without setState-in-effect cascades and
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
let initStarted = false;
const listeners = new Set<() => void>();

function setState(next: AuthState) {
  state = next;
  listeners.forEach((listener) => listener());
}

/** AsyncStorage is async — state stays "loading" until the read resolves. */
async function initFromStorage() {
  if (initStarted) return;
  initStarted = true;
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      const user = JSON.parse(raw) as SessionUser;
      if (user && user.id && user.role) {
        setState({ status: "authenticated", user });
        return;
      }
    }
  } catch {
    // Corrupt/unavailable storage → treat as signed out.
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

export type LoginResult =
  | { ok: true; user: SessionUser }
  | { ok: false; error: string };

export function roleHome(role: Role): string {
  return role === "slp" ? "/slp" : "/parent";
}

export function useAuth() {
  const { status, user } = useSyncExternalStore(subscribe, getSnapshot);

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
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
      } catch {
        // Storage failure — session still works for this run.
      }
      setState({ status: "authenticated", user: sessionUser });
      return { ok: true, user: sessionUser };
    },
    []
  );

  const logout = useCallback(() => {
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {
      // ignore — in-memory state is already cleared
    });
    setState({ status: "unauthenticated", user: null });
  }, []);

  return { status, user, login, logout };
}
