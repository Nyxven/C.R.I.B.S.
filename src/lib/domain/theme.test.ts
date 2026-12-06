import { describe, expect, it } from "vitest";
import { DARK, normalizeTheme, themeCss } from "./theme";

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

describe("theme", () => {
  it("treats old and unknown values as light", () => {
    expect(normalizeTheme("sunrise")).toBe("light");
    expect(normalizeTheme(undefined)).toBe("light");
    expect(normalizeTheme("dark")).toBe("dark");
    expect(themeCss("sunrise")).toBe("");
  });
  it("dark sets the palette, system wraps it in a media query", () => {
    expect(themeCss("dark")).toContain("--color-cream:#15121C");
    expect(themeCss("dark")).toContain("color-scheme:dark");
    expect(themeCss("system")).toMatch(/^@media \(prefers-color-scheme: dark\)\{:root\{/);
  });
  it("words are readable (4.5:1) on the page, on cards and on tints", () => {
    const words = ["--color-ink", "--color-ink-soft", "--color-brand", "--color-coral-dark", "--color-mint-dark", "--color-sage-dark", "--color-amber-dark", "--color-pink-dark"] as const;
    const grounds = ["--color-cream", "--color-surface", "--color-tint-purple", "--color-tint-coral", "--color-tint-mint", "--color-tint-yellow"] as const;
    for (const w of words) for (const g of grounds) expect(ratio(DARK[w], DARK[g]), `${w} on ${g}`).toBeGreaterThanOrEqual(4.5);
  });
});
