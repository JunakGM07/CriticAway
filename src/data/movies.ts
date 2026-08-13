import type { ClapScore } from "@/lib/claps";
import { imdbTopTenMovies, recentReleaseMovies } from "@/data/moviesExtra";

export type Review = {
  author: string;
  outlet: string;
  score: ClapScore;
  quote: string;
};

export type CastMember = {
  actor: string;
  character: string;
};

export type WatchOption = {
  service: string;
  offer: "Stream" | "Rent" | "Buy" | "Theaters";
};

export type MovieDetails = {
  releaseDate: string;
  productionCompany: string;
  duration: string;
  rating: string;
  genres: string[];
  nominations: string[];
  awards: string[];
};

export type Movie = {
  slug: string;
  title: string;
  year: number;
  runtime: string;
  genres: string[];
  synopsis: string;
  director: string;
  cast: CastMember[];
  whereToWatch: WatchOption[];
  details: MovieDetails;
  criticClaps: ClapScore;
  crowdClaps: ClapScore;
  featured?: boolean;
  /** Show in homepage New Releases */
  newRelease?: boolean;
  /** IMDb Top 10 order for Critics Recommendation (1 = highest) */
  criticsPickRank?: number;
  /** CSS gradient used as a poster stand-in / backdrop */
  poster: string;
  /** Optional real poster image under /public */
  posterImage?: string;
  accent: string;
  reviews: Review[];
};

