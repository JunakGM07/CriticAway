"use client";

import { useTransition } from "react";
import { setReviewStatus } from "@/app/reviews/actions";

type Props = {
  reviewId: string;
  movieSlug: string;
};

export function AdminReviewActions({ reviewId, movieSlug }: Props) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="admin-actions">
      <button
        type="button"
        className="btn btn--primary"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await setReviewStatus(reviewId, "approved", movieSlug);
          })
        }
      >
        Approve
      </button>
      <button
        type="button"
        className="btn btn--ghost"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await setReviewStatus(reviewId, "rejected", movieSlug);
          })
        }
      >
        Reject
      </button>
    </div>
  );
}
