const axios = require('axios');
const Groq = require('groq-sdk');
const { config } = require('../config');
const { AppError } = require('../lib/errors');

let groqClient = null;
function groq() {
  if (!config.groq.apiKey) {
    throw new AppError(503, 'AI reports are not configured.', 'ai_not_configured');
  }
  groqClient ??= new Groq({ apiKey: config.groq.apiKey, timeout: 60000, maxRetries: 1 });
  return groqClient;
}

const toText = (val) => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (val.description) return String(val.description);
  if (val.content) return String(val.content);
  return JSON.stringify(val);
};

const LANGUAGE_RULE = {
  en: 'Write every text value in clear, simple English.',
  hi: 'Write every text value in simple Hindi using Devanagari script. Keep the JSON keys in English.',
};

function describeChart(astrology) {
  const lines = [
    `- Rashi (Moon sign): ${astrology.panchang.rashi}, Nakshatra: ${astrology.panchang.nakshatra}`,
    `- Tithi: ${astrology.panchang.tithi}, Yoga: ${astrology.panchang.yoga}`,
    `- Ascendant (Lagna): ${astrology.ascendant.sign} at ${astrology.ascendant.degree}°`,
    `- Planets: ${astrology.planets.map((p) => `${p.name} in ${p.sign} (house ${p.house}${p.is_retrograde ? ', retrograde' : ''}${p.dignity ? `, ${p.dignity}` : ''})`).join('; ')}`,
  ];
  if (astrology.dasha?.current) {
    const c = astrology.dasha.current;
    lines.push(`- Current Vimshottari dasha: ${c.maha} mahadasha, ${c.antar} antardasha`);
  }
  if (astrology.yogas?.length) lines.push(`- Yogas present: ${astrology.yogas.map((y) => y.id).join(', ')}`);
  return lines.join('\n    ');
}

function buildReportPrompt({ person1, person2, astrology, numerology, compatibility, lang = 'en' }) {
  let prompt = `
    You are a professional Vedic Astrologer. Analyze the following birth data:
    - Name: ${person1.name}
    ${describeChart(astrology)}
    - Numerology: Mulyank ${numerology.p1.mulyank}, Bhagyank ${numerology.p1.bhagyank}

    Provide a detailed report in strict JSON:
    - personality: Insightful analysis based on Lagna & Moon.
    - career: Best paths based on planetary strengths.
    - love: Emotional tendencies and marriage outlook.
    - health: Vitality and areas of caution. Do not diagnose illness.
    - remedies: 5 Practical Vedic remedies.
    - mulyank_desc: Brief on Number ${numerology.p1.mulyank}.
    - bhagyank_desc: Brief on Number ${numerology.p1.bhagyank}.
  `;
  if (person2) {
    prompt += `
    COMPATIBILITY MODE:
    - Partner: ${person2.name} (Mulyank: ${numerology.p2.mulyank}, Bhagyank: ${numerology.p2.bhagyank})
    - ${compatibility.gunaMilan ? `Ashtakoot Guna Milan: ${compatibility.gunaMilan.total}/36 (${compatibility.gunaMilan.kootas.map((k) => `${k.id} ${k.points}/${k.max}`).join(', ')})` : `Compatibility Score: ${compatibility.score}/100`}
    ${compatibility.manglik ? `- Manglik: ${person1.name} ${compatibility.manglik.boy}, ${person2.name} ${compatibility.manglik.girl}` : ''}
    - compatibility_desc: Overall relationship summary.
    - compatibility_details: { communication, emotional_bond, shared_goals }
    `;
  }
  prompt += `\n    ${LANGUAGE_RULE[lang] || LANGUAGE_RULE.en}`;
  return prompt;
}

/** Generate the AI life report. Throws AppError if the AI is unavailable or answers badly. */
async function generateAstrologyReport(data) {
  let aiRes;
  try {
    const response = await groq().chat.completions.create({
      model: config.groq.model,
      messages: [
        { role: 'system', content: 'Return only valid JSON.' },
        { role: 'user', content: buildReportPrompt(data) },
      ],
      response_format: { type: 'json_object' },
    });
    aiRes = JSON.parse(response.choices[0].message.content);
  } catch (error) {
    if (error instanceof AppError) throw error;
    console.error('AI report failed:', error.status || error.message);
    throw new AppError(502, 'The AI report could not be generated right now. Please try again shortly.', 'ai_unavailable');
  }

  const report = {
    personality: toText(aiRes.personality),
    career: toText(aiRes.career),
    love: toText(aiRes.love),
    health: toText(aiRes.health),
    mulyank_desc: toText(aiRes.mulyank_desc),
    bhagyank_desc: toText(aiRes.bhagyank_desc),
  };
  if (!report.personality || !report.career) {
    throw new AppError(502, 'The AI report came back incomplete. Please try again.', 'ai_incomplete');
  }
  const remediesRaw = aiRes.remedies || aiRes.practical_remedies || [];
  report.remedies = (Array.isArray(remediesRaw) ? remediesRaw : [remediesRaw]).map(toText).filter(Boolean);

  if (data.person2) {
    report.compatibility_desc = toText(aiRes.compatibility_desc);
    report.compatibility_details = {
      communication: toText(aiRes.compatibility_details?.communication),
      emotional_bond: toText(aiRes.compatibility_details?.emotional_bond),
      shared_goals: toText(aiRes.compatibility_details?.shared_goals),
    };
  }
  return report;
}

