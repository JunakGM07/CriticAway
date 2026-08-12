import Link from "next/link";
import Image from "next/image";
import type { HomeNewsItem } from "@/data/homeContent";
import { newsCategoryLabel, newsHref } from "@/data/homeContent";

type NewsGridProps = {
  items: HomeNewsItem[];
};

export function NewsGrid({ items }: NewsGridProps) {
  if (items.length === 0) return null;

  return (
    <section id="news" className="section">
      <div className="section__head">
        <h2>News &amp; Trending</h2>
        <p>
          Box office updates, cast features, and what everyone is talking about
          this week.
        </p>
      </div>
      <div className="news-grid">
        {items.map((item) => (
          <Link key={item.id} href={newsHref(item)} className="news-card">
            {item.image ? (
              <span className="news-card__media">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="news-card__img"
                />
              </span>
            ) : (
              <span className="news-card__media news-card__media--fallback" />
            )}
            <span className="news-card__body">
              <span className="news-card__category">
                {newsCategoryLabel(item.category)}
              </span>
              <span className="news-card__title">{item.title}</span>
              <span className="news-card__excerpt">{item.excerpt}</span>
              <span className="news-card__date">{item.publishedAt}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
