const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const MIGRATIONS_DIR = path.join(__dirname, '..', 'db', 'migrations');

function createPool(databaseUrl) {
  if (!databaseUrl) return null;
  return new Pool({ connectionString: databaseUrl, max: 10 });
}

/** Apply any SQL files in db/migrations that have not run yet, in name order. */
async function migrate(pool, log = console.log) {
  const client = await pool.connect();
  try {
    // Serialise concurrent starts (several server instances) on one advisory lock.
    await client.query('SELECT pg_advisory_lock(7212026)');
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);
    const { rows } = await client.query('SELECT name FROM schema_migrations');
    const applied = new Set(rows.map((r) => r.name));
    const files = fs.readdirSync(MIGRATIONS_DIR).filter((f) => f.endsWith('.sql')).sort();
    for (const file of files) {
      if (applied.has(file)) continue;
      const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf8');
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
        await client.query('COMMIT');
        log(`Applied migration ${file}`);
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      }
    }
  } finally {
    await client.query('SELECT pg_advisory_unlock(7212026)').catch(() => {});
    client.release();
  }
}

module.exports = { createPool, migrate };
