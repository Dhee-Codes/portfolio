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
    if (!reduceMotion) ref.current?.play().catch(() => {});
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
      className="w-full h-full object-cover"
    />
  );
};
