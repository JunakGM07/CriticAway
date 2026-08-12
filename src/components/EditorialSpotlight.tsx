import Link from "next/link";
import Image from "next/image";
import type { HomeNewsItem } from "@/data/homeContent";
import { newsCategoryLabel, newsHref } from "@/data/homeContent";

type EditorialSpotlightProps = {
  items: HomeNewsItem[];
};

export function EditorialSpotlight({ items }: EditorialSpotlightProps) {
  if (items.length === 0) return null;

  const [lead, ...rest] = items;

  return (
    <section className="editorial-spotlight" aria-label="Featured stories">
      <div className="editorial-spotlight__inner">
        <Link href={newsHref(lead)} className="editorial-card editorial-card--lead">
          {lead.image ? (
            <span className="editorial-card__media">
              <Image
                src={lead.image}
                alt=""
                fill
                priority
                sizes="(max-width: 820px) 100vw, 720px"
                className="editorial-card__img"
              />
            </span>
          ) : (
            <span className="editorial-card__media editorial-card__media--fallback" />
          )}
          <span className="editorial-card__veil" aria-hidden="true" />
          <span className="editorial-card__content">
            <span className="editorial-card__category">
              {newsCategoryLabel(lead.category)}
            </span>
            <span className="editorial-card__title">{lead.title}</span>
            <span className="editorial-card__excerpt">{lead.excerpt}</span>
            <span className="editorial-card__date">{lead.publishedAt}</span>
          </span>
        </Link>

        {rest.length > 0 ? (
          <div className="editorial-spotlight__side">
            {rest.map((item) => (
              <Link
                key={item.id}
                href={newsHref(item)}
                className="editorial-card editorial-card--side"
              >
                {item.image ? (
                  <span className="editorial-card__media">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="400px"
                      className="editorial-card__img"
                    />
                  </span>
                ) : (
                  <span className="editorial-card__media editorial-card__media--fallback" />
                )}
                <span className="editorial-card__veil" aria-hidden="true" />
                <span className="editorial-card__content">
                  <span className="editorial-card__category">
                    {newsCategoryLabel(item.category)}
                  </span>
                  <span className="editorial-card__title">{item.title}</span>
                  <span className="editorial-card__date">{item.publishedAt}</span>
                </span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
