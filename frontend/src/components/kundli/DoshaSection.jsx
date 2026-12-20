import { EXPLAIN, formatDate, t } from "@/lib/i18n";

function Status({ level, lang }) {
  const styles = {
    none: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    cancelled: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    mild: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    high: "bg-rose-500/10 text-rose-300 border-rose-500/30",
  };
  const label = { none: t("dosha.absent", lang), cancelled: t("dosha.cancelled", lang), mild: t("dosha.mild", lang), high: t("dosha.high", lang) }[level];
  return <span className={`text-xs px-3 py-1 rounded-full border ${styles[level]}`}>{label}</span>;
}

function Card({ id, level, lang, children }) {
  const e = EXPLAIN[lang][id];
  return (
    <div className="report-card rounded-2xl border border-slate-800 p-5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-serif text-lg text-white">{e.title}</h3>
        <Status level={level} lang={lang} />
      </div>
      {children}
      <p className="text-sm text-slate-400">{e.text}</p>
      {level !== "none" && <p className="text-sm text-slate-300">{e.remedy}</p>}
    </div>
  );
}

export default function DoshaSection({ doshas, lang }) {
  const x = EXPLAIN[lang];
  const { manglik, kaalSarp, sadeSati, pitra } = doshas;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card id="manglik" level={manglik.level} lang={lang}>
        <p className="text-sm text-slate-300">
          {t("dosha.marsFrom", lang)} {manglik.marsHouse.lagna} / {manglik.marsHouse.moon} / {manglik.marsHouse.venus}
        </p>
        {manglik.cancellations.length > 0 && <p className="text-sm text-sky-300">{manglik.cancellations.map((c) => x.reasons[c]).join(", ")}</p>}
      </Card>
      <Card id="kaal_sarp" level={kaalSarp.present ? "high" : "none"} lang={lang}>
        {kaalSarp.present && <p className="text-sm text-slate-300">{kaalSarp.type} Kaal Sarp</p>}
      </Card>
      <Card id="sade_sati" level={sadeSati.present ? "high" : sadeSati.dhaiya ? "mild" : "none"} lang={lang}>
        {sadeSati.present && <p className="text-sm text-amber-300">{x.phases[sadeSati.phase]}</p>}
        {sadeSati.dhaiya && <p className="text-sm text-amber-300">{x.dhaiya[sadeSati.dhaiya]}</p>}
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500 mb-1">{t("dosha.periods", lang)}</p>
          <ul className="text-sm text-slate-300 space-y-0.5 tabular-nums">
            {sadeSati.periods.map((p) => (
              <li key={p.start} className={p.current ? "text-amber-300" : ""}>
                {formatDate(p.start, lang)} – {formatDate(p.end, lang)} {p.current && `(${t("dosha.current", lang)})`}
              </li>
            ))}
          </ul>
        </div>
      </Card>
      <Card id="pitra" level={pitra.present ? "mild" : "none"} lang={lang}>
        {pitra.present && <p className="text-sm text-slate-300">{pitra.reasons.map((r) => x.reasons[r]).join(", ")}</p>}
      </Card>
    </div>
  );
}
