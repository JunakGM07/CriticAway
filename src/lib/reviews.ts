export type ReviewStatus = "pending" | "approved" | "rejected";

export type Profile = {
  id: string;
  display_name: string;
  is_admin: boolean;
  created_at: string;
};

export type DbReview = {
  id: string;
  user_id: string;
  movie_slug: string;
  score: number;
  body: string;
  status: ReviewStatus;
  created_at: string;
  updated_at: string;
  profiles?: {
    display_name: string;
  } | null;
};

export function clampClapScore(score: number): number {
  return Math.min(10, Math.max(1, Math.round(score)));
}

export function averageCrowdClaps(
  scores: number[],
  fallback: number,
): number {
  if (scores.length === 0) return fallback;
  const avg = scores.reduce((sum, s) => sum + s, 0) / scores.length;
  return clampClapScore(avg);
}
