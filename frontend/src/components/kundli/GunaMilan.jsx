import { attribute, name, t } from "@/lib/i18n";

const MANGLIK_LABEL = {
  en: { none: "Not Manglik", mild: "Mildly Manglik", high: "Manglik", cancelled: "Manglik (cancelled)" },
  hi: { none: "मांगलिक नहीं", mild: "आंशिक मांगलिक", high: "मांगलिक", cancelled: "मांगलिक (भंग)" },
};

/** The eight kootas with each person's attribute and the points scored. */
export default function GunaMilan({ result, lang }) {
  const { gunaMilan: g, manglik, person1, person2 } = result;
  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-800">
              <th className="py-2 pr-4">{t("match.koota", lang)}</th>
              <th className="py-2 pr-4">{person1.name}</th>
              <th className="py-2 pr-4">{person2.name}</th>
              <th className="py-2 text-right">{t("match.points", lang)}</th>
            </tr>
          </thead>
          <tbody>
            {g.kootas.map((k) => (
              <tr key={k.id} className="border-b border-slate-800/60">
                <td className="py-2 pr-4 text-white">{name("koota", k.id, lang)}</td>
                <td className="py-2 pr-4 text-slate-300">{attribute(k.boy, lang)}</td>
                <td className="py-2 pr-4 text-slate-300">{attribute(k.girl, lang)}</td>
                <td className={`py-2 text-right tabular-nums font-bold ${k.points === 0 ? "text-rose-400" : k.points === k.max ? "text-emerald-400" : "text-amber-300"}`}>
                  {k.points} / {k.max}
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan={3} className="py-3 text-gold font-serif text-base">{t("match.total", lang)}</td>
              <td className="py-3 text-right text-gold font-bold text-base tabular-nums">{g.total} / {g.max}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {(g.nadiDosha || g.bhakootDosha) && (
        <div className="space-y-2">
          {g.nadiDosha && <p className="text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-4 py-3">{t("match.nadiDosha", lang)}</p>}
          {g.bhakootDosha && <p className="text-sm text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-3">{t("match.bhakootDosha", lang)}</p>}
        </div>
      )}

      <div className="rounded-2xl border border-slate-800 p-5 space-y-2">
        <h3 className="font-serif text-lg text-white">{t("match.manglik", lang)}</h3>
        <p className="text-sm text-slate-300">{person1.name}: {MANGLIK_LABEL[lang][manglik.boy]} · {person2.name}: {MANGLIK_LABEL[lang][manglik.girl]}</p>
        <p className={`text-sm ${manglik.compatible ? "text-emerald-300" : "text-amber-300"}`}>
          {manglik.compatible ? t("match.manglikOk", lang) : t("match.manglikBad", lang)}
        </p>
      </div>
    </div>
  );
}
