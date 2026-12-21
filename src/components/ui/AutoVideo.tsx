"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Muted looping background video (Mixkit clips in /public/videos).
 * - Plays only while on screen; pauses off screen to save battery.
 * - Reduced motion: never plays, the poster frame stays.
 * - Decorative: hidden from assistive tech. Put meaning in nearby text.
 */
export function AutoVideo({
  name,
  className,
  priority = false,
}: {
  /** file name without extension, e.g. "hero-whatsapp-reply" */
  name: string;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce.matches) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden
      tabIndex={-1}
      muted
      loop
      playsInline
      preload={priority ? "auto" : "none"}
      poster={`/videos/${name}.jpg`}
      className={cn("pointer-events-none size-full object-cover", className)}
    >
      <source src={`/videos/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
