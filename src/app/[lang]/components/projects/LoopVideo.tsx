"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

import { useRevealGroup } from "@/app/components/reveal/RevealGroup";
import { twoColumns } from "@/app/screens";

type Props = {
  src: string;
  poster: string;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * A muted loop that plays only while it is in the middle of the screen, so never
 * two at a time, and only once its picture is assembled. Nothing is downloaded
 * before the first play (preload="none"), and people who ask for less motion, or
 * for less data, only see the poster.
 */
const LoopVideo: React.FC<Props> = ({ src, poster, className, style }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const isReady = useRevealGroup()?.hasSettled ?? true;

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion || !isReady) return;
    const saveData = (navigator as { connection?: { saveData?: boolean } })
      .connection?.saveData;
    if (saveData) return;

    // In one column the text is below the picture, so while it is being read
    // the picture is in the upper half
    const isOneColumn = !window.matchMedia(twoColumns).matches;
    const middle = new IntersectionObserver(
      ([entry]) => {
        // Autoplay can still be refused (e.g. iOS low power mode): the
        // poster then stays, which is fine
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: isOneColumn ? "-25% 0px -40% 0px" : "-50% 0px -30% 0px" },
    );
    // Start a fresh demo on return, without seeking while still visible
    const screen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && video.currentTime > 0) video.currentTime = 0;
    });
    middle.observe(video);
    screen.observe(video);
    return () => {
      middle.disconnect();
      screen.disconnect();
      video.pause();
    };
  }, [reduceMotion, isReady]);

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
