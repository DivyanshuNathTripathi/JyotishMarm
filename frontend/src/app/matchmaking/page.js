"use client";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Heart, Sparkles, User, Calendar, Clock, MapPin, Share2 } from "lucide-react";

export default function MatchmakingPage() {
  const [person1, setPerson1] = useState({ name: "", dob: "", tob: "", pob: "" });
  const [person2, setPerson2] = useState({ name: "", dob: "", tob: "", pob: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/matchmaking", { person1, person2 });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to compute matchmaking scores. Please verify if the backend is live.");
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

      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 w-full space-y-12">
        <div className="text-center space-y-4">
          <Heart className="h-10 w-10 text-rose-500 mx-auto animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Kundali Matchmaking & Compatibility
          </h1>
          <p className="text-slate-400 max-w-lg mx-auto text-sm md:text-base">
            Check love compatibility, Guna Milan, emotional bonds, and shared visions. Input birth details for both individuals to generate a profound relationship report.
          </p>
        </div>

        {!result && (
          <form onSubmit={handleSubmit} className="space-y-10 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Profile 1 Form */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gold/50"></div>
                <h3 className="font-serif text-xl font-bold text-gold flex items-center gap-2">
                  <User size={18} /> First Profile (You)
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">Full Name</label>
                    <input
                      type="text" required placeholder="Name"
                      value={person1.name} onChange={(e) => setPerson1({ ...person1, name: e.target.value })}
                      className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-2.5 text-sm text-white transition-colors outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">Date of Birth</label>
                      <input
                        type="date" required
                        value={person1.dob} onChange={(e) => setPerson1({ ...person1, dob: e.target.value })}
                        className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-2.5 text-sm text-white transition-colors outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">Time of Birth</label>
                      <input
                        type="time" required
                        value={person1.tob} onChange={(e) => setPerson1({ ...person1, tob: e.target.value })}
                        className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-2.5 text-sm text-white transition-colors outline-none text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">Place of Birth</label>
                    <input
                      type="text" required placeholder="City, Country"
                      value={person1.pob} onChange={(e) => setPerson1({ ...person1, pob: e.target.value })}
                      className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-2.5 text-sm text-white transition-colors outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Profile 2 Form */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-rose-500/50"></div>
                <h3 className="font-serif text-xl font-bold text-rose-400 flex items-center gap-2">
                  <Heart size={18} className="fill-rose-500/10" /> Second Profile (Partner)
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">Full Name</label>
                    <input
                      type="text" required placeholder="Partner's Name"
                      value={person2.name} onChange={(e) => setPerson2({ ...person2, name: e.target.value })}
                      className="w-full bg-slate-950/60 border border-slate-800 focus:border-rose-500/50 rounded-xl px-4 py-2.5 text-sm text-white transition-colors outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">Date of Birth</label>
                      <input
                        type="date" required
                        value={person2.dob} onChange={(e) => setPerson2({ ...person2, dob: e.target.value })}
                        className="w-full bg-slate-950/60 border border-slate-800 focus:border-rose-500/50 rounded-xl px-4 py-2.5 text-sm text-white transition-colors outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">Time of Birth</label>
                      <input
                        type="time" required
                        value={person2.tob} onChange={(e) => setPerson2({ ...person2, tob: e.target.value })}
                        className="w-full bg-slate-950/60 border border-rose-500/50 rounded-xl px-4 py-2.5 text-sm text-white transition-colors outline-none text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">Place of Birth</label>
                    <input
                      type="text" required placeholder="City, Country"
                      value={person2.pob} onChange={(e) => setPerson2({ ...person2, pob: e.target.value })}
                      className="w-full bg-slate-950/60 border border-slate-800 focus:border-rose-500/50 rounded-xl px-4 py-2.5 text-sm text-white transition-colors outline-none"
                    />
                  </div>
                </div>
              </div>

            </div>

            <button
              type="submit" disabled={loading}
              className="w-full max-w-md mx-auto py-4 bg-rose-600 hover:bg-rose-500 text-white font-serif font-bold text-lg rounded-xl shadow-lg shadow-rose-900/10 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Matching celestial configurations...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Analyze Relationship Harmony</span>
                </>
              )}
            </button>
          </form>
        )}

        {result && (
          <div className="space-y-12 animate-in fade-in duration-500 max-w-4xl mx-auto">
            
            {/* Score Ring Display */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 text-center space-y-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.05),transparent_60%)]"></div>
              
              <div className="inline-flex relative items-center justify-center p-6 border-2 border-rose-500/20 rounded-full">
                <div className="w-32 h-32 rounded-full border-4 border-rose-500 border-t-transparent flex flex-col items-center justify-center bg-rose-500/5 shadow-2xl">
                  <span className="text-4xl font-serif font-bold text-white">{result.score}%</span>
                  <span className="text-[10px] text-rose-400 tracking-widest font-bold uppercase mt-1">Match Score</span>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-white">
                  {result.person1.name} & {result.person2.name}
                </h3>
                <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
                  {result.report.compatibility_desc}
                </p>
              </div>
            </div>

            {/* Harmony Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block font-serif">Communication</span>
                <p className="text-slate-300 text-sm leading-relaxed">{result.report.compatibility_details.communication}</p>
              </div>
              
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block font-serif">Emotional Bond</span>
                <p className="text-slate-300 text-sm leading-relaxed">{result.report.compatibility_details.emotional_bond}</p>
              </div>
              
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block font-serif">Shared Goals</span>
                <p className="text-slate-300 text-sm leading-relaxed">{result.report.compatibility_details.shared_goals}</p>
              </div>

            </div>

            {/* Remedies recommendation */}
            <div className="bg-rose-950/10 border border-rose-900/20 rounded-2xl p-8 space-y-4">
              <h4 className="font-serif text-lg font-bold text-rose-400">Astrological Guidance for Harmony</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                Stubbornness or pride can occasionally trigger tension. Praying to Lord Shiva and Goddess Parvati together, or donating sweets on Tuesdays, can foster mutual understanding and long-term commitment.
              </p>
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => setResult(null)}
                className="px-6 py-2.5 border border-slate-700 hover:border-rose-500 rounded-lg text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                Perform New Matchmaking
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
