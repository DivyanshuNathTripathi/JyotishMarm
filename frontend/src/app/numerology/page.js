"use client";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Sparkles, Calendar, User, Compass } from "lucide-react";

export default function NumerologyPage() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/numerology", { name, dob });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to compute numerology. Please verify if the backend is live.");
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
          <Sparkles className="h-10 w-10 text-gold mx-auto animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Numerology Discovery
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm md:text-base">
            Discover the dynamic numerical vibrations governing your life path. Calculate your Mulyank (Psyche Number) and Bhagyank (Destiny Number) instantly.
          </p>
        </div>

        {!result && (
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm max-w-xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gold/50"></div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 h-5 w-5 text-slate-600" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white transition-colors outline-none"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Date of Birth</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-3.5 h-5 w-5 text-slate-600" />
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl pl-12 pr-4 py-3 text-sm text-white transition-colors outline-none"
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
                    <span>Decrypting cosmic frequencies...</span>
                  </>
                ) : (
                  <>
                    <Compass className="w-5 h-5" />
                    <span>Calculate Numerology</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {result && (
          <div className="space-y-12 animate-in fade-in duration-500">
            
            {/* Header greeting */}
            <div className="text-center">
              <h2 className="text-2xl font-serif font-bold text-white">Vibrational Map for {result.name}</h2>
              <p className="text-sm text-slate-500 mt-1">Birthdate: {result.dob}</p>
            </div>

            {/* Mulyank & Bhagyank detailed panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Mulyank (Psyche) */}
              <div className="bg-[#FAF6F0] border border-[#E9DFD0] hover:border-gold rounded-3xl p-8 text-[#1A2530] text-left space-y-6 transition-all shadow-xl group">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] font-serif font-bold text-gold">Mulyank (Psyche)</span>
                  <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center bg-[#FAF6F0] text-gold font-serif text-2xl font-bold group-hover:bg-gold group-hover:text-white transition-all shadow-md">
                    {result.mulyank}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-bold text-[#0D151E]">The Core Self & Mind</h3>
                  <p className="text-[#5C6B73] text-sm leading-relaxed">{result.mulyankDesc}</p>
                </div>
              </div>

              {/* Bhagyank (Destiny) */}
              <div className="bg-[#FAF6F0] border border-[#E9DFD0] hover:border-gold rounded-3xl p-8 text-[#1A2530] text-left space-y-6 transition-all shadow-xl group">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] font-serif font-bold text-gold">Bhagyank (Destiny)</span>
                  <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center bg-[#FAF6F0] text-gold font-serif text-2xl font-bold group-hover:bg-gold group-hover:text-white transition-all shadow-md">
                    {result.bhagyank}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-bold text-[#0D151E]">The Life Path & Purpose</h3>
                  <p className="text-[#5C6B73] text-sm leading-relaxed">{result.bhagyankDesc}</p>
                </div>
              </div>

            </div>

            <div className="flex justify-center">
              <button
                onClick={() => setResult(null)}
                className="px-6 py-2.5 border border-slate-700 hover:border-gold rounded-lg text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                Perform New Reading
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
