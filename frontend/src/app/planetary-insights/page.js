"use client";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Compass, Sparkles, Calendar, Clock, MapPin, Search } from "lucide-react";

export default function PlanetaryInsightsPage() {
  const [formData, setFormData] = useState({ dob: "", tob: "", pob: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/planetary-insights", formData);
      setResult(response.data.astrology.planets);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch planetary insights. Please verify if the backend is live.");
    } finally {
      setLoading(false);
    }
  };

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
          <Compass className="h-10 w-10 text-gold mx-auto animate-spin-slow" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Planetary Insights & Placements
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm md:text-base">
            Understand how each planet influences your destiny. Analyze positions, degrees, retrograde statuses, and receive customized insights for each planet.
          </p>
        </div>

        {!result && (
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm max-w-xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gold/50"></div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Date of Birth</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 h-5 w-5 text-slate-600" />
                    <input
                      type="date" required
                      value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white transition-colors outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Time of Birth</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-3.5 h-5 w-5 text-slate-600" />
                    <input
                      type="time" required
                      value={formData.tob} onChange={(e) => setFormData({ ...formData, tob: e.target.value })}
                      className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white transition-colors outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Place of Birth</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-slate-600" />
                  <input
                    type="text" required
                    value={formData.pob} onChange={(e) => setFormData({ ...formData, pob: e.target.value })}
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white transition-colors outline-none"
                    placeholder="City, State, Country"
                  />
                </div>
              </div>

              <button
                type="submit" disabled={loading}
                className="w-full py-4 bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold text-lg rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                    <span>Mapping celestial vectors...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Planetary Insights</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {result && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <h3 className="font-serif text-2xl font-bold text-white text-center">Your Planetary Insights</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.map((p, idx) => (
                <div key={idx} className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4 relative overflow-hidden group">
                  {/* Subtle hover background decoration */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.02),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center text-gold text-sm font-serif">
                        ✦
                      </div>
                      <h4 className="font-serif text-lg font-bold text-white group-hover:text-gold transition-colors">{p.name}</h4>
                    </div>
                    <span className="text-[10px] tracking-wider uppercase bg-gold/5 border border-gold/10 px-2.5 py-1 rounded-full text-gold">
                      House {p.house}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs border-b border-slate-800/60 pb-3 text-slate-400 relative z-10">
                    <div>
                      <span>SIGN: </span>
                      <span className="text-white font-medium">{p.sign}</span>
                    </div>
                    <div>
                      <span>DEGREE: </span>
                      <span className="text-white font-medium">{p.degree}°</span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed relative z-10">{p.insight}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center pt-4">
              <button
                onClick={() => setResult(null)}
                className="px-6 py-2.5 border border-slate-700 hover:border-gold rounded-lg text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                Perform New Insights Reading
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-gold/10 py-8 text-center text-xs text-slate-600 mt-auto">
        <p>© 2026 Jyotish Marm. Crafted for the Modern Soul.</p>
      </footer>
    </div>
  );
}
