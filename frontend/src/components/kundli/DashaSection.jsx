import { formatDate, name, t } from "@/lib/i18n";

export default function DashaSection({ dasha, lang }) {
  const nowIso = new Date().toISOString();
  const isNow = (p) => p.start <= nowIso && nowIso < p.end;
  const c = dasha.current;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {c && [["dasha.maha", c.maha], ["dasha.antar", c.antar], ["dasha.pratyantar", c.pratyantar]].map(([k, lord]) => (
          <div key={k} className="rounded-2xl border border-gold/30 bg-gold/5 p-4">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">{t("dasha.current", lang)} · {t(k, lang)}</p>
            <p className="text-xl font-serif text-white mt-1">{name("planet", lord, lang)}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-400">
        {t("dasha.balance", lang)}: <span className="text-white">{name("planet", dasha.balanceAtBirth.lord, lang)} – {dasha.balanceAtBirth.years} {t("dasha.years", lang)}</span>
      </p>
      <div className="space-y-2">
        {dasha.mahadashas.map((m) => (
          <details key={m.start} open={isNow(m)} className={`rounded-xl border ${isNow(m) ? "border-gold/40 bg-gold/5" : "border-slate-800"} px-4 py-3`}>
            <summary className="cursor-pointer flex flex-wrap justify-between gap-2 text-sm">
              <span className="font-serif text-white">{name("planet", m.lord, lang)} {t("dasha.maha", lang)} <span className="text-slate-500">({m.years} {t("dasha.years", lang)})</span></span>
              <span className="text-slate-400 tabular-nums">{formatDate(m.start, lang)} – {formatDate(m.end, lang)}</span>
            </summary>
            <table className="w-full text-sm mt-3">
              <tbody>
                {m.periods.map((a) => (
                  <tr key={a.start} className={isNow(a) ? "text-amber-300" : "text-slate-300"}>
                    <td className="py-1 pr-4">{name("planet", m.lord, lang)} / {name("planet", a.lord, lang)}</td>
                    <td className="py-1 text-right tabular-nums">{formatDate(a.start, lang)} – {formatDate(a.end, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        ))}
      </div>
    </div>
  );
}
