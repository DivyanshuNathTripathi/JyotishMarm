"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PlaceInput from "@/components/PlaceInput";
import { useAuth } from "@/components/AuthProvider";
import { api, errorMessage } from "@/lib/api";

const EMPTY = { name: "", relation: "", dob: "", tob: "", pob: "", lat: undefined, lng: undefined };
const inputClass = "w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors";
const labelClass = "text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block";

export default function ProfilesPage() {
  const { user, loading } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await api.get("/api/profiles");
      setProfiles(res.data.profiles);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    api.get("/api/profiles").then((res) => setProfiles(res.data.profiles)).catch((err) => setError(errorMessage(err)));
  }, [user]);

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (editingId) await api.put(`/api/profiles/${editingId}`, form);
      else await api.post("/api/profiles", form);
      setForm(EMPTY);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this profile?")) return;
    try {
      await api.delete(`/api/profiles/${id}`);
      await load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const edit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, relation: p.relation || "", dob: p.dob, tob: p.tob || "", pob: p.place, lat: p.lat, lng: p.lng });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return <div className="bg-[#030712] min-h-screen" />;

  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 font-sans flex flex-col">
      <PageHeader />
      <main className="flex-1 max-w-4xl mx-auto px-6 py-16 w-full space-y-10">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-serif font-bold text-white">My birth profiles</h1>
          <p className="text-slate-400 text-sm">Save birth details for yourself and your family once, then fill any form in one tap.</p>
        </div>

        {!user ? (
          <p className="text-center text-slate-300">
            Please <Link href="/signin" className="text-gold hover:underline">sign in</Link> to save birth profiles.
          </p>
        ) : (
          <>
            {error && <p role="alert" className="text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-4 py-3">{error}</p>}

            <form onSubmit={save} className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 space-y-5">
              <h2 className="font-serif text-xl text-gold">{editingId ? "Edit profile" : "Add a profile"}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label><span className={labelClass}>Name</span>
                  <input required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                </label>
                <label><span className={labelClass}>Relation (optional)</span>
                  <input maxLength={40} placeholder="Self, Mother, Partner…" value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })} className={inputClass} />
                </label>
                <label><span className={labelClass}>Date of birth</span>
                  <input type="date" required value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className={inputClass} />
                </label>
                <label><span className={labelClass}>Time of birth (if known)</span>
                  <input type="time" value={form.tob} onChange={(e) => setForm({ ...form, tob: e.target.value })} className={inputClass} />
                </label>
              </div>
              <div>
                <span className={labelClass}>Place of birth</span>
                <PlaceInput value={form.pob} lat={form.lat} onChange={(place) => setForm((prev) => ({ ...prev, ...place }))} className={inputClass} />
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={busy} className="px-6 py-3 bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold rounded-xl disabled:opacity-50 cursor-pointer">
                  {busy ? "Saving…" : editingId ? "Save changes" : "Add profile"}
                </button>
                {editingId && (
                  <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="px-6 py-3 border border-slate-700 rounded-xl text-slate-300 hover:text-white">
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <ul className="space-y-3">
              {profiles.length === 0 && <li className="text-center text-slate-500 text-sm">No saved profiles yet.</li>}
              {profiles.map((p) => (
                <li key={p.id} className="bg-slate-900/40 border border-slate-800 rounded-2xl px-6 py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-serif text-white">{p.name}{p.relation && <span className="text-slate-500 text-sm"> · {p.relation}</span>}</p>
                    <p className="text-xs text-slate-400 truncate">{p.dob}{p.tob ? ` · ${p.tob}` : " · time unknown"} · {p.place}</p>
                  </div>
                  <div className="flex gap-3 text-sm shrink-0">
                    <button type="button" onClick={() => edit(p)} className="text-gold hover:underline">Edit</button>
                    <button type="button" onClick={() => remove(p.id)} className="text-rose-400 hover:underline">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}
