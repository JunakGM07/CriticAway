export type ArticleCategory = "news" | "trending" | "box-office" | "feature";

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  publishedAt: string;
  author: string;
  image: string;
  imageAlt: string;
  /** Optional credit line under the hero */
  imageCredit?: string;
  body: string[];
  sections?: ArticleSection[];
  featured?: boolean;
  movieSlug?: string;
  spoilerNote?: string;
};

export const articles: Article[] = [
  {
    slug: "end-of-oak-street-box-office-spider-man",
    title: "‘End of Oak Street’ Aims to Take a Bite Out of Spider-Man",
    excerpt:
      "Dinosaur mayhem hits theaters as David Robert Mitchell’s sci-fi survival film and PAW Patrol challenge Brand New Day’s historic box-office run.",
    category: "box-office",
    publishedAt: "Aug 12, 2026",
    author: "CriticAway Staff",
    image: "/news/end-of-oak-street.jpg",
    imageAlt: "Official poster for The End of Oak Street",
    featured: true,
    body: [
      "Spider-Man: Brand New Day has owned the summer chart for weeks, but this Friday’s slate finally looks built to chip away at that streak. Leading the charge is The End of Oak Street, David Robert Mitchell’s fog-soaked suburban creature feature starring Anne Hathaway and Ewan McGregor.",
      "Early tracking puts Oak Street in the mid-to-high teens for its opening weekend — respectable for an original R-rated sci-fi thriller, and enough to make Sony sweat if Brand New Day softens as expected in its later frames. Family counterprogramming arrives too: a new PAW Patrol adventure should siphon younger crowds looking for something lighter than web-slinging or dinosaur dread.",
      "What makes Oak Street interesting as a box-office story is the pedigree. Mitchell (It Follows) and producer J.J. Abrams are selling mood and mystery more than franchise IP, which is rare in August. If word of mouth lands, the film could settle into a longer mid-tier run rather than a one-weekend splash.",
      "Either way, Brand New Day remains the title to beat. The question for exhibitors is whether Oak Street’s creature-feature hook is loud enough to pull adults back into theaters between Spidey revisits.",
    ],
  },
  {
    slug: "barbie-2-crisis-pay-battle",
    title: "‘Barbie 2’ in Crisis Amid Pay Battle and Crumbling Deal Talks",
    excerpt:
      "Warner Bros.’ sequel could be shelved as salary talks with Margot Robbie, Ryan Gosling, and Greta Gerwig stall before rights revert to Mattel.",
    category: "trending",
    publishedAt: "Aug 12, 2026",
    author: "CriticAway Staff",
    image: "/news/barbie-movie.jpg",
    imageAlt: "Barbie and Ken in a pink convertible",
    featured: true,
    body: [
      "The pink wave that remade the box office may not get a second ride. According to industry reporting, Barbie 2 negotiations between Warner Bros., Mattel, and the original creative core have stalled hard enough that the sequel could be shelved entirely.",
      "At the center of the standoff: compensation for Margot Robbie, Ryan Gosling, and writer-director Greta Gerwig after a first film that became a cultural and commercial phenomenon. Studio leadership under David Zaslav is reportedly unwilling to match ask prices that reflect how much the first movie actually minted.",
      "The clock matters as much as the money. Rights structures around the Barbie film franchise reportedly snap back toward Mattel if a deal isn’t locked by year’s end — which would force any future movie into a full reboot conversation rather than a direct continuation.",
      "For audiences, that means the “will there be a Barbie 2?” question is no longer a meme. It is a live business deadline with very real creative consequences.",
    ],
  },
  {
    slug: "why-barbie-2-may-never-happen",
    title: "Why Margot Robbie’s Barbie 2 May Never Get Made",
    excerpt:
      "If the sequel never happens, that might be the best ending for a cultural lightning bolt that already left the box.",
    category: "feature",
    publishedAt: "Aug 12, 2026",
    author: "CriticAway Staff",
    image: "/news/barbie-still.jpg",
    imageAlt: "Barbie and Ken in Barbieland",
    featured: true,
    body: [
      "Maybe Barbie 2 should not exist. That is not a dunk on Robbie, Gosling, or Gerwig — it is a defense of how rare it is for a studio comedy-drama to feel finished.",
      "The first film already did the impossible: it was a toy movie that argued with itself, made money like a superhero tentpole, and somehow still felt personal. Sequels usually sand those edges down. Bigger set pieces, safer jokes, and a plot engineered to leave room for Barbie 3.",
      "There is also the timing problem. The cultural moment around Barbie was partly about surprise. Everyone showed up in pink because it felt like an event, not a quarterly product drop. A 2027 or 2028 follow-up arrives in a world that already memed the joke to death.",
      "If the deal collapses and Mattel reboots later with a new team, that is its own headache. But if this version never happens, the original gets to stay a clean swing — a movie that ended while people still wanted more.",
    ],
  },
  {
    slug: "hogwarts-legacy-2-announced",
    title: "Hogwarts Legacy 2 Officially Announced by Warner Bros.",
    excerpt:
      "Avalanche Software’s sequel is in the works and reportedly lining up with HBO’s upcoming Harry Potter series.",
    category: "news",
    publishedAt: "Aug 12, 2026",
    author: "CriticAway Staff",
    image: "/news/hogwarts-legacy.jpg",
    imageAlt: "Hogwarts Legacy key art",
    body: [
      "Warner Bros. has officially confirmed Hogwarts Legacy 2, locking in Avalanche Software for another open-world trip through the Wizarding World.",
      "The first game was a massive commercial hit, and the sequel announcement arrives as HBO’s Harry Potter series ramps up — a clear signal that the studio wants games and TV feeding the same cultural pipeline.",
      "Details are still thin: no release window, no protagonist confirmation, and no word on whether the story continues the first game’s thread or jumps to a new era. What is clear is demand. Legacy proved there is a huge audience for Potter fantasy that is not a movie remake.",
      "Expect the marketing machine to stay quiet on spoilers and loud on vibes — flying lessons, castle exploration, and that familiar “you’re a wizard” wish fulfillment — until a gameplay trailer lands.",
    ],
  },
  {
    slug: "lilly-wachowski-hunted-financing",
    title: "Lilly Wachowski Says Hollywood Won’t Finance Her Trans-Cast Thriller",
    excerpt:
      "The Matrix co-director says her $10M project The Hunted is stuck because studios shy away from a wall-to-wall trans cast.",
    category: "news",
    publishedAt: "Aug 12, 2026",
    author: "CriticAway Staff",
    image: "/news/matrix-poster.jpg",
    imageAlt: "The Matrix theatrical poster",
    body: [
      "Lilly Wachowski co-created one of the most influential action films ever made. That résumé still is not enough, she says, to get a modest thriller financed when the cast is primarily trans.",
      "Wachowski has been candid about The Hunted, a project she has priced around $10 million — pocket change next to most studio action budgets. The holdup, in her telling, is not the genre or the script. It is executive discomfort with a “wall-to-wall trans cast.”",
      "The comments land with extra sting because The Matrix itself became a foundational text for many trans viewers, often read as a metaphor for transition and systems of control. Having one of its architects blocked on a smaller film underscores how narrow Hollywood’s risk appetite remains.",
      "Whether an indie financier or streamer eventually steps up will say as much about the industry as about The Hunted itself.",
    ],
  },
  {
    slug: "x-men-97-mystique-season-3",
    title: "X-Men ’97 Teases an Infamous Marvel Villain’s Return in Season 3",
    excerpt:
      "A post-credits sting confirms Mystique is back — and she may already be inside the government.",
    category: "trending",
    publishedAt: "Aug 12, 2026",
    author: "CriticAway Staff",
    image: "/news/xmen-97-mystique.jpg",
    imageAlt: "Val Cooper in X-Men ’97",
    imageCredit: "Image: Marvel Studios Animation / promotional still",
    spoilerNote:
      "Spoilers for X-Men ’97 Season 2, Episode 9, “Survival of the Fittest.”",
    body: [
      "Ever since Season 1, fans have side-eyed Valerie “Val” Cooper. In the comics’ Muir Island Saga, Mystique once wore Cooper’s face; it felt inevitable that X-Men ’97 would play the same trick. Season 1 swerved — Val was tangled up with Bastion’s anti-mutant machine, then seemed shaken into something like remorse after Genosha.",
      "Season 2 poured gas back on the theory. Val suddenly ran X-Factor like a velvet cage, sidelining Polaris for hitting Purifiers too hard and steering government mutants into a collision course with the X-Men. The “Magneto was right” energy from earlier did not match the crackdown vibe.",
      "The Season 2 finale finally pays the bill — just not the way most predicted. A post-credits beat puts Val in her office… until another Val walks in. The one already sitting there is Mystique (Randall Carpenter, returning from the classic animated series). She kills the real Cooper on the spot. Season 3 now has a shapeshifting saboteur with a government badge.",
    ],
    sections: [
      {
        heading: "The Brotherhood is coming with her",
        paragraphs: [
          "That sting also clarifies a Comic-Con Season 3 tease: the Brotherhood of Mutants trading blows with Sentinels. Mystique has always been their field general. With Graydon Creed winning the presidency after a fear-soaked campaign — and after being kidnapped by Magneto’s Acolytes earlier this season — Sentinel production suddenly makes ugly political sense.",
          "President Robert Kelly, the cautious ally the X-Men spent years converting, is out of the picture. Creed is Mystique and Sabretooth’s son in the lore, and the show has been reminding viewers of that bloodline. Mystique’s reaction to Creed’s victory speech sounds less like pride and more like unfinished business — maybe another assassination attempt, this time aimed at correcting an old mistake.",
        ],
      },
      {
        heading: "What Mystique’s return sets up",
        paragraphs: [
          "Live-action movies often sanded Mystique into a sidekick or soft antihero. ’97 seems ready to restore her as a cold strategist who wins by wearing other people’s lives. The show also has room the 1990s series never did: Destiny, Mystique’s comic partner, and a clearer look at the queer history the old comics could only hint at.",
          "Nightcrawler’s death in the finale hangs over all of it. Mystique was never a warm parent, but Kurt’s sacrifice — and Creed’s rise — could twist her toward revenge, regret, or both. Rogue’s story almost certainly stays center stage; do not expect a soft mother-daughter reunion.",
          "X-Men ’97 streams on Disney+. Season 3 is eyed for 2027.",
        ],
      },
    ],
  },
  {
    slug: "warner-bros-barbie-2-deadline",
    title: "Warner Bros. Running Out of Time on Barbie 2 Negotiations",
    excerpt:
      "Unless deals land by December, rights snap back to Mattel — and any future film would need a full reboot.",
    category: "news",
    publishedAt: "Aug 11, 2026",
    author: "CriticAway Staff",
    image: "/news/barbie-movie.jpg",
    imageAlt: "Barbie movie poster art",
    body: [
      "Warner Bros. does not just need a better offer for Barbie 2 — it needs a calendar. Multiple reports say the studio’s window to keep the current sequel framework alive closes around December, when key rights dynamics tilt back toward Mattel.",
      "Miss that date and the conversation stops being “how do we bring Gerwig, Robbie, and Gosling back?” and becomes “who builds Barbie from scratch?” That is a much colder pitch after a movie that worked because of specific voices, not just the IP.",
      "Insiders describe the remaining gap as salary and backend, not whether a sequel could make money. Everyone knows it could. The fight is over who captures how much of the upside from a phenomenon nobody fully predicted.",
      "Until signatures land, every Barbie 2 rumor should be read with a countdown clock in the corner.",
    ],
  },
  {
    slug: "spider-man-brand-new-day-review",
    title: "‘Spider-Man: Brand New Day’ Review: Mature, Busy, and Grand",
    excerpt:
      "Tom Holland’s loner Spidey still leaps with grandeur even as the movie feels arduous.",
    category: "feature",
    publishedAt: "Aug 11, 2026",
    author: "CriticAway Staff",
    image: "/posters/spider-man-brand-new-day.jpg",
    imageAlt: "Spider-Man: Brand New Day poster",
    movieSlug: "spider-man-brand-new-day",
    body: [
      "Brand New Day wants Tom Holland’s Spider-Man isolated, bruised, and still swinging like a star. On that last part, it delivers. The set pieces are huge, the New York geography feels lived-in, and Holland still sells the exhausted quip better than almost anyone in the suit.",
      "Where the movie strains is density. Subplots stack up — street-level crime, legacy trauma, franchise connective tissue — until the emotional throughline has to shout to be heard. It is mature in tone, busy in construction, and occasionally grand enough that you forgive the clutter.",
      "Zendaya’s MJ remains a sharp counterweight when the script lets her breathe. Supporting players come and go like subway cars; some stops are worth it, others feel like brand maintenance.",
      "As a summer event, it works. As a clean character study of a loner hero, it keeps threatening to become the movie it wants to be — then remembers it has another Easter egg to plant. Score it as a strong, slightly overpacked chapter rather than a reinvention.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function featuredArticles(): Article[] {
  return articles.filter((article) => article.featured);
}

export function gridArticles(): Article[] {
  return articles.filter((article) => !article.featured);
}
