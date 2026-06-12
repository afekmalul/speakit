import { Redirect, type Href } from "expo-router";
import { useEffect } from "react";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { Screen } from "@/components/ui/screen";
import { roleHome, useAuth } from "@/lib/auth/auth-provider";
import type { Role } from "@/lib/types";

interface RoleGuardProps {
  role: Role;
  children: React.ReactNode;
}

/**
 * Gate for a role area. Unauthenticated → /login; wrong role → that user's
 * own home. Shows a splash while the session hydrates from storage so
 * guarded content never flashes.
 */
export function RoleGuard({ role, children }: RoleGuardProps) {
  const { status, user } = useAuth();

  if (status === "loading") return <AuthSplash />;
  if (status === "unauthenticated") return <Redirect href="/login" />;
  if (user && user.role !== role) {
    return <Redirect href={roleHome(user.role) as Href} />;
  }

  return <>{children}</>;
}

export function AuthSplash() {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    if (reducedMotion) {
      opacity.value = 1;
      return;
    }
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 700, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.4, { duration: 700, easing: Easing.inOut(Easing.ease) })
      ),
      -1
    );
  }, [opacity, reducedMotion]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Screen className="items-center justify-center">
      <Animated.Text style={style} className="font-display text-4xl text-berry">
        ספיקיט
      </Animated.Text>
    </Screen>
  );
}
