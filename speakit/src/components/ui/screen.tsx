import type { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Circle, Defs, Pattern, Rect } from "react-native-svg";

import { colors } from "@/lib/theme";

interface ScreenProps extends PropsWithChildren {
  className?: string;
}

/**
 * Full-screen surface: cream paper + the subtle confetti-dot texture that
 * lived on the web app's <body>. Texture runs edge-to-edge; safe-area
 * padding is each screen's own responsibility so headers can bleed.
 */
export function Screen({ children, className }: ScreenProps) {
  return (
    <View className={`flex-1 bg-cream ${className ?? ""}`}>
      <Svg
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
        aria-hidden
      >
        <Defs>
          <Pattern
            id="confetti-dots"
            width={32}
            height={32}
            patternUnits="userSpaceOnUse"
          >
            <Circle cx={8} cy={8} r={1.5} fill={colors.berry} opacity={0.05} />
            <Circle
              cx={24}
              cy={24}
              r={1.5}
              fill={colors.tangerine}
              opacity={0.045}
            />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#confetti-dots)" />
      </Svg>
      {children}
    </View>
  );
}
