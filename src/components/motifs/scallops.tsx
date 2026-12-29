import { useId } from "react";

/** Scalloped edge, like a toran hanging from the section above. */
export function Scallops({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`absolute inset-x-0 top-0 h-5 w-full ${className}`} aria-hidden>
      <defs>
        <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 0H40A20 20 0 0 1 0 0Z" fill="currentColor" />
          <circle cx="20" cy="11" r="2.5" className="fill-marigold" />
        </pattern>
      </defs>
      <rect width="100%" height="20" fill={`url(#${id})`} />
    </svg>
  );
}
