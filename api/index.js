/* Heartlog API — Vercel Function backed by Postgres (Neon). Photos and shared pages are stored in SQL too.
   Owner routes need `Authorization: Bearer <session>` (from Google sign-in, see /auth/google) or the legacy APP_TOKEN.
   Every row belongs to one user. Admins = ALLOWED_EMAILS; anyone else can request access and an admin approves in the app (users table). GET /api/s/:id is public (unguessable id).
   Env: DATABASE_URL, GOOGLE_CLIENT_ID, ALLOWED_EMAILS (comma list), SESSION_SECRET (required, random), optional APP_TOKEN. */
import { neon } from '@neondatabase/serverless';
import crypto from 'node:crypto';

const sql = neon(process.env.DATABASE_URL || '');
let ready = null;
const ensure = () => (ready ||= (async () => {
  await sql`CREATE TABLE IF NOT EXISTS backups (id integer PRIMARY KEY CHECK (id = 1), data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`;
  await sql`CREATE TABLE IF NOT EXISTS user_backups (user_id text PRIMARY KEY, data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`;
  await sql`INSERT INTO user_backups (user_id, data, updated_at) SELECT 'owner', data, updated_at FROM backups WHERE id = 1 ON CONFLICT DO NOTHING`;
  await sql`CREATE TABLE IF NOT EXISTS users (email text PRIMARY KEY, name text, status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','denied')), requested_at timestamptz NOT NULL DEFAULT now(), decided_at timestamptz)`;
  await sql`CREATE TABLE IF NOT EXISTS photos (id text PRIMARY KEY, data text NOT NULL, size integer NOT NULL, created_at timestamptz NOT NULL DEFAULT now())`;
  await sql`ALTER TABLE photos ADD COLUMN IF NOT EXISTS user_id text NOT NULL DEFAULT 'owner'`;
  await sql`CREATE TABLE IF NOT EXISTS shares (id text PRIMARY KEY, title text, size integer NOT NULL DEFAULT 0, done boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now())`;
  await sql`ALTER TABLE shares ADD COLUMN IF NOT EXISTS user_id text NOT NULL DEFAULT 'owner'`;
  await sql`CREATE TABLE IF NOT EXISTS share_parts (id text NOT NULL REFERENCES shares(id) ON DELETE CASCADE, i integer NOT NULL, part text NOT NULL, PRIMARY KEY (id, i))`;
})().catch((e) => { ready = null; throw e; }));

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const rid = () => Array.from(crypto.randomBytes(18), (n) => (n % 36).toString(36)).join('');
const LIMIT = { backup: 3_800_000, photo: 3_800_000, part: 3_800_000 };
const MAX_PARTS = 40;
const SESSION_DAYS = 30;

const allowed = () => String(process.env.ALLOWED_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
/* dedicated key: never reuse APP_TOKEN, or its holder could mint sessions for any user */
const secret = () => process.env.SESSION_SECRET || '';
const b64 = (b) => Buffer.from(b).toString('base64url');
const sign = (p) => b64(crypto.createHmac('sha256', secret()).update(p).digest());
const eq = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));

/** session = "hl." + base64url(json) + "." + hmac; stateless, expires */
function makeSession(user) {
  const p = b64(JSON.stringify({ ...user, exp: Date.now() + SESSION_DAYS * 864e5 }));
  return 'hl.' + p + '.' + sign(p);
}
function readSession(tok) {
  const m = /^hl\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/.exec(tok); if (!m || !secret() || !eq(sign(m[1]), m[2])) return null;
  try { const u = JSON.parse(Buffer.from(m[1], 'base64url').toString()); return u.exp > Date.now() && u.uid ? u : null; } catch { return null; }
}
/** the first allowed e-mail adopts data saved before accounts existed */
const uidFor = (email, sub) => (email === allowed()[0] ? 'owner' : 'g:' + sub);

