"use client";
import Link from "next/link";
import { Compass, Sparkles, Newspaper, Calendar, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const articles = [
    {
      id: 1,
      title: "Saturn's Transit in Aquarius: The Epoch of Discipline",
      category: "Planetary Transits",
      date: "May 28, 2026",
      desc: "Saturn's ongoing journey through Aquarius demands structural integrity, technological discipline, and humanitarian focus. Discover what this means for your ascendant."
    },
    {
      id: 2,
      title: "Unlocking Ketu in Virgo: The Path to Spiritual Detachment",
      category: "Spiritual Growth",
      date: "April 15, 2026",
      desc: "Ketu in the sign of analytical Virgo triggers severe self-reflection and challenges standard routines. Learn to channel Ketu's energy for profound spiritual grounding."
    },
    {
      id: 3,
      title: "Vedic Compatibility: Why Mulyank 2 and 6 Harmonize Naturally",
      category: "Love Compatibility",
      date: "March 02, 2026",
      desc: "An in-depth analysis of Venus-governed Number 6 and Moon-governed Number 2 relationship compatibility. Learn about their dynamic spiritual attraction."
    }
  ];

  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 font-sans selection:bg-gold selection:text-slate-900 flex flex-col">
      <header className="border-b border-gold/10 px-6 py-4 bg-[#030712]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-8 h-8 border border-gold rounded-full bg-[#050B14] flex items-center justify-center">
              <span className="text-gold text-xs font-serif">✦</span>
            </div>
            <span className="font-serif text-sm font-bold tracking-[0.15em] text-white">JYOTISH MARM</span>
          </Link>
          <Link href="/" className="text-xs uppercase tracking-widest hover:text-gold text-slate-400 transition-colors">
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-6 py-16 w-full space-y-12">
        <div className="text-center space-y-4">
          <Newspaper className="h-10 w-10 text-gold mx-auto animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Astrology Blog & Cosmic Updates
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm md:text-base">
            Stay aligned with cosmic timelines. Read premium editorial articles detailing transits, eclipses, and numerology cycles.
          </p>
        </div>

        {/* Editorial articles list */}
        <div className="space-y-8">
          {articles.map((art) => (
            <article key={art.id} className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 space-y-4 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-gold/50"></div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="uppercase text-gold font-bold font-serif tracking-widest">{art.category}</span>
                <span className="text-slate-600 font-bold">•</span>
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {art.date}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-white group-hover:text-gold transition-colors">
                  {art.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">{art.desc}</p>
              </div>
              <Link href="#" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-gold hover:text-white transition-colors pt-2">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </article>
          ))}
        </div>
      </main>

      <footer className="border-t border-gold/10 py-8 text-center text-xs text-slate-600 mt-auto">
        <p>© 2026 Jyotish Marm. Crafted for the Modern Soul.</p>
      </footer>
    </div>
  );
}
