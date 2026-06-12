import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

/**
 * Replays a soft fade/slide-up every time the screen gains tab focus —
 * ports the per-navigation re-mount animation of the web app's template.tsx
 * (tab screens stay mounted in the navigator, so entering={} alone would
 * only fire once).
 */
export function ScreenFade({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(12);

  useFocusEffect(
    useCallback(() => {
      if (reducedMotion) {
        opacity.value = 1;
        translateY.value = 0;
        return;
      }
      opacity.value = 0;
      translateY.value = 12;
      const timing = { duration: 250, easing: Easing.out(Easing.ease) };
      opacity.value = withTiming(1, timing);
      translateY.value = withTiming(0, timing);
    }, [opacity, translateY, reducedMotion])
  );

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={style} className="flex-1">
      {children}
    </Animated.View>
  );
}