/** accepts a Google ID token (credential) or an OAuth access token; both are checked against our client id */
async function verifyGoogle({ credential, accessToken }) {
  const cid = process.env.GOOGLE_CLIENT_ID; if (!cid) return { error: 'ยังไม่ได้ตั้ง GOOGLE_CLIENT_ID บนเซิร์ฟเวอร์', status: 500 };
  const bad = { error: 'ยืนยันตัวตนกับ Google ไม่สำเร็จ', status: 401 };
  let t;
  if (credential) {
    const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential)); if (!r.ok) return bad;
    t = await r.json(); if (!/^(https:\/\/)?accounts\.google\.com$/.test(t.iss)) return bad;
  } else {
    const r = await fetch('https://oauth2.googleapis.com/tokeninfo?access_token=' + encodeURIComponent(accessToken)); if (!r.ok) return bad;
    const info = await r.json(); if (info.aud !== cid) return bad; /* token must have been issued to OUR client */
    const u = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + accessToken } }); if (!u.ok) return bad;
    t = { ...(await u.json()), aud: cid };
  }
  if (t.aud !== cid || String(t.email_verified) !== 'true' || !t.email || !t.sub) return bad;
  const email = String(t.email).toLowerCase();
  if (!allowed().includes(email)) {
    const row = (await sql`SELECT status FROM users WHERE email = ${email}`)[0];
    if (row && row.status === 'denied') return { error: 'คำขอเข้าใช้งานถูกปฏิเสธ', status: 403 };
    if (!row || row.status === 'pending') {
      if (!row) {
        if ((await sql`SELECT count(*)::int AS n FROM users WHERE status = 'pending'`)[0].n >= 50) return { error: 'มีคำขอค้างอยู่มากเกินไป กรุณาลองใหม่ภายหลัง', status: 429 };
        await sql`INSERT INTO users (email, name) VALUES (${email}, ${String(t.name || '').slice(0, 80)}) ON CONFLICT DO NOTHING`;
      }
      return { error: 'ส่งคำขอเข้าใช้งานแล้ว รอเจ้าของอนุมัติ แล้วลองเข้าสู่ระบบอีกครั้ง', status: 403, pending: true };
    }
  }
  return { user: { uid: uidFor(email, t.sub), email, name: String(t.name || '').slice(0, 80) } };
}

