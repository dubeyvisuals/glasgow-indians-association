import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { flagshipEvents } from "../src/content/events";
import { festivalCalendar } from "../src/content/festival-calendar";
import { flagshipNames } from "../src/content/flagship";
import { themes } from "../src/content/themes";

describe("flagship events", () => {
  it("keeps the same names and order everywhere", () => {
    const order = [...flagshipNames] as string[];
    expect(flagshipEvents.map((event) => event.name)).toEqual(order);
    expect(themes.find((theme) => theme.id === "culture")?.items).toEqual(order);
    expect(
      festivalCalendar.map((item) => item.name).filter((name) => order.includes(name)),
    ).toEqual(order);
  });

  it("does not use the old names", () => {
    const files = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((file) =>
      /\.tsx?$/.test(file),
    );
    const old = files.filter((file) =>
      /Ganesh Utsav|Navratri Garba|Dandiya Nights/.test(readFileSync(join("src", file), "utf8")),
    );
    expect(old).toEqual([]);
  });
});
