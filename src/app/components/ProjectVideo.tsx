"use client";

import { useEffect, useRef } from "react";
import type { Video } from "@/data/portfolio";

// Framed like the hero screenshot: an exhibit on the dark page.
//
// The long walkthroughs do not autoplay; they run over a minute and should
// start from the title card when the reader chooses, not partway through.
// A short showcase clip (`autoplay`) plays muted and looped while it is on
// screen, pauses when scrolled away, and stays still for readers who prefer
// reduced motion. Its controls stay visible so the sound can be turned on.
export function ProjectVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!video.autoplay || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Browsers may refuse; the poster and controls remain.
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [video.autoplay]);

  return (
    <div
      className="rounded-2xl overflow-hidden ring-1 ring-white/15 bg-gray-900/40"
      style={{ boxShadow: "0 30px 80px -30px rgba(0,0,0,0.6)" }}
    >
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={video.title}
        controls
        playsInline
        muted={video.autoplay}
        loop={video.autoplay}
        preload="metadata"
        className="block w-full h-auto"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      />
    </div>
  );
}
