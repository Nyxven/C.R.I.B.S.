// Light or dark look. Pure. The database keeps one word in profile.theme; older values ("sunrise" and the
// other unused palettes) mean Light, so nobody's screen changes until they pick Dark.
export const THEME_CHOICES = [
  { value: "light", label: "Light", sub: "Cream background, dark words" },
  { value: "dark", label: "Dark", sub: "Dark background, light words. Easier at night" },
  { value: "system", label: "Match my phone", sub: "Follows your phone's light or dark setting" },
] as const;
export type Theme = (typeof THEME_CHOICES)[number]["value"];
export const THEMES = THEME_CHOICES.map((t) => t.value) as [Theme, ...Theme[]];

export function normalizeTheme(v: unknown): Theme {
  return THEMES.includes(v as Theme) ? (v as Theme) : "light";
}

// Dark palette. Words stay at 4.5:1 or more on the page and on cards (checked in theme.test.ts).
export const DARK = {
  "--color-cream": "#15121C",
  "--color-surface": "#221D2C",
  "--color-ink": "#F1ECF8",
  "--color-ink-soft": "#C3BBD4",
  "--color-line": "#3A3347",
  "--color-field": "#8C82A1",
  "--color-brand": "#BCAFF7",
  "--color-purple-dark": "#BCAFF7",
  "--color-coral-dark": "#FFA080",
  "--color-sage-dark": "#C6DB72",
  "--color-amber-dark": "#F5BE78",
  "--color-mint-dark": "#8BE0CA",
  "--color-pink-dark": "#F8A8C2",
  "--color-tint-purple": "#302848",
  "--color-tint-mint": "#1C3631",
  "--color-tint-yellow": "#3A331D",
  "--color-tint-coral": "#45281F",
  "--color-tint-pink": "#42232F",
  "--color-tint-sage": "#2C341E",
  "--skel-a": "#2A2433",
  "--skel-b": "#352E40",
  "--grad-wash": "radial-gradient(circle at 12% 6%, #2B2138 0%, transparent 42%), radial-gradient(circle at 88% 94%, #17302A 0%, transparent 42%)",
} as const;

const darkRule = `:root{${Object.entries(DARK).map(([k, v]) => `${k}:${v}`).join(";")};color-scheme:dark}`;

/** CSS for the chosen look, rendered on the server so there is no flash. Empty for Light. */
export function themeCss(v: unknown): string {
  const t = normalizeTheme(v);
  if (t === "dark") return darkRule;
  if (t === "system") return `@media (prefers-color-scheme: dark){${darkRule}}`;
  return "";
}
