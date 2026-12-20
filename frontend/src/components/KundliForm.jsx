"use client";
import PlaceInput from "@/components/PlaceInput";
import { useState } from "react";
import ProfilePicker from "@/components/ProfilePicker";
import { User, Calendar, Clock, MapPin, Sparkles, Heart, Users } from "lucide-react";

export default function KundliForm({ onSubmit, loading }) {
  const [person1, setPerson1] = useState({ name: "", dob: "", tob: "", pob: "" });
  const [person2, setPerson2] = useState({ name: "", dob: "" });
  const [mode, setMode] = useState("kundli"); // "kundli" or "compatibility"

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ person1, person2: mode === "compatibility" ? person2 : null });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Mode Selector */}
      <div className="flex bg-slate-900/80 p-1 rounded-2xl border border-slate-800 backdrop-blur-md mx-auto w-full max-w-sm">
        <button
          onClick={() => setMode("kundli")}
          className={`flex-1 py-3 px-4 rounded-xl text-sm font-cinzel font-bold transition-all flex items-center justify-center gap-2 ${
            mode === "kundli" ? "bg-amber-500 text-slate-950 shadow-lg" : "text-slate-500 hover:text-white"
          }`}
        >
          <User size={16} /> Individual
        </button>
        <button
          onClick={() => setMode("compatibility")}
          className={`flex-1 py-3 px-4 rounded-xl text-sm font-cinzel font-bold transition-all flex items-center justify-center gap-2 ${
            mode === "compatibility" ? "bg-amber-500 text-slate-950 shadow-lg" : "text-slate-500 hover:text-white"
          }`}
        >
          <Users size={16} /> Match Making
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <ProfilePicker onPick={(p) => setPerson1((prev) => ({ ...prev, ...p }))} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Person 1 Card */}
          <div className="bg-slate-900/50 p-6 lg:p-8 rounded-3xl border border-slate-800 backdrop-blur-sm shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-amber-500/50"></div>
            <h2 className="text-xl font-cinzel text-amber-500 flex items-center gap-2">
              <User size={20} /> {mode === "compatibility" ? "You / Person 1" : "Your Details"}
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Name</label>
                <input
                  type="text"
                  required
                  value={person1.name}
                  onChange={(e) => setPerson1({ ...person1, name: e.target.value })}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 focus:bg-slate-950 transition-all outline-none"
                  placeholder="Full Name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">DOB</label>
                  <input
                    type="date"
                    required
                    value={person1.dob}
                    onChange={(e) => setPerson1({ ...person1, dob: e.target.value })}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Time</label>
                  <input
                    type="time"
                    required
                    value={person1.tob}
                    onChange={(e) => setPerson1({ ...person1, tob: e.target.value })}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 transition-all outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Birth Place</label>
                <PlaceInput
                  value={person1.pob}
                  lat={person1.lat}
                  onChange={(place) => setPerson1((prev) => ({ ...prev, ...place }))}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 transition-all outline-none" placeholder="City, Country"
                />
              </div>
            </div>
          </div>

          {/* Person 2 Card (Conditional) */}
          {mode === "compatibility" ? (
             <div className="bg-slate-900/50 p-6 lg:p-8 rounded-3xl border border-rose-900/20 backdrop-blur-sm shadow-xl space-y-6 relative overflow-hidden animate-in fade-in zoom-in-95 duration-500">
               <div className="absolute top-0 left-0 w-1 h-full bg-rose-500/50"></div>
               <h2 className="text-xl font-cinzel text-rose-500 flex items-center gap-2">
                 <Heart size={20} className="fill-rose-500/20" /> Partner Details
               </h2>
               
               <div className="space-y-4">
                 <div>
                   <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Name</label>
                   <input
                     type="text"
                     required
                     value={person2.name}
                     onChange={(e) => setPerson2({ ...person2, name: e.target.value })}
                     className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-rose-500/50 focus:bg-slate-950 transition-all outline-none"
                     placeholder="Partner's Name"
                   />
                 </div>
                 <div>
                   <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block">Date of Birth</label>
                   <input
                     type="date"
                     required
                     value={person2.dob}
                     onChange={(e) => setPerson2({ ...person2, dob: e.target.value })}
                     className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-rose-500/50 transition-all outline-none"
                   />
                 </div>
               </div>

               <div className="pt-4 text-xs text-slate-500 italic">
                 Note: Compatibility results will be based on Numerology Mulyank & Bhagyank analysis.
               </div>
             </div>
          ) : (
            <div className="hidden lg:flex items-center justify-center p-12 border-2 border-dashed border-slate-800 rounded-3xl opacity-30 select-none">
              <div className="text-center space-y-4">
                <Users size={48} className="mx-auto" />
                <p className="font-cinzel text-sm">Switch to Match Making Mode to add a second person.</p>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full relative group py-5 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-slate-950 font-cinzel font-bold text-xl rounded-3xl transition-all shadow-2xl shadow-amber-900/30 overflow-hidden"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-3">
               <div className="w-6 h-6 border-2 border-slate-900/20 border-t-slate-900 rounded-full animate-spin" />
               <span className="animate-pulse">Consulting the Records...</span>
            </div>
          ) : (
            <span className="flex items-center justify-center gap-3">
              <Sparkles size={24} /> 
              {mode === "compatibility" ? "Analyze Relationship" : "Generate Vedic Report"}
            </span>
          )}
        </button>
      </form>
    </div>
  );
}
