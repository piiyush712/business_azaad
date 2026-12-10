/* AZAAD backend: serves the website and handles
 *   POST /api/demo-requests   (demo form)      -> saved in PostgreSQL
 *   GET  /api/demo-requests   (needs login token) -> list saved requests (add ?format=csv for a CSV download)
 *   POST /api/auth/login      (login dialog)
 *   GET  /api/health
 * Demo requests live in PostgreSQL (DATABASE_URL in .env). Login users are still a small JSON file in ./data.
 * Serves the built React app from ./dist.
 * Run:  npm install && npm run build && npm start   ->  http://localhost:3000
 * Dev:  npm run dev:server  (API on :3000)  +  npm run dev  (React on :5173, proxies /api)
 */
require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const SECRET = process.env.TOKEN_SECRET || crypto.randomBytes(32).toString('hex');
const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

/* ---------- PostgreSQL (demo requests) ---------- */
// DATABASE_URL example: postgresql://postgres:password@localhost:5432/azaad
// Add ?sslmode=require (or set PGSSL=true) for hosted databases such as Neon, Supabase or Render.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : undefined,
});
pool.on('error', (e) => console.error('Postgres pool error:', e.message));

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS demo_requests (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name          TEXT        NOT NULL,
      phone         TEXT        NOT NULL,
      business_type TEXT,
      created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS demo_requests_created_idx ON demo_requests (created_at DESC);
  `);
}

/* ---------- tiny JSON store (login users only) ---------- */
const read = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return []; } };
const write = (f, d) => fs.writeFileSync(f, JSON.stringify(d, null, 2));

/* ---------- password hashing (built-in scrypt) ---------- */
const hash = (pw, salt = crypto.randomBytes(16).toString('hex')) =>
  salt + ':' + crypto.scryptSync(pw, salt, 64).toString('hex');
const verify = (pw, stored) => {
  const [salt, h] = stored.split(':');
  const a = Buffer.from(h, 'hex'), b = crypto.scryptSync(pw, salt, 64);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

/* ---------- seed a demo user on first run ---------- */
if (!fs.existsSync(USERS_FILE)) {
  const user = process.env.DEMO_USER || 'admin@azaad.example';
  const pass = process.env.DEMO_PASS || 'azaad123';
  write(USERS_FILE, [{ username: user.toLowerCase(), password: hash(pass) }]);
  console.log(`Seeded demo login -> ${user} / ${pass}  (change via DEMO_USER / DEMO_PASS env vars)`);
}

/* ---------- signed token ---------- */
const sign = (payload) => {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return body + '.' + crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
};

const verifyToken = (token) => {
  const [body, sig] = String(token || '').split('.');
  if (!body || !sig) return null;
  const good = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
  const a = Buffer.from(sig), b = Buffer.from(good);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try { const p = JSON.parse(Buffer.from(body, 'base64url').toString()); return p.exp > Date.now() ? p : null; } catch { return null; }
};
const requireAuth = (req, res, next) => {
  const m = /^Bearer (.+)$/.exec(req.headers.authorization || '');
  if (!m || !verifyToken(m[1])) return res.status(401).json({ error: 'Login required.' });
  next();
};

/* ---------- simple rate limiter ---------- */
const hits = new Map();
const limit = (max, windowMs) => (req, res, next) => {
  const key = req.ip + req.path, now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) return res.status(429).json({ error: 'Too many requests. Try again later.' });
  arr.push(now); hits.set(key, arr); next();
};

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

const clean = (v, n) => String(v ?? '').trim().slice(0, n);

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.post('/api/demo-requests', limit(10, 60_000), async (req, res) => {
  const name = clean(req.body.name, 100);
  const phone = clean(req.body.phone, 20);
  const businessType = clean(req.body.businessType, 60);
  if (!name) return res.status(400).json({ error: 'Name is required.' });
  if (!/^[+\d][\d\s-]{7,17}$/.test(phone)) return res.status(400).json({ error: 'Enter a valid phone number.' });
  try {
    await pool.query('INSERT INTO demo_requests (name, phone, business_type) VALUES ($1, $2, $3)', [name, phone, businessType]);
    console.log(`New demo request: ${name} (${phone}) - ${businessType}`);
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error('Could not save demo request:', e.message);
    res.status(500).json({ error: 'Could not save your request. Please try again.' });
  }
});

// Saved requests, newest first. Send the token from /api/auth/login as "Authorization: Bearer <token>".
app.get('/api/demo-requests', requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, name, phone, business_type AS "businessType", created_at AS "createdAt" FROM demo_requests ORDER BY created_at DESC LIMIT 1000');
    if (req.query.format === 'csv') {
      const q = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
      const csv = ['id,name,phone,businessType,createdAt', ...rows.map((r) => [r.id, r.name, r.phone, r.businessType, r.createdAt.toISOString()].map(q).join(','))].join('\n');
      res.type('text/csv').attachment('demo-requests.csv');
      return res.send(csv);
    }
    res.json(rows);
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ error: 'Could not read requests.' });
  }
});

app.post('/api/auth/login', limit(10, 60_000), (req, res) => {
  const username = clean(req.body.username, 120).toLowerCase();
  const password = String(req.body.password ?? '');
  const user = read(USERS_FILE).find((u) => u.username === username);
  if (!user || !verify(password, user.password)) return res.status(401).json({ error: 'Invalid credentials.' });
  res.json({ ok: true, token: sign({ sub: username, exp: Date.now() + 24 * 3600e3 }) });
});

/* ---------- static site (React build output) ---------- */
const DIST = path.join(__dirname, 'dist');
if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.warn('No ./dist build found. Run "npm run build" first (or use "npm run dev" for development).');
}
app.use(express.static(DIST, { index: 'index.html', dotfiles: 'ignore' }));

initDb()
  .then(() => console.log('PostgreSQL connected, demo_requests table ready.'))
  .catch((e) => console.error('PostgreSQL not reachable (' + e.message + '). Check DATABASE_URL in .env. The site will run, but demo requests cannot be saved until it is fixed.'));

app.listen(PORT, () => console.log(`AZAAD running at http://localhost:${PORT}`));
