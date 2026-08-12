import Link from "next/link";
import Image from "next/image";
import type { Movie } from "@/data/movies";
import { clapLabel } from "@/lib/claps";

type Props = {
  movie: Movie;
};

export function Hero({ movie }: Props) {
  return (
    <section className="hero" aria-label="Featured">
      {movie.posterImage ? (
        <div className="hero__glow hero__glow--image" aria-hidden="true">
          <Image
            src={movie.posterImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero__glow-img"
          />
        </div>
      ) : (
        <div
          className="hero__glow"
          style={{ background: movie.poster }}
          aria-hidden="true"
        />
      )}
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__content">
        <p className="brand-mark">CriticAway</p>
        <h1 className="hero__title">
          Movies measured in <em>claps</em>
        </h1>
        <p className="hero__lede">
          Critic scores and crowd scores, measured in claps — from a polite
          single clap to a standing ovation.
        </p>
        <div className="hero__cta">
          <Link href={`#movies`} className="btn btn--primary">
            Browse movies
          </Link>
          <Link href={`/movies/${movie.slug}`} className="btn btn--ghost">
            Featured: {movie.title}
          </Link>
        </div>
        <p className="hero__featured-hint">
          Spotlight: <strong>{movie.title}</strong> —{" "}
          {movie.criticClaps}/10 Critic Claps ({clapLabel(movie.criticClaps)})
        </p>
      </div>
    </section>
  );
}
