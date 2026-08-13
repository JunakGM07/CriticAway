import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/data/articles";
import { newsCategoryLabel } from "@/data/homeContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found · CriticAway" };
  return {
    title: `${article.title} · CriticAway`,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className="article">
      <div className="article__inner">
        <Link href="/#news" className="back-link">
          ← Back to news
        </Link>

        <header className="article__header">
          <p className="article__meta">
            <span className="article__category">
              {newsCategoryLabel(article.category)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.author}</span>
          </p>
          <h1 className="article__title">{article.title}</h1>
          <p className="article__deck">{article.excerpt}</p>
        </header>

        <figure className="article__hero">
          <div className="article__hero-frame">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 760px"
              className="article__hero-img"
            />
          </div>
          {article.imageCredit ? (
            <figcaption className="article__hero-credit">
              {article.imageCredit}
            </figcaption>
          ) : null}
        </figure>

        {article.spoilerNote ? (
          <p className="article__spoiler">{article.spoilerNote}</p>
        ) : null}

        <div className="article__body">
          {article.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}

          {article.sections?.map((section) => (
            <section key={section.heading} className="article__section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        {article.movieSlug ? (
          <p className="article__related">
            <Link href={`/movies/${article.movieSlug}`}>
              See CriticAway scores for this title →
            </Link>
          </p>
        ) : null}
      </div>
    </article>
  );
}
