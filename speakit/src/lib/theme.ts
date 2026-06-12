/**
 * Toy-Box tokens as plain constants — for everything className can't reach:
 * SVG fills/strokes, LinearGradient color stops, and boxShadow style values
 * (NativeWind's boxShadow utilities are unreliable, so shadows are applied
 * via style={{ boxShadow: shadows.toy }}).
 *
 * Keep in sync with tailwind.config.js.
 */

export const colors = {
  /* Surfaces */
  cream: "#fff7e6",
  paper: "#fffdf7",
  cloud: "#eef2ff",

  /* Ink */
  ink: "#1e1b4b",
  inkSoft: "#5b5786",

  /* Candy primaries */
  berry: "#4f46e5",
  berrySoft: "#818cf8",
  tangerine: "#f97316",
  tangerineDeep: "#ea580c",

  /* Scenery */
  sun: "#facc15",
  sky: "#38bdf8",
  skyDeep: "#0ea5e9",
  teal: "#2dd4bf",
  grass: "#4ade80",
  grassDeep: "#16a34a",
  train: "#ef4444",
  blush: "#fb7185",
} as const;

/* Tactile shadows (hard offset = toy/sticker feel) */
export const shadows = {
  toy: "0 6px 0 0 rgba(30, 27, 75, 0.18)",
  toySm: "0 3px 0 0 rgba(30, 27, 75, 0.15)",
  pop: "0 10px 30px -8px rgba(79, 70, 229, 0.35)",
} as const;
