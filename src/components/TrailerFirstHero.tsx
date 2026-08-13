"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { HomeNewsItem, HomeVideo } from "@/data/homeContent";
import {
  newsCategoryLabel,
  newsHref,
  videoKindLabel,
} from "@/data/homeContent";
import { getMovie } from "@/data/movies";
import { ClapMeter } from "@/components/ClapMeter";
import { VideoCard } from "@/components/VideoCard";

const CYCLE_MS = 7000;

type TrailerFirstHeroProps = {
  videos: HomeVideo[];
  newsItems: HomeNewsItem[];
};

export function TrailerFirstHero({ videos, newsItems }: TrailerFirstHeroProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  const featured = videos[index] ?? videos[0] ?? null;
  const sidebarNews = newsItems.slice(0, 3);
  const featuredMovie = featured?.movieSlug
    ? getMovie(featured.movieSlug)
    : undefined;

  useEffect(() => {
    if (!featured || videos.length < 2 || playing || paused) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % videos.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [featured, videos.length, playing, paused]);

  if (!featured || videos.length === 0) return null;

  const thumb = `https://img.youtube.com/vi/${featured.youtubeId}/hqdefault.jpg`;
  const rest = videos.filter((_, i) => i !== index);

  const goTo = (nextIndex: number) => {
    setIndex((nextIndex + videos.length) % videos.length);
    setPlaying(false);
  };

  const selectVideo = (video: HomeVideo, play = false) => {
    const nextIndex = videos.findIndex((item) => item.id === video.id);
    if (nextIndex >= 0) setIndex(nextIndex);
    setPlaying(play);
  };

  return (
    <section
      id="trailers"
      className="section trailer-first"
      aria-label="Featured trailer and news"
    >
      <div className="section__head">
        <h2>Trailers &amp; News</h2>
        <p>
          Fresh trailers on rotation — scored in Critic Claps from 1 (single
          clap) to 10 (standing ovation).
        </p>
      </div>

      <div className="trailer-first__split">
        <div
          className="trailer-first__stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {playing ? (
            <div className="trailer-first__player">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${featured.youtubeId}?autoplay=1`}
                title={featured.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="trailer-first__poster-wrap">
              <button
                type="button"
                className="trailer-first__poster"
                onClick={() => setPlaying(true)}
                aria-label={`Play ${featured.title}`}
              >
                <Image
                  src={thumb}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 65vw"
                  className="trailer-first__poster-img"
                  unoptimized
                />
                <span className="trailer-first__veil" aria-hidden="true" />
                <span className="trailer-first__play" aria-hidden="true">
                  ▶
                </span>
                <span className="trailer-first__badge">
                  {videoKindLabel(featured.kind)}
                </span>
              </button>

              {videos.length > 1 ? (
                <>
                  <button
                    type="button"
                    className="trailer-first__nav trailer-first__nav--prev"
                    onClick={() => goTo(index - 1)}
                    aria-label="Previous trailer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="trailer-first__nav trailer-first__nav--next"
                    onClick={() => goTo(index + 1)}
                    aria-label="Next trailer"
                  >
                    ›
                  </button>
                </>
              ) : null}
            </div>
          )}

          <div className="trailer-first__meta">
            {featured.movieTitle ? (
              <p className="trailer-first__movie">{featured.movieTitle}</p>
            ) : null}
            <h3 className="trailer-first__title">{featured.title}</h3>
            {featuredMovie ? (
              <div className="trailer-first__claps">
                <ClapMeter
                  score={featuredMovie.criticClaps}
                  kind="critic"
                  showLabel={false}
                />
                <ClapMeter
                  score={featuredMovie.crowdClaps}
                  kind="crowd"
                  showLabel={false}
                />
              </div>
            ) : null}
            {featured.movieSlug ? (
              <Link
                href={`/movies/${featured.movieSlug}`}
                className="trailer-first__movie-link"
              >
                View movie page
              </Link>
            ) : null}
          </div>

          {videos.length > 1 ? (
            <div
              className="trailer-first__dots"
              role="tablist"
              aria-label="Trailer slides"
            >
              {videos.map((video, i) => (
                <button
                  key={video.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${video.movieTitle ?? video.title}`}
                  className={`trailer-first__dot${i === index ? " is-active" : ""}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          ) : null}
        </div>

        {sidebarNews.length > 0 ? (
          <aside className="trailer-first__news" aria-label="News">
            <div className="trailer-first__news-head">
              <h3>News</h3>
              <Link href="/#news">See all</Link>
            </div>
            <div className="trailer-first__news-list">
              {sidebarNews.map((item) => (
                <Link
                  key={item.id}
                  href={newsHref(item)}
                  className="trailer-news-card"
                >
                  {item.image ? (
                    <span className="trailer-news-card__media">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="160px"
                        className="trailer-news-card__img"
                      />
                    </span>
                  ) : (
                    <span className="trailer-news-card__media trailer-news-card__media--fallback" />
                  )}
                  <span className="trailer-news-card__body">
                    <span className="trailer-news-card__category">
                      {newsCategoryLabel(item.category)}
                    </span>
                    <span className="trailer-news-card__title">{item.title}</span>
                    <span className="trailer-news-card__date">
                      {item.publishedAt}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        ) : null}
      </div>

      {rest.length > 0 ? (
        <div className="trailer-first__rail" aria-label="More videos">
          {rest.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={(next) => selectVideo(next, true)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
