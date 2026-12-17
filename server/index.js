import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, 'data', 'portfolio.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/portfolio', (_req, res) => {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: 'Failed to read portfolio data' });
  }
});

app.put('/api/portfolio', (req, res) => {
  try {
    const updated = req.body;
    if (!updated || typeof updated !== 'object') {
      return res.status(400).json({ error: 'Invalid portfolio payload' });
    }
    fs.writeFileSync(DATA_PATH, JSON.stringify(updated, null, 2), 'utf8');
    res.json({ ok: true, data: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save portfolio data' });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio CMS API running on http://localhost:${PORT}`);
});
