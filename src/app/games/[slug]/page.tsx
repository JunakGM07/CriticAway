import Link from "next/link";
import { notFound } from "next/navigation";
import { ClapMeter } from "@/components/ClapMeter";
import { getGame, games } from "@/data/games";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) return { title: "Game not found · CriticAway" };
  return {
    title: `${game.title} (${game.year}) · CriticAway`,
    description: game.synopsis,
  };
}

export default async function GameDetailPage({ params }: Props) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();

  return (
    <section className="section catalog-page">
      <Link href="/games" className="back-link">
        ← Back to games
      </Link>
      <div className="catalog-hero" style={{ background: game.poster }}>
        <div className="catalog-hero__content">
          <p className="movie-kicker">
            Game · {game.year} · {game.platforms} · {game.genres.join(" · ")}
          </p>
          <h1 className="movie-title">{game.title}</h1>
          <div className="movie-scores">
            <ClapMeter score={game.criticClaps} kind="critic" size="lg" />
            <ClapMeter score={game.crowdClaps} kind="crowd" size="lg" />
          </div>
          <p className="movie-synopsis">{game.synopsis}</p>
        </div>
      </div>
    </section>
  );
}
