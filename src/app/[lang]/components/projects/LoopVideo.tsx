"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster: string;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * A muted loop that plays only while most of it is on screen. Nothing is
 * downloaded before the first play (preload="none"), and people who ask for
 * less motion, or for less data, only see the poster.
 */
const LoopVideo: React.FC<Props> = ({ src, poster, className, style }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return;
    const saveData = (navigator as { connection?: { saveData?: boolean } })
      .connection?.saveData;
    if (saveData) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) {
          // Autoplay can still be refused (e.g. iOS low power mode): the
          // poster then stays, which is fine
          video.play().catch(() => {});
        } else {
          video.pause();
          // Start a fresh demo on return, without seeking while still visible.
          if (!entry.isIntersecting && video.currentTime > 0)
            video.currentTime = 0;
        }
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reduceMotion]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={className}
      style={style}
    />
  );
};

export default LoopVideo;
