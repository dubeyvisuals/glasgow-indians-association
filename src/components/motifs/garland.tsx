import { useId } from "react";

const TILE = 160;
const FLOWERS = 9;

/** Marigold garland (toran) that repeats across the full width. */
export function Garland({ className = "" }: { className?: string }) {
  const id = useId();
  const flowers = Array.from({ length: FLOWERS }, (_, i) => {
    const t = i / FLOWERS;
    // A shallow curve that hangs lowest in the middle of each tile
    return { x: t * TILE, y: 12 + 4 * t * (1 - t) * 30, deep: i % 2 === 0 };
  });

  return (
    <svg className={`block h-20 w-full ${className}`} aria-hidden>
      <defs>
        <pattern id={id} width={TILE} height="80" patternUnits="userSpaceOnUse">
          {[0, TILE].map((x) => (
            <path
              key={x}
              className="fill-green"
              d={`M${x} 14C${x + 13} 30 ${x + 10} 48 ${x} 64C${x - 10} 48 ${x - 13} 30 ${x} 14Z`}
            />
          ))}
          {[...flowers, { ...flowers[0], x: TILE }].map(({ x, y, deep }) => (
            <g
              key={x}
              transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}
              className={deep ? "fill-saffron" : "fill-marigold"}
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <circle key={a} cy="-6.5" r="4" transform={`rotate(${a})`} />
              ))}
              <circle r="7" />
              <circle r="3" className={deep ? "fill-marigold" : "fill-saffron"} />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="80" fill={`url(#${id})`} />
    </svg>
  );
}
