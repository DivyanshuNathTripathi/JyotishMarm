"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/components/AuthProvider";

/**
 * Lets a signed-in user fill a form from a saved birth profile.
 * Calls onPick({ name, dob, tob, pob, lat, lng }).
 */
export default function ProfilePicker({ onPick, label = "Use a saved profile" }) {
  const { user } = useAuth();
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    if (!user) return;
    api.get("/api/profiles").then((res) => setProfiles(res.data.profiles)).catch(() => setProfiles([]));
  }, [user]);

  if (!user) return null;
  if (!profiles.length) {
    return (
      <p className="text-xs text-slate-500">
        Save your birth details once in <Link href="/profiles" className="text-gold hover:underline">My birth profiles</Link> to fill forms in one tap.
      </p>
    );
  }

  return (
    <label className="block text-xs text-slate-400">
      <span className="uppercase tracking-widest text-[10px] font-bold text-slate-500">{label}</span>
      <select
        defaultValue=""
        onChange={(e) => {
          const p = profiles.find((x) => x.id === e.target.value);
          if (p) onPick({ name: p.name, dob: p.dob, tob: p.tob || "", pob: p.place, lat: p.lat, lng: p.lng });
        }}
        className="mt-1.5 w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-2.5 text-sm text-white outline-none"
      >
        <option value="" disabled>Choose…</option>
        {profiles.map((p) => (
          <option key={p.id} value={p.id}>{p.name}{p.relation ? ` (${p.relation})` : ""}</option>
        ))}
      </select>
    </label>
  );
}
