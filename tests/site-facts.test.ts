import { describe, expect, it } from "vitest";
import { isPending, listPending, pending, siteFacts } from "../src/content/site-facts";

describe("site facts", () => {
  it("finds unconfirmed facts at any depth", () => {
    const facts = { a: "known", b: { c: pending("phone") } };
    expect(listPending(facts)).toEqual(["b.c"]);
  });

  it("keeps the verified charity details", () => {
    expect(siteFacts.charityNumber).toBe("SC053488");
    expect(isPending(siteFacts.name)).toBe(false);
  });
});
