import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ClapMeter } from "@/components/ClapMeter";
import { MoviePoster } from "@/components/MoviePoster";
import { AudienceReviews } from "@/components/AudienceReviews";
import { getMovie, movies } from "@/data/movies";
import { clapLabel } from "@/lib/claps";
import { averageCrowdClaps, type DbReview } from "@/lib/reviews";
import { createClient } from "@/lib/supabase/server";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return movies.map((movie) => ({ slug: movie.slug }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const movie = getMovie(slug);
  if (!movie) return { title: "Movie not found · CriticAway" };
  return {
    title: `${movie.title} (${movie.year}) · CriticAway`,
    description: movie.synopsis,
  };
}

export default async function MoviePage({ params }: Props) {
  const { slug } = await params;
  const movie = getMovie(slug);
  if (!movie) notFound();

  const { details } = movie;

  let approvedReviews: DbReview[] = [];
  let myReview: DbReview | null = null;
  let isLoggedIn = false;
  let crowdClaps = movie.crowdClaps;

  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  if (supabaseConfigured) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      isLoggedIn = Boolean(user);

      const { data: approved } = await supabase
        .from("reviews")
        .select("id, user_id, movie_slug, score, body, status, created_at, updated_at, profiles(display_name)")
        .eq("movie_slug", slug)
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      approvedReviews = (approved as DbReview[] | null) ?? [];
      crowdClaps = averageCrowdClaps(
        approvedReviews.map((r) => r.score),
        movie.crowdClaps,
      ) as typeof movie.crowdClaps;

      if (user) {
        const { data: mine } = await supabase
          .from("reviews")
          .select("id, user_id, movie_slug, score, body, status, created_at, updated_at")
          .eq("movie_slug", slug)
          .eq("user_id", user.id)
          .maybeSingle();
        myReview = (mine as DbReview | null) ?? null;
      }
    } catch {
      // Fall back to seed data if Supabase isn't ready
    }
  }

  return (
    <>
      <section className="movie-hero">
        {movie.posterImage ? (
          <div className="movie-hero__bg movie-hero__bg--image" aria-hidden="true">
            <Image
              src={movie.posterImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="movie-hero__bg-img"
            />
          </div>
        ) : (
          <div
            className="movie-hero__bg"
            style={{ background: movie.poster }}
            aria-hidden="true"
          />
        )}
        <div className="movie-hero__veil" aria-hidden="true" />
        <div className="movie-hero__inner">
          <MoviePoster
            movie={movie}
            className="movie-poster-lg"
            priority
            sizes="(max-width: 700px) 70vw, 220px"
          />
          <div>
            <Link href="/#movies" className="back-link">
              ← Back to movies
            </Link>
            <p className="movie-kicker">
              {movie.year} · {movie.runtime} · {movie.genres.join(" · ")}
            </p>
            <h1 className="movie-title">{movie.title}</h1>
            <div className="movie-scores">
              <ClapMeter score={movie.criticClaps} kind="critic" size="lg" />
              <ClapMeter score={crowdClaps} kind="crowd" size="lg" />
            </div>
            <p className="movie-synopsis">{movie.synopsis}</p>
            <p className="movie-director">
              <span className="meta-label">Director</span>
              <span className="meta-value">{movie.director}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="cast-section" aria-labelledby="cast-heading">
        <div className="cast-section__inner">
          <div className="cast-section__head">
            <h2 id="cast-heading">Cast</h2>
            <p className="cast-section__hint">Scroll sideways to see more</p>
          </div>
          <ul className="cast-list">
            {movie.cast.map((member) => (
              <li key={`${member.actor}-${member.character}`} className="cast-item">
                <span className="cast-item__actor">{member.actor}</span>
                <span className="cast-item__character">{member.character}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="watch-section" aria-labelledby="watch-heading">
        <div className="watch-section__inner">
          <div className="cast-section__head">
            <h2 id="watch-heading">Where to watch</h2>
            <p className="cast-section__hint">Sample availability — may change</p>
          </div>
          <ul className="watch-list">
            {movie.whereToWatch.map((option) => (
              <li key={`${option.service}-${option.offer}`} className="watch-item">
                <span className="watch-item__service">{option.service}</span>
                <span className="watch-item__offer">{option.offer}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="reviews-section" aria-labelledby="reviews-heading">
        <div className="reviews-section__inner">
          <h2 id="reviews-heading">CriticAway reviews</h2>
          <div className="review-list">
            {movie.reviews.map((review) => (
              <article
                key={`${review.author}-${review.outlet}`}
                className="review"
              >
                <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
                <footer>
                  {review.author} · {review.outlet} · {review.score}/10{" "}
                  {clapLabel(review.score)}
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AudienceReviews
        movieSlug={slug}
        approvedReviews={approvedReviews}
        isLoggedIn={isLoggedIn}
        myReview={myReview}
      />

      <section className="details-section" aria-labelledby="details-heading">
        <div className="details-section__inner">
          <h2 id="details-heading">Details</h2>
          <dl className="details-grid">
            <div className="details-item">
              <dt>Release date</dt>
              <dd>{details.releaseDate}</dd>
            </div>
            <div className="details-item">
              <dt>Production company</dt>
              <dd>{details.productionCompany}</dd>
            </div>
            <div className="details-item">
              <dt>Duration</dt>
              <dd>{details.duration}</dd>
            </div>
            <div className="details-item">
              <dt>Rating</dt>
              <dd>{details.rating}</dd>
            </div>
            <div className="details-item">
              <dt>Genres</dt>
              <dd>{details.genres.join(", ")}</dd>
            </div>
            <div className="details-item details-item--wide">
              <dt>Nominations</dt>
              <dd>
                {details.nominations.length > 0 ? (
                  <ul className="details-bullets">
                    {details.nominations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  "None listed"
                )}
              </dd>
            </div>
            <div className="details-item details-item--wide">
              <dt>Awards</dt>
              <dd>
                {details.awards.length > 0 ? (
                  <ul className="details-bullets">
                    {details.awards.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  "None listed yet"
                )}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
