import { describe, expect, it } from "vitest";
import { dateBadgeParts, formatLongDate } from "../src/lib/dates";

describe("dates in Glasgow time", () => {
  it("uses GMT in winter", () => {
    expect(dateBadgeParts("2027-01-01T23:30:00Z")).toEqual({
      weekday: "Fri",
      day: "1",
      month: "Jan",
    });
  });

  it("moves to the next day during British Summer Time", () => {
    expect(dateBadgeParts("2027-07-01T23:30:00Z").day).toBe("2");
    expect(formatLongDate("2027-07-01T23:30:00Z")).toContain("2 July 2027");
  });
});
