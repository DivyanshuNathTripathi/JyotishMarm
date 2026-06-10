import { 
  Heart, 
  Briefcase, 
  Activity, 
  User, 
  ShieldAlert, 
  Sparkles,
  SearchCode
} from "lucide-react";

const Section = ({ title, icon: Icon, content, color = "amber" }) => (
  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 lg:p-8 backdrop-blur-sm">
    <div className="flex items-center gap-4 mb-4">
      <div className={`p-3 bg-${color}-500/10 rounded-xl`}>
        <Icon className={`text-${color}-500 h-6 w-6`} />
      </div>
      <h3 className="text-xl font-cinzel text-white leading-none">{title}</h3>
    </div>
    <p className="text-slate-300 leading-relaxed text-sm lg:text-base">
      {content}
    </p>
  </div>
);

export default function ReportDisplay({ data }) {
  const { userData, planets, houses, report } = data;

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Header Summary */}
      <div className="text-center space-y-4">
        <Sparkles className="mx-auto h-8 w-8 text-amber-500 opacity-50" />
        <h2 className="text-3xl font-cinzel text-white">Astrological Decree for {userData.name}</h2>
        <p className="text-slate-400">
          Born in {userData.pob} on {new Date(userData.dob).toLocaleDateString()} at {userData.tob}
        </p>
      </div>

      {/* Main Report Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <Section title="Personality" icon={User} content={report.personality} color="blue" />
        <Section title="Career & Finance" icon={Briefcase} content={report.career} color="amber" />
        <Section title="Love & Marriage" icon={Heart} content={report.love} color="rose" />
        <Section title="Health" icon={Activity} content={report.health} color="emerald" />
      </div>

      {/* Remedies Section */}
      <div className="bg-amber-950/20 border border-amber-900/30 rounded-2xl p-6 lg:p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-amber-500/10 rounded-xl">
            <ShieldAlert className="text-amber-500 h-6 w-6" />
          </div>
          <h3 className="text-xl font-cinzel text-white">Remedies & Advice</h3>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(report.remedies || []).map((remedy, idx) => (
            <li key={idx} className="flex items-start gap-3 text-slate-300">
              <span className="text-amber-500 mt-1">•</span> {remedy}
            </li>
          ))}
        </ul>
      </div>

      {/* Basic Chart Details (Bonus) */}
      <div className="bg-slate-900/60 p-8 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3 mb-6">
          <SearchCode className="text-indigo-400" />
          <h3 className="text-xl font-cinzel">Technical Chart Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="pb-3 text-indigo-400 font-medium">Planet</th>
                <th className="pb-3 text-indigo-400 font-medium">Zodiac Sign</th>
                <th className="pb-3 text-indigo-400 font-medium">Degree</th>
              </tr>
            </thead>
            <tbody>
              {planets.map((p, idx) => (
                <tr key={idx} className="border-b border-slate-800 last:border-0 hover:bg-white/5 transition-colors">
                  <td className="py-3 font-medium text-white">{p.name}</td>
                  <td className="py-3">{p.sign}</td>
                  <td className="py-3">{p.degree.toFixed(2)}°</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
