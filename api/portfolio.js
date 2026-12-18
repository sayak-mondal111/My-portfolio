import pg from 'pg';

const pool = process.env.DATABASE_URL
  ? new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    })
  : null;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (!pool) {
    return res.status(500).json({ error: 'DATABASE_URL is not configured' });
  }

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS portfolio_cms (
        id INT PRIMARY KEY,
        data JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    if (req.method === 'GET') {
      const result = await pool.query('SELECT data FROM portfolio_cms WHERE id = 1');
      if (result.rows.length > 0) {
        return res.status(200).json(result.rows[0].data);
      }
      return res.status(200).json({});
    }

    if (req.method === 'PUT') {
      const updated = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      if (!updated || typeof updated !== 'object') {
        return res.status(400).json({ error: 'Invalid portfolio payload' });
      }
      await pool.query(
        `INSERT INTO portfolio_cms (id, data, updated_at)
         VALUES (1, $1::jsonb, NOW())
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
        [JSON.stringify(updated)]
      );
      return res.status(200).json({ ok: true, data: updated });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
