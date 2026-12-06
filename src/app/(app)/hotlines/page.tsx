import { Mail, Phone, Siren } from "lucide-react";
import { BackLink } from "@/components/ui/BackLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { HOTLINES } from "@/config/hotlines";
import { EMERGENCY_NUMBER } from "@/config/safety";
import { getT } from "@/lib/i18n/server";
import type { Key } from "@/lib/i18n/en";

export const metadata = { title: "Hotlines" };

export default async function HotlinesPage() {
  const t = await getT();
  return (
    <div className="space-y-6">
      <BackLink href="/home">{t("nav.home")}</BackLink>
      <PageHeader title={t("hotlines.title")} intro={t("hotlines.intro")} />

      <section className="notice notice-error items-center" aria-labelledby="em-h">
        <Siren size={24} className="shrink-0 text-coral-dark" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <h2 id="em-h" className="font-display text-lg font-bold">{t("hotlines.emergency")}</h2>
          <p className="text-sm">{t("hotlines.emergencySub")}</p>
        </div>
        <a href={`tel:${EMERGENCY_NUMBER}`} className="btn-primary shrink-0 px-5"><Phone size={18} aria-hidden="true" /> {EMERGENCY_NUMBER}</a>
      </section>

      <ul className="space-y-4">
        {HOTLINES.map((h) => (
          <li key={h.id} className="card space-y-3 p-5">
            <div>
              <h2 className="font-display text-lg font-bold">{h.name}</h2>
              <p className="text-sm text-ink-soft">{t(h.about as Key)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {h.numbers.map((n) => (
                <a key={n.tel} href={`tel:${n.tel}`} className="btn-secondary min-h-12 px-4" aria-label={`${t("hotlines.call")} ${h.name}${n.label ? ` (${n.label})` : ""}: ${n.display}`}>
                  <Phone size={18} aria-hidden="true" />
                  {n.label && <span className="text-xs font-extrabold uppercase text-ink-soft">{n.label}</span>}
                  {n.display}
                </a>
              ))}
              {h.email && (
                <a href={`mailto:${h.email}`} className="btn-ghost min-h-12 px-4"><Mail size={18} aria-hidden="true" /> {h.email}</a>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="text-sm text-ink-soft">{t("hotlines.note")}</p>
    </div>
  );
}
