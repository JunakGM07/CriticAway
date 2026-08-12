import { CatalogCard } from "@/components/CatalogCard";
import { games } from "@/data/games";
import type { CatalogItem } from "@/data/catalog";

export const metadata = {
  title: "Games · CriticAway",
  description: "Games scored in CriticAway Claps.",
};

export default function GamesPage() {
  const items: CatalogItem[] = games.map((g) => ({
    kind: "game",
    slug: g.slug,
    title: g.title,
    year: g.year,
    genres: g.genres,
    synopsis: g.synopsis,
    criticClaps: g.criticClaps,
    crowdClaps: g.crowdClaps,
    poster: g.poster,
    posterImage: g.posterImage,
  }));

  return (
    <section className="section catalog-page">
      <div className="section__head">
        <h1>Games</h1>
        <p>
          Games measured in Claps — from a single clap to a standing ovation.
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
