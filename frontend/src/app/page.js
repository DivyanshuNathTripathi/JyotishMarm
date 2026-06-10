"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 flex flex-col font-sans selection:bg-gold selection:text-slate-900">
      
      {/* 1. HEADER (NAVBAR) */}
      <header className="sticky top-0 z-50 bg-[#030712]/80 backdrop-blur-md border-b border-gold/10 px-6 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 border border-gold rounded-full bg-[#050B14]">
              {/* Outer rotating ring */}
              <div className="absolute inset-0.5 border border-dashed border-gold/40 rounded-full animate-spin-slow"></div>
              {/* Center dot/star */}
              <span className="text-gold text-sm font-serif">✦</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-[0.15em] text-white group-hover:text-gold transition-colors">
                JYOTISH MARM
              </span>
              <span className="text-[8px] font-sans tracking-[0.25em] text-gold-muted uppercase">
                Vedic Wisdom • AI Insight
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm tracking-widest uppercase font-serif text-slate-300">
            <Link href="/" className="text-gold transition-colors">Home</Link>
            <Link href="/birth-chart" className="hover:text-gold transition-colors">Birth Chart</Link>
            <Link href="/ai-predictions" className="hover:text-gold transition-colors">AI Predictions</Link>
            <Link href="/palm-reading" className="hover:text-gold transition-colors">Palm Reading</Link>
            <Link href="/learning" className="hover:text-gold transition-colors">Learning</Link>
            <Link href="/blog" className="hover:text-gold transition-colors">Blog</Link>
            <Link href="/about" className="hover:text-gold transition-colors">About</Link>
          </nav>

          {/* Right Action */}
          <div>
            <Link 
              href="/signin" 
              className="flex items-center gap-2 border border-gold/40 hover:border-gold px-4 py-2 rounded-md text-sm font-serif tracking-wider text-slate-300 hover:text-white transition-all hover:bg-gold/5"
            >
              <span>Sign In</span>
              <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-24 px-6 bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.6),rgba(3,7,18,1))] border-b border-gold/10">
        {/* Subtle grid and gold star elements */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-gold rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-white rounded-full opacity-60 animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-8">
            <div className="flex items-center gap-2 border border-gold/20 px-3 py-1 rounded-full bg-gold/5">
              <span className="text-[10px] uppercase font-serif tracking-[0.2em] text-gold">
                Ancient Vedic Wisdom. Modern AI Insight.
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-lg">
              Discover What The Cosmos Holds For You
            </h1>

            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
              Personalized predictions powered by Vedic Astrology and Advanced AI. Get instant clarity and celestial direction.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link 
                href="/ai-predictions" 
                className="bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold px-8 py-4 rounded shadow-lg shadow-gold/10 hover:shadow-gold/20 hover:-translate-y-0.5 transition-all text-center flex items-center justify-center gap-2 group"
              >
                <span>Generate My Prediction</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
              
              <Link 
                href="/birth-chart" 
                className="border border-gold/40 hover:border-gold text-gold hover:text-white px-8 py-4 rounded font-serif font-semibold hover:bg-gold/5 transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Explore Birth Chart</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </Link>
            </div>

            {/* Micro scroll indicator */}
            <div className="hidden lg:flex items-center gap-3 pt-6 text-slate-500 text-xs tracking-widest uppercase">
              <div className="w-6 h-10 border border-slate-700 rounded-full flex items-start justify-center p-1.5">
                <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce"></div>
              </div>
              <span>Scroll to explore</span>
            </div>
          </div>

          {/* Right SVG Astronomical Wheel Column */}
          <div className="lg:col-span-6 flex justify-center items-center relative">
            {/* Outer golden glow */}
            <div className="absolute w-[450px] h-[450px] bg-gold/5 rounded-full filter blur-3xl -z-10 animate-pulse-slow"></div>
            
            {/* High-fidelity Astrological SVG Chart */}
            <svg 
              className="w-full max-w-[480px] h-auto drop-shadow-[0_0_30px_rgba(212,175,55,0.15)] selection:bg-transparent"
              viewBox="0 0 500 500" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Ring 1: Outer Celestial Border */}
              <circle cx="250" cy="250" r="230" stroke="#d4af37" strokeWidth="1" strokeOpacity="0.4" />
              <circle cx="250" cy="250" r="225" stroke="#d4af37" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />

              {/* Ring 2: Rotating Zodiac Calendar Ring (Clockwise) */}
              <g className="animate-spin-slow" style={{ transformOrigin: '250px 250px' }}>
                <circle cx="250" cy="250" r="200" stroke="#d4af37" strokeWidth="1.5" strokeOpacity="0.6" />
                <circle cx="250" cy="250" r="185" stroke="#d4af37" strokeWidth="1" strokeOpacity="0.3" />
                
                {/* Golden Zodiac ticks */}
                {[...Array(12)].map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  const x1 = (250 + Math.cos(angle) * 200).toFixed(3);
                  const y1 = (250 + Math.sin(angle) * 200).toFixed(3);
                  const x2 = (250 + Math.cos(angle) * 185).toFixed(3);
                  const y2 = (250 + Math.sin(angle) * 185).toFixed(3);
                  return (
                    <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d4af37" strokeWidth="1" strokeOpacity="0.6" />
                  );
                })}

                {/* Star constellation markers */}
                <circle cx="350" cy="120" r="3" fill="#ffffff" />
                <circle cx="150" cy="380" r="2" fill="#d4af37" />
                <circle cx="120" cy="200" r="3.5" fill="#ffffff" className="animate-pulse" />
                <circle cx="380" cy="300" r="2.5" fill="#d4af37" />
              </g>

              {/* Ring 3: Inner Constellation Lines & Track (Counter-Clockwise) */}
              <g className="animate-spin-reverse-slow" style={{ transformOrigin: '250px 250px' }}>
                <circle cx="250" cy="250" r="150" stroke="#d4af37" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="6 3" />
                <circle cx="250" cy="250" r="120" stroke="#d4af37" strokeWidth="1.5" strokeOpacity="0.5" />

                {/* Star connections inside */}
                <line x1="200" y1="160" x2="300" y2="340" stroke="#d4af37" strokeWidth="0.5" strokeOpacity="0.2" />
                <line x1="140" y1="280" x2="360" y2="220" stroke="#d4af37" strokeWidth="0.5" strokeOpacity="0.2" />
                <line x1="250" y1="100" x2="250" y2="400" stroke="#d4af37" strokeWidth="0.5" strokeOpacity="0.1" />

                {/* Mini Moon */}
                <circle cx="250" cy="100" r="6" fill="#f3f4f6" />
                <circle cx="248" cy="98" r="4" fill="#030712" />
              </g>

              {/* Ring 4: Core Sun Orbit */}
              <circle cx="250" cy="250" r="75" stroke="#d4af37" strokeWidth="1" strokeOpacity="0.3" />
              <circle cx="250" cy="250" r="50" stroke="#d4af37" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="3 6" />

              {/* Center Glowing Sun with Rays */}
              <g className="animate-pulse-slow">
                {/* Ray lines */}
                {[...Array(8)].map((_, i) => {
                  const angle = (i * 45 * Math.PI) / 180;
                  const x1 = (250 + Math.cos(angle) * 15).toFixed(3);
                  const y1 = (250 + Math.sin(angle) * 15).toFixed(3);
                  const x2 = (250 + Math.cos(angle) * 35).toFixed(3);
                  const y2 = (250 + Math.sin(angle) * 35).toFixed(3);
                  return (
                    <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
                  );
                })}
                {/* Glowing Core */}
                <circle cx="250" cy="250" r="16" fill="#d4af37" />
                <circle cx="250" cy="250" r="22" stroke="#d4af37" strokeWidth="1" strokeOpacity="0.4" />
              </g>
            </svg>
          </div>

        </div>
      </section>

      {/* 3. FEATURE SECTION (Cream Background) */}
      <section className="bg-[#FAF6F0] py-24 px-6 text-[#1A2530] relative overflow-hidden">
        {/* Soft elegant background graphics */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full filter blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full filter blur-[80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center space-y-16 relative z-10">
          
          {/* Section Heading */}
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-bold font-serif">
              AI-Powered Astrology
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0D151E] tracking-tight">
              Clarity. Guidance. Transformation.
            </h2>
            <p className="text-[#5C6B73] text-base md:text-lg leading-relaxed">
              Jyotish Marm combines the timeless wisdom of Vedic Astrology with the power of artificial intelligence to deliver insights that are accurate, profound, and personalized.
            </p>
          </div>

          {/* Feature Cards Grid (5 Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            
            {/* Card 1: Personalized Predictions */}
            <div className="bg-[#FAF6F0] border border-[#E9DFD0] hover:border-gold hover:shadow-xl hover:shadow-[#D4AF37]/5 px-8 py-10 rounded-lg text-left flex flex-col justify-between h-full group transition-all duration-300">
              <div className="space-y-6">
                {/* Gold Thin-line Icon */}
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-[#FAF6F0] group-hover:bg-gold/5 transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1.5m0 15V21m-9-9h1.5m15 0H21m-3.343-5.657-1.06 1.06m-9.192 9.192-1.06 1.06m9.192 0 1.06 1.06m-9.192-9.192 1.06-1.06M12 7.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5Z" />
                  </svg>
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-xl font-bold text-[#0D151E] group-hover:text-gold transition-colors">
                    Personalized Predictions
                  </h3>
                  <p className="text-[#5C6B73] text-sm leading-relaxed">
                    AI-driven analysis based on your unique birth chart. Get insights tailored specifically to you.
                  </p>
                </div>
              </div>
              <Link href="/ai-predictions" className="mt-8 flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-gold hover:text-[#0D151E] transition-colors">
                <span>Learn more</span>
                <span>→</span>
              </Link>
            </div>

            {/* Card 2: Detailed Birth Charts */}
            <div className="bg-[#FAF6F0] border border-[#E9DFD0] hover:border-gold hover:shadow-xl hover:shadow-[#D4AF37]/5 px-8 py-10 rounded-lg text-left flex flex-col justify-between h-full group transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-[#FAF6F0] group-hover:bg-gold/5 transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253" />
                  </svg>
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-xl font-bold text-[#0D151E] group-hover:text-gold transition-colors">
                    Detailed Birth Charts
                  </h3>
                  <p className="text-[#5C6B73] text-sm leading-relaxed">
                    Explore your planetary positions and yogas in detail with clear, comprehensive visuals.
                  </p>
                </div>
              </div>
              <Link href="/birth-chart" className="mt-8 flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-gold hover:text-[#0D151E] transition-colors">
                <span>Learn more</span>
                <span>→</span>
              </Link>
            </div>

            {/* Card 3: Planetary Insights */}
            <div className="bg-[#FAF6F0] border border-[#E9DFD0] hover:border-gold hover:shadow-xl hover:shadow-[#D4AF37]/5 px-8 py-10 rounded-lg text-left flex flex-col justify-between h-full group transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-[#FAF6F0] group-hover:bg-gold/5 transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.467 5.99 5.99 0 0 0-1.925 3.546 5.974 5.974 0 0 1-2.133-1A3.75 3.75 0 0 0 12 18Z" />
                  </svg>
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-xl font-bold text-[#0D151E] group-hover:text-gold transition-colors">
                    Planetary Insights
                  </h3>
                  <p className="text-[#5C6B73] text-sm leading-relaxed">
                    Understand how planetary transits, positions, and aspects actively influence your life path.
                  </p>
                </div>
              </div>
              <Link href="/planetary-insights" className="mt-8 flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-gold hover:text-[#0D151E] transition-colors">
                <span>Learn more</span>
                <span>→</span>
              </Link>
            </div>

            {/* Card 4: Palm Astrology Scanner */}
            <div className="bg-[#FAF6F0] border border-[#E9DFD0] hover:border-gold hover:shadow-xl hover:shadow-[#D4AF37]/5 px-8 py-10 rounded-lg text-left flex flex-col justify-between h-full group transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-[#FAF6F0] group-hover:bg-gold/5 transition-all">
                  <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a2.25 2.25 0 1 0-3.18 3.18l6.36 6.36a4.5 4.5 0 0 0 6.364-6.364l-6.36-6.36Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.825 9.35 1.06-1.06a2.25 2.25 0 0 1 3.18 3.18l-5.3 5.3a4.5 4.5 0 0 1-6.364-6.364l1.06-1.06M9.525 14.65a2.25 2.25 0 1 1-3.18-3.18l3.18-3.18M14.65 9.525a2.25 2.25 0 1 1 3.18 3.18l-3.18 3.18" />
                  </svg>
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-xl font-bold text-[#0D151E] group-hover:text-gold transition-colors">
                    AI Palm Scanner
                  </h3>
                  <p className="text-[#5C6B73] text-sm leading-relaxed">
                    Decipher the mystical maps of destiny etched upon your hands with real-time camera capture.
                  </p>
                </div>
              </div>
              <Link href="/palm-reading" className="mt-8 flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-gold hover:text-[#0D151E] transition-colors">
                <span>Learn more</span>
                <span>→</span>
              </Link>
            </div>

            {/* Card 5: Remedies & Guidance */}
            <div className="bg-[#FAF6F0] border border-[#E9DFD0] hover:border-gold hover:shadow-xl hover:shadow-[#D4AF37]/5 px-8 py-10 rounded-lg text-left flex flex-col justify-between h-full group transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-[#FAF6F0] group-hover:bg-gold/5 transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499c-.107-.174-.3-.279-.509-.279h-.002c-.211 0-.405.106-.511.282l-7.054 11.666c-.114.188-.117.424-.007.616s.215.312.434.312h14.133c.219 0 .424-.12.534-.312s.107-.428-.007-.616L11.48 3.499Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01" />
                  </svg>
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-xl font-bold text-[#0D151E] group-hover:text-gold transition-colors">
                    Remedies & Guidance
                  </h3>
                  <p className="text-[#5C6B73] text-sm leading-relaxed">
                    Personalized, actionable remedies (gemstones, mantras, pujas) to bring balance and dynamic growth.
                  </p>
                </div>
              </div>
              <Link href="/remedies" className="mt-8 flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-gold hover:text-[#0D151E] transition-colors">
                <span>Learn more</span>
                <span>→</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section className="bg-[#FAF6F0] pb-28 px-6 text-[#1A2530] relative border-t border-[#E9DFD0]">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          
          <div className="max-w-2xl mx-auto space-y-4 pt-12">
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-bold font-serif">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0D151E]">
              Your Cosmic Journey in 3 Steps
            </h2>
          </div>

          {/* Three Steps flex/grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-6 relative group">
              <div className="relative w-16 h-16 rounded-full border border-gold flex items-center justify-center bg-[#FAF6F0] text-gold font-serif text-lg font-bold shadow-md">
                1
                {/* Decorative pulse ring */}
                <div className="absolute inset-0 rounded-full border border-dashed border-gold/30 animate-spin-slow"></div>
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="font-serif text-xl font-bold text-[#0D151E]">Enter Your Details</h3>
                <p className="text-[#5C6B73] text-sm leading-relaxed">
                  Share your birth date, time, and location to generate your highly precise cosmic astrological blueprint.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-6 relative group">
              <div className="relative w-16 h-16 rounded-full border border-gold flex items-center justify-center bg-[#FAF6F0] text-gold font-serif text-lg font-bold shadow-md">
                2
                <div className="absolute inset-0 rounded-full border border-dashed border-gold/30 animate-spin-slow"></div>
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="font-serif text-xl font-bold text-[#0D151E]">AI Analyzes Your Chart</h3>
                <p className="text-[#5C6B73] text-sm leading-relaxed">
                  Our customized AI engine analyzes your planetary positions, houses, and transits using authentic Vedic tenets.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-6 relative group">
              <div className="relative w-16 h-16 rounded-full border border-gold flex items-center justify-center bg-[#FAF6F0] text-gold font-serif text-lg font-bold shadow-md">
                3
                <div className="absolute inset-0 rounded-full border border-dashed border-gold/30 animate-spin-slow"></div>
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="font-serif text-xl font-bold text-[#0D151E]">Receive Your Insights</h3>
                <p className="text-[#5C6B73] text-sm leading-relaxed">
                  Unlock detailed predictions, planetary strengths, compatibility indexes, and custom Vedic remedies instantly.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. CTA BANNER SECTION */}
      <section className="bg-[#030712] py-20 px-6 relative overflow-hidden border-t border-gold/10">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="relative border border-gold/30 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(5,11,20,0.8),rgba(3,7,18,0.95))] p-12 md:p-16 text-center space-y-8 overflow-hidden shadow-2xl shadow-gold/5">
            
            {/* Background design graphics */}
            <div className="absolute left-6 bottom-6 text-gold/20 w-32 h-32 hidden md:block">
              {/* Crescent Moon */}
              <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
                <path d="M50 15 A35 35 0 1 0 85 50 A30 30 0 1 1 50 15 Z" />
              </svg>
            </div>
            
            <div className="absolute right-6 top-6 text-gold/10 w-28 h-28 hidden md:block">
              {/* Stars / Astrological Hand */}
              <svg viewBox="0 0 24 24" className="w-full h-full stroke-current fill-none" strokeWidth="0.8">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" strokeDasharray="2 2" />
                <path d="M12 6v12M6 12h12" />
              </svg>
            </div>

            {/* Hand graphic header */}
            <div className="flex justify-center">
              <svg className="w-12 h-12 text-gold animate-pulse-slow" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a2.25 2.25 0 1 0-3.18 3.18l6.36 6.36a4.5 4.5 0 0 0 6.364-6.364l-6.36-6.36Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m14.825 9.35 1.06-1.06a2.25 2.25 0 0 1 3.18 3.18l-5.3 5.3a4.5 4.5 0 0 1-6.364-6.364l1.06-1.06M9.525 14.65a2.25 2.25 0 1 1-3.18-3.18l3.18-3.18M14.65 9.525a2.25 2.25 0 1 1 3.18 3.18l-3.18 3.18" />
              </svg>
            </div>

            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Ready to Unlock Your Cosmic Blueprint?
            </h2>
            
            <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto">
              Begin your journey of self-discovery, spiritual growth, and transformation today. The cosmos is waiting for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link 
                href="/ai-predictions" 
                className="bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold px-8 py-4 rounded shadow-lg transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Generate My Prediction</span>
                <span>→</span>
              </Link>
              
              <Link 
                href="/birth-chart" 
                className="border border-gold/40 hover:border-gold text-gold hover:text-white px-8 py-4 rounded font-serif font-semibold hover:bg-gold/5 transition-all text-center"
              >
                Explore Birth Chart
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 6. COMPREHENSIVE PREMIUM FOOTER */}
      <footer className="bg-[#030712] border-t border-gold/10 pt-20 pb-10 px-6 text-slate-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          
          {/* Column 1: Info */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 border border-gold rounded-full bg-[#050B14]">
                <span className="text-gold text-xs font-serif">✦</span>
              </div>
              <span className="font-serif text-base font-bold tracking-[0.15em] text-white">
                JYOTISH MARM
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">
              Connecting timeless Vedic wisdom with next-generation artificial intelligence to deliver cosmic insight for modern living.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4 text-slate-500">
              <Link href="#" className="hover:text-gold transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c-0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </Link>
              <Link href="#" className="hover:text-gold transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </Link>
              <Link href="#" className="hover:text-gold transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              </Link>
            </div>
          </div>

          {/* Column 2: Links - Product */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-white text-sm font-bold tracking-wider uppercase">Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/ai-predictions" className="hover:text-gold transition-colors">AI Predictions</Link></li>
              <li><Link href="/birth-chart" className="hover:text-gold transition-colors">Birth Chart</Link></li>
              <li><Link href="/palm-reading" className="hover:text-gold transition-colors">Palm Reading</Link></li>
              <li><Link href="/planetary-insights" className="hover:text-gold transition-colors">Planetary Insights</Link></li>
              <li><Link href="/remedies" className="hover:text-gold transition-colors">Remedies</Link></li>
            </ul>
          </div>

          {/* Column 3: Links - Resources */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-white text-sm font-bold tracking-wider uppercase">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/learning" className="hover:text-gold transition-colors">Learning Center</Link></li>
              <li><Link href="/blog" className="hover:text-gold transition-colors">Blog</Link></li>
              <li><Link href="/guide" className="hover:text-gold transition-colors">Astrology Guide</Link></li>
              <li><Link href="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Column 4: Links - Company */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-white text-sm font-bold tracking-wider uppercase">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-gold transition-colors">Terms of Use</Link></li>
            </ul>
          </div>

          {/* Column 5: Stay Connected */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-white text-sm font-bold tracking-wider uppercase">Stay Connected</h4>
            <p className="text-xs leading-relaxed">Get cosmic updates and insights delivered to your inbox.</p>
            <form className="flex flex-col gap-2 pt-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-[#050B14] border border-gold/20 focus:border-gold px-3 py-2 text-xs rounded outline-none text-white w-full placeholder-slate-600 transition-colors"
              />
              <button className="bg-gold hover:bg-[#c5a880] text-slate-950 font-semibold text-xs py-2 px-3 rounded transition-colors w-full uppercase tracking-wider font-serif">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 max-w-7xl mx-auto text-xs text-slate-500">
          <p>© 2026 Jyotish Marm. All rights reserved.</p>
          
          {/* Eye Icon logo in center */}
          <div className="text-gold/40 hover:text-gold transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.43 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
          </div>

          <p className="flex items-center gap-1.5">
            <span>Made with</span>
            <span className="text-red-500 animate-pulse">❤</span>
            <span>in India</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