export default async function handler(req, res) {
  const send = (status, obj) => { res.status(status).setHeader('Cache-Control', 'no-store'); return res.json(obj); };
  const fail = (status, error) => send(status, { error });
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'authorization,content-type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (!process.env.DATABASE_URL) return fail(500, 'ยังไม่ได้ผูกฐานข้อมูล (DATABASE_URL)');

  const path = (new URL(req.url, 'http://x').pathname.replace(/^\/api/, '') || '/').replace(/\/+$/, '') || '/', method = req.method;
  try {
    await ensure();

    /* public: published page, served as text so it is never rendered directly on this origin */
    let m = path.match(/^\/s\/([a-z0-9]{16,40})$/);
    if (m && method === 'GET') {
      const ok = await sql`SELECT 1 FROM shares WHERE id = ${m[1]} AND done`;
      if (!ok.length) return fail(404, 'ไม่พบลิงก์นี้ หรือถูกยกเลิกแล้ว');
      const r = await sql`SELECT string_agg(part, '' ORDER BY i) AS html FROM share_parts WHERE id = ${m[1]}`;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Content-Type-Options', 'nosniff');
      return res.status(200).send(r[0].html || '');
    }

    /* public: sign-in */
    if (path === '/auth/config' && method === 'GET') return send(200, { googleClientId: process.env.GOOGLE_CLIENT_ID || '' });
    if (path === '/auth/google' && method === 'POST') {
      const b = req.body || {}, c = typeof b.credential === 'string' ? b.credential : '', a = typeof b.access_token === 'string' ? b.access_token : '';
      if ((!c && !a) || c.length > 4000 || a.length > 4000) return fail(400, 'รูปแบบไม่ถูกต้อง');
      if (!secret()) return fail(500, 'ยังไม่ได้ตั้ง SESSION_SECRET บนเซิร์ฟเวอร์');
      const v = await verifyGoogle({ credential: c, accessToken: a }); if (v.error) { res.status(v.status).setHeader('Cache-Control', 'no-store'); return res.json({ error: v.error, pending: !!v.pending }); }
      return send(200, { token: makeSession(v.user), user: { email: v.user.email, name: v.user.name, admin: allowed().includes(v.user.email) } });
    }

    /* signed-in users only; each sees only their own rows */
    const auth = String(req.headers.authorization || ''), tok = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    let me = tok.startsWith('hl.') ? readSession(tok) : null;
    if (me && !allowed().includes(me.email)) { /* not an admin: must still be approved (removal revokes at once) */
      const r = await sql`SELECT 1 FROM users WHERE email = ${me.email} AND status = 'approved'`; if (!r.length) me = null;
    }
    if (me) me.admin = allowed().includes(me.email);
    if (!me && process.env.APP_TOKEN && tok && !tok.startsWith('hl.') && eq(tok, process.env.APP_TOKEN)) me = { uid: 'owner', email: '', name: '', admin: true };
    if (!me) return fail(401, 'unauthorized');
    const uid = me.uid, body = req.body;

    /* admin: approve or refuse people who asked for access */
    if (path === '/admin/users') {
      if (!me.admin) return fail(403, 'เฉพาะเจ้าของเท่านั้น');
      if (method === 'GET') return send(200, { users: await sql`SELECT email, name, status, requested_at, decided_at FROM users ORDER BY (status = 'pending') DESC, requested_at DESC LIMIT 200` });
      if (method === 'POST') {
        const em = String((body && body.email) || '').trim().toLowerCase(), act = body && body.action;
        if (!em || em.length > 200 || !['approve', 'deny', 'remove'].includes(act)) return fail(400, 'รูปแบบไม่ถูกต้อง');
        if (act === 'remove') await sql`DELETE FROM users WHERE email = ${em}`;
        else { const st = act === 'approve' ? 'approved' : 'denied'; const r = await sql`UPDATE users SET status = ${st}, decided_at = now() WHERE email = ${em} RETURNING email`; if (!r.length) return fail(404, 'ไม่พบคำขอนี้'); }
        return send(200, { ok: true });
      }
    }

    if (path === '/ping' && method === 'GET') return send(200, { ok: true, user: { email: me.email, name: me.name, admin: me.admin } });

    if (path === '/backup') {
      if (method === 'GET') {
        const r = await sql`SELECT data, updated_at FROM user_backups WHERE user_id = ${uid}`;
        return r.length ? send(200, { data: r[0].data, updated_at: r[0].updated_at }) : fail(404, 'ยังไม่มีข้อมูลสำรองบนคลาวด์');
      }
      if (method === 'PUT') {
        if (!body || typeof body.data !== 'object') return fail(400, 'รูปแบบข้อมูลไม่ถูกต้อง');
        const text = JSON.stringify(body.data); if (text.length > LIMIT.backup) return fail(413, 'ข้อมูลใหญ่เกินไป');
        await sql`INSERT INTO user_backups (user_id, data, updated_at) VALUES (${uid}, ${text}::jsonb, now()) ON CONFLICT (user_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
        return send(200, { ok: true });
      }
    }

    m = path.match(/^\/photo\/(ph[a-z0-9]{4,40})$/);
    if (m) {
      if (method === 'PUT') {
        const d = body && body.data; if (typeof d !== 'string' || !/^data:image\/(jpeg|png|webp);base64,/.test(d)) return fail(400, 'รูปแบบรูปไม่ถูกต้อง');
        if (d.length > LIMIT.photo) return fail(413, 'รูปใหญ่เกินไป');
        const r = await sql`INSERT INTO photos (id, data, size, user_id) VALUES (${m[1]}, ${d}, ${d.length}, ${uid}) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, size = EXCLUDED.size WHERE photos.user_id = ${uid} RETURNING id`;
        return r.length ? send(200, { ok: true }) : fail(409, 'รหัสรูปนี้ถูกใช้แล้ว');
      }
      if (method === 'GET') { const r = await sql`SELECT data FROM photos WHERE id = ${m[1]} AND user_id = ${uid}`; return r.length ? send(200, { data: r[0].data }) : fail(404, 'ไม่พบรูป'); }
      if (method === 'DELETE') { await sql`DELETE FROM photos WHERE id = ${m[1]} AND user_id = ${uid}`; return send(200, { ok: true }); }
    }

    /* published pages: created in parts so each request stays under the platform body limit */
    if (path === '/share/start' && method === 'POST') { const id = rid(); await sql`INSERT INTO shares (id, user_id) VALUES (${id}, ${uid})`; return send(200, { id }); }
    m = path.match(/^\/share\/([a-z0-9]{16,40})\/(\d{1,2})$/);
    if (m && method === 'PUT') {
      const i = Number(m[2]); if (i >= MAX_PARTS) return fail(413, 'ไฟล์ใหญ่เกินไป');
      const part = typeof body === 'string' ? body : null; if (!part || part.length > LIMIT.part) return fail(400, 'ส่วนของไฟล์ไม่ถูกต้อง');
      const own = await sql`SELECT 1 FROM shares WHERE id = ${m[1]} AND user_id = ${uid} AND NOT done`; if (!own.length) return fail(404, 'ไม่พบรายการ');
      await sql`INSERT INTO share_parts (id, i, part) VALUES (${m[1]}, ${i}, ${part}) ON CONFLICT (id, i) DO UPDATE SET part = EXCLUDED.part`;
      return send(200, { ok: true });
    }
    m = path.match(/^\/share\/([a-z0-9]{16,40})\/done$/);
    if (m && method === 'POST') {
      const t = String((body && body.title) || '').slice(0, 80);
      const r = await sql`UPDATE shares SET done = true, title = ${t}, size = COALESCE((SELECT sum(length(part)) FROM share_parts WHERE id = ${m[1]}), 0) WHERE id = ${m[1]} AND user_id = ${uid} RETURNING id`;
      return r.length ? send(200, { id: m[1] }) : fail(404, 'ไม่พบรายการ');
    }
    if (path === '/shares' && method === 'GET') return send(200, { shares: await sql`SELECT id, title, size, created_at FROM shares WHERE done AND user_id = ${uid} ORDER BY created_at DESC LIMIT 100` });
    m = path.match(/^\/share\/([a-z0-9]{16,40})$/);
    if (m && method === 'DELETE') { await sql`DELETE FROM shares WHERE id = ${m[1]} AND user_id = ${uid}`; return send(200, { ok: true }); }

    return fail(404, 'not found');
  } catch (e) {
    console.error('api error', path, e && e.message);
    return fail(500, 'เซิร์ฟเวอร์ผิดพลาด');
  }
}