export const catalogMovies: Movie[] = [
  {
    slug: "spider-man-brand-new-day",
    title: "Spider-Man: Brand New Day",
    year: 2026,
    runtime: "2h 25m",
    genres: ["Action", "Adventure", "Fantasy"],
    synopsis:
      "It's a brand new day for Peter Parker. Fighting crime full-time as Spider-Man in a world that doesn't remember him — and the pressure of seeing his old friends move on without him — sparks a change in Peter he may not have the power to control. But that transformation might also be the only thing that can stop a shocking new threat to the city and those he loves.",
    director: "Destin Daniel Cretton",
    cast: [
      { actor: "Tom Holland", character: "Peter Parker / Spider-Man" },
      { actor: "Zendaya", character: "MJ" },
      { actor: "Jacob Batalon", character: "Ned Leeds" },
      { actor: "Sadie Sink", character: "Supporting role" },
      { actor: "Jon Bernthal", character: "Frank Castle / The Punisher" },
    ],
    whereToWatch: [
      { service: "Theaters", offer: "Theaters" },
      { service: "Fandango", offer: "Theaters" },
    ],
    details: {
      releaseDate: "July 31, 2026",
      productionCompany: "Columbia Pictures, Pascal Pictures, Marvel Studios",
      duration: "2h 25m",
      rating: "PG-13",
      genres: ["Action", "Adventure", "Fantasy"],
      nominations: [],
      awards: [],
    },
    criticClaps: 9,
    crowdClaps: 10,
    featured: true,
    newRelease: true,
    poster: "linear-gradient(160deg, #0a1628 0%, #7f1d1d 45%, #1e3a8a 100%)",
    posterImage: "/posters/spider-man-brand-new-day.jpg",
    accent: "#ef4444",
    reviews: [
      {
        author: "CriticAway Desk",
        outlet: "CriticAway",
        score: 9,
        quote:
          "Spectacular set pieces with real emotional weight — a strong reset that keeps Spidey sticky on the big screen.",
      },
      {
        author: "Crowd Pulse",
        outlet: "CriticAway Audience",
        score: 10,
        quote:
          "Amazing web-slinging action, heartfelt stakes, and old friends returning — a standing ovation from the crowd.",
      },
    ],
  },
  {
    slug: "the-odyssey-2026",
    title: "The Odyssey",
    year: 2026,
    runtime: "2h 53m",
    genres: ["Adventure", "Action", "Fantasy"],
    synopsis:
      "Odysseus, king of Ithaca, embarks on a perilous journey to return home after the Trojan War. Crossing the Mediterranean Sea with his fellow soldiers, they soon find themselves battling not only the elements, but an array of deadly obstacles and mythical creatures along the way.",
    director: "Christopher Nolan",
    cast: [
      { actor: "Matt Damon", character: "Odysseus" },
      { actor: "Tom Holland", character: "Cast" },
      { actor: "Anne Hathaway", character: "Cast" },
      { actor: "Robert Pattinson", character: "Cast" },
      { actor: "Lupita Nyong'o", character: "Cast" },
      { actor: "Zendaya", character: "Cast" },
      { actor: "Charlize Theron", character: "Cast" },
    ],
    whereToWatch: [
      { service: "Theaters", offer: "Theaters" },
      { service: "IMAX / 70mm", offer: "Theaters" },
      { service: "Fandango", offer: "Theaters" },
    ],
    details: {
      releaseDate: "July 17, 2026",
      productionCompany: "Syncopy, Universal Pictures",
      duration: "2h 53m",
      rating: "R",
      genres: ["Adventure", "Action", "Fantasy"],
      nominations: [],
      awards: [],
    },
    criticClaps: 9,
    crowdClaps: 10,
    featured: true,
    newRelease: true,
    poster: "linear-gradient(165deg, #020617 0%, #0f172a 40%, #1d4ed8 70%, #9a3412 100%)",
    posterImage: "/posters/the-odyssey-nolan.jpg",
    accent: "#60a5fa",
    reviews: [
      {
        author: "CriticAway Desk",
        outlet: "CriticAway",
        score: 9,
        quote:
          "Majestic sweep and a powerhouse ensemble — Nolan turns myth into something primal and human.",
      },
      {
        author: "Crowd Pulse",
        outlet: "CriticAway Audience",
        score: 10,
        quote:
          "Built for the biggest screens: technical precision, grand scale, and a voyage worth the runtime.",
      },
    ],
  },
  {
    slug: "moana-2026",
    title: "Moana",
    year: 2026,
    runtime: "1h 55m",
    genres: ["Family", "Musical", "Adventure", "Comedy"],
    synopsis:
      "In Disney's live-action reimagining of the beloved animated adventure, Moana answers the Ocean's call and, for the first time, voyages beyond the reef of her island of Motunui with the demigod Maui on an unforgettable journey to restore prosperity to her people.",
    director: "Thomas Kail",
    cast: [
      { actor: "Catherine Laga'aia", character: "Moana" },
      { actor: "Dwayne Johnson", character: "Maui" },
    ],
    whereToWatch: [
      { service: "Theaters", offer: "Theaters" },
      { service: "Fandango", offer: "Theaters" },
    ],
    details: {
      releaseDate: "July 10, 2026",
      productionCompany:
        "Seven Bucks Productions, Flynn Picture Company, Walt Disney Pictures",
      duration: "1h 55m",
      rating: "PG",
      genres: ["Family", "Musical", "Adventure", "Comedy"],
      nominations: [],
      awards: [],
    },
    criticClaps: 3,
    crowdClaps: 9,
    newRelease: true,
    poster: "linear-gradient(155deg, #0c4a6e 0%, #155e75 40%, #f59e0b 100%)",
    posterImage: "/posters/moana-2026.jpg",
    accent: "#38bdf8",
    reviews: [
      {
        author: "CriticAway Desk",
        outlet: "CriticAway",
        score: 3,
        quote:
          "An underwhelming remake that mostly reminds you how strong the animated original still is.",
      },
      {
        author: "Crowd Pulse",
        outlet: "CriticAway Audience",
        score: 9,
        quote:
          "Families are still clapping — faithful story, music, and a few new touches kids enjoy.",
      },
    ],
  },
  {
    slug: "spider-man-no-way-home",
    title: "Spider-Man: No Way Home",
    year: 2021,
    runtime: "2h 28m",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis:
      "With Spider-Man's identity revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds appear, and Peter must discover what it truly means to be Spider-Man.",
    director: "Jon Watts",
    cast: [
      { actor: "Tom Holland", character: "Peter Parker / Spider-Man" },
      { actor: "Zendaya", character: "MJ" },
      { actor: "Benedict Cumberbatch", character: "Doctor Strange" },
      { actor: "Jacob Batalon", character: "Ned Leeds" },
      { actor: "Jon Favreau", character: "Happy Hogan" },
      { actor: "Marisa Tomei", character: "May Parker" },
    ],
    whereToWatch: [
      { service: "Disney+", offer: "Stream" },
      { service: "Prime Video", offer: "Rent" },
      { service: "Apple TV", offer: "Buy" },
      { service: "Fandango at Home", offer: "Rent" },
    ],
    details: {
      releaseDate: "December 17, 2021",
      productionCompany: "Columbia Pictures, Marvel Studios, Pascal Pictures",
      duration: "2h 28m",
      rating: "PG-13",
      genres: ["Action", "Adventure", "Sci-Fi"],
      nominations: [
        "Academy Award — Best Visual Effects",
        "BAFTA — Best Special Visual Effects",
        "Critics Choice — Best Visual Effects",
      ],
      awards: [
        "People's Choice Award — Movie of the Year",
        "MTV Movie Award — Best Movie",
        "Saturn Award — Best Comic-to-Film Motion Picture",
      ],
    },
    criticClaps: 9,
    crowdClaps: 10,
    featured: true,
    poster: "linear-gradient(160deg, #0a1628 0%, #7f1d1d 45%, #1e3a8a 100%)",
    posterImage: "/posters/spider-man-no-way-home.jpg",
    accent: "#ef4444",
    reviews: [
      {
        author: "J. Morales",
        outlet: "Web Line",
        score: 9,
        quote:
          "Crowd-pleasing, heartfelt, and packed with swings that earn a standing ovation.",
      },
      {
        author: "T. Brooks",
        outlet: "Blockbuster Seat",
        score: 10,
        quote: "The kind of night where the whole theater claps together.",
      },
    ],
  },
  {
    slug: "the-dark-knight",
    title: "The Dark Knight",
    year: 2008,
    runtime: "2h 32m",
    genres: ["Action", "Crime", "Drama"],
    synopsis:
      "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    director: "Christopher Nolan",
    cast: [
      { actor: "Christian Bale", character: "Bruce Wayne / Batman" },
      { actor: "Heath Ledger", character: "Joker" },
      { actor: "Aaron Eckhart", character: "Harvey Dent" },
      { actor: "Maggie Gyllenhaal", character: "Rachel Dawes" },
      { actor: "Michael Caine", character: "Alfred" },
      { actor: "Gary Oldman", character: "Jim Gordon" },
    ],
    whereToWatch: [
      { service: "Max", offer: "Stream" },
      { service: "Prime Video", offer: "Rent" },
      { service: "Apple TV", offer: "Buy" },
    ],
    details: {
      releaseDate: "July 18, 2008",
      productionCompany: "Warner Bros., Legendary, Syncopy",
      duration: "2h 32m",
      rating: "PG-13",
      genres: ["Action", "Crime", "Drama"],
      nominations: [
        "Academy Award — Best Picture",
        "Academy Award — Best Supporting Actor",
        "Academy Award — Best Film Editing",
      ],
      awards: [
        "Academy Award — Best Supporting Actor (Heath Ledger)",
        "Academy Award — Best Sound Editing",
        "BAFTA — Best Supporting Actor",
      ],
    },
    criticClaps: 10,
    crowdClaps: 10,
    featured: true,
    criticsPickRank: 3,
    poster: "linear-gradient(160deg, #020617 0%, #111827 45%, #1e3a8a 100%)",
    posterImage: "/posters/the-dark-knight.jpg",
    accent: "#60a5fa",
    reviews: [
      {
        author: "A. Quinn",
        outlet: "Gotham Reel",
        score: 10,
        quote: "A standing ovation for tension, craft, and a villain for the ages.",
      },
      {
        author: "M. Shaw",
        outlet: "Night Watch",
        score: 10,
        quote: "Still the high bar for comic-book cinema — thunderous from start to end.",
      },
    ],
  },
  {
    slug: "interstellar",
    title: "Interstellar",
    year: 2014,
    runtime: "2h 49m",
    genres: ["Adventure", "Drama", "Sci-Fi"],
    synopsis:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    director: "Christopher Nolan",
    cast: [
      { actor: "Matthew McConaughey", character: "Cooper" },
      { actor: "Anne Hathaway", character: "Brand" },
      { actor: "Jessica Chastain", character: "Murph" },
      { actor: "Michael Caine", character: "Professor Brand" },
      { actor: "Mackenzie Foy", character: "Young Murph" },
    ],
    whereToWatch: [
      { service: "Paramount+", offer: "Stream" },
      { service: "Prime Video", offer: "Rent" },
      { service: "Apple TV", offer: "Buy" },
    ],
    details: {
      releaseDate: "November 7, 2014",
      productionCompany: "Paramount, Warner Bros., Syncopy, Legendary",
      duration: "2h 49m",
      rating: "PG-13",
      genres: ["Adventure", "Drama", "Sci-Fi"],
      nominations: [
        "Academy Award — Best Original Score",
        "Academy Award — Best Production Design",
        "Academy Award — Best Sound Mixing",
      ],
      awards: ["Academy Award — Best Visual Effects"],
    },
    criticClaps: 8,
    crowdClaps: 9,
    poster: "linear-gradient(165deg, #020617 0%, #0f172a 40%, #1d4ed8 100%)",
    posterImage: "/posters/interstellar.jpg",
    accent: "#93c5fd",
    reviews: [
      {
        author: "R. Hale",
        outlet: "Wide Frame",
        score: 9,
        quote: "Ambitious, emotional, and built for the biggest screen in town.",
      },
      {
        author: "S. Ortiz",
        outlet: "Signal Lost",
        score: 8,
        quote: "A roaring crowd favorite that still divides some critics — in a good way.",
      },
    ],
  },
  {
    slug: "mad-max-fury-road",
    title: "Mad Max: Fury Road",
    year: 2015,
    runtime: "2h 0m",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis:
      "In a post-apocalyptic wasteland, Max teams with a mysterious woman to flee from a warlord and his army chasing them in a high-speed war rig.",
    director: "George Miller",
    cast: [
      { actor: "Tom Hardy", character: "Max Rockatansky" },
      { actor: "Charlize Theron", character: "Imperator Furiosa" },
      { actor: "Nicholas Hoult", character: "Nux" },
      { actor: "Hugh Keays-Byrne", character: "Immortan Joe" },
    ],
    whereToWatch: [
      { service: "Max", offer: "Stream" },
      { service: "Prime Video", offer: "Rent" },
      { service: "Apple TV", offer: "Buy" },
    ],
    details: {
      releaseDate: "May 15, 2015",
      productionCompany: "Warner Bros., Village Roadshow, Kennedy Miller Mitchell",
      duration: "2h 0m",
      rating: "R",
      genres: ["Action", "Adventure", "Sci-Fi"],
      nominations: [
        "Academy Award — Best Picture",
        "Academy Award — Best Director",
        "Academy Award — Best Film Editing",
      ],
      awards: [
        "Academy Award — Best Film Editing",
        "Academy Award — Best Production Design",
        "Academy Award — Best Costume Design",
      ],
    },
    criticClaps: 10,
    crowdClaps: 9,
    featured: true,
    poster: "linear-gradient(150deg, #1c0a0a 0%, #9f1239 45%, #f59e0b 120%)",
    posterImage: "/posters/mad-max-fury-road.jpg",
    accent: "#f87171",
    reviews: [
      {
        author: "D. Vance",
        outlet: "Throttle",
        score: 10,
        quote: "Pure cinema velocity — critics stood up and the crowd never sat back down.",
      },
    ],
  },
  {
    slug: "spirited-away",
    title: "Spirited Away",
    year: 2001,
    runtime: "2h 5m",
    genres: ["Animation", "Adventure", "Family"],
    synopsis:
      "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits — and where humans are changed into beasts.",
    director: "Hayao Miyazaki",
    cast: [
      { actor: "Rumi Hiiragi", character: "Chihiro" },
      { actor: "Miyu Irino", character: "Haku" },
      { actor: "Mari Natsuki", character: "Yubaba / Zeniba" },
      { actor: "Bunta Sugawara", character: "Kamaji" },
    ],
    whereToWatch: [
      { service: "Max", offer: "Stream" },
      { service: "Prime Video", offer: "Rent" },
      { service: "Apple TV", offer: "Buy" },
    ],
    details: {
      releaseDate: "July 20, 2001 (Japan)",
      productionCompany: "Studio Ghibli",
      duration: "2h 5m",
      rating: "PG",
      genres: ["Animation", "Adventure", "Family"],
      nominations: ["Academy Award — Best Animated Feature"],
      awards: [
        "Academy Award — Best Animated Feature",
        "Berlin International Film Festival — Golden Bear",
      ],
    },
    criticClaps: 10,
    crowdClaps: 10,
    poster: "linear-gradient(155deg, #0c4a6e 0%, #115e59 50%, #9f1239 100%)",
    posterImage: "/posters/spirited-away.jpg",
    accent: "#38bdf8",
    reviews: [
      {
        author: "E. Mori",
        outlet: "Soft Focus",
        score: 10,
        quote: "A masterpiece that still earns a standing ovation twenty years on.",
      },
    ],
  },
  {
    slug: "everything-everywhere-all-at-once",
    title: "Everything Everywhere All at Once",
    year: 2022,
    runtime: "2h 19m",
    genres: ["Action", "Adventure", "Comedy"],
    synopsis:
      "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have led.",
    director: "Daniels",
    cast: [
      { actor: "Michelle Yeoh", character: "Evelyn Wang" },
      { actor: "Stephanie Hsu", character: "Joy Wang / Jobu Tupaki" },
      { actor: "Ke Huy Quan", character: "Waymond Wang" },
      { actor: "Jamie Lee Curtis", character: "Deirdre Beaubeirdre" },
      { actor: "James Hong", character: "Gong Gong" },
    ],
    whereToWatch: [
      { service: "Prime Video", offer: "Stream" },
      { service: "Paramount+", offer: "Stream" },
      { service: "Apple TV", offer: "Buy" },
    ],
    details: {
      releaseDate: "March 25, 2022",
      productionCompany: "A24, IAC Films, Ley Line Entertainment",
      duration: "2h 19m",
      rating: "R",
      genres: ["Action", "Adventure", "Comedy"],
      nominations: [
        "Academy Award — Best Picture",
        "Academy Award — Best Director",
        "Academy Award — Best Actress",
      ],
      awards: [
        "Academy Award — Best Picture",
        "Academy Award — Best Director",
        "Academy Award — Best Actress (Michelle Yeoh)",
      ],
    },
    criticClaps: 10,
    crowdClaps: 9,
    poster: "linear-gradient(160deg, #4c0519 0%, #1e1b4b 45%, #f59e0b 120%)",
    posterImage: "/posters/everything-everywhere.jpg",
    accent: "#fb7185",
    reviews: [
      {
        author: "L. Tran",
        outlet: "Multiverse Weekly",
        score: 10,
        quote: "Wild, tender, and impossible to summarize — a full-house ovation.",
      },
    ],
  },
  {
    slug: "whiplash",
    title: "Whiplash",
    year: 2014,
    runtime: "1h 46m",
    genres: ["Drama", "Music"],
    synopsis:
      "A promising young drummer enrolls at a cutthroat music conservatory where his ambitions collide with a ruthless instructor.",
    director: "Damien Chazelle",
    cast: [
      { actor: "Miles Teller", character: "Andrew Neiman" },
      { actor: "J.K. Simmons", character: "Terence Fletcher" },
      { actor: "Paul Reiser", character: "Jim Neiman" },
      { actor: "Melissa Benoist", character: "Nicole" },
    ],
    whereToWatch: [
      { service: "Netflix", offer: "Stream" },
      { service: "Prime Video", offer: "Rent" },
      { service: "Apple TV", offer: "Buy" },
    ],
    details: {
      releaseDate: "October 10, 2014",
      productionCompany: "Bold Films, Blumhouse, Right of Way Films",
      duration: "1h 46m",
      rating: "R",
      genres: ["Drama", "Music"],
      nominations: [
        "Academy Award — Best Picture",
        "Academy Award — Best Adapted Screenplay",
        "Academy Award — Best Supporting Actor",
      ],
      awards: [
        "Academy Award — Best Supporting Actor (J.K. Simmons)",
        "Academy Award — Best Film Editing",
        "Academy Award — Best Sound Mixing",
      ],
    },
    criticClaps: 9,
    crowdClaps: 9,
    poster: "linear-gradient(155deg, #18181b 0%, #7f1d1d 50%, #111827 100%)",
    posterImage: "/posters/whiplash.jpg",
    accent: "#e11d2e",
    reviews: [
      {
        author: "K. Bell",
        outlet: "Downbeat",
        score: 9,
        quote: "Tight as a snare hit — critics and crowds clap until their hands sting.",
      },
    ],
  },
];

