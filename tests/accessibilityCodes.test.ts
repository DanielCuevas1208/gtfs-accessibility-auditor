import { describe, expect, it } from "vitest";
import { parseWheelchairAccessible, parseWheelchairBoarding } from "../src/types/gtfs.js";

describe.each([parseWheelchairAccessible, parseWheelchairBoarding])("%s", (parse) => {
  it.each(["1e0", "0x2", "+1", "2.0"])("rejects non-enum code %s", (code) => {
    expect(parse(code)).toBeNull();
  });

  it("allows surrounding whitespace", () => {
    expect(parse(" 1 ")).toBe(1);
  });
});
