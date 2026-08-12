import type { ClapScore } from "@/lib/claps";

export type SeriesShow = {
  slug: string;
  title: string;
  year: number;
  seasons: string;
  genres: string[];
  synopsis: string;
  criticClaps: ClapScore;
  crowdClaps: ClapScore;
  poster: string;
  posterImage?: string;
};

export const series: SeriesShow[] = [
  {
    slug: "harbor-nights",
    title: "Harbor Nights",
    year: 2024,
    seasons: "2 seasons",
    genres: ["Crime", "Drama"],
    synopsis:
      "Dockside detectives chase a black-market signal ring that only broadcasts after midnight.",
    criticClaps: 8,
    crowdClaps: 9,
    poster: "linear-gradient(155deg, #0b1224 0%, #1e3a8a 50%, #9f1239 100%)",
  },
  {
    slug: "static-garden",
    title: "Static Garden",
    year: 2023,
    seasons: "1 season",
    genres: ["Sci-Fi", "Mystery"],
    synopsis:
      "A botanist inherits a greenhouse where every plant hums a different timeline.",
    criticClaps: 9,
    crowdClaps: 7,
    poster: "linear-gradient(160deg, #042f2e 0%, #164e63 45%, #7f1d1d 100%)",
  },
  {
    slug: "late-callers",
    title: "Late Callers",
    year: 2025,
    seasons: "1 season",
    genres: ["Comedy", "Drama"],
    synopsis:
      "Four strangers share a 24-hour advice hotline and accidentally become each other's plot twist.",
    criticClaps: 7,
    crowdClaps: 8,
    poster: "linear-gradient(150deg, #18181b 0%, #3b1020 50%, #1d4ed8 100%)",
  },
  {
    slug: "crown-of-ash",
    title: "Crown of Ash",
    year: 2022,
    seasons: "3 seasons",
    genres: ["Fantasy", "Adventure"],
    synopsis:
      "Rival heirs race across a burned kingdom to claim a throne that rejects anyone unworthy.",
    criticClaps: 8,
    crowdClaps: 8,
    poster: "linear-gradient(165deg, #1c0a0a 0%, #7f1d1d 40%, #0f172a 100%)",
  },
];

export function getSeries(slug: string): SeriesShow | undefined {
  return series.find((s) => s.slug === slug);
}
