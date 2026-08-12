/** CriticAway Claps: 1 = single clap, 10 = standing ovation */

export type ClapScore = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export const CLAP_LABELS: Record<ClapScore, string> = {
  1: "Single Clap",
  2: "Polite Claps",
  3: "Soft Applause",
  4: "Warm Applause",
  5: "Solid Claps",
  6: "Strong Applause",
  7: "Big Applause",
  8: "Roaring Claps",
  9: "Thunderous Ovations",
  10: "Standing Ovation",
};

export function clapLabel(score: number): string {
  const clamped = Math.min(10, Math.max(1, Math.round(score))) as ClapScore;
  return CLAP_LABELS[clamped];
}

/** Red for cooler scores, blue for warmer — theater lights */
export function clapTone(score: number): "cool" | "warm" | "ovation" {
  if (score >= 9) return "ovation";
  if (score >= 6) return "warm";
  return "cool";
}
