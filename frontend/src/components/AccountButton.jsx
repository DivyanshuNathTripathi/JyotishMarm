"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/components/AuthProvider";

const UserIcon = () => (
  <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
  </svg>
);

/** "Sign In" when signed out; the user's name with a small menu when signed in. */
export default function AccountButton() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const base = "flex items-center gap-2 border border-gold/40 hover:border-gold px-4 py-2 rounded-md text-sm font-serif tracking-wider text-slate-300 hover:text-white transition-all hover:bg-gold/5";

  if (loading) return <div className="w-24 h-9" aria-hidden="true" />;

  if (!user) {
    return (
      <Link href="/signin" className={base}>
        <span>Sign In</span>
        <UserIcon />
      </Link>
    );
  }

  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} className={base} aria-expanded={open}>
        <span className="max-w-[10rem] truncate">{user.name || "My Account"}</span>
        <UserIcon />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-[#0B111A] border border-gold/20 rounded-lg shadow-xl py-1 z-50">
          <Link href="/profiles" onClick={() => setOpen(false)} className="block px-4 py-2 text-sm text-slate-300 hover:bg-gold/10 hover:text-white">
            My birth profiles
          </Link>
          <button
            type="button"
            onClick={async () => { setOpen(false); await logout(); }}
            className="block w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-gold/10 hover:text-white"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
