const { createApp } = require('../app');
const { createAuthService } = require('../services/auth');

const testConfig = {
  isProduction: false,
  trustProxy: 0,
  corsOrigins: ['http://localhost:3000'],
  sessionDays: 30,
};

const sampleChart = {
  panchang: { nakshatra: 'Rohini', tithi: 'Purnima', yoga: 'Siddha', karana: 'Bava', rashi: 'Vrishabha' },
  ascendant: { name: 'Ascendant', sign: 'Leo', degree: '12.50' },
  planets: [{ name: 'Sun', sign: 'Taurus', degree: '0.50', house: 10, is_retrograde: false }],
  houses: [],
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
    kundli: async (birth) => ({ ...sampleChart, birth: { place: birth.pob, timezone: 'Asia/Kolkata' } }),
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

module.exports = { buildTestApp, sampleChart };
