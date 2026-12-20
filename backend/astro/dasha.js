const C = require('./constants');

const YEAR_MS = 365.25 * 86400000;
const TOTAL_YEARS = 120;

function sequenceFrom(lord) {
  const start = C.DASHA_LORDS.indexOf(lord);
  return Array.from({ length: 9 }, (_, i) => C.DASHA_LORDS[(start + i) % 9]);
}

/** Split [start, start + years) into the nine sub-periods of `lord`, recursing to `depth` levels. */
function subPeriods(lord, startMs, years, depth) {
  let t = startMs;
  return sequenceFrom(lord).map((sub) => {
    const subYears = (years * C.DASHA_YEARS[sub]) / TOTAL_YEARS;
    const period = { lord: sub, start: new Date(t).toISOString(), end: new Date(t + subYears * YEAR_MS).toISOString() };
    if (depth > 1) period.periods = subPeriods(sub, t, subYears, depth - 1);
    t += subYears * YEAR_MS;
    return period;
  });
}

/**
 * Vimshottari dasha from the Moon's sidereal longitude at birth.
 * Returns maha dashas (with antar and pratyantar) covering 120 years from the start of the
 * birth maha dasha, plus the balance at birth and the periods running at `now`.
 */
function vimshottari(moonLongitude, birthDate, now = new Date()) {
  const nakIndex = Math.floor(C.mod(moonLongitude, 360) / C.NAKSHATRA_SPAN);
  const firstLord = C.DASHA_LORDS[nakIndex % 9];
  const elapsedFraction = (C.mod(moonLongitude, 360) - nakIndex * C.NAKSHATRA_SPAN) / C.NAKSHATRA_SPAN;
  const firstYears = C.DASHA_YEARS[firstLord];
  const startMs = birthDate.getTime() - elapsedFraction * firstYears * YEAR_MS;

  const mahadashas = [];
  let t = startMs;
  for (const lord of sequenceFrom(firstLord)) {
    const years = C.DASHA_YEARS[lord];
    mahadashas.push({
      lord,
      years,
      start: new Date(t).toISOString(),
      end: new Date(t + years * YEAR_MS).toISOString(),
      periods: subPeriods(lord, t, years, 2),
    });
    t += years * YEAR_MS;
  }

  const nowIso = now.toISOString();
  const running = (list) => list?.find((p) => p.start <= nowIso && nowIso < p.end) || null;
  const maha = running(mahadashas);
  const antar = running(maha?.periods);
  const pratyantar = running(antar?.periods);

  const balanceYears = (1 - elapsedFraction) * firstYears;
  return {
    system: 'Vimshottari',
    balanceAtBirth: { lord: firstLord, years: Math.round(balanceYears * 100) / 100 },
    current: maha ? { maha: maha.lord, antar: antar?.lord, pratyantar: pratyantar?.lord, mahaEnds: maha.end, antarEnds: antar?.end } : null,
    mahadashas,
  };
}

module.exports = { vimshottari, YEAR_MS };
