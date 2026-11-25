/* Viewer — builds ONE self-contained HTML file ("for her"): animated cover, memories as timeline /
   swipeable polaroids / Ken-Burns slideshow, photo album, games (photo match, custom questions, photo puzzle)
   and surprises (proposal, birthday with live countdown + blow-out cake, scratch card, apology...).
   Works offline; send the file or host it anywhere. */
window.Viewer = (() => {
  /* Serialized into the generated file — must NOT reference anything outside itself. */
  function viewerMain(P) {
    'use strict';
    const NS = 'http://www.w3.org/2000/svg';
    const IC = {
      heart: '<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/>',
      star: '<path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>',
      left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
      photo: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><circle cx="12" cy="12" r="3.400"/><path d="M8 5l1.200-1.800h5.600L16 5"/>',
      gift: '<rect x="4" y="10" width="16" height="10" rx="1.500"/><path d="M3 7h18v3H3zM12 7v13M12 7c-1.500-3-5-3-5 0 0 1.500 5 0 5 0zm0 0c1.500-3 5-3 5 0 0 1.500-5 0-5 0z"/>',
      game: '<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 10.500v4M6 12.500h4M15.500 11.500h.01M17.500 13.500h.01"/>',
      lock: '<rect x="5" y="10.500" width="14" height="9.500" rx="2"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
      send: '<path d="M4 12l16-8-6 16-3-6.500z"/>', play: '<path d="M8 5.500v13l11-6.500z"/>', pause: '<path d="M8 5.500v13M16 5.500v13"/>',
      sound: '<path d="M4 9.500v5h3.500l5 4v-13l-5 4z"/><path d="M16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',
      mute: '<path d="M4 9.500v5h3.500l5 4v-13l-5 4z"/><path d="M16.500 9.500l5 5M21.500 9.500l-5 5"/>',
      list: '<path d="M4 6h16M4 12h16M4 18h10"/>', cards: '<rect x="5" y="6" width="11" height="14" rx="2"/><path d="M9 3.500h9a2 2 0 0 1 2 2V16"/>',
      ask: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4.500 3.500V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M12 8.500v3M12 14h.01"/>'
    };
    const ic = (n) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = IC[n] || ''; return s; };
    const h = (t, a, ...k) => {
      const e = document.createElement(t);
      k.flat(Infinity).forEach((c) => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c))); });
      for (const [n, v] of Object.entries(a || {})) { if (v == null || v === false) continue; if (n === 'class') e.className = v; else if (n.startsWith('on')) e.addEventListener(n.slice(2), v); else e.setAttribute(n, v === true ? '' : v); }
      return e;
    };
    const root = document.getElementById('root');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, dark = matchMedia('(prefers-color-scheme: dark)').matches;
    const pad = (n) => String(n).padStart(2, '0');
    const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    const TM = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
    const fmt = (s) => { const p = String(s || '').split('-').map(Number); return p[0] && p[1] && p[2] ? p[2] + ' ' + TM[p[1] - 1] + ' ' + (p[0] + 543) : (s || ''); };
    const daysTo = (s) => Math.round((new Date(s + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5);
    const stars = (n) => h('span', { class: 'stars', 'aria-label': 'ความสำคัญ ' + n + ' จาก 5' }, Array.from({ length: n || 1 }, () => ic('star')));
    const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const graphemes = (s) => (window.Intl && Intl.Segmenter ? Array.from(new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(s), (x) => x.segment) : Array.from(s));
    const allPhotos = () => Array.from(new Set(P.memories.reduce((a, m) => a.concat(m.photos), []).concat(P.album.map((x) => x.src))));
    let cleanup = null;
    const show = (el) => { if (cleanup) { cleanup(); cleanup = null; } root.replaceChildren(el); window.scrollTo(0, 0); };

    /* ---- sound (tiny synth chimes, can be muted) ---- */
    let ac = null, soundOn = true;
    function chime(notes, vol) {
      if (!soundOn) return;
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t0 = ac.currentTime;
        notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = t0 + i * 0.1; o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol || 0.07, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7); o.start(t); o.stop(t + 0.75); });
      } catch (e) { /* audio unavailable */ }
    }
    const buzz = (ms) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* ignore */ } };

    const bar = (title, back) => {
      const snd = h('button', { class: 'ghost', 'aria-label': 'เปิดหรือปิดเสียง', 'aria-pressed': String(soundOn), onclick: () => { soundOn = !soundOn; snd.setAttribute('aria-pressed', String(soundOn)); snd.replaceChildren(ic(soundOn ? 'sound' : 'mute')); chime([660]); } }, ic(soundOn ? 'sound' : 'mute'));
      return h('div', { class: 'bar' }, back ? h('button', { class: 'ghost', onclick: back, 'aria-label': 'กลับ' }, ic('left')) : null, h('h2', null, title), snd);
    };

    /* ---- floating hearts background ---- */
    function heartsBg() {
      if (document.getElementById('bg')) return;
      const c = h('canvas', { id: 'bg', 'aria-hidden': 'true' }); document.body.prepend(c);
      const ctx = c.getContext('2d'), col = dark ? '#e2799b' : '#8c2447'; let W = 0, H = 0;
      const fit = () => { W = c.width = innerWidth; H = c.height = innerHeight; }; fit(); addEventListener('resize', fit);
      const ps = Array.from({ length: 24 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, s: 6 + Math.random() * 13, v: 0.18 + Math.random() * 0.45, a: 0.07 + Math.random() * 0.15, ph: Math.random() * 6 }));
      const heart = (x, y, s) => { ctx.beginPath(); ctx.moveTo(x, y + s * 0.35); ctx.bezierCurveTo(x + s, y - s * 0.35, x + s * 0.55, y - s, x, y - s * 0.45); ctx.bezierCurveTo(x - s * 0.55, y - s, x - s, y - s * 0.35, x, y + s * 0.35); ctx.fill(); };
      (function loop(t) {
        if (!document.hidden) { ctx.clearRect(0, 0, W, H); ctx.fillStyle = col; ps.forEach((p) => { if (!reduce) { p.y -= p.v; p.x += Math.sin(t / 1500 + p.ph) * 0.3; if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; } } ctx.globalAlpha = p.a; heart(p.x, p.y, p.s); }); ctx.globalAlpha = 1; }
        requestAnimationFrame(loop);
      })(0);
    }

    /* ---- confetti burst ---- */
    function party(colors) {
      const c = h('canvas', { class: 'party', 'aria-hidden': 'true' }); document.body.append(c);
      const ctx = c.getContext('2d'), W = (c.width = innerWidth), H = (c.height = innerHeight), cols = colors || ['#8c2447', '#b3862f', '#f2d7c9', '#ffffff', '#d98aa4'];
      const ps = Array.from({ length: 160 }, () => ({ x: Math.random() * W, y: -20 - Math.random() * H * 0.5, r: 4 + Math.random() * 6, vx: -1.5 + Math.random() * 3, vy: 2 + Math.random() * 4, a: Math.random() * 6, va: -0.2 + Math.random() * 0.4, c: cols[(Math.random() * cols.length) | 0] }));
      const t0 = performance.now(); chime([523, 659, 784, 1047], 0.06); buzz(60);
      (function loop(t) {
        ctx.clearRect(0, 0, W, H);
        ps.forEach((p) => { p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6); ctx.restore(); });
        if (t - t0 < 3600) requestAnimationFrame(loop); else c.remove();
      })(t0);
    }

    /* ---- lightbox ---- */
    function lightbox(list, i) {
      let idx = i; const img = h('img', { alt: '' }), cap = h('p', { class: 'cap' }), n = h('span', { class: 'n' });
      const lb = h('div', { class: 'lb', role: 'dialog', 'aria-modal': 'true' }, h('button', { class: 'lb-x', onclick: close, 'aria-label': 'ปิด' }, ic('x')), img,
        list.length > 1 ? h('button', { class: 'lb-p', onclick: () => go(-1), 'aria-label': 'ก่อนหน้า' }, ic('left')) : null, list.length > 1 ? h('button', { class: 'lb-n', onclick: () => go(1), 'aria-label': 'ถัดไป' }, ic('right')) : null, h('div', { class: 'lb-c' }, cap, n));
      const paint = () => { img.src = list[idx].src; cap.textContent = list[idx].cap || ''; n.textContent = list.length > 1 ? (idx + 1) + ' / ' + list.length : ''; };
      function go(d) { idx = (idx + d + list.length) % list.length; paint(); }
      function close() { document.removeEventListener('keydown', key); lb.remove(); }
      function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); }
      let sx = null; lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50 && list.length > 1) go(dx < 0 ? 1 : -1); sx = null; });
      lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
      document.addEventListener('keydown', key); paint(); document.body.append(lb);
    }

    function typewriter(el, text, speed, done) {
      const g = graphemes(text); let i = 0; el.textContent = '';
      if (reduce) { el.textContent = text; done && done(); return; }
      const t = setInterval(() => { if (!el.isConnected) { clearInterval(t); return; } el.textContent += g[i++]; if (i >= g.length) { clearInterval(t); done && done(); } }, speed || 70);
    }

    /* ---- cover: press and hold the heart ---- */
    function cover() {
      heartsBg();
      const title = h('h1', { 'aria-label': P.to || 'เธอ' }), lead = h('p', { class: 'lead' });
      const ring = document.createElementNS(NS, 'svg'); ring.setAttribute('viewBox', '0 0 100 100'); ring.setAttribute('class', 'ring'); ring.setAttribute('aria-hidden', 'true');
      ring.innerHTML = '<circle class="ring-bg" cx="50" cy="50" r="46"/><circle class="ring-fg" cx="50" cy="50" r="46"/>'; const fg = ring.querySelector('.ring-fg');
      const btn = h('button', { class: 'seal-btn', 'aria-label': 'กดค้างที่หัวใจเพื่อเปิด (หรือกด Enter)' }, ring, ic('heart'));
      let raf = 0, t0 = 0; const HOLD = 900, L = 289;
      const step = (t) => { const p = Math.min(1, (t - t0) / HOLD); fg.style.strokeDashoffset = L * (1 - p); if (p >= 1) { open(); return; } raf = requestAnimationFrame(step); };
      const cancel = () => { cancelAnimationFrame(raf); fg.style.transition = 'stroke-dashoffset .3s'; fg.style.strokeDashoffset = L; btn.classList.remove('hold'); };
      function open() { cancelAnimationFrame(raf); btn.classList.add('done'); chime([523, 659, 784], 0.07); buzz(40); party(); setTimeout(() => (hasStory() ? slideshow(true) : home()), 600); }
      btn.addEventListener('pointerdown', (e) => { e.preventDefault(); t0 = performance.now(); fg.style.transition = 'none'; btn.classList.add('hold'); raf = requestAnimationFrame(step); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, cancel));
      btn.addEventListener('click', (e) => { if (e.detail === 0) open(); });
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
      const bgSrc = allPhotos()[0];
      show(h('div', { class: 'cover' + (bgSrc ? ' on-photo' : '') }, bgSrc ? h('div', { class: 'cv-bg', style: 'background-image:url(' + bgSrc + ')' }) : null, h('div', { class: 'cv-in' }, h('p', { class: 'eyebrow' }, 'ถึง'), title, lead, btn, h('p', { class: 'hint' }, 'กดค้างที่หัวใจเพื่อเปิด'), P.from ? h('p', { class: 'from' }, 'จาก ' + P.from) : null)));
      typewriter(title, P.to || 'เธอ', 120, () => { if (P.message) typewriter(lead, P.message, 45); });
    }

    const hasStory = () => P.memories.some((m) => m.photos.length || m.note) || P.album.length > 0;
    function soundBtn() {
      const snd = h('button', { class: 'ghost float-snd', 'aria-label': 'เปิดหรือปิดเสียง', 'aria-pressed': String(soundOn), onclick: () => { soundOn = !soundOn; snd.setAttribute('aria-pressed', String(soundOn)); snd.replaceChildren(ic(soundOn ? 'sound' : 'mute')); chime([660]); } }, ic(soundOn ? 'sound' : 'mute'));
      return snd;
    }
    function home() {
      heartsBg(); const rows = [], bgSrc = allPhotos()[0];
      if (hasStory()) rows.push(['ย้อนดูวันดีๆ ของเรา', P.memories.length + ' เรื่อง · ' + P.photoCount + ' รูป', () => slideshow(false)]);
      if (P.memories.length || P.album.length) rows.push(['สมุดภาพ', 'เปิดไล่ดูทีละหน้า หรือปัดโพลารอยด์', () => memories('timeline')]);
      if (P.games.match || P.games.quiz || P.games.puzzle) rows.push(['เกมและคำถาม', 'เล่นและตอบด้วยกัน', games]);
      P.surprises.forEach((s) => { const left = s.unlock ? daysTo(s.unlock) : 0, locked = left > 0; rows.push([s.title || 'เซอร์ไพรส์', locked ? 'นับถอยหลังถึง ' + fmt(s.unlock) + ' (อีก ' + left + ' วัน)' : 'แตะเพื่อเปิด', () => (locked ? countdown(s) : surprise(s)), locked ? 'lock' : 'gift']); });
      const menu = h('nav', { class: 'hm-list', 'aria-label': 'เมนู' }, rows.map(([t, sub, fn, icon], i) => h('button', { class: 'hm', style: '--i:' + i, onclick: fn }, h('span', { class: 'hm-n' }, icon ? ic(icon) : pad(i + 1)), h('span', { class: 'hm-t' }, h('b', null, t), h('small', null, sub)), ic('right'))));
      show(h('div', { class: 'home' + (bgSrc ? ' on-photo' : '') }, bgSrc ? h('div', { class: 'cv-bg soft', style: 'background-image:url(' + bgSrc + ')' }) : null, soundBtn(),
        h('div', { class: 'home-in' }, h('p', { class: 'eyebrow' }, 'สำหรับ'), h('h1', null, P.to || 'เธอ'), rows.length ? menu : h('p', { class: 'muted' }, 'ยังไม่มีเนื้อหา'), P.from ? h('p', { class: 'from' }, 'จาก ' + P.from) : null)));
    }

    /* ---- memories: timeline / polaroid deck / slideshow ---- */
    function modeBar(mode) {
      return h('div', { class: 'seg' }, [['timeline', 'list', 'สมุดภาพ'], ['deck', 'cards', 'โพลารอยด์'], ['slide', 'play', 'ย้อนดู']].map(([k, i, t]) =>
        h('button', { 'aria-pressed': String(mode === k), onclick: () => (k === 'slide' ? slideshow(false) : memories(k)) }, ic(i), t)));
    }
    function memories(mode) {
      mode = mode || 'timeline'; const page = h('div', { class: 'page' }, bar('สมุดภาพของเรา', home), modeBar(mode));
      if (mode === 'deck') { page.append(deckView()); show(page); return; }
      if (mode === 'timeline') { reelView(); return; }
      const list = h('div', { class: 'tl' }, P.memories.map((m) => h('article', { class: 'tl-item' }, h('div', { class: 'tl-dot' }),
        h('div', { class: 'mcard' },
          m.photos.length ? h('div', { class: 'strip' }, m.photos.map((src, k) => h('button', { class: 'mphoto', onclick: () => lightbox(m.photos.map((s) => ({ src: s, cap: m.title })), k), 'aria-label': 'ดูรูป ' + m.title }, h('img', { src, alt: m.title, loading: 'lazy' })))) : null,
          h('div', { class: 'mbody' }, h('div', { class: 'meta' }, fmt(m.date), ' ', stars(m.stars)), h('h3', null, m.title), m.note ? h('p', null, m.note) : null, m.tags && m.tags.length ? h('div', null, m.tags.map((t) => h('span', { class: 'tag' }, t))) : null)))));
      page.append(P.memories.length ? list : h('p', { class: 'muted' }, 'ยังไม่มีความทรงจำ'));
      if (P.album.length) page.append(h('h3', { class: 'sub' }, 'อัลบั้ม'), h('div', { class: 'agrid' }, P.album.map((a, i) => h('button', { class: 'aitem', onclick: () => lightbox(P.album.map((x) => ({ src: x.src, cap: x.cap })), i), 'aria-label': a.cap || 'รูปภาพ' }, h('img', { src: a.src, alt: a.cap || '', loading: 'lazy' })))));
      show(page);
      if ('IntersectionObserver' in window && !reduce) {
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
        page.querySelectorAll('.tl-item').forEach((el) => io.observe(el)); cleanup = () => io.disconnect();
      } else page.querySelectorAll('.tl-item').forEach((el) => el.classList.add('in'));
    }

    /* scrapbook: warm paper, taped polaroids, handwriting — no cards, no slides */
    const tilt = (a, b) => ((a * 7 + b * 5) % 9) - 4;
    function reelView() {
      const wrap = h('div', { class: 'sb-page' });
      const hearts = (n) => h('span', { class: 'hrts', 'aria-label': 'ความสำคัญ ' + n + ' จาก 5' }, Array.from({ length: n || 1 }, () => ic('heart')));
      const pages = P.memories.map((m, idx) => h('section', { class: 'sb-item ' + (idx % 2 ? 'r' : 'l') },
        m.photos.length ? h('div', { class: 'sb-photos' }, m.photos.slice(0, 3).map((src, k) => h('button', { class: 'pola', style: '--r:' + tilt(idx, k) + 'deg;--o:' + k * 16 + 'px', 'aria-label': 'ดูรูป ' + m.title, onclick: () => lightbox(m.photos.map((s) => ({ src: s, cap: m.title })), k) },
          h('span', { class: 'tape' }), h('img', { src, alt: m.title, loading: 'lazy' }), k === 0 ? h('b', { class: 'pc' }, m.title) : null))) : null,
        h('div', { class: 'sb-text' }, h('span', { class: 'stamp' }, fmt(m.date)), m.photos.length ? null : h('h3', null, m.title), m.note ? h('p', { class: 'hand' }, m.note) : null, hearts(m.stars), m.tags && m.tags.length ? h('div', null, m.tags.map((t) => h('span', { class: 'tag' }, '#' + t))) : null)));
      pages.forEach((el) => wrap.append(el));
      if (P.album.length) wrap.append(h('section', { class: 'sb-item album-s' }, h('div', { class: 'sb-text' }, h('h3', null, 'อัลบั้ม')), h('div', { class: 'sb-grid' }, P.album.map((a, i) => h('button', { class: 'pola small', style: '--r:' + tilt(i, 3) + 'deg', onclick: () => lightbox(P.album.map((x) => ({ src: x.src, cap: x.cap })), i), 'aria-label': a.cap || 'รูปภาพ' }, h('span', { class: 'tape' }), h('img', { src: a.src, alt: a.cap || '', loading: 'lazy' }))))));
      if (!wrap.querySelector('.sb-item')) wrap.append(h('section', { class: 'sb-item' }, h('p', { class: 'hand' }, 'ยังไม่มีความทรงจำ')));
      wrap.append(h('p', { class: 'sb-end hand' }, 'และจะมีวันดีๆ อีกมากมาย…', P.from ? h('span', null, '— ' + P.from) : null));
      const top = h('div', { class: 'reel-top' }, h('button', { class: 'ghost', onclick: home, 'aria-label': 'กลับ' }, ic('left')),
        h('div', { class: 'reel-modes' }, h('button', { onclick: () => memories('deck') }, ic('cards'), 'โพลารอยด์'), h('button', { onclick: () => slideshow(false) }, ic('play'), 'ย้อนดู')), soundBtn());
      const shell = h('div', { class: 'sb-shell' }, wrap, top); show(shell);
      if ('IntersectionObserver' in window && !reduce) {
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: wrap, threshold: 0.2 });
        wrap.querySelectorAll('.sb-item').forEach((el) => io.observe(el)); cleanup = () => io.disconnect();
      } else wrap.querySelectorAll('.sb-item').forEach((el) => el.classList.add('in'));
    }

    function deckView() {
      const items = P.memories.filter((m) => m.photos.length || m.note);
      if (!items.length) return h('p', { class: 'muted' }, 'ยังไม่มีความทรงจำ');
      let i = 0; const stage = h('div', { class: 'deck' }), count = h('p', { class: 'muted center-t' });
      const mod = (k) => ((k % items.length) + items.length) % items.length;
      function card(m, depth) {
        const front = h('div', { class: 'pol-f' }, m.photos.length ? h('img', { src: m.photos[0], alt: m.title, draggable: 'false' }) : h('div', { class: 'pol-noimg' }, ic('heart')), h('p', { class: 'pol-cap' }, m.title));
        const back = h('div', { class: 'pol-b' }, h('div', { class: 'meta' }, fmt(m.date), ' ', stars(m.stars)), h('h3', null, m.title), h('p', null, m.note || ''), m.tags && m.tags.length ? h('div', null, m.tags.map((t) => h('span', { class: 'tag' }, t))) : null);
        const el = h('div', { class: 'pol' }, h('div', { class: 'pol-in' }, front, back));
        el.style.transform = 'translateY(' + depth * 10 + 'px) scale(' + (1 - depth * 0.05) + ') rotate(' + (depth ? (depth % 2 ? 2 : -2.5) : 0) + 'deg)'; return el;
      }
      function render() {
        stage.replaceChildren(...[2, 1, 0].filter((d) => d < items.length).map((d) => card(items[mod(i + d)], d))); count.textContent = (mod(i) + 1) + ' / ' + items.length + ' · ปัดการ์ดหรือแตะเพื่อพลิกดูเรื่องราว';
        const top = stage.lastElementChild; let sx = null, dx = 0, moved = false;
        top.addEventListener('pointerdown', (e) => { sx = e.clientX; dx = 0; moved = false; top.setPointerCapture(e.pointerId); top.style.transition = 'none'; });
        top.addEventListener('pointermove', (e) => { if (sx == null) return; dx = e.clientX - sx; if (Math.abs(dx) > 6) moved = true; top.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 20 + 'deg)'; });
        const end = () => { if (sx == null) return; sx = null; top.style.transition = 'transform .35s cubic-bezier(.2,.9,.3,1), opacity .35s';
          if (Math.abs(dx) > 90) { top.style.transform = 'translateX(' + (dx > 0 ? 600 : -600) + 'px) rotate(' + dx / 8 + 'deg)'; top.style.opacity = '0'; chime([587], 0.04); setTimeout(() => { i = mod(i + (dx > 0 ? -1 : 1)); render(); }, 300); }
          else { top.style.transform = ''; if (!moved) { top.classList.toggle('flipped'); chime([740], 0.04); } } };
        top.addEventListener('pointerup', end); top.addEventListener('pointercancel', end);
      }
      render();
      return h('div', null, stage, count, h('div', { class: 'sp-acts' }, h('button', { class: 'btn', onclick: () => { i = mod(i - 1); render(); } }, ic('left'), 'ก่อนหน้า'), h('button', { class: 'btn', onclick: () => { i = mod(i + 1); render(); } }, 'ถัดไป', ic('right'))));
    }

    function slideshow(final) {
      const slides = [];
      P.memories.forEach((m) => { if (m.photos.length) m.photos.forEach((src, k) => slides.push({ src, t: m.title, d: fmt(m.date), n: k === 0 ? m.note : '' })); else if (m.note) slides.push({ src: '', t: m.title, d: fmt(m.date), n: m.note }); });
      P.album.forEach((a) => slides.push({ src: a.src, t: a.cap || '', d: '', n: '' }));
      if (!slides.length) { final ? home() : memories('timeline'); return; }
      let i = -1, paused = false, timer = null, ended = false; const DUR = 5600;
      const stage = h('div', { class: 'ss-stage' }), dots = h('div', { class: 'ss-dots' }, slides.map(() => h('i')));
      const rain = h('div', { class: 'ss-hearts', 'aria-hidden': 'true' }, Array.from({ length: 12 }, (_, k) => h('i', { style: 'left:' + ((k * 83) % 100) + '%;--s:' + (10 + (k * 7) % 16) + 'px;--d:' + (9 + (k * 3) % 8) + 's;animation-delay:-' + ((k * 1.7) % 9).toFixed(1) + 's' })));
      const pb = h('button', { class: 'ghost', 'aria-label': 'หยุดหรือเล่นต่อ', onclick: () => { paused = !paused; ov.classList.toggle('paused', paused); pb.replaceChildren(ic(paused ? 'play' : 'pause')); } }, ic('pause'));
      const zl = h('button', { class: 'ss-z ss-zl', 'aria-label': 'ก่อนหน้า', onclick: () => jump(-1) }), zr = h('button', { class: 'ss-z ss-zr', 'aria-label': 'ถัดไป', onclick: () => jump(1) });
      const ov = h('div', { class: 'ss warm', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'ย้อนดูวันดีๆ ของเรา' }, rain, stage, zl, zr, dots, h('div', { class: 'ss-ctl' }, pb, h('button', { class: 'ghost', 'aria-label': final ? 'ข้าม' : 'ปิด', onclick: leave }, ic('x'))));
      function scene(s, idx) {
        const el = h('div', { class: 'ss-scene' + (s.src ? '' : ' note-only') });
        if (s.src) el.append(h('figure', { class: 'pola big', style: '--r:' + tilt(idx, 2) + 'deg' }, h('span', { class: 'tape' }), h('img', { src: s.src, alt: s.t }), h('figcaption', { class: 'hand' }, s.t)));
        el.append(h('div', { class: 'ss-text' }, s.d ? h('span', { class: 'stamp' }, s.d) : null, s.src ? null : h('h3', { class: 'hand' }, s.t), s.n ? h('p', { class: 'sticky' }, s.n) : null));
        return el;
      }
      function go(n) {
        i = (n + slides.length) % slides.length; const el = scene(slides[i], i), old = stage.querySelector('.ss-scene:not(.leave)');
        if (old) { old.classList.add('leave'); setTimeout(() => old.remove(), 460); } stage.append(el);
        [...dots.children].forEach((d, k) => { d.className = k === i ? 'cur' : k < i ? 'seen' : ''; }); chime([[523], [587], [659], [698]][i % 4], 0.03);
      }
      function schedule() { clearTimeout(timer); timer = setTimeout(tick, DUR); }
      function tick() { if (!ov.isConnected || ended) return; if (!paused) { if (final && i + 1 >= slides.length) { finish(); return; } go(i + 1); } schedule(); }
      function jump(d) { if (ended) return; if (final && d > 0 && i + 1 >= slides.length) { finish(); return; } go(Math.max(0, i + d)); schedule(); }
      function finish() {
        ended = true; clearTimeout(timer); party(); zl.remove(); zr.remove();
        ov.append(h('div', { class: 'ss-end' }, h('div', { class: 'seal' }, ic('heart')), h('h3', { class: 'hand' }, 'และจะมีวันดีๆ อีกมากมาย'), h('p', { class: 'hand' }, P.from ? '— ' + P.from : ''),
          h('button', { class: 'btn primary big', onclick: leave }, 'ไปต่อ'), h('button', { class: 'link-w', onclick: () => { ov.querySelector('.ss-end').remove(); ended = false; ov.insertBefore(zl, dots); ov.insertBefore(zr, dots); go(0); schedule(); } }, 'ดูอีกครั้ง')));
      }
      function leave() { clearTimeout(timer); document.removeEventListener('keydown', key); ov.remove(); if (final) home(); }
      function key(e) { if (e.key === 'Escape') leave(); else if (e.key === 'ArrowRight' || e.key === ' ') jump(1); else if (e.key === 'ArrowLeft') jump(-1); }
      document.addEventListener('keydown', key); if (final) { root.replaceChildren(); heartsBg(); } document.body.append(ov); go(0); schedule();
    }

    /* ---- games & questions ---- */
    function games() {
      const items = [];
      if (P.games.match) items.push(['เกมจับคู่ภาพ', 'พลิกการ์ดเพื่อหาภาพที่เหมือนกัน', matchGame, 'game']);
      if (P.games.quiz) items.push([P.quizTitle || 'คำถามถึงเธอ', P.quiz.length + ' คำถาม ตอบแล้วส่งกลับให้เขาได้', quizGame, 'ask']);
      if (P.games.puzzle) items.push(['ปริศนาภาพ', 'สลับชิ้นภาพให้กลับเป็นภาพเดิม', puzzleGame, 'game']);
      const tiles = items.map(([t, s, fn, i], k) => { const b = h('button', { class: 'tile', onclick: fn }, h('span', { class: 'tile-i' }, ic(i)), h('span', null, h('b', null, t), h('small', null, s)), ic('right')); b.style.setProperty('--i', k); return b; });
      show(h('div', { class: 'page' }, bar('เกมและคำถาม', home), h('div', { class: 'tiles' }, tiles)));
    }

    function matchGame() {
      const pool = shuffle(allPhotos()).slice(0, 6);
      if (pool.length < 2) { show(h('div', { class: 'page' }, bar('จับคู่ภาพ', games), h('p', { class: 'muted' }, 'ต้องมีรูปอย่างน้อย 2 รูปจึงจะเล่นได้'))); return; }
      const cards = shuffle(pool.concat(pool).map((s) => ({ k: s }))), done = new Set(); let first = null, lock = false, moves = 0;
      const mv = h('span', null, '0'), grid = h('div', { class: 'match', style: 'grid-template-columns:repeat(' + (cards.length <= 4 ? 2 : cards.length <= 6 ? 3 : 4) + ',1fr)' });
      const msg = h('div', { class: 'result', hidden: true }, h('b', null, 'เก่งมาก'), h('p', null, ''), h('button', { class: 'btn primary', onclick: matchGame }, 'เล่นอีกครั้ง'));
      const els = cards.map((c, i) => {
        const el = h('button', { class: 'mc', 'aria-label': 'การ์ดใบที่ ' + (i + 1) }, h('span', { class: 'mc-in' }, h('span', { class: 'mc-f' }, ic('heart')), h('span', { class: 'mc-b' }, h('img', { src: c.k, alt: '' }))));
        el.addEventListener('click', () => {
          if (lock || done.has(i) || first === i) return; el.classList.add('flip'); chime([660], 0.04);
          if (first == null) { first = i; return; }
          moves++; mv.textContent = moves; const a = first; first = null;
          if (cards[a].k === c.k) { done.add(a); done.add(i); els[a].classList.add('ok'); el.classList.add('ok'); chime([784, 988], 0.06); buzz(25); if (done.size === cards.length) setTimeout(() => { party(); msg.querySelector('p').textContent = 'จับคู่ครบทั้งหมดใน ' + moves + ' ครั้ง'; msg.hidden = false; }, 500); }
          else { lock = true; setTimeout(() => { els[a].classList.remove('flip'); el.classList.remove('flip'); lock = false; }, 800); }
        });
        grid.append(el); return el;
      });
      show(h('div', { class: 'page' }, bar('จับคู่ภาพ', games), h('p', { class: 'muted' }, 'จำนวนครั้งที่พลิก: ', mv), grid, msg));
    }

    /* custom questions: choice (optionally with a correct answer), free text, yes/no, 1-5 scale */
    function quizGame() {
      const qs = P.quiz; let i = 0, score = 0, scored = 0; const answers = []; const box = h('div', { class: 'page' });
      if (!qs.length) { show(h('div', { class: 'page' }, bar('คำถาม', games), h('p', { class: 'muted' }, 'ยังไม่มีคำถาม'))); return; }
      const push = (a) => { answers.push({ q: qs[i].q, a }); i++; if (i < qs.length) ask(); else end(); };
      const nextBtn = (label, fn) => h('button', { class: 'btn primary', style: 'margin-top:16px', onclick: fn }, label);
      function ask() {
        const q = qs[i], type = q.type || 'choice';
        box.replaceChildren(bar('ข้อที่ ' + (i + 1) + ' จาก ' + qs.length, i === 0 ? games : null), h('div', { class: 'qbox' }, h('h3', null, q.q)));
        if (type === 'text') {
          const ta = h('textarea', { class: 'q-text', rows: '4', maxlength: '600', placeholder: q.hint || 'พิมพ์คำตอบของเธอที่นี่', 'aria-label': 'คำตอบ' });
          box.append(ta, nextBtn(i + 1 < qs.length ? 'ข้อถัดไป' : 'เสร็จสิ้น', () => { chime([660], 0.04); push(ta.value.trim() || '(ข้าม)'); }));
        } else if (type === 'yesno') {
          const yn = h('div', { class: 'sp-acts' }, [q.yes || 'ใช่', q.no || 'ไม่ใช่'].map((t) => h('button', { class: 'btn big', onclick: () => { chime([660], 0.04); push(t); } }, t))); box.append(yn);
        } else if (type === 'scale') {
          let val = 0; const hearts = h('div', { class: 'rate5', role: 'radiogroup' }, [1, 2, 3, 4, 5].map((n) => h('button', { role: 'radio', 'aria-label': n + ' จาก 5', onclick: () => { val = n; [...hearts.children].forEach((b, k) => b.classList.toggle('on', k < n)); go.disabled = false; chime([500 + n * 60], 0.04); } }, ic('heart'))));
          const go = nextBtn(i + 1 < qs.length ? 'ข้อถัดไป' : 'เสร็จสิ้น', () => push(val + ' / 5' + (val === 5 && q.hi ? ' (' + q.hi + ')' : val === 1 && q.lo ? ' (' + q.lo + ')' : ''))); go.disabled = true;
          box.append(hearts, h('div', { class: 'scale-l' }, h('span', null, q.lo || ''), h('span', null, q.hi || '')), go);
        } else {
          const opts = h('div', { class: 'opts' }); let answered = false; const hasKey = typeof q.a === 'number' && q.a >= 0; if (hasKey) scored++;
          q.o.forEach((o, k) => { if (!o) return; const b = h('button', { class: 'opt', onclick: () => {
            if (answered) return; answered = true;
            if (hasKey) { const ok = k === q.a; if (ok) { score++; chime([659, 880], 0.06); buzz(25); } else { chime([220], 0.05); buzz([40, 30, 40]); } [...opts.children].forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add('right'); }); if (!ok) b.classList.add('wrong'); }
            else { chime([660], 0.04); [...opts.children].forEach((x) => { x.disabled = true; }); b.classList.add('chosen'); }
            opts.after(nextBtn(i + 1 < qs.length ? 'ข้อถัดไป' : 'เสร็จสิ้น', () => push(o)));
          } }, o); opts.append(b); });
          box.append(opts);
        }
      }
      function answerText() {
        const lines = answers.map((x, k) => (k + 1) + ') ' + x.q + '\n   → ' + x.a).join('\n');
        let tag = ''; try { tag = '\n\n#HL:' + btoa(unescape(encodeURIComponent(JSON.stringify({ to: P.to, date: today(), title: P.quizTitle || '', items: answers })))); } catch (e) { /* keep plain text */ }
        return (P.to || 'เธอ') + ' ตอบ' + (P.quizTitle || 'คำถาม') + (P.from ? 'ของ ' + P.from : '') + '\n\n' + lines + (scored ? '\n\nคะแนน ' + score + '/' + scored : '') + tag;
      }
      function end() {
        const pct = scored ? score / scored : 1; if (pct >= 0.6) party(); else chime([523, 659], 0.05);
        box.replaceChildren(bar('ตอบครบแล้ว', games), h('div', { class: 'result' }, scored ? h('div', { class: 'score' }, score + ' / ' + scored) : h('b', null, 'ขอบคุณที่ตอบทุกข้อ'),
          h('p', null, P.quizMsg || (scored ? (pct === 1 ? 'ถูกหมดทุกข้อ รู้จักกันดีมาก' : pct >= 0.6 ? 'รู้จักกันดีทีเดียว' : 'ยังมีอีกหลายเรื่องที่ต้องทำความรู้จักกัน') : 'ส่งคำตอบกลับให้เขาได้เลย')),
          h('div', { class: 'sp-acts' }, h('button', { class: 'btn primary', onclick: () => reply(answerText()) }, ic('send'), 'ส่งคำตอบให้เขา'), h('button', { class: 'btn', onclick: quizGame }, 'ตอบใหม่'))));
      }
      show(box); ask();
    }

    function puzzleGame() {
      const N = 3, src = P.puzzle; let order = [...Array(N * N).keys()], sel = null, moves = 0, solved = false;
      do { order = shuffle(order); } while (order.every((v, i) => v === i));
      const board = h('div', { class: 'puz' }), mv = h('span', null, '0'), msg = h('div', { class: 'result', hidden: true }, h('b', null, 'สำเร็จแล้ว'), h('button', { class: 'btn primary', onclick: puzzleGame }, 'เล่นอีกครั้ง'));
      const draw = () => {
        board.replaceChildren(...order.map((v, pos) => { const x = (v % N) * (100 / (N - 1)), y = Math.floor(v / N) * (100 / (N - 1));
          return h('button', { class: 'pz' + (sel === pos ? ' sel' : ''), 'aria-label': 'ชิ้นที่ ' + (pos + 1), style: 'background-image:url(' + src + ');background-size:' + N * 100 + '% ' + N * 100 + '%;background-position:' + x + '% ' + y + '%', onclick: () => {
            if (solved) return; chime([620], 0.04); if (sel == null) { sel = pos; draw(); return; } if (sel !== pos) { [order[sel], order[pos]] = [order[pos], order[sel]]; moves++; mv.textContent = moves; } sel = null; draw();
            if (order.every((q, k) => q === k)) { solved = true; msg.hidden = false; party(); }
          } }); }));
      };
      draw(); show(h('div', { class: 'page' }, bar('ปริศนาภาพ', games), h('p', { class: 'muted' }, 'แตะสองชิ้นเพื่อสลับตำแหน่ง · สลับแล้ว ', mv, ' ครั้ง'), board, msg));
    }

    /* ---- sending an answer back ---- */
    function reply(text) {
      if (navigator.share) navigator.share({ text }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => alert('คัดลอกข้อความแล้ว ส่งให้เขาได้เลย'), () => prompt('คัดลอกข้อความนี้ส่งให้เขา', text));
      else prompt('คัดลอกข้อความนี้ส่งให้เขา', text);
    }
    const sender = () => (P.from ? 'จาก ' + P.from : '');

    /* ---- surprises ---- */
    function countdown(s) {
      const target = new Date(s.unlock + 'T00:00:00').getTime();
      const cell = (label) => { const n = h('b', null, '0'), box = h('div', { class: 'cd' }, n, h('span', null, label)); box.n = n; return box; };
      const cells = [cell('วัน'), cell('ชั่วโมง'), cell('นาที'), cell('วินาที')];
      const page = h('div', { class: 'page center' }, bar('', home), h('div', { class: 'cd-wrap' }, h('div', { class: 'seal' }, ic('lock')), h('p', { class: 'eyebrow' }, 'นับถอยหลังถึง ' + fmt(s.unlock)), h('h2', { class: 'sp-title' }, s.title || 'เซอร์ไพรส์'),
        h('div', { class: 'cds', role: 'timer' }, cells), h('p', { class: 'muted' }, s.kind === 'birthday' ? 'เมื่อถึงเวลา จะมีเค้กวันเกิดรออยู่' : 'เมื่อถึงเวลา จะเปิดให้ดูทันที')));
      let timer = null;
      function tick() {
        if (!page.isConnected) { clearInterval(timer); return; }
        if (target - Date.now() <= 0) { clearInterval(timer); party(); surprise(s); return; }
        const sec = Math.floor((target - Date.now()) / 1000), v = [Math.floor(sec / 86400), Math.floor(sec % 86400 / 3600), Math.floor(sec % 3600 / 60), sec % 60];
        v.forEach((x, k) => { cells[k].n.textContent = k === 0 ? String(x) : pad(x); });
      }
      show(page); tick(); timer = setInterval(tick, 1000);
    }

    function scratchCard(msgEl, onReveal) {
      const canvas = h('canvas', { class: 'scr', 'aria-label': 'ลูบเพื่อเปิดข้อความ' }), wrap = h('div', { class: 'scratch' }, msgEl, canvas);
      function init() {
        const r = wrap.getBoundingClientRect(), W = (canvas.width = Math.max(200, Math.round(r.width))), H = (canvas.height = Math.max(120, Math.round(r.height))), ctx = canvas.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#c9a24a'); g.addColorStop(0.5, '#ead9a6'); g.addColorStop(1, '#b3862f'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(35,26,30,.55)'; ctx.font = '600 18px Prompt, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('ลูบเพื่อเปิดข้อความ', W / 2, H / 2 + 6);
        let down = false, n = 0, revealed = false;
        const pos = (e) => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) * (W / b.width), (e.clientY - b.top) * (H / b.height)]; };
        const scratch = (e) => {
          if (!down || revealed) return; const [x, y] = pos(e); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x, y, 24, 0, 7); ctx.fill();
          if (++n % 8 === 0) { const d = ctx.getImageData(0, 0, W, H).data; let clear = 0, tot = 0; for (let p = 3; p < d.length; p += 4 * 97) { tot++; if (d[p] < 20) clear++; } if (clear / tot > 0.5) { revealed = true; canvas.classList.add('gone'); onReveal(); } }
        };
        canvas.addEventListener('pointerdown', (e) => { down = true; canvas.setPointerCapture(e.pointerId); scratch(e); chime([880], 0.02); });
        canvas.addEventListener('pointermove', scratch); ['pointerup', 'pointercancel'].forEach((ev) => canvas.addEventListener(ev, () => { down = false; }));
      }
      return { el: wrap, init };
    }

    /* ---- opening gates & reveal effects for surprises ---- */
    const THEMES = { rose: ['#8c2447', '#e2799b'], teal: ['#2e5558', '#6fc2b8'], gold: ['#8a6a1f', '#d9b05a'], sky: ['#2f5f8f', '#8fc1e8'], plum: ['#5b3a8c', '#b79be0'] };

    function holdSeal(onOpen) {
      const ring = document.createElementNS(NS, 'svg'); ring.setAttribute('viewBox', '0 0 100 100'); ring.setAttribute('class', 'ring'); ring.setAttribute('aria-hidden', 'true');
      ring.innerHTML = '<circle class="ring-bg" cx="50" cy="50" r="46"/><circle class="ring-fg" cx="50" cy="50" r="46"/>'; const fg = ring.querySelector('.ring-fg');
      const btn = h('button', { class: 'seal-btn', 'aria-label': 'กดค้างที่หัวใจเพื่อเปิด (หรือกด Enter)' }, ring, ic('heart'));
      let raf = 0, t0 = 0; const HOLD = 1000, L = 289;
      const step = (t) => { const p = Math.min(1, (t - t0) / HOLD); fg.style.strokeDashoffset = L * (1 - p); if (p >= 1) { go(); return; } raf = requestAnimationFrame(step); };
      const cancel = () => { cancelAnimationFrame(raf); fg.style.transition = 'stroke-dashoffset .3s'; fg.style.strokeDashoffset = L; btn.classList.remove('hold'); };
      function go() { cancelAnimationFrame(raf); btn.classList.add('done'); chime([523, 659, 784], 0.07); buzz(40); setTimeout(onOpen, 450); }
      btn.addEventListener('pointerdown', (e) => { e.preventDefault(); t0 = performance.now(); fg.style.transition = 'none'; btn.classList.add('hold'); raf = requestAnimationFrame(step); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, cancel));
      btn.addEventListener('click', (e) => { if (e.detail === 0) go(); }); btn.addEventListener('contextmenu', (e) => e.preventDefault());
      return h('div', { class: 'gate' }, btn, h('p', { class: 'hint' }, 'กดค้างที่หัวใจเพื่อเปิด'));
    }

    function giftBox(onOpen) {
      let taps = 0; const hint = h('span', { class: 'g-hint' }, 'แตะกล่องเพื่อเขย่า 3 ครั้ง');
      const el = h('button', { class: 'gift', 'aria-label': 'เขย่ากล่องของขวัญ แตะ 3 ครั้งเพื่อเปิด' }, h('span', { class: 'g-in' }, h('span', { class: 'g-lid' }), h('span', { class: 'g-box' })), hint);
      el.addEventListener('click', () => {
        if (taps >= 3) return; taps++; chime([330 + taps * 90], 0.05); buzz(20); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
        hint.textContent = taps < 3 ? 'อีก ' + (3 - taps) + ' ครั้ง' : '';
        if (taps >= 3) { el.classList.add('open'); setTimeout(onOpen, 800); }
      });
      return el;
    }

    function balloons(text, done, burst) {
      const g = graphemes(text), N = Math.min(7, Math.max(3, Math.ceil(g.length / 16))), size = Math.ceil(g.length / N), chunks = [];
      for (let i = 0; i < N; i++) chunks.push(g.slice(i * size, (i + 1) * size).join(''));
      const out = h('p', { class: 'sp-msg bl-out', 'aria-live': 'polite' }), stage = h('div', { class: 'bl-stage' }), cols = ['#d94f70', '#e8a33d', '#4aa7a0', '#7b61c9', '#e07a5f', '#5b8def', '#c0408a'];
      let popped = 0; const tip = h('p', { class: 'muted' }, 'แตะลูกโป่งทุกใบเพื่ออ่านข้อความ');
      chunks.forEach((c, i) => {
        const b = h('button', { class: 'balloon', 'aria-label': 'ลูกโป่งใบที่ ' + (i + 1), style: 'left:' + (4 + i * (84 / N)) + '%;--c:' + cols[i % cols.length] + ';--d:' + (4 + Math.random() * 3).toFixed(1) + 's;animation-delay:-' + (Math.random() * 4).toFixed(1) + 's' });
        b.addEventListener('click', () => { if (b.classList.contains('pop')) return; b.classList.add('pop'); chime([640 + popped * 70], 0.05); buzz(15); out.textContent += chunks[popped]; popped++; tip.textContent = popped < N ? 'เหลืออีก ' + (N - popped) + ' ใบ' : ''; if (popped === N) { burst(); done(); } });
        stage.append(b);
      });
      return h('div', null, stage, tip, out);
    }

    function rainScene(msgEl, onForgive, later) {
      const scene = h('div', { class: 'rain' }), cv = h('canvas', { class: 'rain-c', 'aria-hidden': 'true' }), flowers = h('div', { class: 'flowers', 'aria-hidden': 'true' }, Array.from({ length: 8 }, (_, i) => h('span', { style: '--i:' + i }))), sun = h('div', { class: 'sun', 'aria-hidden': 'true' });
      const btn = h('button', { class: 'btn primary big forgive' }, 'กดค้างเพื่อให้อภัย'), hintEl = h('p', { class: 'hint' }, 'กดค้างไว้ ฝนจะค่อยๆ หยุดตก'), acts = h('div', { class: 'sp-acts' }, btn, later);
      scene.append(cv, sun, flowers, msgEl, hintEl, acts);
      let p = 0, holding = false, last = 0, finished = false;
      const ctx = cv.getContext('2d'), drops = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), v: 0.012 + Math.random() * 0.02, l: 8 + Math.random() * 14 }));
      btn.addEventListener('pointerdown', (e) => { e.preventDefault(); holding = true; });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, () => { holding = false; }));
      btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p = 1; } }); btn.addEventListener('contextmenu', (e) => e.preventDefault());
      function frame(t) {
        if (!scene.isConnected || finished) return; const dt = Math.min(50, t - (last || t)); last = t;
        p = holding ? Math.min(1, p + dt / 1600) : Math.max(0, p - dt / 5000); scene.style.setProperty('--p', p.toFixed(3));
        const W = (cv.width = scene.clientWidth), H = (cv.height = scene.clientHeight); ctx.clearRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(200,220,255,.7)'; ctx.lineWidth = 1.4; const n = Math.round(drops.length * (1 - p));
        for (let i = 0; i < n; i++) { const d = drops[i]; d.y += d.v * (reduce ? 0 : 1); if (d.y > 1) { d.y = -0.05; d.x = Math.random(); } ctx.beginPath(); ctx.moveTo(d.x * W, d.y * H); ctx.lineTo(d.x * W - 3, d.y * H + d.l); ctx.stroke(); }
        if (holding && p < 1 && Math.random() < 0.05) chime([392 + p * 400], 0.015);
        if (p >= 1) { finished = true; scene.classList.add('sunny'); hintEl.remove(); btn.remove(); later.remove(); party(['#f6b8c8', '#ffd9a8', '#ffffff', '#b8e0c8', '#e8a33d']); onForgive(acts); return; }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame); return scene;
    }

    function surprise(s) {
      heartsBg();
      const th = THEMES[s.theme], colors = th ? [th[0], th[1], '#f2d7c9', '#ffffff', '#b3862f'] : null, boom = () => party(colors);
      const style = s.style || ({ anniversary: 'scratch', custom: 'scratch', apology: 'rain' }[s.kind] || 'envelope');
      const photo = s.photo ? h('img', { class: 'sp-photo', src: s.photo, alt: '' }) : null, body = h('div', { class: 'sp-body', hidden: true });
      const msgEl = h('p', { class: 'sp-msg' }, s.message); let after = null;
      const reveal = () => { if (s.typed) typewriter(msgEl, s.message, 38); };
      const sendBack = (label, text) => h('button', { class: 'btn primary', onclick: () => reply(text) }, ic('send'), label);
      const to = P.to || 'เธอ', ttl = s.title || '';
      body.append(h('h2', { class: 'sp-title' }, s.title)); if (photo) body.append(photo);
      const openBody = () => { gate.remove(); body.hidden = false; if (after) requestAnimationFrame(after); };
      const gateKind = style === 'hold' || style === 'gift' ? style : 'envelope';
      const gate = gateKind === 'hold' ? holdSeal(openBody) : gateKind === 'gift' ? giftBox(openBody)
        : h('button', { class: 'envelope', 'aria-label': 'แตะเพื่อเปิด', onclick: () => { chime([523, 659], 0.06); buzz(30); gate.classList.add('gone'); setTimeout(openBody, 500); } }, h('span', { class: 'seal' }, ic('heart')), h('span', null, 'แตะเพื่อเปิด'));

      if (s.kind === 'proposal') {
        body.append(msgEl); after = reveal;
        let dodge = 0; const yes = h('button', { class: 'btn primary big', onclick: accept }, s.yes || 'ตกลง'), no = h('button', { class: 'btn big' }, s.no || 'ขอคิดดูก่อน'), acts = h('div', { class: 'sp-acts' }, yes, no); body.append(acts);
        const result = (txt, ans) => { acts.remove(); body.append(h('div', { class: 'result' }, h('b', null, txt), h('p', null, 'ส่งคำตอบให้เขาได้เลย'), sendBack('ส่งคำตอบ', to + ' ตอบว่า: ' + ans + ' (' + ttl + ')'))); };
        function accept() { boom(); result('ขอบคุณที่ตอบตกลง', s.yes || 'ตกลง'); }
        if (s.playful) {
          const run = (e) => { if (dodge >= 6) return; e.preventDefault(); dodge++; chime([300 + dodge * 40], 0.04); buzz(15); no.style.position = 'fixed'; no.style.zIndex = 5; no.style.left = Math.max(8, Math.random() * (innerWidth - no.offsetWidth - 16)) + 'px'; no.style.top = Math.max(8, Math.random() * (innerHeight - no.offsetHeight - 16)) + 'px'; yes.style.transform = 'scale(' + Math.min(1 + dodge * 0.12, 1.7) + ')'; if (dodge >= 6) { no.disabled = true; no.textContent = 'ไม่มีทางเลือกอื่นแล้วนะ'; no.style.position = ''; no.style.left = no.style.top = ''; } };
          no.addEventListener('pointerenter', run); no.addEventListener('pointerdown', run);
        } else no.addEventListener('click', () => result('ขอบคุณที่ตอบอย่างตรงไปตรงมา', s.no || 'ขอคิดดูก่อน'));
      } else if (s.kind === 'birthday') {
        msgEl.hidden = true; body.append(msgEl);
        const N = 5, cols = ['#e07a5f', '#4aa7a0', '#e8a33d', '#7b61c9', '#d94f70'];
        const flames = Array.from({ length: N }, () => h('i', { class: 'flame' })), smokes = Array.from({ length: N }, () => h('b', { class: 'smoke' }));
        flames.forEach((f, i) => { f.style.animationDelay = i * 0.13 + 's'; });
        const cake = h('div', { class: 'cake', 'aria-hidden': 'true' }, h('div', { class: 'aura' }),
          h('div', { class: 'candles' }, flames.map((f, i) => h('span', { class: 'candle', style: 'background:' + cols[i] }, f, smokes[i]))),
          h('div', { class: 'tier t3' }), h('div', { class: 'tier t2' }), h('div', { class: 'tier t1' }), h('div', { class: 'plate' }));
        const status = h('p', { class: 'make-wish', 'aria-live': 'polite' }, 'ขอพรในใจก่อนนะ…');
        body.append(h('div', { class: 'cake-wrap' }, cake), status);
        const extinguish = () => {
          chime([196], 0.06); buzz(40); status.textContent = '';
          flames.forEach((f, i) => setTimeout(() => { f.classList.add('out'); smokes[i].classList.add('puff'); chime([420 - i * 40], 0.03); }, i * 230));
          setTimeout(() => cake.classList.add('dim'), N * 230);
          setTimeout(() => { boom(); msgEl.hidden = false; reveal(); body.append(h('p', { class: 'wish' }, 'ขอให้พรที่อธิษฐานไว้เป็นจริงทุกข้อ'), h('div', { class: 'sp-acts' }, sendBack('ส่งคำขอบคุณ', to + ' ขอบคุณสำหรับ "' + (ttl || 'วันเกิด') + '"'))); }, N * 230 + 800);
        };
        after = () => { setTimeout(extinguish, 3400); };
      } else {
        const isSorry = s.kind === 'apology';
        const forgiveBtns = () => [sendBack('ให้อภัยแล้ว', to + ' ให้อภัยแล้ว (' + ttl + ')')];
        const laterBtn = () => h('button', { class: 'btn', onclick: () => reply(to + ' ขอเวลาอีกหน่อย (' + ttl + ')') }, 'ขอเวลาอีกหน่อย');
        if (style === 'rain') {
          const sc = rainScene(msgEl, (acts) => { acts.append(...forgiveBtns()); body.append(h('p', { class: 'wish' }, 'ขอบคุณที่ให้โอกาส')); }, laterBtn());
          body.append(sc);
        } else if (style === 'balloons') {
          body.append(balloons(s.message, () => body.append(h('div', { class: 'sp-acts' }, isSorry ? forgiveBtns() : sendBack('ส่งความรู้สึกกลับ', to + ' ขอบคุณสำหรับ "' + ttl + '"'))), boom));
        } else if (style === 'scratch') {
          const sc = scratchCard(msgEl, () => { boom(); body.append(h('div', { class: 'sp-acts' }, isSorry ? forgiveBtns() : sendBack('ส่งความรู้สึกกลับ', to + ' ขอบคุณสำหรับ "' + ttl + '"'))); });
          body.append(sc.el); after = sc.init;
        } else {
          body.append(msgEl); after = reveal;
          body.append(h('div', { class: 'sp-acts' }, isSorry ? [forgiveBtns(), laterBtn()] : sendBack('ส่งความรู้สึกกลับ', to + ' ขอบคุณสำหรับ "' + ttl + '"')));
        }
      }
      if (P.from) body.append(h('p', { class: 'from' }, sender()));
      const page = h('div', { class: 'page center' }, bar('', home), gate, body); if (th) page.style.setProperty('--accent', dark ? th[1] : th[0]);
      show(page);
    }

    if (P.start === 'story') slideshow(false); else if (P.start === 'games') games(); else if (P.start === 'surprise' && P.surprises[0]) surprise(P.surprises[0]); else cover();
  }

  const CSS = `
:root{--bg:#faf7f2;--card:#fff;--ink:#231a1e;--muted:#7b6f74;--line:#e9e0d6;--accent:#8c2447;--accent-d:#6f1a37;--gold:#b3862f;--gold-soft:#f5ecd7;--ok:#2f6b57;--serif:'Noto Serif Thai',Georgia,serif}
@media(prefers-color-scheme:dark){:root{--bg:#17110f;--card:#211a1a;--ink:#f3ebe6;--muted:#aa9c98;--line:#382d2b;--accent:#e2799b;--accent-d:#f0a0ba;--gold:#d9b05a;--gold-soft:#3a3020;--ok:#6fc2a4}}
*{box-sizing:border-box}[hidden]{display:none!important}
html,body{margin:0;background:var(--bg);color:var(--ink);font-family:'Prompt',system-ui,sans-serif;line-height:1.6;-webkit-tap-highlight-color:transparent}
body{min-height:100vh;min-height:100dvh}button,textarea{font:inherit;color:inherit}button{cursor:pointer}
#bg{position:fixed;inset:0;z-index:0;pointer-events:none}#root{position:relative;z-index:1}
svg.ico{width:1.2em;height:1.2em;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;vertical-align:-.2em}
.page{max-width:780px;margin:0 auto;padding:0 18px 60px}.page.center{text-align:center}
.bar{display:flex;align-items:center;gap:10px;padding:max(18px,env(safe-area-inset-top)) 0 14px;min-height:64px}.bar h2{margin:0;font:600 22px var(--serif);flex:1;text-align:left}
.ghost{border:1px solid var(--line);background:var(--card);border-radius:50%;width:42px;height:42px;display:grid;place-items:center;flex:none}
.eyebrow{margin:0;font-size:13px;color:var(--gold)}.muted{color:var(--muted);font-weight:300}.center-t{text-align:center}
.from{color:var(--muted);text-align:center;margin-top:24px;font-weight:300}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:12px;padding:13px 22px;font-weight:500;font-size:16px;background:var(--card);border:1px solid var(--line);min-height:46px}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}@media(prefers-color-scheme:dark){.btn.primary{color:#2a0d18}}
.btn.big{font-size:18px;padding:15px 30px}.btn:disabled{opacity:.55}
.cover{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px 24px;max-width:560px;margin:0 auto}
.cover h1{margin:6px 0 14px;font:600 clamp(36px,10vw,56px)/1.25 var(--serif);min-height:1.3em}
.lead{white-space:pre-wrap;max-width:34ch;color:var(--muted);margin:0 0 30px;font-size:17px;min-height:3.4em}.hint{color:var(--muted);font-size:13px;margin:14px 0 0}
.seal-btn{position:relative;width:104px;height:104px;border-radius:50%;border:1.5px solid var(--gold);background:var(--gold-soft);color:var(--accent);display:grid;place-items:center;font-size:40px;touch-action:none;-webkit-user-select:none;user-select:none;animation:beat 2s infinite}
.seal-btn.hold{animation:none;transform:scale(.94)}.seal-btn.done{transform:scale(1.15);transition:.4s}
.ring{position:absolute;inset:-9px;width:calc(100% + 18px);height:calc(100% + 18px);transform:rotate(-90deg);fill:none;stroke-width:3}.ring-bg{stroke:var(--line)}.ring-fg{stroke:var(--accent);stroke-linecap:round;stroke-dasharray:289;stroke-dashoffset:289}
.seal{width:76px;height:76px;border-radius:50%;border:1.5px solid var(--gold);background:var(--gold-soft);color:var(--accent);display:grid;place-items:center;margin:0 auto 22px;font-size:30px}
@keyframes beat{50%{transform:scale(1.07)}}
.tiles{display:grid;gap:12px}
.tile{display:flex;align-items:center;gap:16px;text-align:left;width:100%;padding:18px;background:var(--card);border:1px solid var(--line);border-radius:16px;animation:rise .6s both;animation-delay:calc(var(--i,0)*.1s)}
.tile:hover{border-color:var(--accent)}.tile>span:nth-child(2){flex:1;min-width:0}.tile b{display:block;font:600 17px var(--serif)}.tile small{color:var(--muted);font-weight:300}
.tile-i{width:46px;height:46px;border-radius:12px;background:var(--gold-soft);color:var(--accent);display:grid;place-items:center;font-size:22px;flex:none}.tile.locked .tile-i{color:var(--muted)}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}
.seg{display:flex;border:1px solid var(--line);border-radius:12px;padding:3px;margin:0 0 18px;background:var(--card)}
.seg button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;border:0;background:none;border-radius:9px;padding:10px 4px;font-size:14px;color:var(--muted)}.seg button[aria-pressed=true]{background:var(--accent);color:#fff;font-weight:500}
@media(prefers-color-scheme:dark){.seg button[aria-pressed=true]{color:#2a0d18}}
.sub{font:600 13px 'Prompt';color:var(--muted);margin:30px 0 12px}
.tl{position:relative;padding-left:26px}.tl::before{content:'';position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:var(--line)}
.tl-item{position:relative;margin-bottom:22px;opacity:0;transform:translateY(24px);transition:opacity .7s,transform .7s}.tl-item.in{opacity:1;transform:none}
.tl-dot{position:absolute;left:-26px;top:10px;width:16px;height:16px;border-radius:50%;background:var(--bg);border:3px solid var(--accent)}
.mcard{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.strip{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:2px;-webkit-overflow-scrolling:touch}
.mphoto{position:relative;flex:0 0 100%;scroll-snap-align:center;border:0;padding:0;background:var(--gold-soft)}.mphoto img{width:100%;max-height:420px;object-fit:cover;display:block}
.mbody{padding:16px 18px 18px}.mbody h3{margin:4px 0 6px;font:600 19px/1.35 var(--serif)}.mbody p{margin:0;white-space:pre-wrap;color:var(--muted)}
.meta{font-size:13px;color:var(--muted)}.stars{color:var(--gold);letter-spacing:2px;font-size:12px}
.tag{display:inline-block;font-size:11.5px;color:var(--muted);border:1px solid var(--line);border-radius:99px;padding:1px 9px;margin:8px 5px 0 0}
.agrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.aitem{border:0;padding:0;border-radius:10px;overflow:hidden;aspect-ratio:1;background:var(--gold-soft)}.aitem img{width:100%;height:100%;object-fit:cover;display:block}
.deck{position:relative;width:min(320px,82vw);aspect-ratio:3/4.1;margin:18px auto 22px;touch-action:pan-y}
.pol{position:absolute;inset:0;perspective:900px;cursor:grab;user-select:none;-webkit-user-select:none;transition:transform .35s}
.pol-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s}.pol.flipped .pol-in{transform:rotateY(180deg)}
.pol-f,.pol-b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#fffdf9;border-radius:6px;padding:12px 12px 0;box-shadow:0 6px 22px rgba(35,26,30,.18);border:1px solid var(--line);color:#231a1e}
.pol-f img{width:100%;aspect-ratio:1;object-fit:cover;display:block;pointer-events:none;background:var(--gold-soft)}.pol-noimg{aspect-ratio:1;display:grid;place-items:center;background:var(--gold-soft);color:var(--accent);font-size:44px}
.pol-cap{margin:12px 4px;text-align:center;font:500 17px/1.4 var(--serif)}
.pol-b{transform:rotateY(180deg);padding:20px;overflow:auto;text-align:left}.pol-b h3{margin:6px 0;font:600 19px var(--serif)}.pol-b p{white-space:pre-wrap;color:#5b4f54;margin:0}
.ss{position:fixed;inset:0;z-index:70;background:#120a0d;color:#fff;overflow:hidden}
.ss-l{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity 1.2s}.ss-l.on{opacity:1}.ss-l.plain{background:radial-gradient(circle,#4a1d33,#120a0d)}
.ss-l.kb0{animation:kb0 6s linear both}.ss-l.kb1{animation:kb1 6s linear both}.ss-l.kb2{animation:kb2 6s linear both}.ss-l.kb3{animation:kb3 6s linear both}.ss.paused .ss-l{animation-play-state:paused}
@keyframes kb0{from{transform:scale(1)}to{transform:scale(1.14) translate(-2%,-1%)}}@keyframes kb1{from{transform:scale(1.14) translate(2%,0)}to{transform:scale(1)}}
@keyframes kb2{from{transform:scale(1.05) translate(0,2%)}to{transform:scale(1.16) translate(0,-2%)}}@keyframes kb3{from{transform:scale(1.16) translate(-2%,0)}to{transform:scale(1.04) translate(2%,0)}}
.ss::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.78),transparent 55%);pointer-events:none}
.ss-cap{position:absolute;left:0;right:0;bottom:max(34px,env(safe-area-inset-bottom));padding:0 24px;z-index:2;max-width:680px;margin:0 auto}.ss-cap h3{margin:2px 0 6px;font:600 clamp(22px,5vw,30px)/1.3 var(--serif);animation:rise .9s both}.ss-cap .meta{color:#e6d9c9}.ss-n{margin:0;color:#f1e8de;white-space:pre-wrap;animation:rise 1.2s both}
.ss-prog{position:absolute;top:max(10px,env(safe-area-inset-top));left:12px;right:12px;display:flex;gap:4px;z-index:3}.ss-prog i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.3);overflow:hidden;position:relative}.ss-prog i.full{background:#fff}.ss-prog i.cur::after{content:'';position:absolute;inset:0;background:#fff;transform-origin:left;animation:fill 5.2s linear both}.ss.paused .ss-prog i.cur::after{animation-play-state:paused}
@keyframes fill{from{transform:scaleX(0)}}
.ss-ctl{position:absolute;top:max(26px,env(safe-area-inset-top));right:12px;display:flex;gap:8px;z-index:3}.ss-ctl .ghost{background:rgba(255,255,255,.16);border:0;color:#fff}
.lb{position:fixed;inset:0;z-index:80;background:rgba(15,8,10,.94);display:flex;align-items:center;justify-content:center}.lb img{max-width:94vw;max-height:80vh;object-fit:contain;border-radius:6px}
.lb button{position:absolute;border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:50%;width:46px;height:46px;display:grid;place-items:center}
.lb-x{top:max(16px,env(safe-area-inset-top));right:16px}.lb-p{left:12px;top:50%}.lb-n{right:12px;top:50%}
.lb-c{position:absolute;bottom:max(20px,env(safe-area-inset-bottom));left:0;right:0;text-align:center;color:#fff}.lb-c .cap{margin:0 16px 4px}.lb-c .n{font-size:12px;opacity:.7}
.match{display:grid;gap:10px;margin:14px 0}.mc{border:0;padding:0;aspect-ratio:1;perspective:600px;background:none}
.mc-in{position:relative;display:block;width:100%;height:100%;transition:transform .45s;transform-style:preserve-3d}.mc.flip .mc-in{transform:rotateY(180deg)}
.mc-f,.mc-b{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;display:grid;place-items:center}
.mc-f{background:var(--accent);color:#fff;font-size:26px;border:1px solid var(--accent)}.mc-b{transform:rotateY(180deg);background:var(--card);border:2px solid var(--line)}.mc-b img{width:100%;height:100%;object-fit:cover}.mc.ok .mc-b{border-color:var(--ok)}
.result{text-align:center;padding:26px 16px;border:1px solid var(--line);border-radius:16px;background:var(--card);margin-top:18px;animation:rise .5s both}
.result b{display:block;font:600 22px var(--serif);margin-bottom:6px}.result p{margin:0 0 14px;color:var(--muted)}.score{font:600 52px var(--serif);color:var(--accent)}
.qbox{padding:22px 4px 10px;text-align:left}.qbox h3{margin:0;font:600 22px/1.45 var(--serif)}.opts{display:grid;gap:10px;margin-top:10px}
.opt{text-align:left;padding:15px 16px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-size:16px;min-height:50px}.opt:hover:not(:disabled){border-color:var(--accent)}
.opt.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--card))}.opt.wrong{border-color:#b3261e;background:color-mix(in srgb,#b3261e 12%,var(--card))}.opt.chosen{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--card))}
.q-text{width:100%;border:1px solid var(--line);border-radius:12px;background:var(--card);padding:14px;font-size:16px;line-height:1.6;resize:vertical}.q-text:focus{outline:2px solid var(--accent);outline-offset:1px}
.rate5{display:flex;gap:8px;justify-content:center;margin:18px 0 6px}.rate5 button{border:0;background:none;font-size:40px;color:var(--line);padding:2px;line-height:1;transition:.15s}.rate5 button.on{color:var(--accent)}.rate5 button.on svg{fill:currentColor}
.scale-l{display:flex;justify-content:space-between;font-size:13px;color:var(--muted);padding:0 6px}
.puz{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:min(100%,460px);margin:14px auto;aspect-ratio:1}.pz{border:2px solid transparent;border-radius:6px;padding:0;background-repeat:no-repeat}.pz.sel{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent)}
.envelope{display:flex;flex-direction:column;align-items:center;gap:12px;margin:40px auto;border:0;background:none;color:var(--muted);transition:.5s}.envelope .seal{animation:beat 1.6s infinite;margin:0}.envelope.gone{opacity:0;transform:scale(.8)}
.sp-body{animation:rise .6s both}.sp-title{font:600 clamp(26px,6vw,34px)/1.3 var(--serif);margin:10px 0 14px}.sp-photo{display:block;max-width:100%;max-height:340px;margin:0 auto 18px;border-radius:14px;object-fit:cover}
.sp-msg{white-space:pre-wrap;font-size:17px;line-height:1.8;margin:0 auto 26px;max-width:36ch}.sp-acts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:14px;min-height:56px}.sp-acts .btn{transition:transform .2s}.wish{margin:18px 0 0;color:var(--muted)}
.scratch{position:relative;max-width:36ch;margin:0 auto 26px}.scratch .sp-msg{margin:0;padding:14px 8px}.scr{position:absolute;inset:0;width:100%;height:100%;border-radius:12px;touch-action:none;transition:opacity .8s}.scr.gone{opacity:0;pointer-events:none}
.cake-wrap{display:grid;place-items:center;margin:8px 0 10px;min-height:340px}
.cake{position:relative;width:300px;height:310px;transform:scale(var(--k,1));transform-origin:center bottom}
@media(max-width:380px){.cake{--k:.84}.cake-wrap{min-height:300px}}
@media(min-width:700px){.cake{--k:1.25}.cake-wrap{min-height:420px}}
.aura{position:absolute;left:50%;top:-30px;width:300px;height:230px;margin-left:-150px;background:radial-gradient(ellipse at 50% 70%,rgba(255,196,90,.55),transparent 68%);transition:opacity 1s;animation:glow 1.6s ease-in-out infinite alternate}
.cake.dim .aura{opacity:0;animation:none}@keyframes glow{to{opacity:.7;transform:scale(1.06)}}
.plate{position:absolute;left:0;right:0;bottom:0;height:14px;border-radius:50%;background:var(--line);box-shadow:0 6px 14px rgba(35,26,30,.18)}
.tier{position:absolute;left:50%;transform:translateX(-50%);border:2px solid var(--accent);box-shadow:inset 0 -8px 0 rgba(0,0,0,.05)}
.tier::before{content:'';position:absolute;left:0;right:0;top:0;height:20px;background:radial-gradient(circle at 12px 0,var(--card) 11px,transparent 12px) 0 0/24px 20px repeat-x}
.t1{bottom:12px;width:280px;height:86px;border-radius:14px 14px 10px 10px;background:linear-gradient(var(--gold-soft),color-mix(in srgb,var(--gold-soft) 82%,var(--gold)))}
.t2{bottom:98px;width:204px;height:72px;border-radius:14px 14px 4px 4px;background:linear-gradient(#f9dbe4,#f1bccb)}
.t3{bottom:170px;width:130px;height:58px;border-radius:12px 12px 4px 4px;background:linear-gradient(var(--card),#f6e8ec)}
.t1::after,.t2::after{content:'';position:absolute;left:12px;right:12px;bottom:14px;height:10px;background:radial-gradient(circle,var(--accent) 3.5px,transparent 4px) 0 0/22px 10px repeat-x;opacity:.7}
.candles{position:absolute;left:0;right:0;bottom:228px;display:flex;justify-content:center;gap:15px;z-index:3}
.candle{position:relative;width:10px;height:46px;border-radius:3px;background:var(--gold);box-shadow:inset -3px 0 0 rgba(0,0,0,.12)}
.flame{position:absolute;left:50%;top:-26px;width:16px;height:26px;margin-left:-8px;background:radial-gradient(ellipse at 50% 72%,#fff3b0,#ffc34d 45%,#ff7a2f);border-radius:50% 50% 50% 50%/62% 62% 38% 38%;box-shadow:0 0 18px 6px rgba(255,170,60,.6);animation:flick .45s infinite alternate;transition:opacity .5s,transform .5s}
.flame.out{opacity:0;transform:translateY(-10px) scale(.2);animation:none;box-shadow:none}@keyframes flick{to{transform:scale(1.1,.9) rotate(3deg)}}
.smoke{position:absolute;left:50%;top:-18px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:rgba(150,150,150,.55);opacity:0}.smoke.puff{animation:puff 1.8s ease-out forwards}
@keyframes puff{0%{opacity:.7;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(8px,-60px) scale(3)}}
.make-wish{margin:6px 0 0;font:500 20px var(--serif);color:var(--accent);animation:pulse2 1.6s ease-in-out infinite}@keyframes pulse2{50%{opacity:.55}}
.cd-wrap{padding:8px 0 40px}.cds{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:420px;margin:22px auto}
.cd{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 4px}.cd b{display:block;font:600 clamp(26px,8vw,40px)/1.1 var(--serif);font-variant-numeric:tabular-nums;color:var(--accent)}.cd span{font-size:12px;color:var(--muted)}

.gate{display:flex;flex-direction:column;align-items:center;margin:40px auto}
.gift{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;margin:36px auto;border:0;background:none;color:var(--muted)}
.g-in{position:relative;display:block;width:150px;height:150px}
.g-box{position:absolute;left:12px;right:12px;bottom:0;height:96px;border-radius:6px 6px 10px 10px;background:var(--accent)}
.g-box::before{content:'';position:absolute;left:50%;top:0;bottom:0;width:22px;margin-left:-11px;background:var(--gold-soft);opacity:.9}
.g-lid{position:absolute;left:2px;right:2px;top:20px;height:38px;border-radius:8px;background:var(--accent-d);transition:transform .7s cubic-bezier(.3,1.6,.5,1),opacity .7s;z-index:2;box-shadow:0 3px 0 rgba(0,0,0,.15)}
.g-lid::before{content:'';position:absolute;left:50%;top:0;bottom:0;width:22px;margin-left:-11px;background:var(--gold-soft)}
.g-lid::after{content:'';position:absolute;left:50%;top:-22px;width:46px;height:30px;margin-left:-23px;border:6px solid var(--gold);border-radius:50% 50% 8px 8px}
.gift.shake .g-in{animation:shake .5s}.gift.open .g-lid{transform:translateY(-70px) rotate(-18deg);opacity:0}.gift.open .g-box{animation:pulse .6s}
@keyframes shake{0%,100%{transform:none}15%{transform:rotate(-9deg)}35%{transform:rotate(8deg)}55%{transform:rotate(-6deg)}75%{transform:rotate(4deg)}}
@keyframes pulse{50%{transform:scale(1.12)}}
.bl-stage{position:relative;height:290px;overflow:hidden;margin:0 auto;max-width:420px}
.balloon{position:absolute;bottom:-4px;width:56px;height:68px;border:0;border-radius:50% 50% 48% 48%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.55),transparent 35%),var(--c);animation:bfloat var(--d) ease-in-out infinite alternate;transition:transform .25s,opacity .25s}
.balloon::after{content:'';position:absolute;left:50%;top:100%;width:1.5px;height:90px;background:var(--line)}
.balloon.pop{transform:scale(1.7);opacity:0;pointer-events:none;animation:none}
@keyframes bfloat{from{transform:translate(-6px,-6px)}to{transform:translate(8px,-62px)}}
.bl-out{min-height:3.6em;margin-top:6px}
.rain{position:relative;overflow:hidden;border-radius:18px;padding:22px 16px 30px;margin:0 auto 18px;max-width:460px;--p:0;background:color-mix(in srgb,#ffd9a8 calc(var(--p) * 100%),#56616f);color:color-mix(in srgb,#231a1e calc(var(--p) * 100%),#fff);transition:background .25s}
.rain>*{position:relative;z-index:1}.rain .rain-c{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.rain .sp-msg{margin-bottom:18px}.rain .hint{color:inherit;opacity:.8}
.sun{position:absolute!important;top:-46px;right:-30px;width:130px;height:130px;border-radius:50%;background:radial-gradient(circle,#fff6c9,#ffc861);opacity:calc(var(--p) * 1);transform:scale(calc(.4 + var(--p) * .6));z-index:0!important;pointer-events:none;box-shadow:0 0 60px 20px rgba(255,200,97,.5)}
.flowers{position:absolute!important;left:0;right:0;bottom:0;height:60px;z-index:0!important;pointer-events:none}
.flowers span{position:absolute;bottom:0;left:calc(var(--i) * 13% + 3%);width:3px;height:0;background:#4a8a5a;border-radius:2px;transition:height .9s cubic-bezier(.3,1.5,.5,1);transition-delay:calc(var(--i) * .12s)}
.flowers span::after{content:'';position:absolute;left:50%;top:-12px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:radial-gradient(circle,#ffd35c 28%,var(--c,#f48fb1) 30%);transform:scale(0);transition:transform .5s;transition-delay:calc(var(--i) * .12s + .5s)}
.flowers span:nth-child(3n+2)::after{--c:#ffb86b}.flowers span:nth-child(3n)::after{--c:#c79bf2}
.rain.sunny .flowers span{height:calc(28px + var(--i) * 3px)}.rain.sunny .flowers span::after{transform:scale(1)}
@media(prefers-reduced-motion:reduce){.balloon{animation:none}}
.cover.on-photo{max-width:none;margin:0;position:relative;overflow:hidden;color:#fff}.cover.on-photo .cv-in{position:relative;z-index:1;max-width:560px;display:flex;flex-direction:column;align-items:center}
.cv-bg{position:fixed;inset:0;background-size:cover;background-position:center;filter:brightness(.5) saturate(1.1);animation:kb0 16s ease-in-out infinite alternate}.cv-bg.soft{filter:brightness(.38) blur(3px) saturate(1.1)}
.cv-bg::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,transparent,rgba(10,4,8,.55))}
.on-photo .eyebrow{color:#f3dcb0}.on-photo .lead,.on-photo .hint,.on-photo .from{color:rgba(255,255,255,.82)}
.on-photo .seal-btn{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.75);color:#fff;backdrop-filter:blur(6px)}.on-photo .ring-bg{stroke:rgba(255,255,255,.3)}.on-photo .ring-fg{stroke:#fff}
.home{min-height:100vh;min-height:100dvh;position:relative;display:flex;align-items:flex-end;justify-content:center;padding:0 22px max(40px,env(safe-area-inset-bottom))}
.home-in{position:relative;z-index:1;width:min(640px,100%);padding-top:80px}
.home h1{margin:2px 0 26px;font:600 clamp(44px,12vw,72px)/1.15 var(--serif)}
.float-snd{position:fixed;top:max(16px,env(safe-area-inset-top));right:16px;z-index:5}
.hm-list{display:flex;flex-direction:column}
.hm{display:flex;align-items:center;gap:16px;text-align:left;border:0;border-top:1px solid var(--line);background:none;padding:18px 2px;animation:rise .7s both;animation-delay:calc(var(--i)*.1s + .15s);transition:padding-left .25s}
.hm:hover{padding-left:10px}.hm-n{width:34px;font:500 14px var(--serif);color:var(--gold);display:grid;place-items:center;flex:none}.hm-t{flex:1;min-width:0}
.hm-t b{display:block;font:600 clamp(19px,5vw,24px)/1.3 var(--serif)}.hm-t small{display:block;color:var(--muted);font-weight:300;margin-top:2px}
.on-photo .hm{border-color:rgba(255,255,255,.22);color:#fff}.on-photo .hm-t small{color:rgba(255,255,255,.72)}.on-photo.home h1{color:#fff}.on-photo .ghost{background:rgba(255,255,255,.16);border-color:transparent;color:#fff}
.ss-z{position:absolute;top:0;bottom:0;border:0;background:none;z-index:1}.ss-zl{left:0;width:32%}.ss-zr{right:0;width:68%}
.ss-end{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:24px;background:rgba(14,6,10,.72);backdrop-filter:blur(8px);animation:rise .8s both}
.ss-end h3{margin:6px 0 0;font:600 clamp(28px,7vw,40px)/1.25 var(--serif)}.ss-end p{margin:0 0 14px;color:#e6d9c9}.ss-end .seal{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.6);color:#fff;margin-bottom:6px}
.link-w{border:0;background:none;color:#f3dcb0;font-size:14px;text-decoration:underline;text-underline-offset:3px;margin-top:6px}
.ss-cap{z-index:2;pointer-events:none}.ss-cap h3{text-shadow:0 2px 14px rgba(0,0,0,.5)}
.reel-page{position:fixed;inset:0;z-index:2;background:#120a0d;color:#fff}
.reel{height:100%;overflow-y:auto;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch}
.reel-item{position:relative;height:100vh;height:100dvh;scroll-snap-align:start;overflow:hidden;display:flex;align-items:flex-end}
.reel-item.plain{background:radial-gradient(ellipse at 50% 30%,#4a1d33,#120a0d)}
.ri-bg{position:absolute;inset:0;border:0;padding:0;background-size:cover;background-position:center;transform:scale(1.08);transition:transform 6s ease-out}.reel-item.in .ri-bg{transform:scale(1)}
.reel-item::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.82),transparent 58%),linear-gradient(to bottom,rgba(0,0,0,.45),transparent 22%);pointer-events:none}
.ri-cap{position:relative;z-index:2;width:100%;max-width:720px;margin:0 auto;padding:0 24px max(44px,env(safe-area-inset-bottom));opacity:0;transform:translateY(26px);transition:opacity .9s .15s,transform .9s .15s}.reel-item.in .ri-cap{opacity:1;transform:none}
.ri-cap h3{margin:4px 0 8px;font:600 clamp(26px,6vw,38px)/1.3 var(--serif);text-shadow:0 2px 16px rgba(0,0,0,.5)}.ri-cap p{margin:0;color:#f1e8de;white-space:pre-wrap;font-size:17px;line-height:1.7}.ri-cap .meta{color:#ead8bf}.ri-cap .tag{color:#e6d9c9;border-color:rgba(255,255,255,.3)}
.ri-more{display:flex;gap:8px;margin-top:16px}.ri-more button{border:0;padding:0;width:56px;height:56px;border-radius:10px;overflow:hidden;border:2px solid rgba(255,255,255,.6)}.ri-more img{width:100%;height:100%;object-fit:cover;display:block}
.album-s{align-items:center}.agrid.dark .aitem{background:#2a1d21}
.reel-top{position:absolute;top:max(14px,env(safe-area-inset-top));left:14px;right:14px;z-index:6;display:flex;align-items:center;gap:10px;pointer-events:none}.reel-top>*{pointer-events:auto}
.reel-top .ghost{background:rgba(255,255,255,.16);border:0;color:#fff;backdrop-filter:blur(8px)}
.reel-modes{flex:1;display:flex;justify-content:center;gap:8px}.reel-modes button{display:flex;align-items:center;gap:6px;border:0;border-radius:99px;padding:9px 14px;font-size:13px;background:rgba(255,255,255,.16);color:#fff;backdrop-filter:blur(8px)}
.hand,.pc,.pola figcaption{font-family:'Mali','Prompt',cursive}
.stamp{display:inline-block;font:400 13px 'Mali','Prompt',cursive;color:var(--accent);border:1.5px dashed color-mix(in srgb,var(--accent) 60%,transparent);border-radius:6px;padding:1px 10px;transform:rotate(-2deg);background:color-mix(in srgb,var(--accent) 5%,transparent)}
.tape{position:absolute;top:-12px;left:50%;width:84px;height:26px;margin-left:-42px;background:rgba(226,198,140,.62);transform:rotate(-3deg);box-shadow:0 1px 3px rgba(0,0,0,.12);z-index:2;clip-path:polygon(2% 0,98% 6%,100% 94%,0 100%)}
.pola{position:relative;display:block;border:0;background:#fff;padding:12px 12px 52px;box-shadow:0 8px 22px rgba(35,26,30,.22),0 1px 3px rgba(35,26,30,.15);transform:rotate(var(--r,0deg));color:#3a2d31;text-align:center}
.pola img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;background:var(--gold-soft)}
.pola .pc{position:absolute;left:10px;right:10px;bottom:12px;font:600 17px/1.3 'Mali','Prompt',cursive;color:#4a3a3f;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pola.small{padding:8px 8px 8px}.pola.small .tape{width:50px;height:18px;margin-left:-25px;top:-8px}.pola.small img{aspect-ratio:1}
.sb-shell{position:fixed;inset:0;z-index:2}
.sb-page{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:88px 0 80px;background:#fbf2e8 radial-gradient(rgba(140,36,71,.08) 1px,transparent 1.6px) 0 0/22px 22px}
@media(prefers-color-scheme:dark){.sb-page{background:#1d1517 radial-gradient(rgba(226,121,155,.1) 1px,transparent 1.6px) 0 0/22px 22px}.pola{background:#f6efe6}}
.sb-item{display:flex;flex-direction:column;align-items:center;gap:20px;max-width:780px;margin:0 auto;padding:30px 24px 46px;opacity:0;transform:translateY(34px);transition:opacity .8s,transform .8s}.sb-item.in{opacity:1;transform:none}
.sb-photos{position:relative;width:min(78vw,340px);display:flex;flex-direction:column;align-items:center}
.sb-photos .pola{width:100%}.sb-photos .pola:nth-child(2){margin-top:18px;width:60%;align-self:flex-end;margin-right:-6%}.sb-photos .pola:nth-child(3){margin-top:14px;width:52%;align-self:flex-start;margin-left:-6%}
.sb-photos .pola:nth-child(n+2) .pc{display:none}.sb-photos .pola:nth-child(n+2){padding-bottom:12px}
.sb-text{text-align:center;max-width:34ch}.sb-text h3{margin:10px 0 6px;font:600 24px/1.4 'Mali','Prompt',cursive}.sb-text .hand{margin:12px 0 8px;font-size:18px;line-height:1.85;color:var(--ink);white-space:pre-wrap}
.hrts{display:inline-flex;gap:3px;color:var(--accent)}.hrts .ico{width:15px;height:15px;fill:currentColor;stroke:none}
.sb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:18px;width:100%;max-width:560px;padding:6px}
.sb-end{text-align:center;font-size:20px;color:var(--muted);margin:10px 24px 0}.sb-end span{display:block;margin-top:6px;color:var(--accent)}
@media(min-width:760px){.sb-item{flex-direction:row;gap:56px;padding:40px 40px 56px}.sb-item.r{flex-direction:row-reverse}.sb-item .sb-text{text-align:left}.sb-photos{width:340px;flex:none}.album-s{flex-direction:column!important}}
.reel-top .ghost,.reel-modes button{background:rgba(255,255,255,.75);color:var(--ink);backdrop-filter:blur(8px);border:1px solid var(--line)}
@media(prefers-color-scheme:dark){.reel-top .ghost,.reel-modes button{background:rgba(33,26,26,.8)}}
.ss.warm{background:#fbf2e8 radial-gradient(rgba(140,36,71,.08) 1px,transparent 1.6px) 0 0/22px 22px;color:var(--ink)}@media(prefers-color-scheme:dark){.ss.warm{background:#1d1517 radial-gradient(rgba(226,121,155,.1) 1px,transparent 1.6px) 0 0/22px 22px}}
.ss.warm::after{display:none}
.ss-hearts{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.ss-hearts i{position:absolute;bottom:-30px;width:var(--s);height:var(--s);background:var(--accent);opacity:.14;transform:rotate(-45deg);animation:hup var(--d) linear infinite}
.ss-hearts i::before,.ss-hearts i::after{content:'';position:absolute;width:100%;height:100%;background:inherit;border-radius:50%}.ss-hearts i::before{top:-50%;left:0}.ss-hearts i::after{left:50%;top:0}
@keyframes hup{from{transform:translateY(0) rotate(-45deg)}to{transform:translateY(-115vh) rotate(-45deg)}}
.ss-stage{position:absolute;inset:0;display:grid;place-items:center;padding:70px 20px 70px}
.ss-scene{position:absolute;inset:60px 18px 60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;animation:drop .9s .45s cubic-bezier(.2,1.3,.4,1) both}
.ss-scene.leave{animation:lift .42s ease-in both;pointer-events:none}
@keyframes drop{0%{opacity:0;transform:translateY(-60px) rotate(-8deg) scale(.92)}100%{opacity:1;transform:none}}@keyframes lift{to{opacity:0;transform:translateY(40px) rotate(6deg) scale(.96)}}
.ss-scene .pola.big{width:min(74vw,330px,calc((100dvh - 330px) * .8));animation:sway 6s ease-in-out infinite alternate}@keyframes sway{to{transform:rotate(calc(var(--r) * -.6)) translateY(-4px)}}
.ss-scene .pola.big figcaption{position:absolute;left:10px;right:10px;bottom:12px;font:600 18px/1.3 'Mali','Prompt',cursive;color:#4a3a3f;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ss-text{text-align:center;max-width:32ch;display:flex;flex-direction:column;align-items:center;gap:10px}.ss-text h3{margin:0;font-size:28px;line-height:1.4}
.sticky{margin:0;padding:14px 18px;background:#fff3a8;color:#4a3d1c;font:400 17px/1.75 'Mali','Prompt',cursive;box-shadow:0 5px 14px rgba(0,0,0,.16);transform:rotate(1.5deg);white-space:pre-wrap;border-radius:2px 2px 14px 2px}
@media(prefers-color-scheme:dark){.sticky{background:#e9d97d}}
.note-only .sticky{font-size:20px;padding:22px 24px}
.ss-dots{position:absolute;left:0;right:0;bottom:max(22px,env(safe-area-inset-bottom));display:flex;justify-content:center;gap:7px;z-index:3;pointer-events:none}
.ss-dots i{width:7px;height:7px;border-radius:50%;background:color-mix(in srgb,var(--accent) 25%,transparent);transition:.3s}.ss-dots i.seen{background:color-mix(in srgb,var(--accent) 55%,transparent)}.ss-dots i.cur{width:22px;border-radius:4px;background:var(--accent)}
.ss.warm .ss-ctl .ghost{background:rgba(255,255,255,.8);color:var(--ink);border:1px solid var(--line)}@media(prefers-color-scheme:dark){.ss.warm .ss-ctl .ghost{background:rgba(33,26,26,.85)}}
.ss.warm .ss-end{background:color-mix(in srgb,var(--bg) 88%,transparent);color:var(--ink)}.ss.warm .ss-end p{color:var(--muted)}.ss.warm .ss-end .seal{background:var(--gold-soft);border-color:var(--gold);color:var(--accent)}.ss.warm .link-w{color:var(--accent)}
.ss.paused .ss-scene .pola.big{animation-play-state:paused}
.party{position:fixed;inset:0;pointer-events:none;z-index:90}
@media(min-width:700px){.agrid{grid-template-columns:repeat(4,1fr)}.tiles{grid-template-columns:1fr 1fr}.page{padding:0 32px 80px}}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}`;

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeJson = (o) => JSON.stringify(o).replace(/</g, '\\u003c').split(String.fromCharCode(8232)).join('\\u2028').split(String.fromCharCode(8233)).join('\\u2029');

  function buildHtml(payload) {
    return '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
      '<meta name="theme-color" content="#faf7f2"><title>' + esc(payload.title || 'ถึงเธอ') + '</title>' +
      '<link href="https://fonts.googleapis.com/css2?family=Mali:wght@400;600&family=Noto+Serif+Thai:wght@500;600&family=Prompt:wght@300;400;500;600&display=swap" rel="stylesheet">' +
      '<style>' + CSS + '</style></head><body><div id="root"></div><script>(' + viewerMain.toString() + ')(' + safeJson(payload) + ');</' + 'script></body></html>';
  }

  return { buildHtml };
})();
