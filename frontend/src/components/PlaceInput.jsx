"use client";
import { useEffect, useId, useRef, useState } from "react";
import { api } from "@/lib/api";

/**
 * Birth place field with suggestions. Calls onChange with { pob, lat, lng }:
 * lat/lng are set when a suggestion is picked and cleared when the text is edited,
 * so the server only geocodes free text the user typed.
 */
export default function PlaceInput({ value, lat, onChange, className, placeholder = "City, State, Country", required = true }) {
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [query, setQuery] = useState("");
  const boxRef = useRef(null);
  const listId = useId();
  // Only show results for the text currently typed (3+ letters).
  const visible = query.trim().length >= 3 ? suggestions : [];

  // Search after the user stops typing (OpenStreetMap allows about one request per second).
  useEffect(() => {
    if (query.trim().length < 3) return undefined;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setSearching(true);
      setSearchError("");
      try {
        const res = await api.get("/api/places", { params: { q: query } });
        if (!cancelled) {
          setSuggestions(res.data.places);
          setOpen(true);
        }
      } catch {
        if (!cancelled) setSearchError("Place suggestions are unavailable. You can still type the full place name.");
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 700);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    const close = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const confirmed = lat !== undefined && lat !== null && lat !== "";

  return (
    <div ref={boxRef} className="relative">
      <input
        type="text"
        required={required}
        autoComplete="off"
        value={value}
        onChange={(e) => {
          onChange({ pob: e.target.value, lat: undefined, lng: undefined });
          setQuery(e.target.value);
        }}
        onFocus={() => visible.length && setOpen(true)}
        className={className}
        placeholder={placeholder}
        role="combobox"
        aria-expanded={open && visible.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
      />
      {open && visible.length > 0 && (
        <ul id={listId} role="listbox" className="absolute left-0 right-0 mt-1 max-h-64 overflow-auto bg-[#0B111A] border border-gold/20 rounded-xl shadow-2xl z-40 text-left">
          {visible.map((p) => (
            <li key={`${p.lat},${p.lng},${p.name}`}>
              <button
                type="button"
                role="option"
                aria-selected="false"
                onClick={() => {
                  onChange({ pob: p.name, lat: p.lat, lng: p.lng });
                  setSuggestions([]);
                  setQuery("");
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-gold/10 hover:text-white"
              >
                {p.name}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-1.5 text-[11px] text-slate-500 min-h-[1rem]">
        {searching
          ? "Searching places…"
          : searchError
            ? searchError
            : confirmed
              ? "✓ Location confirmed"
              : value
                ? "Pick your place from the list for the most accurate chart."
                : ""}
      </p>
    </div>
  );
}
