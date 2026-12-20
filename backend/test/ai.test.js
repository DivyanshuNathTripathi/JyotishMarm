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
