const express = require('express');
const { z, parse, birthSchema, namedBirthSchema, dateString } = require('../lib/validation');
const { getMulyank, getBhagyank, getAdvancedScore } = require('../utils/numerology');
const { getMulyankMeaning, getBhagyankMeaning, getTailoredRemedies, getPlanetInsight } = require('../utils/content');

/**
 * Astrology endpoints. `kundli(birth)` computes a chart; `ai` writes reports and reads palms;
 * `places` searches birth places. Errors are AppErrors handled by the app's error handler.
 */
function astroRoutes({ kundli, ai, places, limits }) {
  const router = express.Router();
  const numerologyOf = (dob) => ({ mulyank: getMulyank(dob), bhagyank: getBhagyank(dob) });

  router.get('/places', limits.places, async (req, res) => {
    const { q } = parse(z.object({ q: z.string().trim().min(3, 'Type at least 3 letters.').max(200) }), req.query);
    res.json({ places: await places.search(q) });
  });

  router.post('/predictions', limits.ai, async (req, res) => {
    const person = parse(namedBirthSchema, req.body);
    const astrology = await kundli(person);
    const numerology = { p1: numerologyOf(person.dob) };
    const report = await ai.generateAstrologyReport({ person1: person, astrology, numerology });
    res.json({ userData: { name: person.name, dob: person.dob, tob: person.tob, pob: astrology.birth.place }, astrology, numerology, report });
  });

  router.post('/birth-chart', limits.chart, async (req, res) => {
    const birth = parse(birthSchema, req.body);
    res.json({ astrology: await kundli(birth) });
  });

  router.post('/matchmaking', limits.ai, async (req, res) => {
    const { person1, person2 } = parse(z.object({ person1: namedBirthSchema, person2: namedBirthSchema }), req.body);
    const [astp1, astp2] = await Promise.all([kundli(person1), kundli(person2)]);
    const nump1 = numerologyOf(person1.dob);
    const nump2 = numerologyOf(person2.dob);
    const score = getAdvancedScore(nump1, nump2);
    const report = await ai.generateAstrologyReport({
      person1, person2, astrology: astp1, numerology: { p1: nump1, p2: nump2 }, compatibility: { score },
    });
    res.json({ person1, person2, astrology: { p1: astp1, p2: astp2 }, score, report });
  });

  router.post('/numerology', limits.chart, async (req, res) => {
    const { name, dob } = parse(z.object({ name: z.string().trim().max(100).optional(), dob: dateString }), req.body);
    const mulyank = getMulyank(dob);
    const bhagyank = getBhagyank(dob);
    res.json({
      name: name || 'Seeker', dob, mulyank, mulyankDesc: getMulyankMeaning(mulyank), bhagyank, bhagyankDesc: getBhagyankMeaning(bhagyank),
    });
  });

  router.post('/planetary-insights', limits.chart, async (req, res) => {
    const astrology = await kundli(parse(birthSchema, req.body));
    res.json({ astrology: { ...astrology, planets: astrology.planets.map((p) => ({ ...p, insight: getPlanetInsight(p) })) } });
  });

  router.post('/remedies', limits.chart, async (req, res) => {
    const birth = parse(birthSchema, req.body);
    const primaryIssue = typeof req.body?.primaryIssue === 'string' ? req.body.primaryIssue.slice(0, 100) : 'General Vitality';
    const astrology = await kundli(birth);
    const mulyank = getMulyank(birth.dob);
    res.json({ astrology, mulyank, primaryIssue, remedies: getTailoredRemedies(mulyank, primaryIssue) });
  });

  router.post('/palm-reading', limits.ai, async (req, res) => {
    const { image } = parse(z.object({ image: z.string({ error: 'Palm image is required.' }) }), req.body);
    res.json({ success: true, analysis: await ai.generatePalmReading(image) });
  });

  // Older combined endpoint, still used by the /kundli page.
  router.post('/analyze', limits.ai, async (req, res) => {
    const person1 = parse(namedBirthSchema, req.body?.person1);
    // The partner is only used for numerology here, so name and date are enough.
    const person2 = req.body?.person2?.dob
      ? parse(z.object({ name: z.string().trim().min(1, 'Partner name is required.').max(100), dob: dateString }), req.body.person2)
      : undefined;
    const astrology = await kundli(person1);
    const numerology = { p1: numerologyOf(person1.dob) };
    let compatibility = null;
    if (person2) {
      numerology.p2 = numerologyOf(person2.dob);
      compatibility = { score: getAdvancedScore(numerology.p1, numerology.p2) };
    }
    const report = await ai.generateAstrologyReport({ person1, person2, astrology, numerology, compatibility });
    res.json({ astrology, numerology, compatibility, report, person1, person2 });
  });

  return router;
}

module.exports = { astroRoutes };
