"use client";
import { useState } from "react";
import Link from "next/link";
import { Compass, Sparkles, BookOpen, Star, HelpCircle } from "lucide-react";

export default function LearningPage() {
  const [activeTab, setActiveTab] = useState("houses");

  const housesData = [
    { num: 1, name: "Lagna Bhava", rules: "Self, appearance, personality, physical body, beginnings, general strength." },
    { num: 2, name: "Dhana Bhava", rules: "Wealth, family, speech, primary education, right eye, food habits." },
    { num: 3, name: "Sahaja Bhava", rules: "Siblings, courage, short journeys, communication, writing skills, throat, ears." },
    { num: 4, name: "Bandhu Bhava", rules: "Mother, home, happiness, vehicle, real estate, chest, emotional security." },
    { num: 5, name: "Putra Bhava", rules: "Children, intellect, creativity, romance, past-life merits (Purva Punya), stomach." },
    { num: 6, name: "Ari Bhava", rules: "Enemies, debts, diseases, daily routines, obstacles, litigation, intestines." },
    { num: 7, name: "Yuvati Bhava", rules: "Marriage, spouse, business partnerships, legal agreements, lower back." },
    { num: 8, name: "Randhra Bhava", rules: "Longevity, sudden shifts, chronic illness, occult studies, hidden wealth, secrets." },
    { num: 9, name: "Dharma Bhava", rules: "Luck, father, higher education, guru, long travel, spiritual philosophy." },
    { num: 10, name: "Karma Bhava", rules: "Profession, public reputation, career authority, high ranks, knees, legacy." },
    { num: 11, name: "Labha Bhava", rules: "Income, sudden gains, elder siblings, friends network, hopes & wishes, calves." },
    { num: 12, name: "Vyaya Bhava", rules: "Losses, expenditure, moksha, isolation, foreign land, dream analysis, sleep." }
  ];

  const zodiacData = [
    { sign: "Aries", ruler: "Mars", element: "Fire", traits: "Energetic, pioneering, competitive, courageous, impulsive." },
    { sign: "Taurus", ruler: "Venus", element: "Earth", traits: "Determined, practical, artistic, loyal, stubborn." },
    { sign: "Gemini", ruler: "Mercury", element: "Air", traits: "Intellectual, communicative, versatile, restless, friendly." },
    { sign: "Cancer", ruler: "Moon", element: "Water", traits: "Empathetic, protective, imaginative, nostalgic, family-oriented." },
    { sign: "Leo", ruler: "Sun", element: "Fire", traits: "Charismatic, natural-born leader, creative, proud, generous." },
    { sign: "Virgo", ruler: "Mercury", element: "Earth", traits: "Analytical, methodical, health-conscious, detail-oriented." },
    { sign: "Libra", ruler: "Venus", element: "Air", traits: "Harmonizer, artistic, diplomatic, justice-loving, indecisive." },
    { sign: "Scorpio", ruler: "Mars / Ketu", element: "Water", traits: "Profound, mystical, investigative, resilient, secretive." },
    { sign: "Sagittarius", ruler: "Jupiter", element: "Fire", traits: "Optimistic, truth-seeker, travel-loving, direct, philosophical." },
    { sign: "Capricorn", ruler: "Saturn", element: "Earth", traits: "Disciplined, status-driven, highly structured, cautious, patient." },
    { sign: "Aquarius", ruler: "Saturn / Rahu", element: "Air", traits: "Humanitarian, scientific, independent, eccentric, innovative." },
    { sign: "Pisces", ruler: "Jupiter / Ketu", element: "Water", traits: "Empathetic, creative visionary, dream-focused, selfless." }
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

      <main className="flex-1 max-w-5xl mx-auto px-6 py-16 w-full space-y-12">
        <div className="text-center space-y-4">
          <BookOpen className="h-10 w-10 text-gold mx-auto animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Vedic Astrology Learning Center
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm md:text-base">
            Master the foundational building blocks of Vedic Astrology. Dive deep into the 12 astrological houses and zodiac signs.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center border-b border-slate-800 pb-2 gap-8 text-sm uppercase tracking-widest font-serif">
          <button
            onClick={() => setActiveTab("houses")}
            className={`pb-3 font-bold transition-colors cursor-pointer ${
              activeTab === "houses" ? "text-gold border-b-2 border-gold" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            The 12 Houses
          </button>
          <button
            onClick={() => setActiveTab("zodiac")}
            className={`pb-3 font-bold transition-colors cursor-pointer ${
              activeTab === "zodiac" ? "text-gold border-b-2 border-gold" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            The 12 Zodiac Signs
          </button>
        </div>

        {/* Dynamic contents */}
        {activeTab === "houses" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
            {housesData.map((h) => (
              <div key={h.num} className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-3 relative overflow-hidden group">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-gold font-bold">House {h.num}</span>
                  <span className="text-[10px] bg-gold/5 border border-gold/10 px-2 py-0.5 rounded text-gold-muted font-bold font-serif uppercase">
                    {h.name}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{h.rules}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
            {zodiacData.map((z) => (
              <div key={z.sign} className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-4 relative overflow-hidden group">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-bold text-white group-hover:text-gold transition-colors">{z.sign}</h4>
                  <span className="text-[10px] tracking-wider uppercase bg-gold/5 border border-gold/10 px-2.5 py-0.5 rounded text-gold">
                    {z.ruler}
                  </span>
                </div>
                <div className="space-y-1 text-xs border-b border-slate-800 pb-3">
                  <div className="flex justify-between">
                    <span className="text-slate-500">ELEMENT:</span>
                    <span className="text-slate-300 font-medium">{z.element}</span>
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{z.traits}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-gold/10 py-8 text-center text-xs text-slate-600 mt-auto">
        <p>© 2026 Jyotish Marm. Crafted for the Modern Soul.</p>
      </footer>
    </div>
  );
}
