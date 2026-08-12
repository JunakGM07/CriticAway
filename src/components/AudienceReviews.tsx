import Link from "next/link";
import { clapLabel } from "@/lib/claps";
import type { DbReview } from "@/lib/reviews";
import { ReviewForm } from "@/components/ReviewForm";

type Props = {
  movieSlug: string;
  approvedReviews: DbReview[];
  isLoggedIn: boolean;
  myReview: DbReview | null;
};

export function AudienceReviews({
  movieSlug,
  approvedReviews,
  isLoggedIn,
  myReview,
}: Props) {
  return (
    <section className="reviews-section audience-reviews" aria-labelledby="audience-heading">
      <div className="reviews-section__inner">
        <h2 id="audience-heading">Audience reviews</h2>
        <p className="audience-lede">
          Crowd takes scored in Claps. New reviews are checked before they go
          public.
        </p>

        {approvedReviews.length === 0 ? (
          <p className="search-empty">No audience reviews yet — be the first.</p>
        ) : (
          <div className="review-list">
            {approvedReviews.map((review) => (
              <article key={review.id} className="review review--audience">
                <blockquote>&ldquo;{review.body}&rdquo;</blockquote>
                <footer>
                  {review.profiles?.display_name ?? "CriticAway member"} ·{" "}
                  {review.score}/10 {clapLabel(review.score)}
                </footer>
              </article>
            ))}
          </div>
        )}

        <div className="audience-compose">
          {isLoggedIn ? (
            <ReviewForm
              movieSlug={movieSlug}
              initialScore={myReview?.score ?? 8}
              initialBody={myReview?.body ?? ""}
              existingStatus={myReview?.status ?? null}
            />
          ) : (
            <p className="auth-switch">
              <Link href="/login">Log in</Link> or{" "}
              <Link href="/signup">sign up</Link> to leave Claps and a review.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
