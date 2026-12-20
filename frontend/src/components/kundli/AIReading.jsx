"use client";
import { useState } from "react";
import { api, errorMessage } from "@/lib/api";
import { t } from "@/lib/i18n";

/** Fetches the AI interpretation on request, in the report's language. */
export default function AIReading({ person, lang, onReport }) {
  const [state, setState] = useState({ report: null, lang: null, loading: false, error: "" });

  const load = async () => {
    setState((s) => ({ ...s, loading: true, error: "" }));
    try {
      const res = await api.post("/api/kundli/interpretation", { ...person, lang });
      setState({ report: res.data.report, lang, loading: false, error: "" });
      onReport?.();
    } catch (err) {
      setState((s) => ({ ...s, loading: false, error: errorMessage(err) }));
    }
  };

  const { report } = state;
  const fresh = report && state.lang === lang;
  return (
    <div className="space-y-5">
      {!fresh && (
        <div className="print:hidden space-y-3">
          <p className="text-sm text-slate-400">{t("ai.intro", lang)}</p>
          <button type="button" onClick={load} disabled={state.loading} className="px-6 py-3 bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold rounded-xl disabled:opacity-50 cursor-pointer">
            {state.loading ? t("ai.loading", lang) : t("ai.button", lang)}
          </button>
          {state.error && <p role="alert" className="text-sm text-rose-300">{state.error}</p>}
        </div>
      )}
      {report && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {["personality", "career", "love", "health"].filter((k) => report[k]).map((k) => (
            <div key={k} className="report-card rounded-2xl border border-slate-800 p-5">
              <h3 className="font-serif text-lg text-white mb-2">{t(`ai.${k}`, state.lang)}</h3>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{report[k]}</p>
            </div>
          ))}
          {report.remedies?.length > 0 && (
            <div className="report-card rounded-2xl border border-slate-800 p-5 md:col-span-2">
              <h3 className="font-serif text-lg text-white mb-2">{t("ai.remedies", state.lang)}</h3>
              <ul className="list-disc pl-5 text-sm text-slate-300 space-y-1">
                {report.remedies.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
