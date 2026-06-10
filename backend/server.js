const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { getFullKundliData } = require('./utils/astrology');
const { getMulyank, getBhagyank, getAdvancedScore } = require('./utils/numerology');
const { generateAstrologyReport, generatePalmReading } = require('./services/ai');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

/**
 * 1. AI PREDICTIONS ENDPOINT
 * Generates single profile chart details and full AI life predictions.
 */
app.post('/api/predictions', async (req, res) => {
  console.log('AI Predictions Request:', JSON.stringify(req.body, null, 2));
  try {
    const { name, dob, tob, pob } = req.body;
    if (!dob || !name) {
      return res.status(400).json({ error: 'Name and date of birth are required.' });
    }

    const astrology = await getFullKundliData(dob, tob || "12:00", pob || "New Delhi");
    const numerology = {
      p1: {
        mulyank: getMulyank(dob),
        bhagyank: getBhagyank(dob)
      }
    };

    const aiReport = await generateAstrologyReport({ 
      person1: { name, dob, tob, pob }, 
      astrology, 
      numerology 
    });

    res.json({
      userData: { name, dob, tob, pob },
      astrology,
      numerology,
      report: aiReport
    });
  } catch (error) {
    console.error('Predictions Error:', error);
    res.status(500).json({ error: 'Failed to process AI predictions.' });
  }
});

/**
 * 2. BIRTH CHART ENDPOINT
 * Calculates planetary coordinates, Whole-Sign houses, and Lagna (no heavy AI call).
 */
app.post('/api/birth-chart', async (req, res) => {
  console.log('Birth Chart Request:', JSON.stringify(req.body, null, 2));
  try {
    const { dob, tob, pob } = req.body;
    if (!dob) {
      return res.status(400).json({ error: 'Date of birth is required.' });
    }

    const astrology = await getFullKundliData(dob, tob || "12:00", pob || "New Delhi");
    res.json({ astrology });
  } catch (error) {
    console.error('Birth Chart Error:', error);
    res.status(500).json({ error: 'Failed to compute birth chart details.' });
  }
});

/**
 * 3. KUNDALI MATCHMAKING ENDPOINT
 * Dual-profile analysis, Guna compatibility score, and relationship report.
 */
app.post('/api/matchmaking', async (req, res) => {
  console.log('Matchmaking Request:', JSON.stringify(req.body, null, 2));
  try {
    const { person1, person2 } = req.body;
    if (!person1 || !person1.dob || !person2 || !person2.dob) {
      return res.status(400).json({ error: 'Both profiles are required.' });
    }

    // Process Astrology profiles
    const astp1 = await getFullKundliData(person1.dob, person1.tob || "12:00", person1.pob || "New Delhi");
    const astp2 = await getFullKundliData(person2.dob, person2.tob || "12:00", person2.pob || "New Delhi");

    // Numerology
    const nump1 = { mulyank: getMulyank(person1.dob), bhagyank: getBhagyank(person1.dob) };
    const nump2 = { mulyank: getMulyank(person2.dob), bhagyank: getBhagyank(person2.dob) };

    const score = getAdvancedScore(nump1, nump2);
    const compatibility = { score };

    const aiReport = await generateAstrologyReport({
      person1,
      person2,
      astrology: astp1,
      numerology: { p1: nump1, p2: nump2 },
      compatibility
    });

    res.json({
      person1,
      person2,
      astrology: { p1: astp1, p2: astp2 },
      score,
      report: aiReport
    });
  } catch (error) {
    console.error('Matchmaking Error:', error);
    res.status(500).json({ error: 'Failed to compute relationship matchmaking.' });
  }
});

/**
 * 4. NUMEROLOGY ENDPOINT
 * Simplified calculation for Mulyank, Bhagyank, and dynamic descriptions.
 */
app.post('/api/numerology', async (req, res) => {
  console.log('Numerology Request:', JSON.stringify(req.body, null, 2));
  try {
    const { name, dob } = req.body;
    if (!dob) {
      return res.status(400).json({ error: 'Date of birth is required.' });
    }

    const mulyank = getMulyank(dob);
    const bhagyank = getBhagyank(dob);

    const dynamicMulyankDesc = getMulyankMeaning(mulyank);
    const dynamicBhagyankDesc = getBhagyankMeaning(bhagyank);

    res.json({
      name: name || "Seeker",
      dob,
      mulyank,
      mulyankDesc: dynamicMulyankDesc,
      bhagyank,
      bhagyankDesc: dynamicBhagyankDesc
    });
  } catch (error) {
    console.error('Numerology Error:', error);
    res.status(500).json({ error: 'Failed to calculate numerological indices.' });
  }
});

