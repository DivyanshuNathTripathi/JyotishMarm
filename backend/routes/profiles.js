const express = require('express');
const { z, parse, namedBirthSchema } = require('../lib/validation');
const { requireUser } = require('../middleware/auth');
const { AppError } = require('../lib/errors');

const MAX_PROFILES = 25;
const COLUMNS = `id, name, relation, to_char(dob, 'YYYY-MM-DD') AS dob, to_char(tob, 'HH24:MI') AS tob,
                 place, lat, lng, timezone, created_at, updated_at`;

const profileSchema = z.intersection(
  namedBirthSchema,
  z.object({ relation: z.preprocess((v) => (v === '' ? undefined : v), z.string().trim().max(40).optional()) }),
);

/** Saved birth details, so signed-in users don't retype them on every form. */
function profileRoutes({ pool, places }) {
  const router = express.Router();
  router.use(requireUser, (_req, _res, next) => {
    if (!pool) return next(new AppError(503, 'Accounts are not available: the database is not configured.', 'db_not_configured'));
    next();
  });

  const idParam = (req) => parse(z.object({ id: z.uuid('Profile not found.') }), req.params).id;

  async function toRow(body) {
    const p = parse(profileSchema, body);
    const location = await places.resolve(p);
    return [p.name, p.relation ?? null, p.dob, p.tob ?? null, location.place, location.lat, location.lng, location.timezone];
  }

  router.get('/', async (req, res) => {
    const { rows } = await pool.query(`SELECT ${COLUMNS} FROM birth_profiles WHERE user_id = $1 ORDER BY created_at`, [req.userId]);
    res.json({ profiles: rows });
  });

  router.post('/', async (req, res) => {
    const values = await toRow(req.body);
    const { rows: [{ count }] } = await pool.query('SELECT count(*)::int AS count FROM birth_profiles WHERE user_id = $1', [req.userId]);
    if (count >= MAX_PROFILES) throw new AppError(400, `You can save up to ${MAX_PROFILES} profiles.`, 'profile_limit');
    const { rows: [profile] } = await pool.query(
      `INSERT INTO birth_profiles (user_id, name, relation, dob, tob, place, lat, lng, timezone)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${COLUMNS}`,
      [req.userId, ...values],
    );
    res.status(201).json({ profile });
  });

  router.put('/:id', async (req, res) => {
    const id = idParam(req);
    const values = await toRow(req.body);
    const { rows: [profile] } = await pool.query(
      `UPDATE birth_profiles SET name = $3, relation = $4, dob = $5, tob = $6, place = $7, lat = $8, lng = $9, timezone = $10,
              updated_at = now()
        WHERE id = $1 AND user_id = $2 RETURNING ${COLUMNS}`,
      [id, req.userId, ...values],
    );
    if (!profile) throw new AppError(404, 'Profile not found.', 'not_found');
    res.json({ profile });
  });

  router.delete('/:id', async (req, res) => {
    const { rowCount } = await pool.query('DELETE FROM birth_profiles WHERE id = $1 AND user_id = $2', [idParam(req), req.userId]);
    if (!rowCount) throw new AppError(404, 'Profile not found.', 'not_found');
    res.status(204).end();
  });

  return router;
}

module.exports = { profileRoutes };
