/** A titled report section; avoids page breaks inside when printed. */
export default function Section({ id, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`${className} report-section scroll-mt-24 bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-5`}>
      <h2 className="text-2xl font-serif font-bold text-gold">{title}</h2>
      {intro && <p className="text-sm text-slate-400 max-w-3xl">{intro}</p>}
      {children}
    </section>
  );
}

export function Facts({ items }) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 text-sm">
      {items.filter(([, v]) => v !== undefined && v !== null && v !== "").map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 border-b border-slate-800/80 pb-2">
          <dt className="text-slate-400">{label}</dt>
          <dd className="text-white text-right font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
