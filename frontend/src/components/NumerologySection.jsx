import { Hash, Zap } from "lucide-react";

export default function NumerologySection({ numerology, report }) {
  const { p1 } = numerology;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700 delay-200">
      <div className="flex items-center gap-3 mb-2 px-2">
        <div className="p-2 bg-amber-500/10 rounded-lg">
          <Hash className="text-amber-500 h-5 w-5" />
        </div>
        <h3 className="text-2xl font-cinzel text-white leading-none">Numerology Profile</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mulyank */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/20 to-indigo-500/20 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative bg-slate-900/80 border border-slate-800 p-8 rounded-3xl backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500">Mulyank (Birth Number)</span>
              <div className="text-4xl font-cinzel text-amber-500 font-bold drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]">{p1.mulyank}</div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed border-t border-slate-800/50 pt-5">
              {report.mulyank_desc || `Number ${p1.mulyank} represents your core personality and the energy you were born with.`}
            </p>
          </div>
        </div>

        {/* Bhagyank */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative bg-slate-900/80 border border-slate-800 p-8 rounded-3xl backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500">Bhagyank (Life Path)</span>
              <div className="text-4xl font-cinzel text-indigo-400 font-bold drop-shadow-[0_0_15px_rgba(129,140,248,0.3)]">{p1.bhagyank}</div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed border-t border-slate-800/50 pt-5">
              {report.bhagyank_desc || `Number ${p1.bhagyank} defines your life's purpose and the destiny you are meant to fulfill.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
