export type OfficialVideoSource = "marvel" | "sonypictures" | "dc";

/** Allowed YouTube channels — only add videos from these official sources. */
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
  title: string;
  excerpt: string;
  category: "news" | "trending" | "box-office" | "feature";
  publishedAt: string;
  image?: string;
  href?: string;
  movieSlug?: string;
  featured?: boolean;
};

export const homeVideos: HomeVideo[] = [
  {
    id: "spidey-bnd-trailer",
    title: "Official Trailer",
    youtubeId: "tLeBDumanoc",
    source: "marvel",
    kind: "trailer",
    movieSlug: "spider-man-brand-new-day",
    movieTitle: "Spider-Man: Brand New Day",
  },
  {
    id: "spidey-bnd-trailer-2",
    title: "Official Trailer 2",
    youtubeId: "aEL2ZDcLT24",
    source: "sonypictures",
    kind: "trailer",
    movieSlug: "spider-man-brand-new-day",
    movieTitle: "Spider-Man: Brand New Day",
  },
  {
    id: "spidey-day-one",
    title: "Day One on Set",
    youtubeId: "9ymmwq55sHY",
    source: "sonypictures",
    kind: "featurette",
    movieSlug: "spider-man-brand-new-day",
    movieTitle: "Spider-Man: Brand New Day",
  },
  {
    id: "holland-interview",
    title: "Tom Holland Talks Spider-Man",
    youtubeId: "zD6PMx0BSMk",
    source: "marvel",
    kind: "interview",
    movieSlug: "spider-man-brand-new-day",
    movieTitle: "Spider-Man: Brand New Day",
  },
  {
    id: "spidey-nwh-trailer",
    title: "Official Trailer",
    youtubeId: "JfVOs4VSpmA",
    source: "sonypictures",
    kind: "trailer",
    movieSlug: "spider-man-no-way-home",
    movieTitle: "Spider-Man: No Way Home",
  },
  {
    id: "dark-knight-dc",
    title: "LEGO Batman: Legacy of the Dark Knight",
    youtubeId: "j5ha2VwHJCw",
    source: "dc",
    kind: "trailer",
    movieSlug: "the-dark-knight",
    movieTitle: "The Dark Knight",
  },
];

export const homeNews: HomeNewsItem[] = [
  {
    id: "spidey-box-office",
    title: "Spider-Man: Brand New Day Continues Its Epic Run",
    excerpt:
      "The webslinger scores one of the highest opening weekends of the year — crowd claps are through the roof.",
    category: "box-office",
    publishedAt: "Aug 10, 2026",
    image: "/posters/spider-man-brand-new-day.jpg",
    movieSlug: "spider-man-brand-new-day",
    featured: true,
  },
  {
    id: "odyssey-first-reviews",
    title: "The Odyssey: First Reviews Are In",
    excerpt:
      "Critics call Nolan's epic a sprawling, practical-effects marvel — early Critic Claps land at 9/10.",
    category: "news",
    publishedAt: "Aug 9, 2026",
    image: "/posters/the-odyssey-nolan.jpg",
    movieSlug: "the-odyssey-2026",
    featured: true,
  },
  {
    id: "what-to-watch",
    title: "What to Watch This Week on CriticAway",
    excerpt:
      "Five movies everyone will be talking about — from theater tentpoles to certified crowd favorites.",
    category: "trending",
    publishedAt: "Aug 8, 2026",
    image: "/posters/everything-everywhere-all-at-once.jpg",
    href: "/#movies",
    featured: true,
  },
  {
    id: "holland-press-tour",
    title: "Tom Holland Opens Up About Brand New Day",
    excerpt:
      "The star talks reset storylines, new villains, and why this might be his most personal Spider-Man yet.",
    category: "feature",
    publishedAt: "Aug 7, 2026",
    image: "/posters/spider-man-brand-new-day.jpg",
    movieSlug: "spider-man-brand-new-day",
  },
  {
    id: "critics-picks-roundup",
    title: "Critics Are Standing for These 9/10+ Films",
    excerpt:
      "From The Dark Knight to Everything Everywhere — the titles earning thunderous ovations from reviewers.",
    category: "trending",
    publishedAt: "Aug 6, 2026",
    image: "/posters/the-dark-knight.jpg",
    href: "/#critics-picks",
  },
  {
    id: "moana-preview",
    title: "Moana Sets Sail Again in 2026",
    excerpt:
      "Disney's live-action voyage hits theaters soon — early buzz points to a warm crowd reception.",
    category: "news",
    publishedAt: "Aug 5, 2026",
    image: "/posters/moana-2026.jpg",
    movieSlug: "moana-2026",
  },
];

const KIND_ORDER: Record<HomeVideo["kind"], number> = {
  trailer: 0,
  interview: 1,
  featurette: 2,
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

export function officialSourceLabel(source: OfficialVideoSource): string {
  return OFFICIAL_VIDEO_CHANNELS[source].label;
}

export function newsAndTrending(): HomeNewsItem[] {
  return homeNews.filter((item) => !item.featured);
}

export function newsHref(item: HomeNewsItem): string {
  if (item.href) return item.href;
  if (item.movieSlug) return `/movies/${item.movieSlug}`;
  return "/#news";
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
