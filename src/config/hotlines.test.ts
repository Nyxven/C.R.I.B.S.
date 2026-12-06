import { describe, expect, it } from "vitest";
import { HOTLINES } from "./hotlines";

describe("HOTLINES", () => {
  it("every number dials as +63 and matches what is shown", () => {
    for (const h of HOTLINES) for (const n of h.numbers) {
      expect(n.tel).toMatch(/^\+63\d{9,10}$/);
      const shown = n.display.replace(/\D/g, "").replace(/^0/, "63");
      expect(n.tel.slice(1)).toBe(shown);
    }
  });
  it("keeps the numbers the team gave", () => {
    const all = HOTLINES.flatMap((h) => h.numbers.map((n) => n.tel));
    expect(all).toEqual(["+63279035496", "+639171105686", "+639178272543", "+639199116200", "+639063548979"]);
  });
});