const PALM_PROMPT = `You are a professional Hasta Samudrika Shastra (Vedic Palmistry) expert.
FIRST, inspect the provided image carefully.
- If the image does NOT clearly show the inside of a human palm (for example a foot, face, animal, object, the back of a hand, or a photo too blurry or dark to see the lines), return only: { "error": "<one sentence telling the person what is wrong and how to retake the photo>" }
- Otherwise describe what you actually see in this palm and interpret it. Do not invent features you cannot see; say so if a line is faint or not visible.
  1. Life Line (vitality, energy cycles)
  2. Head Line (cognitive style)
  3. Heart Line (emotional depth, relationships)
  4. Fate Line (career, milestones)
  5. Jupiter, Saturn and Venus mounts

Return strict JSON:
{
  "lifeLine": { "title": "Life Line", "reading": "3-4 sentences", "strength": "short label, e.g. Deep & Curved" },
  "headLine": { "title": "Head Line", "reading": "...", "strength": "..." },
  "heartLine": { "title": "Heart Line", "reading": "...", "strength": "..." },
  "fateLine": { "title": "Fate Line", "reading": "...", "strength": "..." },
  "mounts": {
    "jupiter": { "name": "Jupiter Mount", "reading": "...", "level": "Active/Balanced/Prominent" },
    "saturn": { "name": "Saturn Mount", "reading": "...", "level": "Active/Balanced/Prominent" },
    "venus": { "name": "Venus Mount", "reading": "...", "level": "Active/Balanced/Prominent" }
  }
}`;

const MAX_IMAGE_BYTES = 6 * 1024 * 1024;

/** Validate a data URL and return its mime type and base64 payload. */
function parseImageDataUrl(dataUrl) {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl || '');
  if (!match) throw new AppError(400, 'Please upload a JPEG, PNG or WebP photo of your palm.', 'invalid_image');
  const bytes = Math.floor((match[2].length * 3) / 4);
  if (bytes > MAX_IMAGE_BYTES) throw new AppError(413, 'That photo is too large. Please use one under 6 MB.', 'image_too_large');
  return { mimeType: match[1], base64: match[2] };
}

function isCompletePalmReading(r) {
  const lines = ['lifeLine', 'headLine', 'heartLine', 'fateLine'];
  return r && lines.every((k) => r[k]?.reading) && ['jupiter', 'saturn', 'venus'].every((k) => r.mounts?.[k]?.reading);
}

async function askGemini({ mimeType, base64 }) {
  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.gemini.model)}:generateContent`,
    {
      contents: [{ parts: [{ text: PALM_PROMPT }, { inlineData: { mimeType, data: base64 } }] }],
      generationConfig: { responseMimeType: 'application/json' },
    },
    { headers: { 'x-goog-api-key': config.gemini.apiKey }, timeout: 60000 },
  );
  return JSON.parse(response.data.candidates[0].content.parts[0].text);
}

async function askGroqVision(dataUrl) {
  const response = await groq().chat.completions.create({
    model: config.groq.visionModel,
    messages: [{
      role: 'user',
      content: [{ type: 'text', text: PALM_PROMPT }, { type: 'image_url', image_url: { url: dataUrl } }],
    }],
    response_format: { type: 'json_object' },
  });
  return JSON.parse(response.choices[0].message.content);
}

/**
 * Read a palm photo with a vision model (Gemini first, then Groq).
 * If no model can read the photo, this fails: it never makes up a reading.
 */
async function generatePalmReading(dataUrl) {
  const image = parseImageDataUrl(dataUrl);
  const attempts = [];
  if (config.gemini.apiKey) attempts.push(['Gemini', () => askGemini(image)]);
  if (config.groq.apiKey) attempts.push(['Groq', () => askGroqVision(dataUrl)]);
  if (!attempts.length) throw new AppError(503, 'Palm reading is not configured.', 'ai_not_configured');

  for (const [provider, attempt] of attempts) {
    let result;
    try {
      result = await attempt();
    } catch (error) {
      console.error(`${provider} palm reading failed:`, error.response?.status || error.status || error.message);
      continue;
    }
    if (result?.error) throw new AppError(422, toText(result.error), 'not_a_palm');
    if (isCompletePalmReading(result)) return result;
    console.error(`${provider} palm reading was incomplete`);
  }
  throw new AppError(502, 'Palm reading is unavailable right now. Please try again shortly.', 'ai_unavailable');
}

module.exports = { generateAstrologyReport, generatePalmReading, parseImageDataUrl, buildReportPrompt };
