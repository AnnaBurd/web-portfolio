"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  label?: string;
  title?: string;
};

// A short looping clip inside a post, written in markdown as an image:
// ![label](/images/work/x/clip.mp4 "title"). The poster sits next to it as
// clip-poster.jpg. The video loads only when it scrolls near the screen and
// pauses when it leaves, so a post with several clips stays light.
export const PostVideo: React.FC<Props> = ({ src, label, title }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  // The attribute takes a single file, so this is the one for sharp screens
  const { src: poster } = getImageProps({
    src: src.replace(/\.(mp4|webm)$/, "-poster.jpg"),
    alt: "",
    width: 640,
    height: 400,
  }).props;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          if (video.currentSrc) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      // Starts the clip once `src` is set; play() below only resumes it
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      title={title}
      width={1280}
      height={800}
      className="h-auto w-full"
    />
  );
};
