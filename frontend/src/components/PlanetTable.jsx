"use client";
import { Table, Compass, Activity } from "lucide-react";

export default function PlanetTable({ planets }) {
  return (
    <div className="bg-slate-900/40 rounded-3xl border border-slate-800 p-8 pt-6 backdrop-blur-md">
       <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <Compass className="text-amber-500 h-5 w-5" />
          </div>
          <h4 className="text-xl font-cinzel text-white leading-none">Planetary Strengths</h4>
       </div>
       
       <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-separate border-spacing-y-2">
            <thead>
              <tr className="text-slate-500 text-[10px] uppercase tracking-widest font-bold px-4">
                 <th className="px-4 pb-2">Planet</th>
                 <th className="px-4 pb-2">Sign</th>
                 <th className="px-4 pb-2">House</th>
                 <th className="px-4 pb-2 text-right">Degree</th>
              </tr>
            </thead>
            <tbody>
              {planets.map((p, i) => (
                <tr key={i} className="bg-slate-950/40 group hover:bg-slate-950/80 transition-all rounded-xl border border-white/5">
                  <td className="px-4 py-4 rounded-l-xl font-bold text-slate-200">
                     <span className={p.is_retrograde ? 'text-rose-400' : ''}>{p.name} {p.is_retrograde && '(R)'}</span>
                  </td>
                  <td className="px-4 py-4 text-amber-500/80 font-cinzel">{p.sign}</td>
                  <td className="px-4 py-4 text-slate-400 font-mono">House {p.house}</td>
                  <td className="px-4 py-4 text-right rounded-r-xl font-mono text-xs text-slate-500">{p.degree}°</td>
                </tr>
              ))}
            </tbody>
          </table>
       </div>
    </div>
  );
}
