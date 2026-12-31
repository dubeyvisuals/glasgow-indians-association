"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { donateLink, mainNav, type NavItem } from "@/content/navigation";

const donateClass =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-saffron px-5 font-semibold text-navy transition-colors hover:bg-marigold";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = ({ href }: NavItem) =>
    pathname === href
      ? ("page" as const)
      : pathname.startsWith(`${href}/`)
        ? ("true" as const)
        : undefined;

  return (
    <>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
        className="ml-auto min-h-11 rounded-full border-2 border-white px-4 font-semibold text-white xl:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="site-menu"
        aria-label="Main"
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full bg-navy px-5 pb-5 shadow-lift md:px-8 xl:static xl:ml-auto xl:block xl:p-0 xl:shadow-none`}
      >
        <ul className="flex flex-col xl:flex-row xl:items-center 2xl:gap-1">
          {mainNav.map((item) => (
            <li key={item.href} className="border-t border-white/20 xl:border-0">
              <Link
                href={item.href}
                aria-current={current(item)}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center px-2 font-medium xl:px-1.5 xl:whitespace-nowrap 2xl:px-2 underline-offset-8 hover:underline aria-[current]:font-semibold aria-[current]:text-marigold aria-[current]:underline xl:text-[0.9rem] 2xl:text-[0.95rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-3 xl:mt-0 xl:ml-2">
            <Link
              href={donateLink.href}
              aria-current={current(donateLink)}
              onClick={() => setOpen(false)}
              className={`${donateClass} w-full`}
            >
              {donateLink.label}
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
