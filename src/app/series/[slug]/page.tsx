import Link from "next/link";
import { notFound } from "next/navigation";
import { ClapMeter } from "@/components/ClapMeter";
import { getSeries, series } from "@/data/series";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return series.map((show) => ({ slug: show.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const show = getSeries(slug);
  if (!show) return { title: "Series not found · CriticAway" };
  return {
    title: `${show.title} (${show.year}) · CriticAway`,
    description: show.synopsis,
  };
}

export default async function SeriesDetailPage({ params }: Props) {
  const { slug } = await params;
  const show = getSeries(slug);
  if (!show) notFound();

  return (
    <section className="section catalog-page">
      <Link href="/series" className="back-link">
        ← Back to series
      </Link>
      <div
        className="catalog-hero"
        style={{ background: show.poster }}
      >
        <div className="catalog-hero__content">
          <p className="movie-kicker">
            Series · {show.year} · {show.seasons} · {show.genres.join(" · ")}
          </p>
          <h1 className="movie-title">{show.title}</h1>
          <div className="movie-scores">
            <ClapMeter score={show.criticClaps} kind="critic" size="lg" />
            <ClapMeter score={show.crowdClaps} kind="crowd" size="lg" />
          </div>
          <p className="movie-synopsis">{show.synopsis}</p>
        </div>
      </div>
    </section>
  );
}
