import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, 'data', 'portfolio.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Neon PostgreSQL Pool (if DATABASE_URL is configured)
const pool = process.env.DATABASE_URL
  ? new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    })
  : null;

async function initNeonTable() {
  if (!pool) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS portfolio_cms (
      id INT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

initNeonTable().catch((err) => {
  console.error('Neon init error:', err.message);
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    storage: pool ? 'neon-postgres' : 'local-json',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/portfolio', async (_req, res) => {
  try {
    if (pool) {
      const result = await pool.query('SELECT data FROM portfolio_cms WHERE id = 1');
      if (result.rows.length > 0) {
        return res.json(result.rows[0].data);
      }
    }
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: 'Failed to read portfolio data' });
  }
});

app.put('/api/portfolio', async (req, res) => {
  try {
    const updated = req.body;
    if (!updated || typeof updated !== 'object') {
      return res.status(400).json({ error: 'Invalid portfolio payload' });
    }
    if (pool) {
      await pool.query(
        `INSERT INTO portfolio_cms (id, data, updated_at)
         VALUES (1, $1::jsonb, NOW())
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
        [JSON.stringify(updated)]
      );
    }
    fs.writeFileSync(DATA_PATH, JSON.stringify(updated, null, 2), 'utf8');
    res.json({ ok: true, storage: pool ? 'neon-postgres' : 'local-json', data: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save portfolio data' });
  }
});

app.listen(PORT, () => {
  console.log(
    `Portfolio CMS API running on http://localhost:${PORT} (${pool ? 'Neon PostgreSQL' : 'Local JSON'})`
  );
});
