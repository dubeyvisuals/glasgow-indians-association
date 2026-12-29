"use client";

import type { PointerEvent, ReactNode } from "react";

/** Lets floating artwork inside follow the mouse slightly. */
export function PointerParallax({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    if (document.documentElement.dataset.motion === "off") return;
    const el = event.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--px", x.toFixed(3));
    el.style.setProperty("--py", y.toFixed(3));
  }
  return (
    <div onPointerMove={onPointerMove} className={className}>
      {children}
    </div>
  );
}
