const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { AppError } = require('../lib/errors');

const OTP_TTL_MINUTES = 10;
const OTP_MAX_ATTEMPTS = 5;
const OTP_RESEND_SECONDS = 30;
const OTP_MAX_PER_HOUR = 5;
const SESSION_COOKIE = 'jm_session';

/** Normalise to E.164. A bare 10-digit number is taken as Indian (+91). */
function normalizePhone(input) {
  const raw = String(input || '').replace(/[\s\-()]/g, '');
  let phone = raw;
  if (/^[6-9]\d{9}$/.test(raw)) phone = `+91${raw}`;
  else if (/^0[6-9]\d{9}$/.test(raw)) phone = `+91${raw.slice(1)}`;
  else if (/^91[6-9]\d{9}$/.test(raw)) phone = `+${raw}`;
  if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
    throw new AppError(400, 'Please enter a valid mobile number.', 'invalid_phone');
  }
  return phone;
}

function createAuthService({ pool, sendSms, otpSecret, jwtSecret, sessionDays }) {
  const hashCode = (phone, code) => crypto.createHmac('sha256', otpSecret).update(`${phone}:${code}`).digest('hex');

  function requireDb() {
    if (!pool) throw new AppError(503, 'Accounts are not available: the database is not configured.', 'db_not_configured');
  }

  async function requestOtp(phoneInput) {
    requireDb();
    const phone = normalizePhone(phoneInput);
    const { rows: [recent] } = await pool.query(
      `SELECT count(*)::int AS hour_count,
              coalesce(extract(epoch FROM now() - max(created_at)), 1e9) AS since_last
         FROM otp_codes WHERE phone = $1 AND created_at > now() - interval '1 hour'`,
      [phone],
    );
    if (recent.since_last < OTP_RESEND_SECONDS) {
      throw new AppError(429, `Please wait ${Math.ceil(OTP_RESEND_SECONDS - recent.since_last)} seconds before asking for another code.`, 'otp_cooldown');
    }
    if (recent.hour_count >= OTP_MAX_PER_HOUR) {
      throw new AppError(429, 'Too many codes requested for this number. Please try again in an hour.', 'otp_limit');
    }

    const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
    await pool.query(
      `INSERT INTO otp_codes (phone, code_hash, expires_at) VALUES ($1, $2, now() + make_interval(mins => $3))`,
      [phone, hashCode(phone, code), OTP_TTL_MINUTES],
    );
    await sendSms(phone, `${code} is your JyotishMarm login code. It expires in ${OTP_TTL_MINUTES} minutes. Do not share it.`);
    return { phone, expiresInSeconds: OTP_TTL_MINUTES * 60 };
  }

  async function verifyOtp(phoneInput, codeInput) {
    requireDb();
    const phone = normalizePhone(phoneInput);
    const code = String(codeInput || '').trim();
    if (!/^\d{6}$/.test(code)) throw new AppError(400, 'Please enter the 6-digit code.', 'invalid_code');

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const { rows: [otp] } = await client.query(
        `SELECT id, code_hash, attempts FROM otp_codes
          WHERE phone = $1 AND consumed_at IS NULL AND expires_at > now()
          ORDER BY created_at DESC LIMIT 1 FOR UPDATE`,
        [phone],
      );
      if (!otp) throw new AppError(400, 'This code has expired. Please request a new one.', 'otp_expired');
      if (otp.attempts >= OTP_MAX_ATTEMPTS) throw new AppError(429, 'Too many wrong attempts. Please request a new code.', 'otp_locked');

      const expected = Buffer.from(otp.code_hash, 'hex');
      const actual = Buffer.from(hashCode(phone, code), 'hex');
      if (!crypto.timingSafeEqual(expected, actual)) {
        await client.query('UPDATE otp_codes SET attempts = attempts + 1 WHERE id = $1', [otp.id]);
        await client.query('COMMIT');
        throw new AppError(400, 'That code is not correct.', 'otp_wrong');
      }

      await client.query('UPDATE otp_codes SET consumed_at = now() WHERE id = $1', [otp.id]);
      const { rows: [user] } = await client.query(
        `INSERT INTO users (phone, last_login_at) VALUES ($1, now())
         ON CONFLICT (phone) DO UPDATE SET last_login_at = now()
         RETURNING id, phone, name, created_at`,
        [phone],
      );
      await client.query('COMMIT');
      return user;
    } catch (error) {
      await client.query('ROLLBACK').catch(() => {});
      throw error;
    } finally {
      client.release();
    }
  }

  function issueSession(user) {
    return jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: `${sessionDays}d` });
  }

  /** User id from a session token, or null when it is missing, invalid or expired. */
  function readSession(token) {
    if (!token) return null;
    try {
      return jwt.verify(token, jwtSecret, { algorithms: ['HS256'] }).sub;
    } catch {
      return null;
    }
  }

  async function getUser(id) {
    requireDb();
    const { rows: [user] } = await pool.query('SELECT id, phone, name, created_at FROM users WHERE id = $1', [id]);
    return user || null;
  }

  async function updateName(id, name) {
    requireDb();
    const { rows: [user] } = await pool.query(
      'UPDATE users SET name = $2 WHERE id = $1 RETURNING id, phone, name, created_at', [id, name],
    );
    return user;
  }

  return { requestOtp, verifyOtp, issueSession, readSession, getUser, updateName };
}

module.exports = { createAuthService, normalizePhone, SESSION_COOKIE };
