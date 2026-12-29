import type { ReactNode } from "react";

const eight = [0, 45, 90, 135, 180, 225, 270, 315];

/** Original festival artwork, each drawn on a 64 x 64 grid. */
const artwork = {
  flower: (
    <g transform="translate(32 32)">
      {eight.map((a) => (
        <circle key={a} cy="-18" r="11" transform={`rotate(${a})`} className="fill-saffron" />
      ))}
      {eight.map((a) => (
        <circle key={a} cy="-10" r="8" transform={`rotate(${a + 22.5})`} className="fill-marigold" />
      ))}
      <circle r="6" className="fill-saffron" />
    </g>
  ),
  petal: <path d="M32 6C54 22 50 48 32 58C14 48 10 22 32 6Z" className="fill-saffron" />,
  diya: (
    <>
      <circle cx="32" cy="22" r="20" className="fill-marigold" opacity=".22" />
      <path d="M32 4C42 17 42 28 32 34C22 28 22 17 32 4Z" className="fill-marigold" />
      <path d="M32 15C37 22 37 28 32 31C27 28 27 22 32 15Z" className="fill-white" />
      <path d="M4 34H60C58 50 46 58 32 58S6 50 4 34Z" className="fill-saffron" />
      <path d="M8 40H56" className="stroke-marigold" strokeWidth="3" />
      {[18, 27, 37, 46].map((x) => (
        <circle key={x} cx={x} cy="48" r="2" className="fill-white" />
      ))}
    </>
  ),
  kite: (
    <>
      <path d="M32 2L54 24L32 46L10 24Z" className="fill-saffron" />
      <path d="M32 2L54 24H10Z" className="fill-marigold" />
      <path d="M32 46C40 50 24 54 32 62" className="stroke-white" strokeWidth="1.5" />
      <path d="M32 46L25 53H39Z" className="fill-marigold" />
    </>
  ),
  kiteBlue: (
    <>
      <path d="M32 2L54 24L32 46L10 24Z" className="fill-saltire" />
      <path d="M21 13L43 35M43 13L21 35" className="stroke-white" strokeWidth="4" />
      <path d="M32 46C24 50 40 54 32 62" className="stroke-white" strokeWidth="1.5" />
      <path d="M32 46L25 53H39Z" className="fill-white" />
    </>
  ),
  kiteIndia: (
    <>
      <path d="M32 2L54 24L32 46L10 24Z" className="fill-white" />
      <path d="M32 2L46 16H18Z" className="fill-saffron" />
      <path d="M32 46L46 32H18Z" className="fill-green" />
      <circle cx="32" cy="24" r="5" className="stroke-navy" strokeWidth="1.5" />
      <path d="M32 19V29M27 24H37M28.5 20.5L35.5 27.5M35.5 20.5L28.5 27.5" className="stroke-navy" strokeWidth=".75" />
      <path d="M32 2L54 24L32 46L10 24Z" className="stroke-white" strokeWidth="2" />
      <path d="M32 46C40 50 24 54 32 62" className="stroke-white" strokeWidth="1.5" />
      <path d="M32 46L25 53H39Z" className="fill-green" />
    </>
  ),
  lantern: (
    <>
      <circle cx="32" cy="32" r="30" className="fill-marigold" opacity=".16" />
      <path d="M20 10H44L50 44C44 50 20 50 14 44Z" className="fill-saffron" />
      <path d="M27 10H37L40 48H24Z" className="fill-marigold" />
      <path d="M18 9H46" className="stroke-white" strokeWidth="2.5" />
    </>
  ),
  lotus: (
    <>
      <path d="M32 52C8 52 3 38 2 28C16 28 26 36 32 52C38 36 48 28 62 28C61 38 56 52 32 52Z" className="fill-saffron" />
      <path d="M32 52C16 42 14 28 17 16C28 22 32 34 32 52C32 34 36 22 47 16C50 28 48 42 32 52Z" className="fill-marigold" />
      <path d="M32 52C22 38 24 20 32 8C40 20 42 38 32 52Z" className="fill-white" />
    </>
  ),
  paisley: (
    <>
      <path d="M44 6C22 8 8 24 10 40C12 54 28 62 42 54C56 46 54 28 40 28C32 28 30 18 44 6Z" className="fill-marigold" />
      <circle cx="33" cy="42" r="11" className="fill-saffron" />
      <circle cx="33" cy="42" r="5" className="fill-white" />
    </>
  ),
  thistle: (
    <>
      <path d="M32 62V38M32 56C22 56 16 50 14 44M32 58C42 56 48 52 50 46" className="stroke-marigold" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 6L25 17L28 3L32 15L36 3L39 17L46 6L42 26H22Z" className="fill-white" />
      <ellipse cx="32" cy="32" rx="13" ry="11" className="fill-marigold" />
      <path d="M22 27L42 38M42 27L22 38" className="stroke-saffron" strokeWidth="2" />
    </>
  ),
  dandiya: (
    <g strokeLinecap="round">
      <path d="M10 56L54 8" className="stroke-saffron" strokeWidth="8" />
      <path d="M54 56L10 8" className="stroke-marigold" strokeWidth="8" />
      <path d="M17 41L23 47M41 17L47 23M41 47L47 41M17 23L23 17" className="stroke-white" strokeWidth="3" />
    </g>
  ),
  modak: (
    <>
      <path d="M32 6C36 20 56 28 56 44C56 54 46 58 32 58S8 54 8 44C8 28 28 20 32 6Z" className="fill-marigold" />
      <path d="M32 10V57M31 16C22 30 18 42 20 56M33 16C42 30 46 42 44 56" className="stroke-saffron" strokeWidth="2.5" />
    </>
  ),
  splash: (
    <>
      <circle cx="26" cy="28" r="17" className="fill-saffron" />
      <circle cx="42" cy="36" r="15" className="fill-marigold" />
      <circle cx="26" cy="46" r="10" className="fill-green" />
      <circle cx="46" cy="16" r="6" className="fill-white" />
      <circle cx="8" cy="42" r="4" className="fill-marigold" />
      <circle cx="56" cy="54" r="4" className="fill-saffron" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type MotifName = keyof typeof artwork;

export function Motif({
  name,
  className = "",
}: {
  name: MotifName;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      {artwork[name]}
    </svg>
  );
}
