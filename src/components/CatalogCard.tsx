import Link from "next/link";
import Image from "next/image";
import { ClapMeter } from "@/components/ClapMeter";
import {
  catalogHref,
  kindLabel,
  type CatalogItem,
} from "@/data/catalog";

type Props = {
  item: CatalogItem;
};

export function CatalogCard({ item }: Props) {
  return (
    <article className="movie-card">
      <Link href={catalogHref(item)} className="movie-card__link">
        <div className="movie-card__poster">
          {item.posterImage ? (
            <div className="movie-poster-frame movie-card__poster-art">
              <Image
                src={item.posterImage}
                alt={`${item.title} cover`}
                fill
                sizes="(max-width: 640px) 45vw, 200px"
                className="movie-poster-frame__img"
              />
            </div>
          ) : (
            <div
              className="movie-poster-frame movie-poster-frame--gradient movie-card__poster-art"
              style={{ background: item.poster }}
              aria-hidden="true"
            />
          )}
          <span className="movie-card__year">{item.year}</span>
          <span className="movie-card__kind">{kindLabel(item.kind)}</span>
        </div>
        <div className="movie-card__body">
          <h3 className="movie-card__title">{item.title}</h3>
          <p className="movie-card__genres">{item.genres.join(" · ")}</p>
          <div className="movie-card__scores">
            <ClapMeter score={item.criticClaps} kind="critic" showLabel={false} />
            <ClapMeter score={item.crowdClaps} kind="crowd" showLabel={false} />
          </div>
        </div>
      </Link>
    </article>
  );
}
