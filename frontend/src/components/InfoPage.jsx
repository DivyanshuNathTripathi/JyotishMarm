import PageHeader from "@/components/PageHeader";

/** Layout for simple text pages (About, FAQ, Privacy, Terms...). */
export default function InfoPage({ title, intro, updated, children }) {
  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 font-sans flex flex-col">
      <PageHeader />
      <main className="flex-1 max-w-3xl mx-auto px-6 py-16 w-full">
        <h1 className="text-4xl font-serif font-bold text-white">{title}</h1>
        {intro && <p className="mt-4 text-slate-400">{intro}</p>}
        {updated && <p className="mt-2 text-xs text-slate-500">Last updated: {updated}</p>}
        <div className="mt-10 space-y-8 text-slate-300 leading-relaxed [&_h2]:font-serif [&_h2]:text-xl [&_h2]:text-gold [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_a]:text-gold [&_a:hover]:underline">
          {children}
        </div>
      </main>
    </div>
  );
}
