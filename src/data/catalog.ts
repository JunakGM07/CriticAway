import type { ClapScore } from "@/lib/claps";
import { movies } from "@/data/movies";
import { series } from "@/data/series";
import { games } from "@/data/games";

export type CatalogKind = "movie" | "series" | "game";

export type CatalogItem = {
  kind: CatalogKind;
  slug: string;
  title: string;
  year: number;
  genres: string[];
  synopsis: string;
  criticClaps: ClapScore;
  crowdClaps: ClapScore;
  poster: string;
  posterImage?: string;
};

export function catalogHref(item: CatalogItem): string {
  if (item.kind === "movie") return `/movies/${item.slug}`;
  if (item.kind === "series") return `/series/${item.slug}`;
  return `/games/${item.slug}`;
}

export function kindLabel(kind: CatalogKind): string {
  if (kind === "movie") return "Movie";
  if (kind === "series") return "Series";
  return "Game";
}

export function allCatalogItems(): CatalogItem[] {
  return [
    ...movies.map((m) => ({
      kind: "movie" as const,
      slug: m.slug,
      title: m.title,
      year: m.year,
      genres: m.genres,
      synopsis: m.synopsis,
      criticClaps: m.criticClaps,
      crowdClaps: m.crowdClaps,
      poster: m.poster,
      posterImage: m.posterImage,
    })),
    ...series.map((s) => ({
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
    ...games.map((g) => ({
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
}

export function searchCatalog(query: string): CatalogItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return allCatalogItems().filter((item) => {
    const haystack = [
      item.title,
      item.synopsis,
      ...item.genres,
      kindLabel(item.kind),
      String(item.year),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
