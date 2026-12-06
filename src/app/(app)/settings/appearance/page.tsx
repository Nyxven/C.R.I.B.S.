import { notFound } from "next/navigation";
import { BackLink } from "@/components/ui/BackLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { TextSizeForm } from "@/components/settings/TextSizeForm";
import { ThemeForm } from "@/components/settings/ThemeForm";
import { getPreferences } from "@/server/account/service";
import { getSession } from "@/server/auth/session";

export const metadata = { title: "Appearance" };

export default async function Page() {
  const session = await getSession();
  if (!session) notFound();
  const prefs = await getPreferences(session.user.id);
  return (
    <div className="space-y-6">
      <BackLink href="/settings">Settings</BackLink>
      <PageHeader title="Appearance" intro="Choose light or dark, and how big the words are. It applies on every screen and on every device you sign in to." />
      <section aria-labelledby="theme-h" className="space-y-2">
        <h2 id="theme-h" className="section-label">Light or dark</h2>
        <ThemeForm initial={prefs.theme} />
      </section>
      <section aria-labelledby="size-h" className="space-y-2">
        <h2 id="size-h" className="section-label">Text size</h2>
        <TextSizeForm initial={prefs.textSize} />
      </section>
    </div>
  );
}