/**
 * 5. PLANETARY INSIGHTS ENDPOINT
 */
app.post('/api/planetary-insights', async (req, res) => {
  console.log('Planetary Insights Request:', JSON.stringify(req.body, null, 2));
  try {
    const { dob, tob, pob } = req.body;
    if (!dob) {
      return res.status(400).json({ error: 'Date of birth is required.' });
    }

    const astrology = await getFullKundliData(dob, tob || "12:00", pob || "New Delhi");
    
    // Enrich with insights on each planet's current positioning
    const planetaryInsights = astrology.planets.map(p => {
      let insight = `The planet ${p.name} is placed in the zodiac sign ${p.sign} within House ${p.house}. `;
      if (p.name === 'Sun') {
        insight += `This governs your self-expression, career authority, and core vitality. Expect clear vision and ambition.`;
      } else if (p.name === 'Moon') {
        insight += `This rules your emotional landscape, intuition, and mind's stability. Focus on inner harmony.`;
      } else if (p.name === 'Mars') {
        insight += `This influences courage, physical energy, and determination. Channel passion constructively.`;
      } else if (p.name === 'Mercury') {
        insight += `This dictates intellect, speech style, business strategy, and computational logic. Great for learning.`;
      } else if (p.name === 'Jupiter') {
        insight += `This represents ultimate wisdom, luck, expansions, and spiritual philosophy. Promises abundance.`;
      } else if (p.name === 'Venus') {
        insight += `This rules beauty, relationships, finances, and creative arts. Prompts harmonious connections.`;
      } else if (p.name === 'Saturn') {
        insight += `This guides discipline, patience, delays, and karmic learning paths. Demands structured focus.`;
      } else {
        insight += `This represents subtle nodes driving developmental shifts and life-path transformations.`;
      }
      return { ...p, insight };
    });

    res.json({
      astrology: { ...astrology, planets: planetaryInsights }
    });
  } catch (error) {
    console.error('Planetary Insights Error:', error);
    res.status(500).json({ error: 'Failed to fetch planetary transit insights.' });
  }
});

/**
 * 6. REMEDIES ENDPOINT
 */
app.post('/api/remedies', async (req, res) => {
  console.log('Remedies Request:', JSON.stringify(req.body, null, 2));
  try {
    const { dob, tob, pob, primaryIssue } = req.body;
    if (!dob) {
      return res.status(400).json({ error: 'Date of birth is required.' });
    }

    const astrology = await getFullKundliData(dob, tob || "12:00", pob || "New Delhi");
    const mulyank = getMulyank(dob);

    // Compute tailored remedies
    const remedies = getTailoredRemedies(mulyank, primaryIssue || "General Vitality");

    res.json({
      astrology,
      mulyank,
      primaryIssue,
      remedies
    });
  } catch (error) {
    console.error('Remedies Error:', error);
    res.status(500).json({ error: 'Failed to generate tailored remedies.' });
  }
});

/**
 * 7. PALM ASTROLOGY AI ENDPOINT
 * Analyzes base64 palm images and returns deep, structured palmistry readings.
 */
app.post('/api/palm-reading', async (req, res) => {
  console.log('Palm Reading Request received');
  try {
    const { image } = req.body;
    if (!image) {
      return res.status(400).json({ error: 'Palm image is required.' });
    }

    // Call dynamic hybrid vision/fingerprint analyzer
    const analysis = await generatePalmReading(image);
    if (analysis.error) {
      return res.status(400).json({ error: analysis.error });
    }

    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    console.error('Palm Reading Error:', error);
    res.status(500).json({ error: 'Failed to analyze palm image.' });
  }
});

/**
 * UTILITY HELPERS
 */
function getMulyankMeaning(num) {
  const meanings = {
    1: "Governed by the Sun. Strongly independent, pioneer spirit, natural-born leader, but prone to stubbornness.",
    2: "Governed by the Moon. High intuition, artistic sensibilities, diplomatic communicator, values partnerships.",
    3: "Governed by Jupiter. Expressive, spiritual seeker, outstanding teaching capabilities, friendly and optimistic.",
    4: "Governed by Rahu. Practical, methodical organizer, rebels against traditional norms, determined and unconventional.",
    5: "Governed by Mercury. Quick-witted, extremely adaptable, excellent communicator, thrives on sensory variety.",
    6: "Governed by Venus. Harmonizer, aesthetic designer, strongly loyal in love, family-centric, values comfort.",
    7: "Governed by Ketu. Introspective mystic, analytical thinker, enjoys solitude, deep interest in occult or research.",
    8: "Governed by Saturn. High authority, material executioner, handles profound responsibilities, karmic life path.",
    9: "Governed by Mars. Energetic, humanitarian warrior, courageous, passionate protector, needs action."
  };
  return meanings[num] || "A highly mystical number denoting spiritual guidance and infinite universal patterns.";
}

