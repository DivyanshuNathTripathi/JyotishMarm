"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Sparkles, Moon, Sun, Table, Compass } from "lucide-react";

// Components
import KundliChart from "@/components/KundliChart";
import NorthIndianChart from "@/components/NorthIndianChart";
import PlanetTable from "@/components/PlanetTable";
import AIReport from "@/components/AIReport";
import NumerologySection from "@/components/NumerologySection";
import CompatibilitySection from "@/components/CompatibilitySection";

export default function ResultPage() {
  const [data, setData] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const storedData = localStorage.getItem("kundli_result");
    if (!storedData) {
      router.push("/kundli");
      return;
    }
    // localStorage is only readable in the browser, so it is loaded after the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setData(JSON.parse(storedData));
  }, [router]);

  if (!data) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
       <div className="w-10 h-10 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
    </div>
  );

  const { astrology, numerology, compatibility, report, person1, person2 } = data;
  const { panchang, ascendant, planets, houses } = astrology;

  return (
    <div className="min-h-screen bg-slate-950 pb-24 selection:bg-amber-500/30">
      {/* Top Navbar area */}
      <div className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-4 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link 
              href="/kundli" 
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs font-cinzel font-bold tracking-widest"
            >
              <ArrowLeft size={14} /> New Analysis
            </Link>
            <div className="text-amber-500 font-cinzel font-bold text-sm tracking-tighter">
                JYOTISH<span className="text-white opacity-80">MARM</span>
            </div>
            <div className="w-20"></div> {/* Spacer */}
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 mt-12 space-y-20">
        
        {/* Header Branding */}
        <div className="text-center space-y-4">
           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs text-amber-500 font-bold font-cinzel tracking-widest mb-4">
              <Sparkles size={12} /> Divine Result
           </div>
           <h1 className="text-4xl md:text-5xl font-cinzel text-white drop-shadow-sm">The Astrality of {person1.name}</h1>
           <p className="text-slate-500 text-sm md:text-base font-lora italic opacity-60">
             Vedic insights calculated from the cosmos at your moment of arrival.
           </p>
        </div>

        {/* 1. Compatibility Section (PRIORITY) */}
        {person2 && (
          <section id="compatibility">
             <div className="text-center mb-10">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-rose-500 mb-4 block">Relationship Synergy</span>
                <h3 className="text-4xl font-cinzel text-white drop-shadow-sm">Love Compatibility</h3>
             </div>
             <CompatibilitySection 
               person1={person1} 
               person2={person2} 
               compatibility={compatibility} 
               report={report} 
             />
          </section>
        )}

        {/* 2. Numerology Section */}
        <section id="numerology">
           <NumerologySection numerology={numerology} report={report} />
        </section>

        {/* 3. Kundli Section (Hide in Match Making) */}
        {!person2 && (
          <section id="kundli" className="space-y-10">
             <div className="flex items-center gap-3 mb-2 px-2">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  <Sparkles className="text-amber-500 h-5 w-5" />
                </div>
                <h3 className="text-2xl font-cinzel text-white leading-none">Vedic Birth Chart</h3>
                <p className="text-slate-400 mt-2 font-cinzel text-sm uppercase tracking-widest flex items-center gap-2">
            <Sun size={14} className="text-amber-500" /> {panchang.nakshatra} Nakshatra • {panchang.rashi} Rashi
          </p>
        </div>

        {/* Global Panchang Info */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
           {[
             { label: 'Tithi', val: panchang.tithi },
             { label: 'Yoga', val: panchang.yoga },
             { label: 'Karana', val: panchang.karana },
             { label: 'Lagna', val: ascendant.sign }
           ].map((item, i) => (
             <div key={i} className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 text-center">
                <div className="text-[10px] uppercase text-slate-500 font-bold mb-1 tracking-tighter">{item.label}</div>
                <div className="text-amber-500 font-cinzel font-bold text-sm tracking-wide">{item.val}</div>
             </div>
           ))}
        </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <NorthIndianChart houses={houses} />
              <PlanetTable planets={planets} />
           </div>
           <div className="mt-10">
              <KundliChart data={astrology} />
           </div>
        </section>
        )}

        {/* 4. AI Report Cards */}
        <section id="ai-report">
           <div className="flex items-center gap-3 mb-8 px-2">
              <div className="p-2 bg-indigo-500/10 rounded-lg">
                <Moon className="text-indigo-400 h-5 w-5" />
              </div>
              <h3 className="text-2xl font-cinzel text-white leading-none">AI Life Insights</h3>
           </div>
           <AIReport report={report} />
        </section>

      </main>

      <footer className="mt-32 text-center text-slate-600 text-[10px] uppercase tracking-[0.3em] font-cinzel py-10 border-t border-white/5">
        <p>Ancient Wisdom • Powered by AI • JyotishMarm MVP</p>
      </footer>
    </div>
  );
}
