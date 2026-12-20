"use client";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import PlaceInput from "@/components/PlaceInput";
import ProfilePicker from "@/components/ProfilePicker";
import ChartSvg from "@/components/kundli/ChartSvg";
import Section, { Facts } from "@/components/kundli/Section";
import PlanetTable, { toDms } from "@/components/kundli/PlanetTable";
import DashaSection from "@/components/kundli/DashaSection";
import DoshaSection from "@/components/kundli/DoshaSection";
import YogaSection from "@/components/kundli/YogaSection";
import AshtakavargaSection from "@/components/kundli/AshtakavargaSection";
import AIReading from "@/components/kundli/AIReading";
import { api, errorMessage } from "@/lib/api";
import { formatDate, name, t } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

const EMPTY = { name: "", dob: "", tob: "", pob: "", lat: undefined, lng: undefined };
const inputClass = "w-full bg-slate-950/60 border border-slate-800 focus:border-gold rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors";
const labelClass = "text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 block";
const NAV = ["basic", "charts", "planets", "vargas", "dasha", "doshas", "yogas", "ashtakavarga", "ai"];

function LanguageToggle({ lang, setLang }) {
  return (
    <div role="group" aria-label={t("kundli.language", lang)} className="inline-flex rounded-lg border border-gold/30 overflow-hidden text-sm">
      {[["en", "English"], ["hi", "हिंदी"]].map(([code, label]) => (
        <button key={code} type="button" onClick={() => setLang(code)} aria-pressed={lang === code}
          className={`px-4 py-2 ${lang === code ? "bg-gold text-slate-950 font-bold" : "text-slate-300 hover:text-white"}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

export default function KundliPage() {
  const [lang, setLang] = useLang();
  const [form, setForm] = useState(EMPTY);
  const [person, setPerson] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasAiReading, setHasAiReading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/api/kundli", form);
      setPerson({ ...form });
      setData(res.data.astrology);
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const retro = new Set(data?.planets.filter((p) => p.is_retrograde && !["Rahu", "Ketu"].includes(p.name)).map((p) => p.name) || []);
  const varga = (id) => data.vargas.find((v) => v.id === id);

  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 font-sans flex flex-col">
      <div className="print:hidden"><PageHeader /></div>
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-12 w-full space-y-8 print-report">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">{t("kundli.title", lang)}</h1>
            <p className="text-slate-400 mt-2 max-w-2xl text-sm md:text-base">{t("kundli.subtitle", lang)}</p>
          </div>
          <div className="flex flex-wrap gap-3 print:hidden">
            <LanguageToggle lang={lang} setLang={setLang} />
            {data && (
              <>
                <button type="button" onClick={() => window.print()} className="px-4 py-2 rounded-lg bg-gold text-slate-950 font-bold text-sm">{t("kundli.download", lang)}</button>
                <button type="button" onClick={() => { setData(null); setPerson(null); setHasAiReading(false); }} className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white text-sm">{t("kundli.new", lang)}</button>
              </>
            )}
          </div>
        </div>

        {!data && (
          <form onSubmit={submit} className="max-w-2xl bg-slate-900/40 border border-slate-800 rounded-3xl p-8 space-y-5">
            <ProfilePicker onPick={(p) => setForm((prev) => ({ ...prev, ...p }))} />
            <label className="block"><span className={labelClass}>{t("form.name", lang)}</span>
              <input required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="block"><span className={labelClass}>{t("form.dob", lang)}</span>
                <input type="date" required value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className={inputClass} />
              </label>
              <label className="block"><span className={labelClass}>{t("form.tob", lang)}</span>
                <input type="time" value={form.tob} onChange={(e) => setForm({ ...form, tob: e.target.value })} className={inputClass} />
              </label>
            </div>
            <p className="text-xs text-slate-500 -mt-2">{t("form.tobHint", lang)}</p>
            <div><span className={labelClass}>{t("form.pob", lang)}</span>
              <PlaceInput value={form.pob} lat={form.lat} onChange={(place) => setForm((prev) => ({ ...prev, ...place }))} className={inputClass} />
            </div>
            {error && <p role="alert" className="text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-4 py-3">{error}</p>}
            <button type="submit" disabled={loading} className="w-full py-4 bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold text-lg rounded-xl disabled:opacity-50 cursor-pointer">
              {loading ? t("kundli.generating", lang) : t("kundli.generate", lang)}
            </button>
          </form>
        )}

        {data && (
          <>
            <nav className="print:hidden sticky top-[73px] z-30 -mx-4 px-4 py-2 bg-[#030712]/90 backdrop-blur border-b border-slate-800 flex gap-4 overflow-x-auto text-xs uppercase tracking-wider">
              {NAV.map((id) => (
                <a key={id} href={`#${id}`} className="whitespace-nowrap text-slate-400 hover:text-gold">{t(`section.${id}`, lang)}</a>
              ))}
            </nav>

            <Section id="basic" title={t("section.basic", lang)}>
              <Facts items={[
                [t("basic.name", lang), person.name],
                [t("basic.date", lang), formatDate(`${person.dob}T12:00:00Z`, lang)],
                [t("basic.time", lang), data.birth.timeKnown ? person.tob : t("basic.timeUnknown", lang)],
                [t("basic.place", lang), data.birth.place],
                [t("basic.coords", lang), `${data.birth.lat.toFixed(4)}, ${data.birth.lng.toFixed(4)}`],
                [t("basic.timezone", lang), `${data.birth.timezone} (UTC${data.birth.datetime.slice(19)})`],
                [t("basic.ayanamsa", lang), `${data.ayanamsa.name} ${toDms(data.ayanamsa.value)}`],
                [t("basic.lagna", lang), `${name("sign", data.ascendant.sign, lang)} ${toDms(Number(data.ascendant.degree))}`],
                [t("basic.rashi", lang), name("sign", data.panchang.rashi, lang)],
                [t("basic.sunSign", lang), name("sign", data.panchang.sunSign, lang)],
              ]} />
              <h3 className="font-serif text-lg text-white pt-2">{t("section.panchang", lang)}</h3>
              <Facts items={[
                [t("panchang.vara", lang), name("vara", data.panchang.vara, lang)],
                [t("panchang.paksha", lang), name("paksha", data.panchang.paksha, lang)],
                [t("panchang.tithi", lang), name("tithi", data.panchang.tithi, lang)],
                [t("panchang.nakshatra", lang), `${name("nakshatra", data.panchang.nakshatra, lang)} (${t("table.pada", lang)} ${data.panchang.nakshatraPada})`],
                [t("panchang.yoga", lang), name("yoga", data.panchang.yoga, lang)],
                [t("panchang.karana", lang), name("karana", data.panchang.karana, lang)],
              ]} />
            </Section>

            <Section id="charts" title={t("section.charts", lang)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ChartSvg houses={data.houses} title={name("varga", "D1", lang)} lang={lang} retro={retro} />
                <ChartSvg houses={varga("D9").houses} title={name("varga", "D9", lang)} lang={lang} retro={retro} />
              </div>
            </Section>

            <Section id="planets" title={t("section.planets", lang)}>
              <PlanetTable ascendant={data.ascendant} planets={data.planets} lang={lang} />
            </Section>

            <Section id="vargas" title={t("section.vargas", lang)}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {["D2", "D3", "D7", "D10", "D12"].map((id) => (
                  <ChartSvg key={id} houses={varga(id).houses} title={name("varga", id, lang)} lang={lang} retro={retro} size={280} />
                ))}
              </div>
            </Section>

            <Section id="dasha" title={t("section.dasha", lang)} intro={t("dasha.intro", lang)}>
              <DashaSection dasha={data.dasha} lang={lang} />
            </Section>

            <Section id="doshas" title={t("section.doshas", lang)}>
              <DoshaSection doshas={data.doshas} lang={lang} />
            </Section>

            <Section id="yogas" title={t("section.yogas", lang)} intro={t("yoga.intro", lang)}>
              <YogaSection yogas={data.yogas} lang={lang} />
            </Section>

            <Section id="ashtakavarga" title={t("section.ashtakavarga", lang)} intro={t("av.intro", lang)}>
              <AshtakavargaSection av={data.ashtakavarga} lang={lang} />
            </Section>

            {/* Left out of the PDF until a reading has been fetched. */}
            <Section id="ai" title={t("section.ai", lang)} className={hasAiReading ? "" : "print:hidden"}>
              <AIReading person={person} lang={lang} onReport={() => setHasAiReading(true)} />
            </Section>

            <p className="text-xs text-slate-500 text-center">{t("disclaimer", lang)}</p>
          </>
        )}
      </main>
    </div>
  );
}
