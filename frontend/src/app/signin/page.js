"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { useAuth } from "@/components/AuthProvider";
import { api, errorMessage } from "@/lib/api";

const inputClass = "w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-3 text-white outline-none transition-colors";
const buttonClass = "w-full py-3.5 bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold rounded-xl transition-all disabled:opacity-50 cursor-pointer";

export default function SignInPage() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (fn) => {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const sendCode = (e) => {
    e.preventDefault();
    run(async () => {
      const res = await api.post("/api/auth/otp/request", { phone });
      setSentTo(res.data.phone);
      setCode("");
      setStep("code");
    });
  };

  const verify = (e) => {
    e.preventDefault();
    run(async () => {
      const res = await api.post("/api/auth/otp/verify", { phone: sentTo, code });
      setUser(res.data.user);
      if (res.data.user.name) router.push("/profiles");
      else setStep("name");
    });
  };

  const saveName = (e) => {
    e.preventDefault();
    run(async () => {
      const res = await api.patch("/api/auth/me", { name });
      setUser(res.data.user);
      router.push("/profiles");
    });
  };

  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 font-sans flex flex-col">
      <PageHeader />
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md bg-slate-900/40 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-serif font-bold text-white">
              {step === "name" ? "Welcome!" : "Sign in"}
            </h1>
            <p className="text-sm text-slate-400">
              {step === "phone" && "Enter your mobile number. We'll send you a 6-digit code."}
              {step === "code" && `Enter the code we sent to ${sentTo}.`}
              {step === "name" && "What should we call you?"}
            </p>
          </div>

          {error && (
            <p role="alert" className="text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-4 py-3">{error}</p>
          )}

          {step === "phone" && (
            <form onSubmit={sendCode} className="space-y-4">
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Mobile number</span>
                <input
                  type="tel" required autoComplete="tel" inputMode="tel" placeholder="98765 43210"
                  value={phone} onChange={(e) => setPhone(e.target.value)} className={`${inputClass} mt-2`}
                />
              </label>
              <p className="text-xs text-slate-500">Outside India? Start with your country code, e.g. +1.</p>
              <button type="submit" disabled={busy} className={buttonClass}>{busy ? "Sending…" : "Send code"}</button>
            </form>
          )}

          {step === "code" && (
            <form onSubmit={verify} className="space-y-4">
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">6-digit code</span>
                <input
                  type="text" required autoComplete="one-time-code" inputMode="numeric" pattern="\d{6}" maxLength={6}
                  value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  className={`${inputClass} mt-2 tracking-[0.5em] text-center text-xl`}
                />
              </label>
              <button type="submit" disabled={busy || code.length !== 6} className={buttonClass}>{busy ? "Checking…" : "Verify and sign in"}</button>
              <div className="flex justify-between text-xs text-slate-400">
                <button type="button" className="hover:text-gold" onClick={() => { setStep("phone"); setError(""); }}>Change number</button>
                <button type="button" className="hover:text-gold disabled:opacity-50" disabled={busy} onClick={sendCode}>Resend code</button>
              </div>
            </form>
          )}

          {step === "name" && (
            <form onSubmit={saveName} className="space-y-4">
              <input
                type="text" required maxLength={100} autoComplete="name" placeholder="Your name"
                value={name} onChange={(e) => setName(e.target.value)} className={inputClass}
              />
              <button type="submit" disabled={busy} className={buttonClass}>Continue</button>
            </form>
          )}

          <p className="text-[11px] text-slate-500 text-center">
            By signing in you agree to our <Link href="/terms" className="text-gold hover:underline">Terms</Link> and{" "}
            <Link href="/privacy" className="text-gold hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
