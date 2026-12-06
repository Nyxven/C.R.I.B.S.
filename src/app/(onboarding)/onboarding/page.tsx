import { redirect } from "next/navigation";
import { getSession } from "@/server/auth/session";
import { loadOnboarding } from "@/server/onboarding/service";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { brand } from "@/config/brand";
import { getLocale } from "@/lib/i18n/server";

export const metadata = { title: "Set up your profile" };

export default async function OnboardingPage() {
  const session = await getSession();
  if (!session) redirect("/sign-in");
  const [initial, locale] = await Promise.all([loadOnboarding(session.user.id, session.user.name), getLocale()]);
  initial.data.language = locale; // the language this phone already uses (the sign-up screens set it)
  return <OnboardingFlow initial={initial} tagName={brand.tagName} />;
}
