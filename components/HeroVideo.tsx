"use client";

import { useEffect, useRef } from "react";

/** Background video. If the file is missing or cannot play, the hero image behind it stays visible. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    // Browsers only autoplay video that is muted
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <video ref={ref} className="h-hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1}>
      <source src="/images/hero.mp4" type="video/mp4" />
    </video>
  );
}
