import { Heart, Briefcase, Activity, User, ShieldAlert } from "lucide-react";

const Section = ({ title, icon: Icon, content, color = "amber" }) => (
  <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm group hover:border-slate-700 transition-all duration-500">
    <div className="flex items-center gap-4 mb-6">
      <div className={`p-4 bg-${color}-500/10 rounded-2xl group-hover:scale-110 transition-transform duration-500`}>
        <Icon className={`text-${color}-500 h-6 w-6`} />
      </div>
      <h3 className="text-2xl font-cinzel text-white leading-none">{title}</h3>
    </div>
    <div className="text-slate-300 leading-relaxed text-sm lg:text-base">
      {typeof content === 'object' ? JSON.stringify(content) : content}
    </div>
  </div>
);

export default function AIReport({ report }) {
  return (
    <div className="space-y-12">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        <Section title="Personality" icon={User} content={report.personality} color="blue" />
        <Section title="Career Path" icon={Briefcase} content={report.career} color="amber" />
        <Section title="Love & Harmony" icon={Heart} content={report.love} color="rose" />
        <Section title="Vitality" icon={Activity} content={report.health} color="emerald" />
      </div>

      {/* Remedies */}
      <div className="bg-indigo-950/20 border border-indigo-900/20 rounded-[2.5rem] p-8 lg:p-12">
        <div className="flex items-center gap-4 mb-8 text-center justify-center">
            <h3 className="text-2xl font-cinzel text-white flex items-center gap-3">
               <ShieldAlert className="text-indigo-400" /> Practical Remedies
            </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {(report.remedies && report.remedies.length > 0) ? report.remedies.map((remedy, idx) => (
             <div key={idx} className="flex items-center gap-4 p-4 bg-slate-950/40 rounded-2xl border border-white/5 group">
                <span className="text-indigo-500 font-bold font-mono group-hover:rotate-12 transition-transform">#0{idx+1}</span>
                <span className="text-slate-200 text-sm font-medium leading-tight">{remedy}</span>
             </div>
           )) : (
             <p className="text-slate-500 italic text-center col-span-2">Analyzing specific remedies for your chart...</p>
           )}
        </div>
      </div>
    </div>
  );
}
