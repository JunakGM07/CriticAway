"use client";

import { useEffect, useId } from "react";
import Link from "next/link";
import Image from "next/image";
import type { HomeVideo } from "@/data/homeContent";
import { officialSourceLabel, videoKindLabel } from "@/data/homeContent";

type VideoCardProps = {
  video: HomeVideo;
  onPlay: (video: HomeVideo) => void;
};

export function VideoCard({ video, onPlay }: VideoCardProps) {
  const thumb = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;

  return (
    <article className="video-card">
      <button
        type="button"
        className="video-card__trigger"
        onClick={() => onPlay(video)}
        aria-label={`Play ${video.title}`}
      >
        <span className="video-card__thumb">
          <Image
            src={thumb}
            alt=""
            fill
            sizes="280px"
            className="video-card__thumb-img"
            unoptimized
          />
          <span className="video-card__play" aria-hidden="true">
            ▶
          </span>
          <span className="video-card__kind">{videoKindLabel(video.kind)}</span>
        </span>
        <span className="video-card__body">
          {video.movieTitle ? (
            <span className="video-card__movie">{video.movieTitle}</span>
          ) : null}
          <span className="video-card__title">{video.title}</span>
          <span className="video-card__source">
            {officialSourceLabel(video.source)}
          </span>
        </span>
      </button>
      {video.movieSlug ? (
        <Link href={`/movies/${video.movieSlug}`} className="video-card__link">
          View movie
        </Link>
      ) : null}
    </article>
  );
}

type VideoModalProps = {
  video: HomeVideo | null;
  onClose: () => void;
};

export function VideoModal({ video, onClose }: VideoModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!video) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div className="video-modal" role="presentation" onClick={onClose}>
      <div
        className="video-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="video-modal__head">
          <h3 id={titleId} className="video-modal__title">
            {video.movieTitle ? `${video.movieTitle} — ` : ""}
            {video.title}
          </h3>
          <button
            type="button"
            className="video-modal__close"
            onClick={onClose}
            aria-label="Close video"
          >
            ✕
          </button>
        </div>
        <div className="video-modal__frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
