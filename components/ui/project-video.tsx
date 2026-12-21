"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export const ProjectVideo = ({
  src,
  poster,
}: {
  src: string;
  poster: string;
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;

    if (!video || reduceMotion) return;

    video.play().catch(() => {});

    return () => {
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
      preload="metadata"
      controls={!!reduceMotion}
      className="h-full w-full object-cover"
    />
  );
};
