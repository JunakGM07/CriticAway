import { Hero } from "@/components/Hero";
import { MovieCard } from "@/components/MovieCard";
import { CLAP_LABELS, type ClapScore } from "@/lib/claps";
import {
  criticsRecommendations,
  featuredMovies,
  movies,
  newReleases,
  topClappers,
} from "@/data/movies";

export default function Home() {
  const spotlight = featuredMovies()[0] ?? movies[0];
  const ranked = topClappers();
  const fresh = newReleases().slice(0, 4);
  const picks = criticsRecommendations().slice(0, 4);

  return (
    <>
      <Hero movie={spotlight} />

      <section id="new-releases" className="section">
        <div className="section__head">
          <h2>New Releases</h2>
          <p>
            Fresh titles to watch now — sorted newest first, with Critic Claps
            and Crowd Claps.
          </p>
        </div>
        <div className="movie-grid">
          {fresh.map((movie) => (
            <MovieCard key={`new-${movie.slug}`} movie={movie} />
          ))}
        </div>
      </section>

      <section id="critics-picks" className="section">
        <div className="section__head">
          <h2>Critics Recommendation</h2>
          <p>
            Films critics are standing for — 9/10 Critic Claps or higher.
          </p>
        </div>
        <div className="movie-grid">
          {picks.map((movie) => (
            <MovieCard key={`pick-${movie.slug}`} movie={movie} />
          ))}
        </div>
      </section>

      <section id="movies" className="section">
        <div className="section__head">
          <h2>Trending on CriticAway</h2>
          <p>
            Critic Claps and Crowd Claps for films worth arguing about — open any
            title for cast, where to watch, and full details.
          </p>
        </div>
        <div className="movie-grid">
          {ranked.map((movie) => (
            <MovieCard key={movie.slug} movie={movie} />
          ))}
        </div>
      </section>

      <section id="claps" className="section">
        <div className="section__head">
          <h2>How Claps work</h2>
          <p>
            CriticAway doesn&apos;t use percentages. Every score is applause on a
            1–10 scale — easy to read, built for theaters.
          </p>
        </div>
        <div className="claps-explainer">
          <div className="claps-step">
            <h3>Critic Claps</h3>
            <p>
              What professional reviewers think, averaged into one clap score.
            </p>
          </div>
          <div className="claps-step">
            <h3>Crowd Claps</h3>
            <p>
              What everyday viewers think — the energy in the seats, not just
              the press kit.
            </p>
          </div>
          <div className="claps-step">
            <h3>1 → 10</h3>
            <p>
              <strong>1</strong> is a single clap. <strong>10</strong> is a
              standing ovation. Everything in between is the house warming up.
            </p>
          </div>
        </div>
        <div className="scale-row" aria-label="Clap scale">
          {(Object.keys(CLAP_LABELS) as unknown as ClapScore[]).map((n) => {
            const num = Number(n) as ClapScore;
            const tone =
              num >= 9 ? "top" : num >= 6 ? "high" : num <= 3 ? "low" : "";
            return (
              <span
                key={num}
                className={`scale-chip${tone ? ` scale-chip--${tone}` : ""}`}
              >
                {num} · {CLAP_LABELS[num]}
              </span>
            );
          })}
        </div>
      </section>
    </>
  );
}
