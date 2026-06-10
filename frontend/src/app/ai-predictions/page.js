"use client";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Compass, Sparkles, User, Calendar, Clock, MapPin, Briefcase, Heart, Activity, ShieldCheck } from "lucide-react";

export default function AIPredictionsPage() {
  const [formData, setFormData] = useState({ name: "", dob: "", tob: "", pob: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/predictions", formData);
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to generate AI predictions. Please verify if the backend is live.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 font-sans selection:bg-gold selection:text-slate-900 flex flex-col">
      {/* Mini header */}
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
        {/* Title */}
        <div className="text-center space-y-4">
          <Sparkles className="h-10 w-10 text-gold mx-auto animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            AI-Powered Life Predictions
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm md:text-base">
            Consult the digital oracle of the cosmos. Input your exact credentials to unleash precise Vedic insights analyzed by artificial intelligence.
          </p>
        </div>

        {/* Form panel */}
        {!result && (
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gold/50"></div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 h-5 w-5 text-slate-600" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white transition-colors outline-none"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Date of Birth</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 h-5 w-5 text-slate-600" />
                    <input
                      type="date"
                      required
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white transition-colors outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Exact Time of Birth</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-3.5 h-5 w-5 text-slate-600" />
                    <input
                      type="time"
                      required
                      value={formData.tob}
                      onChange={(e) => setFormData({ ...formData, tob: e.target.value })}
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
                    type="text"
                    required
                    value={formData.pob}
                    onChange={(e) => setFormData({ ...formData, pob: e.target.value })}
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white transition-colors outline-none"
                    placeholder="City, State, Country"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold text-lg rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                    <span>Consulting Planetary alignments...</span>
                  </>
                ) : (
                  <>
                    <Compass className="w-5 h-5 animate-spin-slow" />
                    <span>Generate AI Predictions</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Results panel */}
        {result && (
          <div className="space-y-12 animate-in fade-in duration-500">
            {/* Header details */}
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-serif font-bold text-white">{result.userData.name}</h2>
                <p className="text-xs text-slate-400 tracking-wider uppercase mt-1">
                  Born {result.userData.dob} • {result.userData.tob} • {result.userData.pob}
                </p>
              </div>
              <div className="flex gap-2">
                <span className="border border-gold/30 px-3 py-1.5 rounded-full text-xs font-serif text-gold bg-gold/5">
                  Rashi: {result.astrology.panchang.rashi}
                </span>
                <span className="border border-gold/30 px-3 py-1.5 rounded-full text-xs font-serif text-gold bg-gold/5">
                  Nakshatra: {result.astrology.panchang.nakshatra}
                </span>
              </div>
            </div>

            {/* AI report grids */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Personality */}
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <User className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white">Personality & Self</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{result.report.personality}</p>
              </div>

              {/* Career */}
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-gold">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white">Career & Abundance</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{result.report.career}</p>
              </div>

              {/* Love */}
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                    <Heart className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white">Love & Marriage</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{result.report.love}</p>
              </div>

              {/* Health */}
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white">Vitality & Health</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{result.report.health}</p>
              </div>

            </div>

            {/* Remedies */}
            <div className="bg-gold/5 border border-gold/20 rounded-2xl p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                  <ShieldCheck className="w-5 h-5 animate-pulse" />
                </div>
                <h3 className="font-serif text-xl font-bold text-white">Divine Remedies & Advice</h3>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.report.remedies.map((rem, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-slate-300 text-sm">
                    <span className="text-gold mt-1">•</span>
                    <span>{rem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center pt-4">
              <button
                onClick={() => setResult(null)}
                className="px-6 py-2.5 border border-slate-700 hover:border-gold rounded-lg text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                Analyze Another Profile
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
