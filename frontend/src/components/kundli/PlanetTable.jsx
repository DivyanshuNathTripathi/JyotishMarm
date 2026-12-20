import { name, t } from "@/lib/i18n";

const DIGNITY_COLOR = { exalted: "text-emerald-400", own: "text-emerald-300", debilitated: "text-rose-400", enemy: "text-rose-300" };

export default function PlanetTable({ ascendant, planets, lang }) {
  const rows = [{ ...ascendant, name: "Ascendant", house: 1 }, ...planets];
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-800">
            {["table.planet", "table.sign", "table.degree", "table.house", "table.nakshatra", "table.pada", "table.lord", "table.dignity"].map((k) => (
              <th key={k} className="py-2 pr-4 font-semibold">{t(k, lang)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.name} className="border-b border-slate-800/60">
              <td className="py-2 pr-4 text-white font-medium">
                {p.name === "Ascendant" ? t("basic.lagna", lang) : name("planet", p.name, lang)}
                {p.is_retrograde && p.name !== "Rahu" && p.name !== "Ketu" && <span className="ml-1 text-amber-400" title="Retrograde">R</span>}
              </td>
              <td className="py-2 pr-4">{name("sign", p.sign, lang)}</td>
              <td className="py-2 pr-4 tabular-nums">{toDms(Number(p.degree))}</td>
              <td className="py-2 pr-4 tabular-nums">{p.house}</td>
              <td className="py-2 pr-4">{name("nakshatra", p.nakshatra?.name, lang)}</td>
              <td className="py-2 pr-4 tabular-nums">{p.nakshatra?.pada}</td>
              <td className="py-2 pr-4">{name("planet", p.nakshatra?.lord, lang)}</td>
              <td className={`py-2 pr-4 ${DIGNITY_COLOR[p.dignity] || ""}`}>{p.dignity ? name("dignity", p.dignity, lang) : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-slate-500 mt-2">{t("table.retro", lang)}</p>
    </div>
  );
}

export function toDms(deg) {
  const d = Math.floor(deg);
  const mFloat = (deg - d) * 60;
  const m = Math.floor(mFloat);
  const s = Math.floor((mFloat - m) * 60);
  return `${d}° ${String(m).padStart(2, "0")}′ ${String(s).padStart(2, "0")}″`;
}
