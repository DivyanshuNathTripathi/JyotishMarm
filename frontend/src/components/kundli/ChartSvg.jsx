import { name, planetShort } from "@/lib/i18n";

const SIGN_INDEX = { Aries: 1, Taurus: 2, Gemini: 3, Cancer: 4, Leo: 5, Virgo: 6, Libra: 7, Scorpio: 8, Sagittarius: 9, Capricorn: 10, Aquarius: 11, Pisces: 12 };

// North Indian layout on a 400×400 square: house 1 is the top diamond, then counter-clockwise.
const HOUSES = [
  { points: "200,0 300,100 200,200 100,100", label: [200, 85], sign: [200, 172] },
  { points: "0,0 200,0 100,100", label: [100, 38], sign: [100, 82] },
  { points: "0,0 100,100 0,200", label: [36, 100], sign: [80, 100] },
  { points: "0,200 100,100 200,200 100,300", label: [92, 200], sign: [175, 200] },
  { points: "0,200 100,300 0,400", label: [36, 300], sign: [80, 300] },
  { points: "0,400 100,300 200,400", label: [100, 362], sign: [100, 318] },
  { points: "200,400 100,300 200,200 300,300", label: [200, 315], sign: [200, 228] },
  { points: "200,400 300,300 400,400", label: [300, 362], sign: [300, 318] },
  { points: "400,400 300,300 400,200", label: [364, 300], sign: [320, 300] },
  { points: "400,200 300,300 200,200 300,100", label: [308, 200], sign: [225, 200] },
  { points: "400,200 300,100 400,0", label: [364, 100], sign: [320, 100] },
  { points: "400,0 300,100 200,0", label: [300, 38], sign: [300, 82] },
];

/**
 * North Indian style chart. `houses` is a list of 12 { house, sign, occupants }.
 * `retro` is the set of retrograde planet names (marked with ℞-style asterisk).
 */
export default function ChartSvg({ houses, title, lang = "en", retro = new Set(), size = 360 }) {
  return (
    <figure className="report-chart">
      <svg viewBox="-4 -4 408 408" width="100%" style={{ maxWidth: size }} role="img" aria-label={title} className="mx-auto block">
        <rect x="0" y="0" width="400" height="400" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold/60" />
        {HOUSES.map((h, i) => {
          const data = houses[i];
          const occupants = data?.occupants || [];
          const rows = [];
          for (let r = 0; r < occupants.length; r += 3) rows.push(occupants.slice(r, r + 3));
          const [x, y] = h.label;
          const top = y - ((rows.length - 1) * 16) / 2;
          return (
            <g key={i}>
              <polygon points={h.points} fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold/60" />
              <text x={h.sign[0]} y={h.sign[1]} textAnchor="middle" dominantBaseline="middle" fontSize="12" className="fill-slate-500">
                {SIGN_INDEX[data?.sign] ?? ""}
              </text>
              {rows.map((row, r) => (
                <text key={r} x={x} y={top + r * 16} textAnchor="middle" dominantBaseline="middle" fontSize="14" fontWeight="700" className="fill-amber-300">
                  {row.map((p) => `${planetShort(p, lang)}${retro.has(p) ? "*" : ""}`).join(" ")}
                </text>
              ))}
              {i === 0 && (
                <text x="200" y="52" textAnchor="middle" fontSize="11" className="fill-slate-400">
                  {lang === "hi" ? "लग्न" : "Asc"}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {title && <figcaption className="text-center text-sm font-serif text-gold mt-2">{title}</figcaption>}
      <p className="sr-only">{houses.map((h) => `${h.house}: ${name("sign", h.sign, lang)} ${h.occupants.join(", ")}`).join("; ")}</p>
    </figure>
  );
}
