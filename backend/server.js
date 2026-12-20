const { config, assertProductionConfig } = require('./config');
const { createApp } = require('./app');
const { createPool, migrate } = require('./services/db');
const { createAuthService } = require('./services/auth');
const { createSmsSender } = require('./services/sms');
const { searchPlaces, resolveBirthPlace } = require('./services/geo');
const { getFullKundliData } = require('./utils/astrology');
const ai = require('./services/ai');
const { saturnStays } = require('./astro/transits');

async function main() {
  assertProductionConfig();

  const pool = createPool(config.databaseUrl);
  if (pool) {
    await migrate(pool);
  } else {
    console.warn('DATABASE_URL is not set: sign-in and saved profiles are disabled.');
  }

  const auth = createAuthService({
    pool,
    sendSms: createSmsSender(config.sms, { isProduction: config.isProduction }),
    otpSecret: config.otpSecret,
    jwtSecret: config.jwtSecret,
    sessionDays: config.sessionDays,
  });

  const app = createApp({
    config,
    pool,
    auth,
    kundli: (birth, options) => getFullKundliData(birth, options),
    ai,
    places: { search: searchPlaces, resolve: resolveBirthPlace },
  });

  // Build the shared Saturn transit table now, so the first report request is not slowed.
  saturnStays();

  app.listen(config.port, '0.0.0.0', () => {
    console.log(`JyotishMarm API listening on port ${config.port}`);
  });
}

main().catch((error) => {
  console.error('Failed to start:', error.message);
  process.exit(1);
});
