// "Share Item Location" links from Apple Find My or Google Find Hub. Pure. CRIBS never reads the location itself:
// it only keeps the link the parent made and opens it on Apple's or Google's own page.
export const FIND_MY_DAYS = 7; // both Apple and Google end a shared item link after 7 days
const DAY = 86_400_000;
const APPLE = ["apple.com", "icloud.com"];
const GOOGLE = ["google.com", "share.google", "g.co"];
const GOOGLE_REDIRECTS = /^\/(url|search|imgres|amp)(\/|$)/i; // google.com pages that send you on to other sites

export type FindNetwork = "apple" | "google";
const onDomain = (host: string, list: string[]) => list.some((d) => host === d || host.endsWith(`.${d}`));

/** Which network a saved link belongs to. */
export function findMyNetwork(url: string): FindNetwork {
  try { return onDomain(new URL(url).hostname.toLowerCase(), GOOGLE) ? "google" : "apple"; } catch { return "apple"; }
}

/** A clean https link on Apple's or Google's own sites, or null. Rejects other sites, redirects, logins in the URL and odd lengths. */
export function parseFindMyUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const text = raw.trim();
  if (text.length < 12 || text.length > 600) return null;
  let u: URL;
  try { u = new URL(text); } catch { return null; }
  if (u.protocol !== "https:" || u.username || u.password || u.port) return null;
  const host = u.hostname.toLowerCase();
  if (onDomain(host, GOOGLE)) { if (GOOGLE_REDIRECTS.test(u.pathname)) return null; }
  else if (!onDomain(host, APPLE)) return null;
  return u.toString();
}

export type FindMyState = "active" | "expiring" | "expired";
/** "expiring" means less than a day left, so the parent can make a new link in time. */
export function findMyStatus(addedAt: Date, now: Date): { state: FindMyState; expiresAt: Date; daysLeft: number } {
  const expiresAt = new Date(addedAt.getTime() + FIND_MY_DAYS * DAY);
  const left = expiresAt.getTime() - now.getTime();
  const state: FindMyState = left <= 0 ? "expired" : left < DAY ? "expiring" : "active";
  return { state, expiresAt, daysLeft: Math.max(0, Math.ceil(left / DAY)) };
}
