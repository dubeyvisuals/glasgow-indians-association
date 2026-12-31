import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { champions } from "../src/content/champions";
import { highlights } from "../src/content/highlights";
import { donateLink, mainNav, policyNav } from "../src/content/navigation";

describe("navigation", () => {
  it.each(
    [...mainNav, donateLink, ...policyNav].filter(({ href }) =>
      href.startsWith("/"),
    ),
  )(
    "$label has a page at $href",
    ({ href }) => {
      expect(existsSync(`src/app/(site)${href}/page.tsx`)).toBe(true);
    },
  );
});

describe("highlights", () => {
  it("has a different address for every story and a file for every photo and clip", () => {
    const slugs = highlights.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const { cover, photos, clip } of highlights) {
      if (clip) expect(existsSync(`public${clip}`), clip).toBe(true);
      for (const { src } of [...(cover ? [cover] : []), ...photos]) {
        expect(existsSync(`public${src}`), src).toBe(true);
      }
    }
  });
});

describe("community champions", () => {
  it("has a file for every logo and a full address for every link", () => {
    for (const { logo, links } of champions) {
      if (logo) expect(existsSync(`public${logo}`), logo).toBe(true);
      for (const { href } of links) expect(href).toMatch(/^https:\/\//);
    }
  });
});
