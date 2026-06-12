/**
 * SpeakIt — "Toy-Box" design system, ported from the web app's Tailwind v4
 * @theme block. Warm cream paper, candy primaries (berry indigo + tangerine
 * CTA), chunky radii. Hebrew-first, RTL-first.
 *
 * Toy shadows live in src/lib/theme.ts (applied via style={{ boxShadow }})
 * because NativeWind's boxShadow utility support is inconsistent.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        /* Surfaces */
        cream: "#fff7e6",
        paper: "#fffdf7",
        cloud: "#eef2ff",

        /* Ink */
        ink: "#1e1b4b",
        "ink-soft": "#5b5786",

        /* Candy primaries */
        berry: "#4f46e5",
        "berry-soft": "#818cf8",
        tangerine: "#f97316",
        "tangerine-deep": "#ea580c",

        /* Scenery */
        sun: "#facc15",
        sky: "#38bdf8",
        "sky-deep": "#0ea5e9",
        teal: "#2dd4bf",
        grass: "#4ade80",
        "grass-deep": "#16a34a",
        train: "#ef4444",
        blush: "#fb7185",
      },
      borderRadius: {
        blob: "2rem",
        card: "1.5rem",
      },
      fontFamily: {
        /* Static Google-font files don't synthesize bold — each weight is its
           own family. font-bold on Text must be written as font-sans-bold. */
        sans: ["Rubik_400Regular"],
        "sans-medium": ["Rubik_500Medium"],
        "sans-bold": ["Rubik_700Bold"],
        display: ["SecularOne_400Regular"],
      },
    },
  },
  plugins: [],
};
