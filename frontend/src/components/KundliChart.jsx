import { Compass } from "lucide-react";

export default function KundliChart({ data }) {
  if (!data || !data.houses || !data.planets) {
    return (
      <div className="bg-slate-900/60 p-12 rounded-3xl border border-slate-800 flex items-center justify-center italic text-slate-500">
        Loading technical details...
      </div>
    );
  }
  const { ascendant, planets, houses } = data;

  return (
    <div className="bg-slate-900/60 p-6 lg:p-8 rounded-3xl border border-slate-800 shadow-2xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-indigo-500/10 rounded-lg">
          <Compass className="text-indigo-400 h-5 w-5" />
        </div>
        <h3 className="text-2xl font-cinzel text-white leading-none">Kundli Chart Details</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-indigo-300/60 uppercase text-[10px] tracking-[0.2em] font-bold border-b border-slate-800">
              <th className="pb-4 pt-1">House / Sign</th>
              <th className="pb-4 pt-1">Planetary Occupants</th>
              <th className="pb-4 pt-1 text-right">Owner Sign</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {houses.map((h, idx) => (
              <tr key={idx} className="group hover:bg-white/[0.02] transition-colors">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <span className="text-indigo-400 font-bold bg-indigo-400/10 px-2 py-1 rounded text-xs">H{h.house}</span>
                    <span className="text-slate-100 font-medium">{h.sign}</span>
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex flex-wrap gap-2">
                    {h.occupants.length > 0 ? h.occupants.map((p, i) => (
                      <span key={i} className="px-2 py-1 bg-amber-500/10 text-amber-500 text-[11px] rounded border border-amber-500/20 font-bold uppercase tracking-wider">
                        {p}
                      </span>
                    )) : (
                      <span className="text-slate-600 text-xs italic">Empty</span>
                    )}
                  </div>
                </td>
                <td className="py-4 text-right text-slate-500 text-xs font-cinzel uppercase">
                  {h.sign}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Ascendant Info */}
      <div className="mt-8 pt-8 border-t border-slate-800 flex justify-between items-center text-sm">
        <span className="text-slate-500">Lagna / Ascendant:</span>
        <span className="text-amber-500 font-bold font-cinzel uppercase tracking-widest bg-amber-500/5 px-4 py-2 rounded-xl border border-amber-500/10">
          {ascendant.sign} ({parseFloat(ascendant.degree || 0).toFixed(2)}°)
        </span>
      </div>
    </div>
  );
}
