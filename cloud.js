/* Cloud — optional sync with YOUR OWN Vercel deployment (api/ function + Postgres) over plain fetch.
   Nothing is sent anywhere until you sign in with Google (or enter the site password) in Settings. See schema.sql. */
window.Cloud = (() => {
  const CFG = 'heartlog.cloud.v2';
  const read = () => { try { return JSON.parse(localStorage.getItem(CFG)) || {}; } catch { return {}; } };
  let cfg = read();
  const persist = () => { try { localStorage.setItem(CFG, JSON.stringify(cfg)); } catch { /* ignore */ } };
  const origin = () => (cfg.url || '').replace(/\/+$/, '');           // '' = same site the app is served from
  const fail = (m) => { throw new Error(m); };

  async function call(path, { method = 'GET', headers = {}, body } = {}) {
    if (!cfg.token) fail('ยังไม่ได้ใส่รหัสผ่านเข้าใช้');
    let res;
    try { res = await fetch(origin() + '/api' + path, { method, headers: { Authorization: 'Bearer ' + cfg.token, ...headers }, body }); }
    catch { fail('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ตและที่อยู่เว็บ'); }
    if (res.status === 401) { if (cfg.ok) { cfg.ok = false; persist(); } fail(cfg.user ? 'หมดอายุการเข้าสู่ระบบ กรุณาเข้าสู่ระบบด้วย Google ใหม่' : 'รหัสผ่านไม่ถูกต้อง'); }
    if (!res.ok) { let m = ''; try { m = (await res.json()).error; } catch { /* not json */ } fail(m || `เซิร์ฟเวอร์ตอบกลับผิดพลาด (${res.status})`); }
    return res;
  }

  return {
    config: () => ({ url: cfg.url || '', connected: !!(cfg.token && cfg.ok), user: cfg.user || null, admin: !!cfg.admin }),
    /** public: which Google client the server expects ('' = Google sign-in not set up) */
    async authConfig(url) {
      const base = String((url == null ? cfg.url : url) || '').replace(/\/+$/, '');
      try { const r = await fetch(base + '/api/auth/config'); return r.ok ? (await r.json()).googleClientId || '' : ''; } catch { return ''; }
    },
    /** exchange a Google ID token for this site's session; the server checks the allowlist */
    async loginGoogle(url, token) {
      const u = String(url || '').trim(); if (u && !/^https:\/\//.test(u)) fail('ที่อยู่เว็บต้องขึ้นต้นด้วย https://');
      let res;
      try { res = await fetch(u.replace(/\/+$/, '') + '/api/auth/google', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(typeof token === 'string' ? { credential: token } : { access_token: token.access_token }) }); }
      catch { fail('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ตและที่อยู่เว็บ'); }
      const j = await res.json().catch(() => ({})); if (!res.ok) fail(j.error || `เซิร์ฟเวอร์ตอบกลับผิดพลาด (${res.status})`);
      const prev = cfg.user && cfg.user.email;
      cfg = { url: u, token: j.token, ok: true, user: j.user, admin: !!j.user.admin, uploaded: prev === j.user.email ? cfg.uploaded : [] }; persist();
      return j.user;
    },
    configured: () => !!cfg.token,
    ready: () => !!(cfg.token && cfg.ok),
    /** verify the password against the server; keeps it only in this browser */
    async connect(url, token) {
      const u = String(url || '').trim();
      if (u && !/^https:\/\//.test(u)) fail('ที่อยู่เว็บต้องขึ้นต้นด้วย https://');
      if (!String(token || '').trim()) fail('กรุณาใส่รหัสผ่านเข้าใช้');
      cfg = { ...cfg, url: u, token: String(token).trim(), ok: false, user: null, uploaded: [] }; persist();
      const j = await (await call('/ping')).json(); cfg.ok = true; cfg.admin = !!(j.user && j.user.admin); persist();
    },
    signOut() { cfg.token = ''; cfg.ok = false; cfg.user = null; cfg.admin = false; cfg.uploaded = []; persist(); },
    async backup(data, ids, getPhoto, onProgress) {
      const done = new Set(cfg.uploaded || []), todo = ids.filter((id) => !done.has(id) && getPhoto(id)); let n = 0;
      for (const id of todo) {
        await call('/photo/' + id, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data: getPhoto(id) }) });
        done.add(id); cfg.uploaded = [...done]; persist(); n++; onProgress && onProgress(n, todo.length);
      }
      await call('/backup', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data }) });
      return { photos: todo.length };
    },
    async restore() { return (await call('/backup')).json(); },
    async downloadPhoto(id) { return (await (await call('/photo/' + id)).json()).data; },
    async adminUsers() { return (await (await call('/admin/users')).json()).users; },
    async decideUser(email, action) { await call('/admin/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, action }) }); },
    markUploaded(ids) { cfg.uploaded = [...new Set([...(cfg.uploaded || []), ...ids])]; persist(); },
    /** upload in <=1M-character parts (platform request bodies are small), then publish */
    async publishShare(html, title) {
      const { id } = await (await call('/share/start', { method: 'POST' })).json(); const SIZE = 1_000_000;
      try {
        for (let i = 0, n = 0; i < html.length; i += SIZE, n++) await call(`/share/${id}/${n}`, { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: html.slice(i, i + SIZE) });
        await call(`/share/${id}/done`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title }) });
      } catch (e) { try { await call('/share/' + id, { method: 'DELETE' }); } catch { /* best effort */ } throw e; }
      return id;
    },
    async deleteShare(id) { await call('/share/' + id, { method: 'DELETE' }); },
    shareLink(id) {
      const u = new URL('view.html', origin() ? origin() + '/' : location.href);
      u.hash = id; return u.toString();
    }
  };
})();
