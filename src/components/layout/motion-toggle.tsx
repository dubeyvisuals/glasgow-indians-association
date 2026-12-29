"use client";

import { useEffect, useState } from "react";

/** Pauses decorative movement (WCAG 2.2.2). Hidden if motion is already off. */
export function MotionToggle() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "off" : "on";
  }, [paused]);

  return (
    <button
      type="button"
      onClick={() => setPaused(!paused)}
      aria-label={paused ? "Play animations" : "Pause animations"}
      className="fixed right-4 bottom-4 z-20 flex size-12 items-center justify-center rounded-full border-2 border-white bg-navy text-white shadow-lift hover:bg-saltire motion-reduce:hidden"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
        <path d={paused ? "M7 4L20 12L7 20Z" : "M6 4H10V20H6ZM14 4H18V20H14Z"} />
      </svg>
    </button>
  );
}
