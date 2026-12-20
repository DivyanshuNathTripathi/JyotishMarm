const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env'), quiet: true });

const env = process.env;
const isProduction = env.NODE_ENV === 'production';

const config = {
  isProduction,
  port: Number(env.PORT) || 5000,
  databaseUrl: env.DATABASE_URL || '',
  // Origins allowed to call the API directly (the Next.js proxy is same-origin and needs no entry).
  corsOrigins: (env.CORS_ORIGINS || 'http://localhost:3000').split(',').map((s) => s.trim()).filter(Boolean),
  // Number of proxies in front of the API (e.g. 1 behind Next.js or a load balancer). 0 = none.
  trustProxy: Number(env.TRUST_PROXY || 0),
  jwtSecret: env.JWT_SECRET || (isProduction ? '' : 'dev-only-insecure-secret'),
  otpSecret: env.OTP_SECRET || env.JWT_SECRET || (isProduction ? '' : 'dev-only-insecure-otp-secret'),
  sessionDays: Number(env.SESSION_DAYS) || 30,
  sms: {
    provider: env.SMS_PROVIDER || (isProduction ? '' : 'console'),
    twilioAccountSid: env.TWILIO_ACCOUNT_SID || '',
    twilioAuthToken: env.TWILIO_AUTH_TOKEN || '',
    twilioFrom: env.TWILIO_FROM || '',
  },
  prokerala: {
    clientId: (env.PROKERALA_CLIENT_ID || '').trim(),
    clientSecret: (env.PROKERALA_CLIENT_SECRET || '').trim(),
  },
  groq: {
    apiKey: env.GROQ_API_KEY || '',
    model: env.GROQ_MODEL || 'llama-3.3-70b-versatile',
    visionModel: env.GROQ_VISION_MODEL || 'meta-llama/llama-4-scout-17b-16e-instruct',
  },
  gemini: {
    apiKey: env.GEMINI_API_KEY || '',
    model: env.GEMINI_MODEL || 'gemini-2.5-flash',
  },
  nominatimUserAgent: env.NOMINATIM_USER_AGENT || 'JyotishMarm/1.0',
};

/** Fail fast in production when a setting that protects users is missing. */
function assertProductionConfig() {
  if (!isProduction) return;
  const missing = [];
  if (!config.jwtSecret) missing.push('JWT_SECRET');
  if (!config.databaseUrl) missing.push('DATABASE_URL');
  if (!config.sms.provider) missing.push('SMS_PROVIDER');
  if (config.sms.provider === 'console') missing.push('SMS_PROVIDER (console is for development only)');
  if (missing.length) {
    throw new Error(`Missing production configuration: ${missing.join(', ')}`);
  }
}

module.exports = { config, assertProductionConfig };
