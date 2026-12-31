import type { MotifName } from "@/components/motifs/motif";
import { flagship } from "./flagship";

/**
 * Festival dates, not GIA event dates. GIA may celebrate on another day.
 *
 * Lunar festival dates come from drikpanchang.com with the location set to
 * Glasgow. They can differ by a day from dates in India, so set the location
 * to Glasgow again when updating these for a new year.
 */
export const festivalYear = 2027;
export const festivalSource = {
  name: "Drik Panchang",
  href: "https://www.drikpanchang.com/",
};

export const festivalCalendar: {
  name: string;
  when: string;
  about: string;
  motif: MotifName;
}[] = [
  {
    name: flagship.holi,
    when: "Monday 22 March",
    about: "The festival of colours",
    motif: "splash",
  },
  {
    name: "International Day of Yoga",
    when: "Monday 21 June",
    about: "A worldwide day of yoga",
    motif: "lotus",
  },
  {
    name: flagship.independenceDay,
    when: "Sunday 15 August",
    about: "Marking India's independence in 1947",
    motif: "kite",
  },
  {
    name: flagship.ganpati,
    when: "Begins Friday 3 September",
    about: "Celebrating Lord Ganesha, with a procession",
    motif: "modak",
  },
  {
    name: flagship.garba,
    when: "Thursday 30 September to Friday 8 October",
    about: "Navratri, nine nights of devotion and dance",
    motif: "dandiya",
  },
  {
    name: "Diwali",
    when: "Thursday 28 October",
    about: "The festival of lights",
    motif: "diya",
  },
];

/** The festival's own date, for example "Monday 22 March 2027". */
export function festivalDate(name: string): string {
  const festival = festivalCalendar.find((item) => item.name === name);
  if (!festival) throw new Error(`No festival called "${name}" in the calendar`);
  return `${festival.when} ${festivalYear}`;
}
