import Image from "next/image";
import type { Movie } from "@/data/movies";

type Props = {
  movie: Movie;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function MoviePoster({
  movie,
  className = "",
  priority = false,
  sizes = "(max-width: 700px) 60vw, 200px",
}: Props) {
  if (movie.posterImage) {
    return (
      <div className={`movie-poster-frame ${className}`.trim()}>
        <Image
          src={movie.posterImage}
          alt={`${movie.title} poster`}
          fill
          sizes={sizes}
          className="movie-poster-frame__img"
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      className={`movie-poster-frame movie-poster-frame--gradient ${className}`.trim()}
      style={{ background: movie.poster }}
      role="img"
      aria-label={`${movie.title} poster`}
    />
  );
}
