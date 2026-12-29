/** Original rangoli pattern. Takes its colour from the current text colour. */
export function Rangoli({ className = "" }: { className?: string }) {
  const turns = (count: number, offset = 0) =>
    Array.from({ length: count }, (_, i) => offset + (360 / count) * i);

  return (
    <svg
      viewBox="-100 -100 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <circle r="6" fill="currentColor" />
      <circle r="12" />
      {turns(8).map((a) => (
        <path
          key={`inner-${a}`}
          transform={`rotate(${a})`}
          d="M0-14C10-24 10-36 0-46C-10-36-10-24 0-14Z"
        />
      ))}
      {turns(8, 22.5).map((a) => (
        <g key={`mid-${a}`} transform={`rotate(${a})`}>
          <path d="M0-30C16-42 14-60 0-74C-14-60-16-42 0-30Z" />
          <path d="M0-42C6-49 6-56 0-63C-6-56-6-49 0-42Z" fill="currentColor" />
        </g>
      ))}
      {turns(16, 11.25).map((a) => (
        <path
          key={`outer-${a}`}
          transform={`rotate(${a})`}
          d="M-15-75Q0-101 15-75"
        />
      ))}
      {turns(16).map((a) => (
        <circle
          key={`dot-${a}`}
          transform={`rotate(${a})`}
          cy="-88"
          r="2.5"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
