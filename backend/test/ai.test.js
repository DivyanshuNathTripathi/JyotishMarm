const test = require('node:test');
const assert = require('node:assert/strict');
const { parseImageDataUrl, generatePalmReading } = require('../services/ai');
const { config } = require('../config');

test('accepts JPEG/PNG/WebP data URLs and rejects others', () => {
  assert.deepEqual(parseImageDataUrl('data:image/png;base64,AAAA'), { mimeType: 'image/png', base64: 'AAAA' });
  assert.throws(() => parseImageDataUrl('data:image/gif;base64,AAAA'), /JPEG, PNG or WebP/);
  assert.throws(() => parseImageDataUrl('not an image'), /JPEG, PNG or WebP/);
});

test('rejects oversized photos', () => {
  const big = `data:image/jpeg;base64,${'A'.repeat(9 * 1024 * 1024)}`;
  assert.throws(() => parseImageDataUrl(big), /too large/);
});

test('fails instead of inventing a palm reading when no AI is configured', async () => {
  const saved = { gemini: config.gemini.apiKey, groq: config.groq.apiKey };
  config.gemini.apiKey = '';
  config.groq.apiKey = '';
  try {
    await assert.rejects(generatePalmReading('data:image/jpeg;base64,AAAA'), /not configured/);
  } finally {
    config.gemini.apiKey = saved.gemini;
    config.groq.apiKey = saved.groq;
  }
});

test('report prompt includes dasha, yogas and the chosen language', () => {
  const { buildReportPrompt } = require('../services/ai');
  const { fullKundli } = require('../astro');
  const astrology = fullKundli(new Date('1990-08-21T06:45:00+05:30'), 25.3176, 82.9739, new Date('2026-12-20'));
  const prompt = buildReportPrompt({ person1: { name: 'Asha' }, astrology, numerology: { p1: { mulyank: 3, bhagyank: 4 } }, lang: 'hi' });
  assert.match(prompt, /Current Vimshottari dasha: Moon mahadasha, Venus antardasha/);
  assert.match(prompt, /Yogas present: .*budhaditya/);
  assert.match(prompt, /Jupiter in Cancer \(house 12, exalted\)/);
  assert.match(prompt, /Hindi using Devanagari/);
});
