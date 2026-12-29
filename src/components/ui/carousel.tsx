"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMotion } from "@/lib/use-motion";

const secondsPerSlide = 6;

const roundButton =
  "flex size-12 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-saltire";

/**
 * Slides that move on by themselves. They wait while someone points at them or
 * moves through them with the keyboard, and stay still if motion is off.
 */
export function Carousel({
  label,
  slides,
}: {
  label: string;
  slides: { id: string; title: string; content: ReactNode }[];
}) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const motion = useMotion();
  const moving = motion && !stopped;

  function show(next: number) {
    const element = track.current;
    if (!element) return;
    const slide = (next + slides.length) % slides.length;
    element.scrollTo({
      left: slide * element.clientWidth,
      behavior: motion ? "smooth" : "instant",
    });
  }

  useEffect(() => {
    if (!moving || waiting) return;
    const timer = setTimeout(() => {
      const element = track.current;
      element?.scrollTo({
        left: ((index + 1) % slides.length) * element.clientWidth,
        behavior: "smooth",
      });
    }, secondsPerSlide * 1000);
    return () => clearTimeout(timer);
  }, [index, moving, waiting, slides.length]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(event) => event.pointerType === "mouse" && setWaiting(true)}
      onPointerLeave={() => setWaiting(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setWaiting(true)}
      onBlur={() => setWaiting(false)}
    >
      {/* The padding leaves room for each card's shadow. */}
      <ul
        ref={track}
        onScroll={({ currentTarget }) =>
          setIndex(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))
        }
        className="-mx-4 flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto"
      >
        {slides.map(({ id, content }, i) => (
          <li key={id} inert={i !== index} className="w-full shrink-0 snap-center px-4 pt-3 pb-10">
            {content}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" aria-label="Previous" onClick={() => show(index - 1)} className={roundButton}>
          <Icon path="M15 5l-7 7 7 7" />
        </button>
        <button type="button" aria-label="Next" onClick={() => show(index + 1)} className={roundButton}>
          <Icon path="M9 5l7 7-7 7" />
        </button>
        {motion && (
          <button
            type="button"
            aria-label={stopped ? "Start moving" : "Stop moving"}
            onClick={() => setStopped(!stopped)}
            className={roundButton}
          >
            <Icon path={stopped ? "M8 5l11 7-11 7z" : "M9 5v14M15 5v14"} />
          </button>
        )}
        <div className="flex">
          {slides.map(({ id, title }, i) => (
            <button
              key={id}
              type="button"
              aria-label={title}
              aria-current={i === index}
              onClick={() => show(i)}
              className="group flex h-12 items-center px-1.5"
            >
              <span
                className={`block h-3 rounded-full transition-all ${i === index ? "w-9 bg-saffron" : "w-3 bg-navy/60 group-hover:bg-navy"}`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-6 fill-none stroke-current"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}
