"use server";
import { cookies } from "next/headers";
import { LOCALES, LOCALE_COOKIE } from "@/lib/i18n/core";
import { getSession } from "@/server/auth/session";
import { setPushLocale } from "@/server/push/service";
import * as onboarding from "@/server/onboarding/service";
import type { OnboardingResult } from "@/server/onboarding/service";

// Thin boundary between the quiz UI and the server. The user always comes from the session, never from the request.
async function run(fn: (userId: string) => Promise<OnboardingResult>): Promise<OnboardingResult> {
  const session = await getSession();
  if (!session) return { ok: false, error: "Your session ended. Please sign in again." };
  try {
    return await fn(session.user.id);
  } catch (e) { // Name + message only: never the answers (child data is sensitive).
    console.error("[onboarding] unexpected error:", e instanceof Error ? `${e.name}: ${e.message}`.slice(0, 300) : "unknown");
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

/** The first step also carries the app language: once it is saved, the whole app switches to it. */
export const saveStepAction = async (input: unknown) => run(async (id) => {
  const r = await onboarding.saveStep(id, input);
  const lang = (input as { step?: unknown; data?: { language?: unknown } } | null)?.data?.language;
  if (r.ok && (input as { step?: unknown }).step === "about" && LOCALES.some((l) => l.value === lang)) {
    (await cookies()).set(LOCALE_COOKIE, String(lang), { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax", httpOnly: false });
    await setPushLocale(id, lang).catch(() => undefined);
  }
  return r;
});
export const skipStepAction = async (input: unknown) => run((id) => onboarding.skipStep(id, input));
export const finishOnboardingAction = async () => run((id) => onboarding.finish(id));