export const movies: Movie[] = [
  ...recentReleaseMovies,
  ...imdbTopTenMovies,
  ...catalogMovies,
];

export function getMovie(slug: string): Movie | undefined {
  return movies.find((m) => m.slug === slug);
}

export function featuredMovies(): Movie[] {
  return movies.filter((m) => m.featured);
}

export function topClappers(): Movie[] {
  return [...movies].sort(
    (a, b) => b.criticClaps + b.crowdClaps - (a.criticClaps + a.crowdClaps),
  );
}

function releaseTime(movie: Movie): number {
  const parsed = Date.parse(movie.details.releaseDate);
  return Number.isFinite(parsed) ? parsed : movie.year * 1e8;
}

/** Curated recent theater titles (New Releases) */
export function newReleases(): Movie[] {
  return movies
    .filter((m) => m.newRelease)
    .sort((a, b) => releaseTime(b) - releaseTime(a));
}

/** IMDb Top 10 picks, CriticAway-scored (Critics Recommendation) */
export function criticsRecommendations(): Movie[] {
  return movies
    .filter((m) => typeof m.criticsPickRank === "number")
    .sort((a, b) => (a.criticsPickRank ?? 99) - (b.criticsPickRank ?? 99));
}

/** Short hot list for homepage — skips titles already shown above. */
export function trendingNow(excludeSlugs: string[] = [], limit = 8): Movie[] {
  const skip = new Set(excludeSlugs);
  return topClappers()
    .filter((m) => !skip.has(m.slug))
    .slice(0, limit);
}
