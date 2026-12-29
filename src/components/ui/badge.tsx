import type { ReactNode } from "react";
import { dateBadgeParts, formatLongDate } from "@/lib/dates";

const tones = {
  neutral: "bg-navy/10 text-navy",
  festival: "bg-marigold text-navy",
  success: "bg-green text-white",
  info: "bg-saltire text-white",
  strong: "bg-navy text-white",
};

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function DateBadge({ date }: { date: string }) {
  const { weekday, day, month } = dateBadgeParts(date);
  return (
    <time
      dateTime={date}
      className="inline-flex w-18 flex-col items-center rounded-2xl bg-marigold py-2 text-navy"
    >
      <span className="sr-only">{formatLongDate(date)}</span>
      <span aria-hidden className="text-sm font-semibold">
        {weekday}
      </span>
      <span aria-hidden className="font-display text-3xl leading-none font-bold">
        {day}
      </span>
      <span aria-hidden className="text-sm font-semibold">
        {month}
      </span>
    </time>
  );
}
