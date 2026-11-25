/* Photos — photo storage in IndexedDB (localStorage is too small for images).
   Photos.init() once, then Photos.get(id) is synchronous from an in-memory cache. */
window.Photos = (() => {
  const cache = new Map();
  let db = null;

  const open = () => new Promise((res) => {
    try {
      const r = indexedDB.open('heartlog-photos', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('p');
      r.onsuccess = () => { db = r.result; res(true); };
      r.onerror = () => res(false);
      r.onblocked = () => res(false);
    } catch { res(false); }
  });

  const run = (mode, fn) => new Promise((res) => {
    if (!db) return res();
    try {
      const t = db.transaction('p', mode), r = fn(t.objectStore('p'));
      t.oncomplete = () => res(r && r.result); t.onerror = () => res(); t.onabort = () => res();
    } catch { res(); }
  });

  const newId = () => 'ph' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  return {
    /** resolves true when persistent storage is available */
    async init() {
      const ok = await open();
      if (ok) {
        await new Promise((res) => {
          try {
            const c = db.transaction('p').objectStore('p').openCursor();
            c.onsuccess = () => { const cur = c.result; if (cur) { cache.set(cur.key, cur.value); cur.continue(); } else res(); };
            c.onerror = () => res();
          } catch { res(); }
        });
        try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch { /* ignore */ }
      }
      return ok;
    },
    get: (id) => cache.get(id) || '',
    has: (id) => cache.has(id),
    ids: () => [...cache.keys()],
    async add(dataUrl) { const id = newId(); cache.set(id, dataUrl); await run('readwrite', (s) => s.put(dataUrl, id)); return id; },
    async put(id, dataUrl) { cache.set(id, dataUrl); await run('readwrite', (s) => s.put(dataUrl, id)); return id; },
    async remove(id) { cache.delete(id); await run('readwrite', (s) => s.delete(id)); },
    async clear() { cache.clear(); await run('readwrite', (s) => s.clear()); },
    /** downscale an image File to a JPEG data URL */
    fromFile(file, max = 1000, q = 0.82) {
      return new Promise((res, rej) => {
        const url = URL.createObjectURL(file), img = new Image();
        img.onload = () => {
          const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', q));
        };
        img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
        img.src = url;
      });
    }
  };
})();
