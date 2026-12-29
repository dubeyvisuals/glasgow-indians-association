import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cardFade, cardTones, type CardTone } from "../src/lib/card-fade";

const css = readFileSync("src/app/globals.css", "utf8");

function token(name: string): string {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, "i"));
  if (!match) throw new Error(`Missing colour token: ${name}`);
  return match[1];
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(token(a)), luminance(token(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("WCAG 2.2 AA contrast", () => {
  it.each([
    ["ink", "ivory"],
    ["ink", "white"],
    ["navy", "ivory"],
    ["navy", "saffron"],
    ["navy", "marigold"],
    ["saltire", "ivory"],
    ["saltire", "white"],
    ["white", "navy"],
    ["white", "green"],
  ])("%s text on %s is at least 4.5:1", (text, background) => {
    expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ["saltire", "ivory"],
    ["marigold", "navy"],
    ["marigold", "green"],
    ["marigold", "saltire"],
    ["navy", "saffron"],
  ])("%s focus ring on %s is at least 3:1", (ring, background) => {
    expect(contrast(ring, background)).toBeGreaterThanOrEqual(3);
  });
});

describe("text on photo cards", () => {
  const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

  // The worst photo is pure white on a dark card, or pure black on a light one.
  it.each(Object.keys(cardTones) as CardTone[])("stays readable on %s", (tone) => {
    const dark = cardTones[tone] === "dark";
    const worst = dark ? 255 * cardFade.darkPhoto : 255 * (1 - cardFade.lightPhoto);
    const mixed = channels(token(tone)).map((c) =>
      Math.round(c * cardFade.text + worst * (1 - cardFade.text)),
    );
    const background = `#${mixed.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
    const text = luminance(token(dark ? "white" : "navy"));
    const [hi, lo] = [text, luminance(background)].sort((x, y) => y - x);
    expect((hi + 0.05) / (lo + 0.05)).toBeGreaterThanOrEqual(4.5);
  });
});
