"use client";

import { useEffect, useRef, useState } from "react";
import { basePath } from "@/lib/base-path";
import { useMotion } from "@/lib/use-motion";

/**
 * A short silent clip that loops over a still photo while it is on screen. It
 * stays still for people who ask for less movement, and everyone can pause it.
 */
export function Clip({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const motion = useMotion();

  useEffect(() => {
    const element = video.current;
    if (!element || !motion) return;
    const observer = new IntersectionObserver(([entry]) => {
      // If the browser blocks autoplay, the photo and play button remain.
      if (entry.isIntersecting && !stopped.current) element.play().catch(() => {});
      else element.pause();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.pause();
    };
  }, [motion]);

  function toggle() {
    const element = video.current;
    if (!element) return;
    stopped.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  }

  return (
    <>
      <video
        ref={video}
        src={`${basePath}${src}`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause clip" : "Play clip"}
        className="absolute right-4 bottom-4 z-2 flex size-12 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-saltire"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-current">
          <path d={playing ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5l11 7-11 7z"} />
        </svg>
      </button>
    </>
  );
}