function getBhagyankMeaning(num) {
  const meanings = {
    1: "Your destiny path is to establish individual authority, lead ventures, and explore raw pioneer avenues.",
    2: "Your destiny path leads through harmony, conflict-resolution, balance, and forming meaningful group alliances.",
    3: "Your destiny lies in creative self-expression, writing, teaching, and spreading positive spiritual philosophies.",
    4: "Your destiny path demands solid groundworks, building enduring foundations, and maintaining integrity through challenges.",
    5: "Your destiny is characterized by constant change, absolute freedom, learning from extensive travel, and versatility.",
    6: "Your destiny revolves around healing others, developing supportive communities, raising families, and cultivating fine arts.",
    7: "Your destiny urges you toward deep scientific research, analyzing metaphysical secrets, and self-realization.",
    8: "Your destiny guides you to control large-scale businesses, balance power structures, and execute financial wisdom.",
    9: "Your destiny is to champion humanitarian causes, practice ultimate selflessness, and inspire global change."
  };
  return meanings[num] || "An illuminated path guiding you towards cosmic evolution and global unity.";
}

function getTailoredRemedies(mulyank, issue) {
  const items = {
    gemstone: mulyank === 1 ? "Ruby (Manik)" : mulyank === 2 ? "Pearl (Moti)" : mulyank === 3 ? "Yellow Sapphire (Pukhraj)" : mulyank === 4 ? "Gomed (Hessonite)" : mulyank === 5 ? "Emerald (Panna)" : mulyank === 6 ? "Diamond / White Sapphire" : mulyank === 7 ? "Cat's Eye (Lehsuniya)" : mulyank === 8 ? "Blue Sapphire (Neelam)" : "Red Coral (Moonga)",
    mantra: mulyank === 1 ? "Om Suryaya Namah" : mulyank === 2 ? "Om Somaya Namah" : mulyank === 3 ? "Om Gram Greem Groum Sah Gurave Namah" : mulyank === 4 ? "Om Rahave Namah" : mulyank === 5 ? "Om Bum Budhaya Namah" : mulyank === 6 ? "Om Shukraya Namah" : mulyank === 7 ? "Om Ketave Namah" : mulyank === 8 ? "Om Sham Shanaishcharaya Namah" : "Om Angarkaya Namah",
    rituals: [
      "Pour water mixed with gold-colored flowers to the rising Sun daily.",
      "Offer food / charity on Saturday evenings.",
      "Chant your planetary seed mantra 108 times during early morning hours.",
      "Keep a copper vessel with water near your bedside overnight and consume it at dawn."
    ]
  };

  return {
    gemstone: items.gemstone,
    mantra: items.mantra,
    recommendedRituals: items.rituals,
    dietaryAdvice: "Incorporate organic honey, light warm grains, and dry fruits in your diet. Minimize stale/processed items."
  };
}

// Keep generic compatibility calculation active for backwards compatibility
app.post('/api/analyze', async (req, res) => {
  try {
    const { person1, person2 } = req.body;
    if (!person1 || !person1.dob) {
      return res.status(400).json({ error: 'Primary birth details required.' });
    }
    const astrology = await getFullKundliData(person1.dob, person1.tob, person1.pob);
    const numerology = {
      p1: { mulyank: getMulyank(person1.dob), bhagyank: getBhagyank(person1.dob) }
    };
    let compatibility = null;
    if (person2 && person2.dob) {
      numerology.p2 = { mulyank: getMulyank(person2.dob), bhagyank: getBhagyank(person2.dob) };
      const score = getAdvancedScore(numerology.p1, numerology.p2);
      compatibility = { score };
    }
    const aiReport = await generateAstrologyReport({ person1, person2, astrology, numerology, compatibility });
    res.json({ astrology, numerology, compatibility, report: aiReport, person1, person2 });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process analysis.' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Senior Vedic System Backend live on port ${PORT}`);
});
