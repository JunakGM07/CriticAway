import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getMovie } from "@/data/movies";
import { clapLabel } from "@/lib/claps";
import { AdminReviewActions } from "@/components/AdminReviewActions";
import type { DbReview } from "@/lib/reviews";

export const metadata = {
  title: "Admin · Reviews · CriticAway",
};

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  if (!supabaseConfigured) {
    return (
      <section className="section catalog-page">
        <div className="section__head">
          <h1>Admin</h1>
          <p>
            Add Supabase env vars to enable review moderation. See{" "}
            <code>.env.example</code>.
          </p>
        </div>
      </section>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin, display_name")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.is_admin) {
    return (
      <section className="section catalog-page">
        <div className="section__head">
          <h1>Admin</h1>
          <p>You don&apos;t have admin access on this account.</p>
          <p className="search-empty">
            In Supabase SQL, run:{" "}
            <code>
              update profiles set is_admin = true where id = &apos;{user.id}&apos;;
            </code>
          </p>
          <Link href="/" className="back-link">
            ← Home
          </Link>
        </div>
      </section>
    );
  }

  const { data: pending } = await supabase
    .from("reviews")
    .select(
      "id, user_id, movie_slug, score, body, status, created_at, updated_at, profiles(display_name)",
    )
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  const reviews = (pending as DbReview[] | null) ?? [];

  return (
    <section className="section catalog-page admin-page">
      <div className="section__head">
        <h1>Pending reviews</h1>
        <p>
          Approve reviews to publish them and feed Crowd Claps. Rejected reviews
          stay private; users can edit and resubmit.
        </p>
      </div>

      {reviews.length === 0 ? (
        <p className="search-empty">No pending reviews right now.</p>
      ) : (
        <ul className="admin-review-list">
          {reviews.map((review) => {
            const movie = getMovie(review.movie_slug);
            return (
              <li key={review.id} className="admin-review-card">
                <div className="admin-review-card__meta">
                  <strong>{movie?.title ?? review.movie_slug}</strong>
                  <span>
                    {review.profiles?.display_name ?? "Member"} · {review.score}
                    /10 {clapLabel(review.score)}
                  </span>
                  <time dateTime={review.created_at}>
                    {new Date(review.created_at).toLocaleString()}
                  </time>
                </div>
                <p className="admin-review-card__body">{review.body}</p>
                <AdminReviewActions
                  reviewId={review.id}
                  movieSlug={review.movie_slug}
                />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
