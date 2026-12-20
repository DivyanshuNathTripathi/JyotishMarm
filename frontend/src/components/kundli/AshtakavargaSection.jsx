import { name, t } from "@/lib/i18n";

const PLANETS = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"];

export default function AshtakavargaSection({ av, lang }) {
  const cell = "py-1.5 px-1 text-center tabular-nums";
  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-800">
              <th className="text-left py-2 pr-2">{t("table.planet", lang)}</th>
              {av.signs.map((s) => <th key={s} className={cell}>{name("sign", s, lang).slice(0, lang === "hi" ? 4 : 3)}</th>)}
              <th className={cell}>{t("match.total", lang)}</th>
            </tr>
          </thead>
          <tbody>
            {PLANETS.map((p) => (
              <tr key={p} className="border-b border-slate-800/60 text-slate-300">
                <td className="py-1.5 pr-2 text-white">{name("planet", p, lang)}</td>
                {av.bhinna[p].map((n, i) => <td key={i} className={cell}>{n}</td>)}
                <td className={`${cell} text-slate-400`}>{av.bhinna[p].reduce((a, b) => a + b, 0)}</td>
              </tr>
            ))}
            <tr className="font-bold">
              <td className="py-2 pr-2 text-gold">{t("av.sarva", lang)}</td>
              {av.sarva.map((n, i) => (
                <td key={i} className={`${cell} ${n >= 28 ? "text-emerald-400" : n < 25 ? "text-rose-400" : "text-white"}`}>{n}</td>
              ))}
              <td className={`${cell} text-gold`}>{av.total}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">
        <span className="text-emerald-400">■</span> 28+ {t("av.strong", lang)} &nbsp; <span className="text-rose-400">■</span> &lt;25 {t("av.weak", lang)}
      </p>
    </div>
  );
}
