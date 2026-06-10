"use client";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Sparkles, Calendar, Clock, MapPin, ShieldCheck, Heart, Star } from "lucide-react";

export default function RemediesPage() {
  const [formData, setFormData] = useState({ dob: "", tob: "", pob: "", primaryIssue: "General Health" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/remedies", formData);
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to compute remedies. Please verify if the backend is live.");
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
          <ShieldCheck className="h-10 w-10 text-gold mx-auto animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Vedic Remedies & Guidance
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm md:text-base">
            Heal planetary afflictions and balances your cosmic fields. Generate gemstones recommendation, seed mantras, and custom spiritual rituals.
          </p>
        </div>

        {!result && (
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm max-w-xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gold/50"></div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Date of Birth</label>
                  <input
                    type="date" required
                    value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-3 text-sm text-white transition-colors outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Time of Birth</label>
                  <input
                    type="time" required
                    value={formData.tob} onChange={(e) => setFormData({ ...formData, tob: e.target.value })}
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-3 text-sm text-white transition-colors outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Place of Birth</label>
                <input
                  type="text" required
                  value={formData.pob} onChange={(e) => setFormData({ ...formData, pob: e.target.value })}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-3 text-sm text-white transition-colors outline-none"
                  placeholder="City, Country"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Primary Focus Area</label>
                <select
                  value={formData.primaryIssue} onChange={(e) => setFormData({ ...formData, primaryIssue: e.target.value })}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-3 text-sm text-white transition-colors outline-none cursor-pointer"
                >
                  <option value="General Health">General Vitality & Wellness</option>
                  <option value="Career & Abundance">Career & Wealth Growth</option>
                  <option value="Relationship Harmony">Relationships & Harmony</option>
                  <option value="Mental Peace">Mental Peace & Anxiety</option>
                </select>
              </div>

              <button
                type="submit" disabled={loading}
                className="w-full py-4 bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold text-lg rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                    <span>Aligning remedies database...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate My Vedic Remedies</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {result && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <h3 className="font-serif text-2xl font-bold text-white text-center">Your Customized Remedies</h3>

            {/* Gemstone and Mantra */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Gemstone */}
              <div className="bg-[#FAF6F0] border border-[#E9DFD0] rounded-3xl p-8 text-[#1A2530] text-left space-y-4 shadow-xl">
                <span className="text-xs uppercase tracking-[0.2em] font-serif font-bold text-gold flex items-center gap-2">
                  <Star className="w-4 h-4 fill-gold text-gold" /> Recommended Gemstone
                </span>
                <h4 className="font-serif text-3xl font-bold text-[#0D151E]">{result.remedies.gemstone}</h4>
                <p className="text-[#5C6B73] text-sm leading-relaxed">
                  Wearing this gemstone on your designated finger activates positive planetary currents, balancing your aura and amplifying personal power.
                </p>
              </div>

              {/* Mantra */}
              <div className="bg-[#FAF6F0] border border-[#E9DFD0] rounded-3xl p-8 text-[#1A2530] text-left space-y-4 shadow-xl">
                <span className="text-xs uppercase tracking-[0.2em] font-serif font-bold text-gold flex items-center gap-2">
                  <Heart className="w-4 h-4 fill-gold text-gold" /> Planetary Seed Mantra
                </span>
                <h4 className="font-serif text-2xl font-bold text-amber-800 italic">“{result.remedies.mantra}”</h4>
                <p className="text-[#5C6B73] text-sm leading-relaxed">
                  Chant this seed mantra 108 times daily in the early morning hours to clean solar obstructions and realign your vibrational channels.
                </p>
              </div>

            </div>

            {/* Recommended Rituals */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 space-y-6">
              <h4 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="text-gold" /> Recommended Spiritual Rituals
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.remedies.recommendedRituals.map((ritual, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-slate-300 text-sm">
                    <span className="text-gold mt-1">•</span>
                    <span>{ritual}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dietary Advice */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 space-y-3">
              <h4 className="font-serif text-xl font-bold text-white">Dietary & Lifestyle Alignments</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{result.remedies.dietaryAdvice}</p>
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => setResult(null)}
                className="px-6 py-2.5 border border-slate-700 hover:border-gold rounded-lg text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                Perform New Calculation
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
