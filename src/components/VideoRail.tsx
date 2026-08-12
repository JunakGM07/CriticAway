"use client";

import { useState } from "react";
import type { HomeVideo } from "@/data/homeContent";
import { VideoCard, VideoModal } from "@/components/VideoCard";

type VideoRailProps = {
  videos: HomeVideo[];
};

export function VideoRail({ videos }: VideoRailProps) {
  const [active, setActive] = useState<HomeVideo | null>(null);

  return (
    <section id="trailers" className="section video-rail-section">
      <div className="section__head">
        <h2>Trailers &amp; Videos</h2>
        <p>
          Official trailers, cast interviews, and behind-the-scenes clips — tap
          to watch.
        </p>
      </div>
      <div className="video-rail" aria-label="Trailers and videos">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} onPlay={setActive} />
        ))}
      </div>
      <VideoModal video={active} onClose={() => setActive(null)} />
    </section>
  );
}
