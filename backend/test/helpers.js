const { createApp } = require('../app');
const { createAuthService } = require('../services/auth');
const { computeChart, fullKundli } = require('../astro');

const testConfig = {
  isProduction: false,
  trustProxy: 0,
  corsOrigins: ['http://localhost:3000'],
  sessionDays: 30,
};

/** Build the app with fakes; pass overrides for any dependency. */
function buildTestApp(overrides = {}) {
  const sent = [];
  const pool = overrides.pool ?? null;
  const auth = createAuthService({
    pool,
    sendSms: async (phone, text) => sent.push({ phone, text }),
    otpSecret: 'test-otp-secret',
    jwtSecret: 'test-jwt-secret',
    sessionDays: 30,
  });
  const places = {
    search: async () => [{ name: 'New Delhi, India', lat: 28.6139, lng: 77.209 }],
    resolve: async ({ pob, lat, lng }) => ({ place: pob || 'Somewhere', lat: lat ?? 28.6139, lng: lng ?? 77.209, timezone: 'Asia/Kolkata' }),
  };
  const app = createApp({
    config: testConfig,
    pool,
    auth,
    // The real chart engine, with the place fixed to New Delhi so tests need no geocoder.
    kundli: async (birth, options = {}) => {
      const date = new Date(`${birth.dob}T${birth.tob || '12:00'}:00+05:30`);
      const chart = options.full ? fullKundli(date, 28.6139, 77.209) : computeChart(date, 28.6139, 77.209);
      return { ...chart, birth: { place: birth.pob, timezone: 'Asia/Kolkata' } };
    },
    ai: {
      generateAstrologyReport: async () => ({ personality: 'p', career: 'c', remedies: [] }),
      generatePalmReading: async () => ({ lifeLine: { reading: 'r' } }),
    },
    places,
    rateLimit: false,
    ...overrides,
  });
  return { app, sent };
}

module.exports = { buildTestApp };
