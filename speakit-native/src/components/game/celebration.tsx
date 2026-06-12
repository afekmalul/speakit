import { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  Easing,
  FadeOut,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

const STAR_COLORS = ["#facc15", "#fb7185", "#38bdf8", "#4ade80", "#f97316"];
const STAR_COUNT = 12;

interface CelebrationProps {
  show: boolean;
}

/** Star burst + praise bubble, fired on a correct pronunciation. */
export function Celebration({ show }: CelebrationProps) {
  if (!show) return null;

  return (
    <Animated.View
      exiting={FadeOut.duration(300)}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className="z-20 items-center justify-center overflow-hidden"
      style={StyleSheet.absoluteFill}
    >
      {Array.from({ length: STAR_COUNT }, (_, i) => (
        <Star key={i} index={i} />
      ))}
      <PraiseBubble />
    </Animated.View>
  );
}

function Star({ index }: { index: number }) {
  const angle = (index / STAR_COUNT) * Math.PI * 2;
  const distance = 130 + (index % 3) * 50;
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 1100,
      easing: Easing.out(Easing.ease),
    });
  }, [progress]);

  const starStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: Math.cos(angle) * distance * progress.value },
      { translateY: Math.sin(angle) * distance * progress.value },
      {
        scale: interpolate(progress.value, [0, 0.5, 1], [0, 1.4, 0.9]),
      },
      {
        rotate: `${(index % 2 ? 180 : -180) * progress.value}deg`,
      },
    ],
    opacity: interpolate(progress.value, [0, 0.8, 1], [1, 1, 0]),
  }));

  return (
    <Animated.View className="absolute" style={starStyle}>
      <StarSvg color={STAR_COLORS[index % STAR_COLORS.length]} />
    </Animated.View>
  );
}

function PraiseBubble() {
  const scale = useSharedValue(0);
  const rotate = useSharedValue(-6);

  useEffect(() => {
    scale.value = withSpring(1, { stiffness: 260, damping: 14 });
    rotate.value = withSpring(0, { stiffness: 260, damping: 14 });
  }, [scale, rotate]);

  const bubbleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotate.value}deg` }],
  }));

  return (
    <Animated.View
      className="rounded-blob bg-paper px-10 py-6"
      style={bubbleStyle}
    >
      <Animated.Text className="text-center font-display text-4xl text-berry">
        כל הכבוד!
      </Animated.Text>
    </Animated.View>
  );
}

function StarSvg({ color }: { color: string }) {
  return (
    <Svg width={32} height={32} viewBox="0 0 24 24">
      <Path
        d="M12 2l2.7 6.3 6.8.6-5.2 4.5 1.6 6.7L12 16.5 6.1 20l1.6-6.6L2.5 8.9l6.8-.6L12 2z"
        fill={color}
      />
    </Svg>
  );
}
