import type { ClapScore } from "@/lib/claps";

export type GameTitle = {
  slug: string;
  title: string;
  year: number;
  platforms: string;
  genres: string[];
  synopsis: string;
  criticClaps: ClapScore;
  crowdClaps: ClapScore;
  poster: string;
  posterImage?: string;
};

export const games: GameTitle[] = [
  {
    slug: "echo-drift",
    title: "Echo Drift",
    year: 2024,
    platforms: "PC · PS5 · Xbox",
    genres: ["Action", "Adventure"],
    synopsis:
      "Surf collapsing memory waves across a city that forgets itself every sunrise.",
    criticClaps: 9,
    crowdClaps: 9,
    poster: "linear-gradient(160deg, #020617 0%, #1d4ed8 45%, #be123c 100%)",
  },
  {
    slug: "kitchen-siege",
    title: "Kitchen Siege",
    year: 2023,
    platforms: "Switch · PC",
    genres: ["Co-op", "Comedy"],
    synopsis:
      "Two chaotic chefs defend a diner from hungry monsters with flaming pans and bad timing.",
    criticClaps: 7,
    crowdClaps: 10,
    poster: "linear-gradient(150deg, #3f0f1a 0%, #9f1239 40%, #1e3a8a 100%)",
  },
  {
    slug: "paper-orbit",
    title: "Paper Orbit",
    year: 2025,
    platforms: "PC · Mac",
    genres: ["Puzzle", "Indie"],
    synopsis:
      "Fold star maps into origami ships and pilot them through gravity riddles.",
    criticClaps: 8,
    crowdClaps: 8,
    poster: "linear-gradient(155deg, #0f172a 0%, #334155 50%, #e11d2e 100%)",
  },
  {
    slug: "redline-relic",
    title: "Redline Relic",
    year: 2022,
    platforms: "PS5 · Xbox · PC",
    genres: ["Racing", "Sci-Fi"],
    synopsis:
      "Illegal skyway races where the finish line rewrites your past if you win.",
    criticClaps: 8,
    crowdClaps: 9,
    poster: "linear-gradient(165deg, #111827 0%, #1e3a8a 40%, #991b1b 100%)",
  },
];

export function getGame(slug: string): GameTitle | undefined {
  return games.find((g) => g.slug === slug);
}
