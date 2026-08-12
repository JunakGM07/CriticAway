"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ReviewActionResult = { error: string | null; ok?: boolean };

function validateReview(scoreRaw: string, bodyRaw: string) {
  const score = Number(scoreRaw);
  const body = bodyRaw.trim();
  if (!Number.isInteger(score) || score < 1 || score > 10) {
    return { error: "Pick a Clap score from 1 to 10." };
  }
  if (body.length < 1) {
    return { error: "Write at least one word for your review." };
  }
  if (body.length > 2000) {
    return { error: "Keep reviews under 2000 characters." };
  }
  return { score, body, error: null as string | null };
}

export async function upsertReview(
  _prev: ReviewActionResult,
  formData: FormData,
): Promise<ReviewActionResult> {
  const movieSlug = String(formData.get("movie_slug") ?? "").trim();
  const validated = validateReview(
    String(formData.get("score") ?? ""),
    String(formData.get("body") ?? ""),
  );

  if (validated.error || !("score" in validated)) {
    return { error: validated.error ?? "Invalid review." };
  }
  if (!movieSlug) {
    return { error: "Missing movie." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Log in to leave a review." };
  }

  const { error } = await supabase.from("reviews").upsert(
    {
      user_id: user.id,
      movie_slug: movieSlug,
      score: validated.score,
      body: validated.body,
      status: "pending",
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,movie_slug" },
  );

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/movies/${movieSlug}`);
  revalidatePath("/admin/reviews");
  return { error: null, ok: true };
}

export async function setReviewStatus(
  reviewId: string,
  status: "approved" | "rejected",
  movieSlug: string,
): Promise<ReviewActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not signed in." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.is_admin) {
    return { error: "Admin only." };
  }

  const { error } = await supabase
    .from("reviews")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", reviewId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/reviews");
  revalidatePath(`/movies/${movieSlug}`);
  return { error: null, ok: true };
}
