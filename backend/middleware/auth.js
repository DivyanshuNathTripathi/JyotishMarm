const { AppError } = require('../lib/errors');
const { SESSION_COOKIE } = require('../services/auth');

/** Sets req.userId when a valid session cookie is present. Never rejects. */
function readSession(auth) {
  return (req, _res, next) => {
    req.userId = auth.readSession(req.cookies?.[SESSION_COOKIE]);
    next();
  };
}

function requireUser(req, _res, next) {
  if (!req.userId) return next(new AppError(401, 'Please sign in to continue.', 'unauthenticated'));
  next();
}

module.exports = { readSession, requireUser };
