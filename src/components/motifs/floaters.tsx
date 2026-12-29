import type { CSSProperties } from "react";
import { Motif, type MotifName } from "./motif";

export type Floater = {
  name: MotifName;
  /** Position and size, for example "top-10 left-4 size-12". */
  at: string;
  /** How far it follows the mouse, in pixels. */
  depth?: number;
  delay?: number;
};

/** Decorative artwork that drifts gently. Place inside a relative parent. */
export function Floaters({ items }: { items: Floater[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map(({ name, at, depth = 14, delay = 0 }, i) => (
        <span
          key={i}
          className={`parallax absolute block ${at}`}
          style={{ "--depth": depth } as CSSProperties}
        >
          <span
            className="ambient animate-drift block size-full"
            style={{ animationDelay: `${-delay}s`, animationDuration: `${7 + (i % 4) * 1.5}s` }}
          >
            <Motif name={name} className="size-full" />
          </span>
        </span>
      ))}
    </div>
  );
}

/** Marigold petals drifting down. */
export function Petals({ count = 12 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="ambient animate-petal absolute inset-y-0 block"
          style={{
            left: `${(i * 37 + 5) % 100}%`,
            animationDuration: `${13 + (i % 5) * 2}s`,
            animationDelay: `${-((i * 5) % 17)}s`,
          }}
        >
          <Motif name="petal" className={i % 3 === 0 ? "size-4" : "size-3"} />
        </span>
      ))}
    </div>
  );
}
