import pg from 'pg';

const pool = process.env.DATABASE_URL
  ? new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    })
  : null;

export const handler = async (event) => {
  if (!pool) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'DATABASE_URL is not configured' }),
    };
  }

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS portfolio_cms (
        id INT PRIMARY KEY,
        data JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    if (event.httpMethod === 'GET') {
      const result = await pool.query('SELECT data FROM portfolio_cms WHERE id = 1');
      if (result.rows.length > 0) {
        return {
          statusCode: 200,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(result.rows[0].data),
        };
      }
      return {
        statusCode: 404,
        body: JSON.stringify({ error: 'Portfolio data not found' }),
      };
    }

    if (event.httpMethod === 'PUT') {
      const updated = JSON.parse(event.body || '{}');
      await pool.query(
        `INSERT INTO portfolio_cms (id, data, updated_at)
         VALUES (1, $1::jsonb, NOW())
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
        [JSON.stringify(updated)]
      );
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ok: true, data: updated }),
      };
    }

    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
