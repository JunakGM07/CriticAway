import { articles } from "@/data/articles";

export type OfficialVideoSource =
  | "marvel"
  | "sonypictures"
  | "dc"
  | "rottentomatoes"
  | "ign";

/** Allowed YouTube channels for homepage trailers. */
export const OFFICIAL_VIDEO_CHANNELS: Record<
  OfficialVideoSource,
  { label: string; url: string }
> = {
  marvel: {
    label: "Marvel Entertainment",
    url: "https://www.youtube.com/@marvel",
  },
  sonypictures: {
    label: "Sony Pictures Entertainment",
    url: "https://www.youtube.com/@sonypictures",
  },
  dc: {
    label: "DC",
    url: "https://www.youtube.com/@dcofficial",
  },
  rottentomatoes: {
    label: "Rotten Tomatoes Trailers",
    url: "https://www.youtube.com/@RottenTomatoesTRAILERS",
  },
  ign: {
    label: "IGN Movie Trailers",
    url: "https://www.youtube.com/@IGNMovieTrailers",
  },
};

export type HomeVideo = {
  id: string;
  title: string;
  youtubeId: string;
  source: OfficialVideoSource;
  kind: "trailer" | "interview" | "featurette";
  movieSlug?: string;
  movieTitle?: string;
};

export type HomeNewsItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "news" | "trending" | "box-office" | "feature";
  publishedAt: string;
  /** Small label on cards (e.g. CriticAway) */
  outlet?: string;
  image?: string;
  movieSlug?: string;
  featured?: boolean;
};

/** Homepage trailer clips — studio channels preferred; one clip per title. */
export const homeVideos: HomeVideo[] = [
  {
    id: "spidey-bnd-marvel",
    title: "Official Trailer",
    youtubeId: "tLeBDumanoc",
    source: "marvel",
    kind: "trailer",
    movieSlug: "spider-man-brand-new-day",
    movieTitle: "Spider-Man: Brand New Day",
  },
  {
    id: "supergirl-dc",
    title: "Official Trailer",
    youtubeId: "rZVo6jiMBoY",
    source: "dc",
    kind: "trailer",
    movieTitle: "Supergirl",
  },
  {
    id: "mummy-sony",
    title: "Official Trailer",
    youtubeId: "XuHDlgaTUI0",
    source: "sonypictures",
    kind: "trailer",
    movieTitle: "Lee Cronin's The Mummy",
  },
  {
    id: "evil-dead-burn",
    title: "Official Trailer",
    youtubeId: "5An-O_Gi4XA",
    source: "sonypictures",
    kind: "trailer",
    movieSlug: "evil-dead-burn",
    movieTitle: "Evil Dead Burn",
  },
  {
    id: "disclosure-day",
    title: "Official Trailer",
    youtubeId: "Db9zVGjdLIM",
    source: "sonypictures",
    kind: "trailer",
    movieSlug: "disclosure-day",
    movieTitle: "Disclosure Day",
  },
  {
    id: "goat-trailer",
    title: "Official Trailer",
    youtubeId: "ZabTz3gwUGU",
    source: "sonypictures",
    kind: "trailer",
    movieTitle: "GOAT",
  },
];

export const homeNews: HomeNewsItem[] = articles.map((article) => ({
  id: article.slug,
  slug: article.slug,
  title: article.title,
  excerpt: article.excerpt,
  category: article.category,
  publishedAt: article.publishedAt,
  image: article.image,
  movieSlug: article.movieSlug,
  featured: article.featured,
}));

const KIND_ORDER: Record<HomeVideo["kind"], number> = {
  trailer: 0,
  interview: 1,
  featurette: 2,
};

const SOURCE_PRIORITY: Record<OfficialVideoSource, number> = {
  marvel: 0,
  sonypictures: 1,
  dc: 2,
  ign: 3,
  rottentomatoes: 4,
};

export function featuredNews(): HomeNewsItem[] {
  return homeNews.filter((item) => item.featured);
}

export function trailersAndVideos(): HomeVideo[] {
  const allowed = new Set(Object.keys(OFFICIAL_VIDEO_CHANNELS));
  return [...homeVideos]
    .filter((video) => allowed.has(video.source))
    .sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
}

/** Trailers only — studio-first, one clip per movie title. */
export function cyclingTrailers(): HomeVideo[] {
  const trailers = trailersAndVideos()
    .filter((video) => video.kind === "trailer")
    .sort(
      (a, b) => SOURCE_PRIORITY[a.source] - SOURCE_PRIORITY[b.source],
    );

  const seen = new Set<string>();
  const unique: HomeVideo[] = [];
  for (const video of trailers) {
    const key = (video.movieTitle ?? video.id).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(video);
  }
  return unique;
}

export function newsAndTrending(): HomeNewsItem[] {
  return homeNews.filter((item) => !item.featured);
}

export function newsHref(item: HomeNewsItem): string {
  return `/news/${item.slug}`;
}

export function videoKindLabel(kind: HomeVideo["kind"]): string {
  switch (kind) {
    case "trailer":
      return "Trailer";
    case "interview":
      return "Interview";
    case "featurette":
      return "Featurette";
  }
}

export function newsCategoryLabel(
  category: HomeNewsItem["category"],
): string {
  switch (category) {
    case "box-office":
      return "Box Office";
    case "trending":
      return "Trending";
    case "feature":
      return "Feature";
    case "news":
      return "News";
  }
}
