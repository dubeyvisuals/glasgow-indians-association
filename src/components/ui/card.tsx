import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  /** Lifts on hover. Use only when the card contains a link. */
  interactive?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-card bg-white text-ink shadow-card ${interactive ? "hover-lift" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
