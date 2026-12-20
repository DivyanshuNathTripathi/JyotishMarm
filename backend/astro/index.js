const { computeChart } = require('./chart');
const { allVargas } = require('./vargas');
const { vimshottari } = require('./dasha');
const { allDoshas } = require('./doshas');
const { findYogas } = require('./yogas');
const { ashtakavarga } = require('./ashtakavarga');
const { gunaMilan } = require('./matching');

/** Everything for a full Kundli report. `date` is the birth instant (JS Date). */
function fullKundli(date, lat, lng, now = new Date()) {
  const chart = computeChart(date, lat, lng);
  const moon = chart.planets.find((p) => p.name === 'Moon');
  return {
    ...chart,
    vargas: allVargas(chart),
    dasha: vimshottari(moon.longitude, date, now),
    doshas: allDoshas(chart, date, now),
    yogas: findYogas(chart),
    ashtakavarga: ashtakavarga(chart),
  };
}

module.exports = { computeChart, fullKundli, gunaMilan };
