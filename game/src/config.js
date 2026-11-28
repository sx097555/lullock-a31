// Lantern Ring — a slow turning of paper light: the one place this entry's look, feel and pace are set.
// Change a number here and the whole session — ring, dimming, breathing — follows.
export const TITLE = "Lantern Ring \u2014 a slow turning of paper light";
export const HINT = "Drag slowly to turn the ring \u2014 settle each lantern into its glow.";
export const SHAPE = "lantern";
export const LAYOUT = "ring";
export const PIECE_COUNT = 8;
export const CENTER = "moon";
export const PALETTE = {
  bgTop: "#2b2118", bgBottom: "#171310",
  accent: "#f5c86e", glow: "#ffdf9e",
  piece: "#f7b733", slot: "#8a6d3b", text: "#f3e6c8",
};
export const BREATHE = { inhale: 4, exhale: 6, cycles: 3 };
/** How far a piece may sit from its slot (radians) and still count as settled. */
export const SETTLE_TOLERANCE = 0.09;
/** The ring's gentle turning speed, radians per second, under the autopilot and keys. */
export const TURN_SPEED = 0.22;
/** Fixed-step seconds the world advances per step; the loop and the shots share it. */
export const STEP = 1 / 60;
export const WIDTH = 1280;
export const HEIGHT = 480;
