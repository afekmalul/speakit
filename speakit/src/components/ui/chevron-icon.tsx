import Svg, { Path } from "react-native-svg";

import { colors } from "@/lib/theme";

/** Settings-row chevron. RTL app — points "forward" (to the left). */
export function ChevronIcon() {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke={colors.inkSoft}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: [{ scaleX: -1 }] }}
    >
      <Path d="M9 6l6 6-6 6" />
    </Svg>
  );
}
