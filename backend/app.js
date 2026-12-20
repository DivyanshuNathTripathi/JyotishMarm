const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { rateLimit } = require('express-rate-limit');
const { AppError } = require('./lib/errors');
const { requestLogger } = require('./lib/logger');
const { readSession } = require('./middleware/auth');
const { astroRoutes } = require('./routes/astro');
const { authRoutes } = require('./routes/auth');
const { profileRoutes } = require('./routes/profiles');

const MINUTE = 60 * 1000;

function createLimits(enabled) {
  const make = (windowMs, limit, message) => (enabled
    ? rateLimit({
      windowMs,
      limit,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      handler: (_req, _res, next) => next(new AppError(429, message, 'rate_limited')),
    })
    : (_req, _res, next) => next());
  return {
    // AI calls cost the most, so they have the tightest limit.
    ai: make(15 * MINUTE, 10, 'You have made many AI requests. Please wait a few minutes and try again.'),
    chart: make(15 * MINUTE, 60, 'Too many requests. Please wait a few minutes and try again.'),
    places: make(MINUTE, 30, 'Too many place searches. Please slow down.'),
    otp: make(15 * MINUTE, 10, 'Too many sign-in attempts. Please wait a few minutes and try again.'),
  };
}

/**
 * Build the Express app from its services, so tests can pass in fakes.
 * deps: { config, pool, auth, kundli, ai, places, rateLimit }
 */
function createApp({ config, pool, auth, kundli, ai, places, rateLimit: rateLimitEnabled = true }) {
  const app = express();
  app.set('trust proxy', config.trustProxy);
  app.disable('x-powered-by');

  app.use(helmet());
  app.use(cors({ origin: config.corsOrigins, credentials: true }));
  app.use(requestLogger);
  app.use(express.json({ limit: '8mb' }));
  app.use(cookieParser());
  app.use(readSession(auth));

  const limits = createLimits(rateLimitEnabled);

  app.get('/api/health', async (_req, res) => {
    let database = 'not configured';
    if (pool) {
      database = await pool.query('SELECT 1').then(() => 'ok', () => 'unreachable');
    }
    res.status(database === 'unreachable' ? 503 : 200).json({ status: 'ok', database });
  });

  app.use('/api/auth', authRoutes({ auth, limits, isProduction: config.isProduction, sessionDays: config.sessionDays }));
  app.use('/api/profiles', profileRoutes({ pool, places }));
  app.use('/api', astroRoutes({ kundli, ai, places, limits }));

  app.use('/api', (_req, _res, next) => next(new AppError(404, 'Not found.', 'not_found')));

  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err instanceof AppError) {
      return res.status(err.status).json({ error: err.message, code: err.code });
    }
    if (err.type === 'entity.too.large') {
      return res.status(413).json({ error: 'That upload is too large.', code: 'too_large' });
    }
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'The request could not be read.', code: 'bad_json' });
    }
    console.error('Unexpected error:', err);
    res.status(500).json({ error: 'Something went wrong on our side. Please try again.', code: 'internal' });
  });

  return app;
}

module.exports = { createApp };
