import { Heart, MessageSquare, Flame, Target } from "lucide-react";

const DetailItem = ({ icon: Icon, title, content }) => (
  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
    <div className="flex items-center gap-2 text-rose-300 font-cinzel text-sm uppercase tracking-wider">
       <Icon size={16} /> {title}
    </div>
    <p className="text-slate-400 text-sm leading-relaxed italic">
      {content}
    </p>
  </div>
);

export default function CompatibilitySection({ person1, person2, compatibility, report }) {
  if (!compatibility) return null;

  const score = compatibility.score;
  const details = report.compatibility_details || {};

  const getScoreColor = (s) => {
    if (s >= 80) return "text-emerald-400";
    if (s >= 60) return "text-amber-400";
    return "text-rose-400";
  };

  const getScoreBg = (s) => {
    if (s >= 80) return "bg-emerald-400";
    if (s >= 60) return "bg-amber-400";
    return "bg-rose-400";
  };

  return (
    <div className="space-y-12">
      {/* Main Score & Summary */}
      <div className="bg-gradient-to-br from-rose-950/20 to-slate-950/20 border border-rose-900/20 p-8 lg:p-12 rounded-[2.5rem] backdrop-blur-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <Heart size={120} className="text-rose-500" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center text-center md:text-left">
          {/* Score Circle */}
          <div className="flex-shrink-0 space-y-4">
            <div className={`relative w-40 h-40 rounded-full border-4 border-slate-800 flex items-center justify-center`}>
              <div className="text-5xl font-cinzel font-bold text-white tracking-widest leading-none">
                {score}<span className="text-lg opacity-30">%</span>
              </div>
              <div className={`absolute -inset-1 rounded-full border-2 ${getScoreBg(score)} opacity-20 animate-ping`}></div>
            </div>
            <p className={`text-xs uppercase tracking-[0.4em] font-bold ${getScoreColor(score)}`}>Harmony Index</p>
          </div>

          <div className="flex-grow space-y-6">
            <div className="flex items-center justify-center md:justify-start gap-4 text-xs font-bold font-cinzel text-slate-400 uppercase tracking-widest">
               <span className="px-4 py-2 bg-white/5 rounded-xl border border-white/10">{person1.name}</span>
               <span className="text-rose-500 animate-pulse text-xl">♥</span>
               <span className="px-4 py-2 bg-white/5 rounded-xl border border-white/10">{person2.name}</span>
            </div>
            <h3 className="text-2xl font-cinzel text-white leading-tight">Match Summary</h3>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base border-t border-rose-900/10 pt-6">
              {report.compatibility_desc}
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DetailItem 
          icon={MessageSquare} 
          title="Communication" 
          content={details.communication} 
        />
        <DetailItem 
          icon={Flame} 
          title="Emotional Bond" 
          content={details.emotional_bond} 
        />
        <DetailItem 
          icon={Target} 
          title="Shared Goals" 
          content={details.shared_goals} 
        />
      </div>
    </div>
  );
}
