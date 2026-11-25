/* Heartlog API — Vercel Function backed by Postgres (Neon). Photos and shared pages are stored in SQL too.
   Owner routes need `Authorization: Bearer <APP_TOKEN>`; GET /api/s/:id is public (unguessable id). */
import { neon } from '@neondatabase/serverless';
import crypto from 'node:crypto';

const sql = neon(process.env.DATABASE_URL || '');
let ready = null;
const ensure = () => (ready ||= (async () => {
  await sql`CREATE TABLE IF NOT EXISTS backups (id integer PRIMARY KEY CHECK (id = 1), data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`;
  await sql`CREATE TABLE IF NOT EXISTS photos (id text PRIMARY KEY, data text NOT NULL, size integer NOT NULL, created_at timestamptz NOT NULL DEFAULT now())`;
  await sql`CREATE TABLE IF NOT EXISTS shares (id text PRIMARY KEY, title text, size integer NOT NULL DEFAULT 0, done boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now())`;
  await sql`CREATE TABLE IF NOT EXISTS share_parts (id text NOT NULL REFERENCES shares(id) ON DELETE CASCADE, i integer NOT NULL, part text NOT NULL, PRIMARY KEY (id, i))`;
})().catch((e) => { ready = null; throw e; }));

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const rid = () => Array.from(crypto.randomBytes(18), (n) => (n % 36).toString(36)).join('');
const LIMIT = { backup: 3_800_000, photo: 3_800_000, part: 3_800_000 };
const MAX_PARTS = 40;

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

    /* owner only */
    if (!process.env.APP_TOKEN) return fail(500, 'ยังไม่ได้ตั้ง APP_TOKEN บนเซิร์ฟเวอร์');
    const auth = String(req.headers.authorization || '');
    if (!auth.startsWith('Bearer ') || !crypto.timingSafeEqual(sha(auth.slice(7)), sha(process.env.APP_TOKEN))) return fail(401, 'unauthorized');
    const body = req.body;

    if (path === '/ping' && method === 'GET') return send(200, { ok: true });

    if (path === '/backup') {
      if (method === 'GET') {
        const r = await sql`SELECT data, updated_at FROM backups WHERE id = 1`;
        return r.length ? send(200, { data: r[0].data, updated_at: r[0].updated_at }) : fail(404, 'ยังไม่มีข้อมูลสำรองบนคลาวด์');
      }
      if (method === 'PUT') {
        if (!body || typeof body.data !== 'object') return fail(400, 'รูปแบบข้อมูลไม่ถูกต้อง');
        const text = JSON.stringify(body.data); if (text.length > LIMIT.backup) return fail(413, 'ข้อมูลใหญ่เกินไป');
        await sql`INSERT INTO backups (id, data, updated_at) VALUES (1, ${text}::jsonb, now()) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
        return send(200, { ok: true });
      }
    }

    m = path.match(/^\/photo\/(ph[a-z0-9]{4,40})$/);
    if (m) {
      if (method === 'PUT') {
        const d = body && body.data; if (typeof d !== 'string' || !/^data:image\/(jpeg|png|webp);base64,/.test(d)) return fail(400, 'รูปแบบรูปไม่ถูกต้อง');
        if (d.length > LIMIT.photo) return fail(413, 'รูปใหญ่เกินไป');
        await sql`INSERT INTO photos (id, data, size) VALUES (${m[1]}, ${d}, ${d.length}) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, size = EXCLUDED.size`;
        return send(200, { ok: true });
      }
      if (method === 'GET') { const r = await sql`SELECT data FROM photos WHERE id = ${m[1]}`; return r.length ? send(200, { data: r[0].data }) : fail(404, 'ไม่พบรูป'); }
      if (method === 'DELETE') { await sql`DELETE FROM photos WHERE id = ${m[1]}`; return send(200, { ok: true }); }
    }

    /* published pages: created in parts so each request stays under the platform body limit */
    if (path === '/share/start' && method === 'POST') { const id = rid(); await sql`INSERT INTO shares (id) VALUES (${id})`; return send(200, { id }); }
    m = path.match(/^\/share\/([a-z0-9]{16,40})\/(\d{1,2})$/);
    if (m && method === 'PUT') {
      const i = Number(m[2]); if (i >= MAX_PARTS) return fail(413, 'ไฟล์ใหญ่เกินไป');
      const part = typeof body === 'string' ? body : null; if (!part || part.length > LIMIT.part) return fail(400, 'ส่วนของไฟล์ไม่ถูกต้อง');
      const own = await sql`SELECT 1 FROM shares WHERE id = ${m[1]} AND NOT done`; if (!own.length) return fail(404, 'ไม่พบรายการ');
      await sql`INSERT INTO share_parts (id, i, part) VALUES (${m[1]}, ${i}, ${part}) ON CONFLICT (id, i) DO UPDATE SET part = EXCLUDED.part`;
      return send(200, { ok: true });
    }
    m = path.match(/^\/share\/([a-z0-9]{16,40})\/done$/);
    if (m && method === 'POST') {
      const t = String((body && body.title) || '').slice(0, 80);
      const r = await sql`UPDATE shares SET done = true, title = ${t}, size = COALESCE((SELECT sum(length(part)) FROM share_parts WHERE id = ${m[1]}), 0) WHERE id = ${m[1]} RETURNING id`;
      return r.length ? send(200, { id: m[1] }) : fail(404, 'ไม่พบรายการ');
    }
    if (path === '/shares' && method === 'GET') return send(200, { shares: await sql`SELECT id, title, size, created_at FROM shares WHERE done ORDER BY created_at DESC LIMIT 100` });
    m = path.match(/^\/share\/([a-z0-9]{16,40})$/);
    if (m && method === 'DELETE') { await sql`DELETE FROM shares WHERE id = ${m[1]}`; return send(200, { ok: true }); }

    return fail(404, 'not found');
  } catch (e) {
    console.error('api error', path, e && e.message);
    return fail(500, 'เซิร์ฟเวอร์ผิดพลาด');
  }
}
