const MEMORY_LIMIT = 1000;

/**
 * Stores computed charts by key. Uses Postgres when available so the cache survives
 * restarts and is shared between instances; otherwise a bounded in-memory map.
 */
function createChartCache(pool) {
  const memory = new Map();
  return {
    async get(key) {
      if (pool) {
        const { rows } = await pool.query('SELECT data FROM chart_cache WHERE key = $1', [key]);
        return rows[0]?.data ?? null;
      }
      return memory.get(key) ?? null;
    },
    async set(key, data) {
      if (pool) {
        await pool.query(
          'INSERT INTO chart_cache (key, data) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING',
          [key, JSON.stringify(data)],
        );
        return;
      }
      if (memory.size >= MEMORY_LIMIT) memory.delete(memory.keys().next().value);
      memory.set(key, data);
    },
  };
}

module.exports = { createChartCache };
