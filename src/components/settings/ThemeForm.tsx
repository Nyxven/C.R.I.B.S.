"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateSettingsAction } from "@/features/account/actions";
import { Feedback } from "@/components/ui/Feedback";
import { THEME_CHOICES, type Theme } from "@/lib/domain/theme";

/** Light, Dark or Match my phone. Saves on tap, then refreshes so the whole app changes; goes back if saving fails. */
export function ThemeForm({ initial }: { initial: Theme }) {
  const router = useRouter();
  const [value, setValue] = useState<Theme>(initial);
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const choose = (next: Theme) => {
    if (next === value) return;
    const before = value;
    setValue(next); setMsg(null);
    start(async () => {
      const r = await updateSettingsAction({ theme: next });
      if (r.ok) { setMsg({ ok: true, text: "Saved." }); router.refresh(); }
      else { setValue(before); setMsg({ ok: false, text: r.error }); }
    });
  };

  return (
    <fieldset className="space-y-3" disabled={pending}>
      <legend className="sr-only">Light or dark</legend>
      <div className="list-group">
        {THEME_CHOICES.map((c) => (
          <label key={c.value} className="list-row cursor-pointer">
            <input type="radio" name="theme" className="h-5 w-5 shrink-0 accent-brand" checked={value === c.value} onChange={() => choose(c.value)} />
            <span aria-hidden="true" className={`h-9 w-9 shrink-0 rounded-xl border-2 border-line ${c.value === "dark" ? "bg-[#15121C]" : c.value === "light" ? "bg-[#FFF8F1]" : "bg-[linear-gradient(135deg,#FFF8F1_50%,#15121C_50%)]"}`} />
            <span className="min-w-0 flex-1"><span className="row-title block">{c.label}</span><span className="row-sub block">{c.sub}</span></span>
          </label>
        ))}
      </div>
      <Feedback kind={msg?.ok ? "success" : "error"} message={msg?.text} />
    </fieldset>
  );
}
