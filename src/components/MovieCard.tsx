import Link from "next/link";
import type { Movie } from "@/data/movies";
import { ClapMeter } from "@/components/ClapMeter";
import { MoviePoster } from "@/components/MoviePoster";

type Props = {
  movie: Movie;
};

export function MovieCard({ movie }: Props) {
  return (
    <article className="movie-card">
      <Link href={`/movies/${movie.slug}`} className="movie-card__link">
        <div className="movie-card__poster">
          <MoviePoster
            movie={movie}
            className="movie-card__poster-art"
            sizes="(max-width: 640px) 45vw, 200px"
          />
          <span className="movie-card__year">{movie.year}</span>
        </div>
        <div className="movie-card__body">
          <h3 className="movie-card__title">{movie.title}</h3>
          <p className="movie-card__genres">{movie.genres.join(" · ")}</p>
          <div className="movie-card__scores">
            <ClapMeter score={movie.criticClaps} kind="critic" showLabel={false} />
            <ClapMeter score={movie.crowdClaps} kind="crowd" showLabel={false} />
          </div>
        </div>
      </Link>
    </article>
  );
}
