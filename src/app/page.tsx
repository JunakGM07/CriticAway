import { MovieCard } from "@/components/MovieCard";
import { CatalogCard } from "@/components/CatalogCard";
import { TrailerFirstHero } from "@/components/TrailerFirstHero";
import { NewsGrid } from "@/components/NewsGrid";
import {
  featuredNews,
  newsAndTrending,
  cyclingTrailers,
} from "@/data/homeContent";
import {
  criticsRecommendations,
  newReleases,
  trendingNow,
} from "@/data/movies";
import { series } from "@/data/series";
import { games } from "@/data/games";
import type { CatalogItem } from "@/data/catalog";

export default function Home() {
  const fresh = newReleases().slice(0, 8);
  const picks = criticsRecommendations();
  const shown = [...fresh, ...picks].map((m) => m.slug);
  const trending = trendingNow(shown, 8);

  const alsoOn: CatalogItem[] = [
    ...series.slice(0, 3).map((s) => ({
      kind: "series" as const,
      slug: s.slug,
      title: s.title,
      year: s.year,
      genres: s.genres,
      synopsis: s.synopsis,
      criticClaps: s.criticClaps,
      crowdClaps: s.crowdClaps,
      poster: s.poster,
      posterImage: s.posterImage,
    })),
    ...games.slice(0, 3).map((g) => ({
      kind: "game" as const,
      slug: g.slug,
      title: g.title,
      year: g.year,
      genres: g.genres,
      synopsis: g.synopsis,
      criticClaps: g.criticClaps,
      crowdClaps: g.crowdClaps,
      poster: g.poster,
      posterImage: g.posterImage,
    })),
  ];

  return (
    <>
      <TrailerFirstHero
        videos={cyclingTrailers()}
        newsItems={featuredNews()}
      />

      <NewsGrid items={newsAndTrending()} />

      <section id="new-releases" className="section">
        <div className="section__head">
          <h2>New Releases</h2>
          <p>
            What’s in theaters now — Critic Claps and Crowd Claps for the
            freshest openings.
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
            All-time essentials — our take on the ten films that define the
            pantheon, scored in CriticAway Claps.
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
          <p>Hot titles worth arguing about right now — swipe for more.</p>
        </div>
        <div className="movie-rail" aria-label="Trending movies">
          {trending.map((movie) => (
            <div key={`trend-${movie.slug}`} className="movie-rail__item">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </section>

      <section id="also-on" className="section">
        <div className="section__head">
          <h2>Also on CriticAway</h2>
          <p>Series and games scored the same way — in claps, not stars.</p>
        </div>
        <div className="movie-rail" aria-label="Series and games">
          {alsoOn.map((item) => (
            <div
              key={`${item.kind}-${item.slug}`}
              className="movie-rail__item"
            >
              <CatalogCard item={item} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
