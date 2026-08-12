import { MovieCard } from "@/components/MovieCard";
import { EditorialSpotlight } from "@/components/EditorialSpotlight";
import { VideoRail } from "@/components/VideoRail";
import { NewsGrid } from "@/components/NewsGrid";
import {
  featuredNews,
  newsAndTrending,
  trailersAndVideos,
} from "@/data/homeContent";
import {
  criticsRecommendations,
  newReleases,
  topClappers,
} from "@/data/movies";

export default function Home() {
  const ranked = topClappers();
  const fresh = newReleases().slice(0, 4);
  const picks = criticsRecommendations().slice(0, 4);

  return (
    <>
      <EditorialSpotlight items={featuredNews()} />
      <VideoRail videos={trailersAndVideos()} />
      <NewsGrid items={newsAndTrending()} />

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
    </>
  );
}
