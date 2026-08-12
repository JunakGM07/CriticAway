import { CatalogCard } from "@/components/CatalogCard";
import { series } from "@/data/series";
import type { CatalogItem } from "@/data/catalog";

export const metadata = {
  title: "Series · CriticAway",
  description: "TV series scored in CriticAway Claps.",
};

export default function SeriesPage() {
  const items: CatalogItem[] = series.map((s) => ({
    kind: "series",
    slug: s.slug,
    title: s.title,
    year: s.year,
    genres: s.genres,
    synopsis: s.synopsis,
    criticClaps: s.criticClaps,
    crowdClaps: s.crowdClaps,
    poster: s.poster,
    posterImage: s.posterImage,
  }));

  return (
    <section className="section catalog-page">
      <div className="section__head">
        <h1>Series</h1>
        <p>
          Shows scored with Critic Claps and Crowd Claps — same 1–10 applause
          scale as movies.
        </p>
      </div>
      <div className="movie-grid">
        {items.map((item) => (
          <CatalogCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
