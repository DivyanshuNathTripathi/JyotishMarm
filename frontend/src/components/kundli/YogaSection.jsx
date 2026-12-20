import { EXPLAIN, name, t } from "@/lib/i18n";

export default function YogaSection({ yogas, lang }) {
  const x = EXPLAIN[lang];
  if (!yogas.length) return <p className="text-slate-400 text-sm">{t("yoga.none", lang)}</p>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {yogas.map((y, i) => {
        const e = x.yogas[y.id];
        return (
          <div key={`${y.id}-${i}`} className="report-card rounded-2xl border border-slate-800 p-5 space-y-2">
            <div className="flex justify-between gap-3">
              <h3 className="font-serif text-lg text-white">{e?.title || y.id}</h3>
              <span className="text-xs text-gold">{y.planets.map((p) => name("planet", p, lang)).join(" + ")}</span>
            </div>
            <p className="text-sm text-slate-400">{e?.text}</p>
            {y.id === "kemadruma" && y.detail.cancelled && <p className="text-sm text-sky-300">{x.kemadrumaCancelled}</p>}
          </div>
        );
      })}
    </div>
  );
}
