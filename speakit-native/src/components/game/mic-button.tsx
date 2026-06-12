import { useEffect } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Path, Rect } from "react-native-svg";

interface MicButtonProps {
  listening: boolean;
  disabled?: boolean;
  onPress: () => void;
}

/** Huge tactile microphone button — the single most important tap target. */
export function MicButton({ listening, disabled, onPress }: MicButtonProps) {
  const reducedMotion = useReducedMotion();
  const pressScale = useSharedValue(1);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    if (listening && !reducedMotion) {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.06, { duration: 400, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 400, easing: Easing.inOut(Easing.ease) })
        ),
        -1
      );
    } else {
      pulseScale.value = withSpring(1, { stiffness: 300, damping: 18 });
    }
  }, [listening, pulseScale, reducedMotion]);

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value * pulseScale.value }],
  }));

  return (
    <View className="items-center justify-center">
      {/* Pulse rings while listening */}
      {listening &&
        !reducedMotion &&
        [0, 700].map((delay) => <PulseRing key={delay} delay={delay} />)}

      <Animated.View style={buttonStyle} className="z-10">
        <Pressable
          onPress={onPress}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={listening ? "מקשיבים..." : "לחצו ודברו"}
          onPressIn={() => {
            pressScale.value = withSpring(0.88, { stiffness: 300, damping: 18 });
          }}
          onPressOut={() => {
            pressScale.value = withSpring(1, { stiffness: 300, damping: 18 });
          }}
          className={`size-28 items-center justify-center rounded-full ${
            listening ? "bg-train" : "bg-tangerine"
          } ${disabled ? "opacity-40" : ""}`}
        >
          <MicIcon />
        </Pressable>
      </Animated.View>
    </View>
  );
}

function PulseRing({ delay }: { delay: number }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: 1400, easing: Easing.out(Easing.ease) }),
        -1
      )
    );
  }, [delay, progress]);

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(progress.value, [0, 1], [1, 1.8]) }],
    opacity: interpolate(progress.value, [0, 1], [0.8, 0]),
  }));

  return (
    <Animated.View
      pointerEvents="none"
      className="absolute size-28 rounded-full border-4 border-tangerine"
      style={ringStyle}
    />
  );
}

function MicIcon() {
  return (
    <Svg width={48} height={48} viewBox="0 0 24 24" fill="none">
      <Rect x="9" y="3" width="6" height="11" rx="3" fill="#ffffff" />
      <Path
        d="M5.5 11.5a6.5 6.5 0 0 0 13 0"
        stroke="#ffffff"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <Path
        d="M12 18v3M8.5 21h7"
        stroke="#ffffff"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
