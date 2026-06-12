import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Path, Rect } from "react-native-svg";

interface SyllableTrainProps {
  total: number;
  current: number; // index of the station the train is at (can equal total when finished)
}

const TRAIN_WIDTH = 105;
const TRAIN_HEIGHT = 56;

/**
 * The train track. RTL-native: station 0 is on the RIGHT (reading direction)
 * and the train travels right-to-left as the child progresses.
 *
 * All horizontal motion is physical translateX from measured widths —
 * never animated left/right offsets, which RN remaps in RTL.
 */
export function SyllableTrain({ total, current }: SyllableTrainProps) {
  const reducedMotion = useReducedMotion();
  const reached = Math.min(current, total - 1);
  const fraction = total > 1 ? reached / (total - 1) : 0;

  const [trackWidth, setTrackWidth] = useState(0);
  const trainX = useSharedValue(0);
  const bob = useSharedValue(0);

  useEffect(() => {
    if (!trackWidth) return;
    // Anchored at physical left:0 — center lands at (1 - fraction) * width,
    // so station 0 (right edge) → last station (left edge).
    const target = (1 - fraction) * trackWidth - TRAIN_WIDTH / 2;
    trainX.value = withSpring(target, { stiffness: 60, damping: 14 });
  }, [fraction, trackWidth, trainX]);

  useEffect(() => {
    if (reducedMotion) return;
    bob.value = withRepeat(
      withSequence(
        withTiming(-3, { duration: 350, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 350, easing: Easing.inOut(Easing.ease) })
      ),
      -1
    );
  }, [bob, reducedMotion]);

  const trainStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: trainX.value }, { translateY: bob.value }],
  }));

  return (
    <View
      className="w-full"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
    >
      <View className="w-full max-w-3xl self-center px-10 pb-6 pt-16">
        <View
          onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
          className="h-3 rounded-full bg-ink/15"
        >
          {/* Train — anchored at physical left:0, all motion via translateX */}
          {trackWidth > 0 && (
            <Animated.View
              className="absolute"
              style={[
                { top: -TRAIN_HEIGHT - 2, left: 0, width: TRAIN_WIDTH },
                trainStyle,
              ]}
            >
              <TrainSvg />
            </Animated.View>
          )}

          {/* Progress fill — grows from the flow start (right in RTL) */}
          <View className="h-full w-full flex-row overflow-hidden rounded-full">
            <ProgressFill fraction={fraction} />
          </View>

          {/* Stations — RTL row: first station renders on the right.
              top -12 centers the 36px station on the 12px track. */}
          <View
            className="absolute inset-x-0 flex-row justify-between"
            style={{ top: -12 }}
          >
            {Array.from({ length: total }, (_, i) => (
              <Station
                key={i}
                label={i + 1}
                done={i < current}
                active={i === current}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

function ProgressFill({ fraction }: { fraction: number }) {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(fraction * 100, {
      duration: 700,
      easing: Easing.out(Easing.ease),
    });
  }, [fraction, width]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${width.value}%` }));

  return (
    <Animated.View className="h-full rounded-full bg-grass" style={fillStyle} />
  );
}

function Station({
  label,
  done,
  active,
}: {
  label: number;
  done: boolean;
  active: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (active && !reducedMotion) {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.15, { duration: 600, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 600, easing: Easing.inOut(Easing.ease) })
        ),
        -1
      );
    } else {
      scale.value = withTiming(1, { duration: 300 });
    }
  }, [active, reducedMotion, scale]);

  const stationStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={stationStyle}
      className={`size-9 items-center justify-center rounded-full border-4 ${
        done
          ? "border-grass-deep bg-grass"
          : active
            ? "border-tangerine bg-paper"
            : "border-ink/20 bg-paper"
      }`}
    >
      {done ? (
        <CheckIcon />
      ) : (
        <Text
          className={`font-sans-bold text-sm ${
            active ? "text-tangerine-deep" : "text-ink-soft"
          }`}
        >
          {label}
        </Text>
      )}
    </Animated.View>
  );
}

function CheckIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 20 20" fill="none">
      <Path
        d="M4 10.5l4 4 8-9"
        stroke="#ffffff"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function TrainSvg() {
  return (
    <Svg width={TRAIN_WIDTH} height={TRAIN_HEIGHT} viewBox="0 0 120 64">
      {/* cabin */}
      <Rect x="8" y="8" width="34" height="34" rx="6" fill="#ef4444" />
      <Rect x="14" y="14" width="14" height="12" rx="3" fill="#bae6fd" />
      {/* boiler */}
      <Rect x="42" y="20" width="62" height="22" rx="11" fill="#4f46e5" />
      {/* chimney + steam */}
      <Rect x="88" y="6" width="10" height="16" rx="3" fill="#1e1b4b" />
      <Circle cx="104" cy="8" r="5" fill="#e0e7ff" opacity={0.9} />
      <Circle cx="112" cy="3" r="3.5" fill="#e0e7ff" opacity={0.6} />
      {/* base */}
      <Rect x="4" y="42" width="104" height="8" rx="4" fill="#1e1b4b" />
      {/* wheels */}
      <Circle cx="24" cy="52" r="9" fill="#facc15" stroke="#1e1b4b" strokeWidth={3} />
      <Circle cx="60" cy="52" r="9" fill="#facc15" stroke="#1e1b4b" strokeWidth={3} />
      <Circle cx="90" cy="52" r="9" fill="#facc15" stroke="#1e1b4b" strokeWidth={3} />
      {/* cow-catcher (front, pointing left = travel direction in RTL) */}
      <Path d="M8 42 L0 52 L12 52 Z" fill="#f97316" />
    </Svg>
  );
}
