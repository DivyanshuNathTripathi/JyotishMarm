const express = require('express');
const { z, parse } = require('../lib/validation');
const { requireUser } = require('../middleware/auth');
const { SESSION_COOKIE } = require('../services/auth');
const { AppError } = require('../lib/errors');

function authRoutes({ auth, limits, isProduction, sessionDays }) {
  const router = express.Router();
  const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
  };

  router.post('/otp/request', limits.otp, async (req, res) => {
    const { phone } = parse(z.object({ phone: z.string({ error: 'Mobile number is required.' }) }), req.body);
    const result = await auth.requestOtp(phone);
    res.json({ sent: true, ...result });
  });

  router.post('/otp/verify', limits.otp, async (req, res) => {
    const { phone, code } = parse(
      z.object({ phone: z.string({ error: 'Mobile number is required.' }), code: z.string({ error: 'Code is required.' }) }),
      req.body,
    );
    const user = await auth.verifyOtp(phone, code);
    res.cookie(SESSION_COOKIE, auth.issueSession(user), { ...cookieOptions, maxAge: sessionDays * 86400000 });
    res.json({ user });
  });

  router.post('/logout', (_req, res) => {
    res.clearCookie(SESSION_COOKIE, cookieOptions);
    res.json({ ok: true });
  });

  router.get('/me', requireUser, async (req, res) => {
    const user = await auth.getUser(req.userId);
    if (!user) throw new AppError(401, 'Please sign in to continue.', 'unauthenticated');
    res.json({ user });
  });

  router.patch('/me', requireUser, async (req, res) => {
    const { name } = parse(z.object({ name: z.string().trim().min(1, 'Name is required.').max(100) }), req.body);
    res.json({ user: await auth.updateName(req.userId, name) });
  });

  return router;
}

module.exports = { authRoutes };
