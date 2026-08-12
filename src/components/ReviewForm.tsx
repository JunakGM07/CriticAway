"use client";

import { useActionState, useEffect } from "react";
import { upsertReview, type ReviewActionResult } from "@/app/reviews/actions";
import { CLAP_LABELS, type ClapScore } from "@/lib/claps";

type Props = {
  movieSlug: string;
  initialScore?: number;
  initialBody?: string;
  existingStatus?: "pending" | "approved" | "rejected" | null;
};

const initial: ReviewActionResult = { error: null };

export function ReviewForm({
  movieSlug,
  initialScore = 8,
  initialBody = "",
  existingStatus = null,
}: Props) {
  const [state, action, pending] = useActionState(upsertReview, initial);

  useEffect(() => {
    if (state.ok) {
      // soft feedback; page revalidates from server action
    }
  }, [state.ok]);

  return (
    <div className="review-form-wrap">
      <h3>{existingStatus ? "Edit your review" : "Leave a review"}</h3>
      {existingStatus === "pending" ? (
        <p className="review-status review-status--pending">
          Your review is waiting for approval.
        </p>
      ) : null}
      {existingStatus === "rejected" ? (
        <p className="review-status review-status--rejected">
          Your last review was rejected. You can edit and resubmit.
        </p>
      ) : null}
      {existingStatus === "approved" ? (
        <p className="review-status review-status--approved">
          Your review is live. Editing it will send it back for approval.
        </p>
      ) : null}

      <form action={action} className="review-form">
        <input type="hidden" name="movie_slug" value={movieSlug} />
        <label className="auth-field">
          <span>Your Claps (1–10)</span>
          <select name="score" defaultValue={String(initialScore)} required>
            {(Object.keys(CLAP_LABELS) as unknown as ClapScore[]).map((n) => {
              const num = Number(n) as ClapScore;
              return (
                <option key={num} value={num}>
                  {num}/10 — {CLAP_LABELS[num]}
                </option>
              );
            })}
          </select>
        </label>
        <label className="auth-field">
          <span>Your review</span>
          <textarea
            name="body"
            required
            minLength={1}
            maxLength={2000}
            rows={4}
            defaultValue={initialBody}
            placeholder="At least one word — what did you think?"
          />
        </label>
        {state.error ? <p className="auth-error">{state.error}</p> : null}
        {state.ok ? (
          <p className="review-status review-status--pending">
            Submitted for approval.
          </p>
        ) : null}
        <button type="submit" className="btn btn--primary" disabled={pending}>
          {pending ? "Submitting…" : existingStatus ? "Update review" : "Submit review"}
        </button>
      </form>
    </div>
  );
}
