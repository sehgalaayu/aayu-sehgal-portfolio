"use client";

import { useEffect, useRef } from "react";

/** Muted looping product film. Paused for reduced-motion visitors. */
export function ProjectVideo({
  video,
  label,
  className,
}: {
  video: { mp4: string; webm: string; poster: string };
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.pause();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster={video.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    >
      <source src={video.webm} type="video/webm" />
      <source src={video.mp4} type="video/mp4" />
    </video>
  );
}
