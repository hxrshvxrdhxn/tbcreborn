/*
 * The TBC colour set. Ink and paper carry every page; these four colours are used as solid
 * fields (with ink type on them) and as accents on black. Never as gradients, never as
 * small text on paper (except blue, which has its own darker text shade).
 */
export type Signal = "blue" | "vermilion" | "sun" | "mint";

export const SIGNAL: Record<Signal, { fill: string; onDark: string; ink: string; name: string }> = {
  blue: { fill: "#2F5BFF", onDark: "#7B95FF", ink: "#FFFFFF", name: "Signal blue" },
  vermilion: { fill: "#FF4A1C", onDark: "#FF4A1C", ink: "#0B0B0C", name: "Vermilion" },
  sun: { fill: "#FFC22E", onDark: "#FFC22E", ink: "#0B0B0C", name: "Sun" },
  mint: { fill: "#1FC28B", onDark: "#1FC28B", ink: "#0B0B0C", name: "Mint" },
};

/** Each product family has one colour, so a product reads the same wherever it appears. */
const PRODUCT_SIGNAL: Record<string, Signal> = {
  rapport: "vermilion",
  sunscout: "vermilion",
  distil: "vermilion",
  cadence: "sun",
  assay: "sun",
  vantage: "sun",
  relay: "mint",
  steward: "mint",
  compass: "mint",
  meridian: "blue",
  slate: "blue",
};

export function productSignal(slug: string): Signal {
  return PRODUCT_SIGNAL[slug.toLowerCase()] ?? "blue";
}
