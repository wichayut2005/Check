import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { getProviderStatus, searchProducts } from './providers/search.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'CHECK API', mode: 'live', providers: getProviderStatus() }));

app.get('/api/search', async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.status(400).json({ error: 'กรุณาระบุคำค้นหา' });
  try {
    const results = await searchProducts(q);
    res.json({ query: q, results, source: results.length ? 'marketplace_api' : 'none', providers: getProviderStatus(), note: results.length ? undefined : 'ยังไม่มี marketplace API ที่ตั้งค่าไว้ จึงยังไม่มีผลการค้นหาจริง' });
  } catch {
    res.status(502).json({ error: 'ไม่สามารถค้นหาข้อมูลได้ในขณะนี้' });
  }
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`CHECK API listening on http://localhost:${port}`));
