import type { Tabs } from "expo-router";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Rect } from "react-native-svg";

import { colors } from "@/lib/theme";

export type NavIconName =
  | "home"
  | "game"
  | "chart"
  | "chat"
  | "user"
  | "patients"
  | "clipboard";

export interface NavTab {
  /** Tab route name inside the group, e.g. "index", "games" */
  name: string;
  label: string;
  icon: NavIconName;
}

/* expo-router v56 vendors react-navigation, so the tab-bar props type is
   derived from Tabs itself instead of importing @react-navigation/bottom-tabs. */
type BottomTabBarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>["tabBar"]>
>[0];

interface TabLayout {
  x: number;
  width: number;
}

const PILL_SPRING = { stiffness: 380, damping: 32 };

/**
 * Persistent RTL bottom tab bar, rendered via the Tabs navigator's tabBar
 * prop. Forced RTL means the tabs array order IS the right-to-left visual
 * order — no manual reversing. The active pill slides between measured tab
 * positions (measurement is RTL-agnostic, unlike index math).
 */
export function BottomNav({
  state,
  navigation,
  tabs,
}: BottomTabBarProps & { tabs: NavTab[] }) {
  const insets = useSafeAreaInsets();
  const layoutsRef = useRef<Record<string, TabLayout>>({});
  const [measured, setMeasured] = useState(false);

  const pillX = useSharedValue(0);
  const pillWidth = useSharedValue(0);
  const pillPlaced = useRef(false);

  const activeName = state.routes[state.index]?.name;

  const placePill = (animate: boolean) => {
    const layout = activeName ? layoutsRef.current[activeName] : undefined;
    if (!layout) return;
    const x = layout.x + 8;
    const width = layout.width - 16;
    if (animate && pillPlaced.current) {
      pillX.value = withSpring(x, PILL_SPRING);
      pillWidth.value = withSpring(width, PILL_SPRING);
    } else {
      pillX.value = x;
      pillWidth.value = width;
      pillPlaced.current = true;
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps -- reposition on tab change / first measurement
  useEffect(() => placePill(true), [activeName, measured]);

  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: pillX.value }],
    width: pillWidth.value,
    opacity: pillWidth.value > 0 ? 1 : 0,
  }));

  return (
    <View
      accessibilityRole="tablist"
      className="border-t border-ink/10 bg-paper"
      style={{ paddingBottom: insets.bottom }}
    >
      <View className="w-full max-w-2xl flex-row items-stretch self-center">
        {/* onLayout x is physical (from the left), so the pill anchors at
            physical left-0 and translates by physical pixels. */}
        <Animated.View
          pointerEvents="none"
          className="absolute inset-y-1.5 left-0 rounded-2xl bg-cloud"
          style={pillStyle}
        />
        {tabs.map((tab) => {
          const route = state.routes.find((r) => r.name === tab.name);
          const active = activeName === tab.name;
          return (
            <TabItem
              key={tab.name}
              tab={tab}
              active={active}
              onLayout={(layout) => {
                layoutsRef.current[tab.name] = layout;
                if (Object.keys(layoutsRef.current).length === tabs.length) {
                  setMeasured(true);
                }
              }}
              onPress={() => {
                if (!route) return;
                const event = navigation.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!active && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
              }}
            />
          );
        })}
      </View>
    </View>
  );
}

function TabItem({
  tab,
  active,
  onPress,
  onLayout,
}: {
  tab: NavTab;
  active: boolean;
  onPress: () => void;
  onLayout: (layout: TabLayout) => void;
}) {
  const scale = useSharedValue(1);
  const lift = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(active ? 1.12 : 1, { stiffness: 400, damping: 17 });
    lift.value = withSpring(active ? -1 : 0, { stiffness: 400, damping: 17 });
  }, [active, scale, lift]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateY: lift.value }],
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      accessibilityLabel={tab.label}
      onLayout={(event) => {
        const { x, width } = event.nativeEvent.layout;
        onLayout({ x, width });
      }}
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.82, { stiffness: 400, damping: 17 });
      }}
      onPressOut={() => {
        scale.value = withSpring(active ? 1.12 : 1, {
          stiffness: 400,
          damping: 17,
        });
      }}
      className="min-h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-2"
    >
      <Animated.View style={iconStyle}>
        <NavIcon
          name={tab.icon}
          color={active ? colors.berry : colors.inkSoft}
        />
      </Animated.View>
      <Text
        numberOfLines={1}
        className={`text-xs ${
          active ? "font-sans-bold text-berry" : "font-sans-bold text-ink-soft"
        }`}
      >
        {tab.label}
      </Text>
    </Pressable>
  );
}

export function NavIcon({
  name,
  color,
  size = 24,
}: {
  name: NavIconName;
  color: string;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "home":
      return (
        <Svg {...common}>
          <Path d="M3 10.5L12 3l9 7.5" />
          <Path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
        </Svg>
      );
    case "game":
      return (
        <Svg {...common}>
          <Path d="M6 11h4M8 9v4" />
          <Circle cx="16.5" cy="10.5" r="0.5" fill={color} />
          <Circle cx="14.5" cy="12.5" r="0.5" fill={color} />
          <Path d="M7 6h10a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5l-2-3h-6l-2 3a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z" />
        </Svg>
      );
    case "chart":
      return (
        <Svg {...common}>
          <Path d="M4 20h16" />
          <Path d="M7 20v-6M12 20V8M17 20v-9" />
        </Svg>
      );
    case "chat":
      return (
        <Svg {...common}>
          <Path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.6A8 8 0 1 1 21 12z" />
        </Svg>
      );
    case "user":
      return (
        <Svg {...common}>
          <Circle cx="12" cy="8" r="4" />
          <Path d="M5 21a7 7 0 0 1 14 0" />
        </Svg>
      );
    case "patients":
      return (
        <Svg {...common}>
          <Circle cx="9" cy="8" r="3.5" />
          <Path d="M3 20a6 6 0 0 1 12 0" />
          <Path d="M16.5 4.8a3.5 3.5 0 0 1 0 6.4" />
          <Path d="M17.5 14.6A6 6 0 0 1 21 20" />
        </Svg>
      );
    case "clipboard":
      return (
        <Svg {...common}>
          <Rect x="5" y="4" width="14" height="17" rx="2" />
          <Path d="M9 4a3 3 0 0 1 6 0" />
          <Path d="M9 11h6M9 15h4" />
        </Svg>
      );
  }
}
