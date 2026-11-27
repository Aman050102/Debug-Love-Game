/* Heartlog — a personal system built around ONE person.
   Memories (with importance), facts about her, important-date reminders, date plans, quests.
   Data stays in this browser (localStorage). */
(() => {
  'use strict';

  /* ---------- icon set (24px grid, 1.7 stroke) ---------- */
  const ICONS = {
    shuffle: '<path d="M3 7h3.500c3 0 4 2 5.500 5s2.500 5 5.500 5H21M3 17h3.500c1.500 0 2.500-.5 3.500-1.800M21 7h-3.500c-1.500 0-2.500.5-3.500 1.800M18.500 4.500L21 7l-2.500 2.500M18.500 14.500L21 17l-2.500 2.500"/>',
    user: '<circle cx="12" cy="8.500" r="3.800"/><path d="M4.500 20c.8-4 3.600-6 7.500-6s6.700 2 7.500 6"/>',
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="12" cy="12" r="3.4"/><path d="M8 5l1.2-1.8h5.6L16 5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    star: '<path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>',
    cake: '<path d="M4 20h16v-6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3z"/><path d="M12 11V8.5"/><path d="M12 8.5c-1.2-1-1.2-2.5 0-3.5 1.2 1 1.2 2.500 0 3.500z"/><path d="M4 16c2 1.500 4 1.500 8 0s6-1.500 8 0"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s-6.500-5.800-6.500-11a6.500 6.500 0 0 1 13 0c0 5.200-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
    wallet: '<rect x="3" y="6.500" width="18" height="13" rx="2.500"/><path d="M3 10h18M16.500 14.500h.01"/>',
    bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"/><path d="M10 20.500a2 2 0 0 0 4 0"/>',
    download: '<path d="M12 4v11M7.500 11 12 15.500 16.500 11M5 20h14"/>',
    upload: '<path d="M12 16V5M7.500 9 12 4.500 16.500 9M5 20h14"/>',
    target: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8"/>',
    edit: '<path d="M4 20h4L19 9a2.800 2.800 0 0 0-4-4L4 16z"/>',
    trash: '<path d="M5 7h14M10 7V4.500h4V7M7 7l.8 12.500h8.400L17 7"/>',
    flag: '<path d="M6 21V4M6 5h11l-2 4 2 4H6"/>',
    note: '<path d="M6 3.500h9l3.500 3.500V20.500H6z"/><path d="M9 11h6M9 14.500h6"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    gift: '<rect x="4" y="10" width="16" height="10" rx="1.500"/><path d="M3 7h18v3H3zM12 7v13M12 7c-1.500-3-5-3-5 0 0 1.500 5 0 5 0zm0 0c1.500-3 5-3 5 0 0 1.500-5 0-5 0z"/>',
    game: '<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 10.500v4M6 12.500h4M15.500 11.500h.01M17.500 13.500h.01"/>',
    lock: '<rect x="5" y="10.500" width="14" height="9.500" rx="2"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
    send: '<path d="M4 12l16-8-6 16-3-6.500z"/>',
    share: '<circle cx="6" cy="12" r="2.500"/><circle cx="17.500" cy="6" r="2.500"/><circle cx="17.500" cy="18" r="2.500"/><path d="M8.200 10.800l7-3.600M8.200 13.200l7 3.600"/>',
    eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
    balloon: '<ellipse cx="12" cy="9" rx="5.500" ry="6.500"/><path d="M12 15.500V17l-1.500 1.500 3 1.500"/>',
    cloud: '<path d="M7 17h10a4 4 0 0 0 .500-8 5.500 5.500 0 0 0-10.600 1.500A3.300 3.300 0 0 0 7 17z"/><path d="M9 19.500l-.5 1.500M13 19.500l-.5 1.500"/>',
    hold: '<circle cx="12" cy="12" r="8.500"/><path d="M12 16.500s-3.800-2.300-3.800-5.100a2.200 2.200 0 0 1 3.800-1.400 2.200 2.200 0 0 1 3.800 1.400c0 2.800-3.800 5.100-3.800 5.100Z"/>',
    scratch: '<path d="M5 19c3-1 5-3 7-6l6-8"/><path d="M14 4l6 6"/><path d="M4 20h.01"/>',
    mail: '<rect x="3" y="5.500" width="18" height="13" rx="2"/><path d="M3.500 7l8.500 6 8.500-6"/>',
    play: '<path d="M8 5.500v13l11-6.500z"/>',
    down: '<path d="M5 9l7 7 7-7"/>',
    up: '<path d="M5 15l7-7 7 7"/>',
    // mood faces
    happy: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01" stroke-width="2.600"/><path d="M8.500 14.500c1 1.500 2.200 2 3.500 2s2.500-.5 3.500-2"/>',
    love: '<circle cx="12" cy="12" r="9"/><path d="M7.800 10.500c.6-1.200 2-1.200 2.600 0M13.600 10.500c.6-1.200 2-1.200 2.600 0"/><path d="M8.500 14.500c1 1.500 2.200 2 3.500 2s2.500-.5 3.500-2"/>',
    laugh: '<circle cx="12" cy="12" r="9"/><path d="M7.800 10.500c.6-1.200 2-1.200 2.600 0M13.600 10.500c.6-1.200 2-1.200 2.600 0"/><path d="M8 14h8c0 2.500-1.800 4-4 4s-4-1.500-4-4z"/>',
    wow: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01" stroke-width="2.600"/><circle cx="12" cy="15.500" r="1.700"/>',
    think: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01" stroke-width="2.600"/><path d="M9.500 15.500h5"/>',
    sad: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01" stroke-width="2.600"/><path d="M8.500 16.500c1-1.500 2.200-2 3.500-2s2.500.5 3.500 2"/>',
    shy: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01" stroke-width="2.600"/><path d="M9.500 15.500c1 .6 2 .6 3 0s1.500-.6 2.500 0"/><path d="M6.500 13h2M15.500 13h2"/>',
    cry: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01" stroke-width="2.600"/><path d="M8.500 16.500c1-1.500 2.200-2 3.500-2s2.500.5 3.500 2"/><path d="M9 12.500v3M15 12.500v3"/>',
    angry: '<circle cx="12" cy="12" r="9"/><path d="M7.500 8.500l3 1.500M16.500 8.500l-3 1.500"/><path d="M9 11.500h.01M15 11.500h.01" stroke-width="2.600"/><path d="M8.500 16.500c1-1.500 2.200-2 3.500-2s2.500.5 3.500 2"/>',
    cool: '<circle cx="12" cy="12" r="9"/><path d="M6 9.500h5v2.500H7.500a1.500 1.500 0 0 1-1.500-1.500zM13 9.500h5v1a1.500 1.500 0 0 1-1.500 1.500H13z"/><path d="M11 10.500h2"/><path d="M8.500 15c1 1.500 2.200 2 3.500 2s2.500-.5 3.500-2"/>',
    sleepy: '<circle cx="12" cy="12" r="9"/><path d="M7.800 10.500h2.600M13.600 10.500h2.600"/><circle cx="12" cy="15.500" r="1.300"/><path d="M17 3.500h3l-3 3h3"/>',
    kiss: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01" stroke-width="2.600"/><path d="M12 14.500c1.500-1.200 3 .3 0 2.500-3-2.200-1.500-3.700 0-2.500z"/>',
    wink: '<circle cx="12" cy="12" r="9"/><path d="M8 10.500c.7-1 1.800-1 2.500 0"/><path d="M15 10h.01" stroke-width="2.600"/><path d="M8.500 14.500c1 1.500 2.200 2 3.500 2s2.500-.5 3.500-2"/>',
    sick: '<circle cx="12" cy="12" r="9"/><path d="M8 10l2 1.500M10 10l-2 1.500M14 10l2 1.500M16 10l-2 1.500"/><path d="M9 16c1-.8 2-.8 3 0s2 .8 3 0"/>',
    party: '<path d="M4 20l4-11 7 7z"/><path d="M12 5l.5-2M16 8l2-1M17 12l2.500.5M10 4h.01M19 4h.01" stroke-width="2"/>',
    star: '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.800-5.200-2.800-5.200 2.800 1-5.800L3.500 9.700l5.900-.8z"/>',
    fire: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1.500"/><path d="M12 9v11M3 9h18M12 9c-3 0-4-4-1.500-4S12 8 12 9zM12 9c3 0 4-4 1.500-4S12 8 12 9z"/>'
  };
  const NS = 'http://www.w3.org/2000/svg';
  const ic = (name, cls = '') => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', ('ico ' + cls).trim()); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ICONS[name] || ''; return s;
  };

  /* ---------- constants ---------- */
  const KEY = 'heartlog.single.v1';
  const STAGES = ['รู้จัก', 'เริ่มคุย', 'สนิท', 'ออกเดต', 'คบกัน'];
  const TEMPLATES = [
    ['ทักทายเธอวันนี้', 'ถามว่าวันนี้เป็นอย่างไรบ้าง', 'จดเรื่องที่เธอเล่าไว้ในระบบ'],
    ['ส่งข้อความชวนคุยตอนเช้า', 'ชวนกินข้าวหรือดื่มกาแฟด้วยกัน', 'ถามเรื่องที่เธอสนใจให้ลึกขึ้น'],
    ['จำเรื่องเล็กๆ ที่เธอเล่า แล้วถามต่อ', 'ส่งของเล็กๆ ที่เธอชอบ', 'ชมเธอด้วยความจริงใจหนึ่งเรื่อง'],
    ['วางแผนเดตครั้งต่อไป', 'ถ่ายรูปด้วยกัน', 'เตรียมสิ่งเล็กๆ ที่เธอชอบ'],
    ['เขียนข้อความขอบคุณ', 'วางแผนวันครบรอบ', 'ทำสิ่งที่เธออยากทำด้วยกัน']
  ];
  const FACT_KEYS = ['อาหารที่ชอบ', 'สีโปรด', 'ของที่แพ้', 'เพลงโปรด', 'ของขวัญที่อยากได้', 'เรื่องที่กังวล'];
  const MOODS = [['happy', 'สุขใจ'], ['love', 'หลงรัก'], ['laugh', 'ขำ'], ['wow', 'ทึ่ง'], ['think', 'ครุ่นคิด'], ['sad', 'เศร้า'],
    ['shy', 'เขินอาย'], ['wink', 'ขยิบตา'], ['kiss', 'จุ๊บ'], ['cool', 'เท่'], ['sleepy', 'ง่วง'], ['cry', 'ร้องไห้'], ['angry', 'โกรธ'], ['sick', 'ไม่สบาย'],
    ['party', 'ฉลอง'], ['star', 'ประทับใจ'], ['fire', 'ฟิน'], ['gift', 'ได้ของขวัญ']];
  const isCustomMood = (m) => typeof m === 'string' && m.startsWith('e:');
  const customEmoji = (m) => (isCustomMood(m) ? (db.emojis || []).find((e) => e.id === m.slice(2)) : null);
  const moodKey = (m) => (MOODS.some((x) => x[0] === m) || customEmoji(m) ? m : 'happy');
  // renders a mood: built-in svg face, or an uploaded custom emoji image
  const moodNode = (m) => {
    const e = customEmoji(m);
    if (e && Photos.get(e.photoId)) return h('img', { class: 'ico emo-img', src: Photos.get(e.photoId), alt: e.name || '' });
    const box = h('span', { class: 'emo-av' }), mk = MOODS.some((x) => x[0] === m) ? m : 'happy';
    if (db.profile) box.append(avatarEl(db.profile, mk, { sticker: true, crop: '30 30 240 240' })); else Avatars.mount(box, 'sticker', mk); return box;
  };
  const KINDS = [['birthday', 'วันเกิด', 'cake'], ['anniversary', 'วันครบรอบ', 'heart'], ['special', 'วันสำคัญ', 'flag'], ['appointment', 'นัดหมาย', 'clock']];
  const KIND_ICON = { birthday: 'cake', anniversary: 'heart', special: 'flag', appointment: 'clock', memory: 'photo', plan: 'calendar' };
  const PLAN_TEMPLATES = [
    { name: 'ดินเนอร์', items: ['จองโต๊ะ', 'ตรวจเส้นทางและที่จอดรถ', 'เลือกร้านที่เธอไม่แพ้อาหาร', 'เตรียมของเล็กๆ น้อยๆ'] },
    { name: 'ดูภาพยนตร์', items: ['จองที่นั่ง', 'ตรวจรอบฉาย', 'เลือกร้านนั่งคุยหลังหนังจบ'] },
    { name: 'คาเฟ่', items: ['เลือกคาเฟ่', 'ตรวจเวลาเปิด-ปิด', 'เตรียมหัวข้อที่อยากคุย'] },
    { name: 'เที่ยวกลางแจ้ง', items: ['ตรวจสภาพอากาศ', 'เตรียมน้ำและของว่าง', 'ชาร์จแบตเตอรี่โทรศัพท์', 'วางแผนเส้นทางกลับ'] }
  ];
  const TITLES = { today: 'วันนี้', memories: 'ความทรงจำ', plan: 'วางแผน', gift: 'ถึงเธอ', her: 'เธอ' };
  const EYEBROWS = { memories: 'Memories', plan: 'Planner', gift: 'For her', her: 'Profile' };

  /* ---------- state ---------- */
  const empty = () => ({ profile: null, her: null, memories: [], quests: [], dates: [], plans: [], album: [], surprises: [], quiz: [], emojis: [], quizMsg: '', quizTitle: '', answers: [], puzzle: '', share: {}, xp: 0, settings: { notify: false, notified: {} } });
  const load = () => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (!d || typeof d !== 'object') return empty();
      const m = { ...empty(), ...d }; m.settings = { notify: false, notified: {}, ...(d.settings || {}) };
      ['memories', 'quests', 'dates', 'plans', 'album', 'surprises', 'quiz', 'answers', 'emojis'].forEach((k) => { if (!Array.isArray(m[k])) m[k] = []; });
      return m;
    } catch { return empty(); }
  };
  let db = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch { toast('พื้นที่จัดเก็บเต็ม กรุณาลบรูปที่ไม่ใช้ก่อน'); return false; } };
  const ui = { tab: 'today', q: '', stars: 0, seg: 'plans', qseg: 'open', mseg: 'memories', gseg: 'surprise' };
  let flash = null;

  /* ---------- helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const todayStr = () => ymd(new Date());
  const parseD = (s) => new Date(s + 'T00:00:00');
  const dayDiff = (a, b) => Math.round((b - a) / 864e5);
  const TH_M = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  const TH_MS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const TH_W = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
  /* every date in the system is shown in the Thai Buddhist calendar (พ.ศ.); stored internally as ISO yyyy-mm-dd */
  const fmtDate = (s, full) => { const [y, m, d] = String(s || '').split('-').map(Number); return y && m && d ? `${d} ${(full ? TH_M : TH_MS)[m - 1]} ${y + 543}` : ''; };
  const fmtToday = () => { const t = new Date(); return `วัน${TH_W[t.getDay()]}ที่ ${t.getDate()} ${TH_M[t.getMonth()]} ${t.getFullYear() + 543}`; };
  const money = (n) => (n ? '฿' + Number(n).toLocaleString('th-TH') : '');
  const inDays = (d) => (d === 0 ? 'วันนี้' : d === 1 ? 'พรุ่งนี้' : `อีก ${d} วัน`);

  const h = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    kids.flat(Infinity).forEach((c) => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c))); });
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'value') e.value = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? (k.startsWith('aria-') ? 'true' : '') : v);
    }
    return e;
  };
  /* Pretty dropdown replacing native <select>: rounded popover, check mark, keyboard support.
     options: [value, label, iconName?]; exposes .value and dispatches 'change'. */
  function dropdown(options, value, { placeholder = 'เลือก', label = '' } = {}) {
    const opts = options.map((o) => ({ v: String(o[0]), t: o[1], i: o[2] || '' })); let val = value == null ? '' : String(value);
    const txt = h('span', { class: 'dd-t' }), btn = h('button', { type: 'button', class: 'dd', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-label': label || null }, txt, ic('down'));
    const wrap = h('div', { class: 'dd-wrap' }, btn);
    const paint = () => { const o = opts.find((x) => x.v === val); txt.replaceChildren(...(o && o.i ? [ic(o.i)] : []), o ? o.t : placeholder); btn.classList.toggle('empty', !o); };
    let pop = null;
    function close() { if (!pop) return; pop.remove(); pop = null; btn.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', key, true); removeEventListener('resize', close); document.removeEventListener('scroll', outside, true); }
    const outside = (e) => { if (pop && !pop.contains(e.target) && !btn.contains(e.target)) close(); };
    function key(e) {
      if (!pop) return; const items = [...pop.querySelectorAll('.dd-i')], cur = items.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.stopPropagation(); close(); btn.focus(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); items[(cur + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(cur - 1 + items.length) % items.length].focus(); }
    }
    function choose(v) { val = v; paint(); close(); wrap.dispatchEvent(new Event('change')); btn.focus(); }
    function open() {
      if (pop) { close(); return; }
      pop = h('div', { class: 'dd-pop', role: 'listbox' }, opts.map((o) => { const sel = o.v === val; return h('button', { type: 'button', role: 'option', 'aria-selected': String(sel), class: 'dd-i' + (sel ? ' on' : ''), onclick: () => choose(o.v) }, o.i ? ic(o.i) : null, h('span', null, o.t), sel ? ic('check') : null); }));
      document.body.append(pop); btn.setAttribute('aria-expanded', 'true');
      const r = btn.getBoundingClientRect(), w = Math.max(r.width, 200), H = pop.offsetHeight, below = innerHeight - r.bottom - 10, above = r.top - 10;
      pop.style.width = w + 'px'; pop.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
      if (H <= below || below >= above) { pop.style.top = r.bottom + 6 + 'px'; pop.style.maxHeight = Math.max(140, below) + 'px'; } else { pop.style.bottom = innerHeight - r.top + 6 + 'px'; pop.style.maxHeight = Math.max(140, above) + 'px'; }
      const on = pop.querySelector('.dd-i.on'); if (on) { pop.scrollTop = on.offsetTop - pop.clientHeight / 2 + on.clientHeight / 2; (on).focus({ preventScroll: true }); } else pop.querySelector('.dd-i')?.focus({ preventScroll: true });
      document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', key, true); addEventListener('resize', close); document.addEventListener('scroll', outside, true);
    }
    btn.addEventListener('click', open);
    btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
    Object.defineProperty(wrap, 'value', { get: () => val, set: (v) => { val = v == null ? '' : String(v); paint(); } });
    paint(); return wrap;
  }

  /* Thai calendar picker (พ.ศ.): a button showing the chosen date; tap opens a real month grid.
     Exposes .value as ISO yyyy-mm-dd like <input type=date>. */
  const TH_WD = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  function openCalendar({ value, backYears, fwdYears, onPick }) {
    const now = new Date(), nowY = now.getFullYear(), minY = nowY - backYears, maxY = nowY + fwdYears, todayIso = todayStr();
    const [vy, vm] = value ? value.split('-').map(Number) : [0, 0];
    let y = Math.min(Math.max(vy || nowY, minY), maxY), m = vm ? vm - 1 : now.getMonth(), mode = 'days';
    const ov = h('div', { class: 'cal-ov' }), card = h('div', { class: 'cal', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'เลือกวันที่' }); ov.append(card);
    const close = () => { document.removeEventListener('keydown', key, true); ov.classList.add('out'); setTimeout(() => ov.remove(), 160); };
    const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    const pick = (iso) => { onPick(iso); close(); };
    function step(d) {
      if (mode === 'days') { m += d; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } if (y < minY) { y = minY; m = 0; } if (y > maxY) { y = maxY; m = 11; } } else y = Math.min(maxY, Math.max(minY, y + d));
      draw();
    }
    function draw() {
      card.replaceChildren();
      card.append(h('div', { class: 'cal-head' }, btnIcon('left', mode === 'days' ? 'เดือนก่อนหน้า' : 'ปีก่อนหน้า', () => step(-1), 'icon-btn small'),
        h('button', { type: 'button', class: 'cal-title', 'aria-label': 'เลือกเดือนและปี', onclick: () => { mode = mode === 'days' ? 'ym' : 'days'; draw(); } }, `${TH_M[m]} ${y + 543}`, ic(mode === 'days' ? 'down' : 'up')),
        btnIcon('right', mode === 'days' ? 'เดือนถัดไป' : 'ปีถัดไป', () => step(1), 'icon-btn small')));
      if (mode === 'days') {
        const first = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate(), grid = h('div', { class: 'cal-grid', role: 'grid' });
        TH_WD.forEach((w, i) => grid.append(h('span', { class: 'cal-wd' + (i === 0 ? ' sun' : '') }, w)));
        for (let i = 0; i < first; i++) grid.append(h('span'));
        for (let d = 1; d <= dim; d++) {
          const iso = `${y}-${pad(m + 1)}-${pad(d)}`, dow = (first + d - 1) % 7;
          grid.append(h('button', { type: 'button', class: 'cal-d' + (iso === value ? ' sel' : '') + (iso === todayIso ? ' today' : '') + (dow === 0 ? ' sun' : ''), 'aria-label': `${d} ${TH_M[m]} ${y + 543}`, 'aria-pressed': String(iso === value), onclick: () => pick(iso) }, d));
        }
        card.append(grid);
      } else {
        const years = h('div', { class: 'cal-years' }), months = h('div', { class: 'cal-months' });
        for (let yy = maxY; yy >= minY; yy--) years.append(h('button', { type: 'button', class: 'cal-y' + (yy === y ? ' on' : ''), onclick: () => { y = yy; draw(); } }, yy + 543));
        TH_MS.forEach((t, i) => months.append(h('button', { type: 'button', class: 'cal-m' + (i === m ? ' on' : ''), onclick: () => { m = i; mode = 'days'; draw(); } }, t)));
        card.append(h('p', { class: 'cal-lab' }, 'ปี พ.ศ.'), years, h('p', { class: 'cal-lab' }, 'เดือน'), months);
        requestAnimationFrame(() => { const on = years.querySelector('.on'); if (on) years.scrollTop = on.offsetTop - years.clientHeight / 2 + on.clientHeight / 2; });
      }
      card.append(h('div', { class: 'cal-foot' },
        h('button', { type: 'button', class: 'link-btn', onclick: () => { const t = new Date(); if (t.getFullYear() >= minY && t.getFullYear() <= maxY) pick(todayIso); else { y = nowY; m = t.getMonth(); mode = 'days'; draw(); } } }, 'วันนี้'),
        h('button', { type: 'button', class: 'link-btn', onclick: () => pick('') }, 'ล้างวันที่'),
        h('button', { type: 'button', class: 'btn small', onclick: close }, 'ปิด')));
    }
    ov.addEventListener('pointerdown', (e) => { if (e.target === ov) close(); });
    document.addEventListener('keydown', key, true); draw(); document.body.append(ov);
    requestAnimationFrame(() => { const t = card.querySelector('.cal-d.sel') || card.querySelector('.cal-d.today') || card.querySelector('.cal-title'); if (t) t.focus({ preventScroll: true }); });
  }
  function dateField(value, { back = 80, fwd = 10 } = {}) {
    let val = value || '';
    const label = h('span', { class: 'db-t' }), btn = h('button', { type: 'button', class: 'datebtn', 'aria-haspopup': 'dialog', onclick: () => openCalendar({ value: val, backYears: back, fwdYears: fwd, onPick: (v) => { val = v; paint(); } }) }, ic('calendar'), label, ic('down'));
    const paint = () => { label.textContent = val ? fmtDate(val, true) : 'เลือกวันที่'; btn.classList.toggle('empty', !val); };
    const wrap = h('div', { class: 'datefield2' }, btn);
    Object.defineProperty(wrap, 'value', { get: () => val, set: (v) => { val = v || ''; paint(); } });
    paint(); return wrap;
  }
  function timeField(value) {
    const [h0, m0] = String(value || '').split(':'), mins = Array.from({ length: 12 }, (_, i) => pad(i * 5)); if (m0 && !mins.includes(m0)) { mins.push(m0); mins.sort(); }
    const hh = dropdown([['', '--'], ...Array.from({ length: 24 }, (_, i) => [pad(i), pad(i)])], h0 || '', { label: 'ชั่วโมง' });
    const mi = dropdown([['', '--'], ...mins.map((x) => [x, x])], m0 || '', { label: 'นาที' });
    const wrap = h('div', { class: 'datefield time' }, hh, h('span', null, ':'), mi, h('span', null, 'น.'));
    Object.defineProperty(wrap, 'value', {
      get: () => (hh.value ? `${hh.value}:${mi.value || '00'}` : ''),
      set: (v) => { const [x, y] = String(v || '').split(':'); hh.value = x || ''; mi.value = y || ''; }
    });
    return wrap;
  }
  const btnIcon = (name, label, fn, cls = 'icon-btn small') => h('button', { type: 'button', class: cls, 'aria-label': label, title: label, onclick: fn }, ic(name));

  let toastTimer;
  function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2400); }

  const herName = () => (db.her && (db.her.nick || db.her.name)) || 'เธอ';
  const level = () => ({ lvl: Math.floor(db.xp / 100) + 1, pct: db.xp % 100 });
  const stageIdx = () => (db.her ? Math.min(Math.max(+db.her.stage || 0, 0), STAGES.length - 1) : 0);

  /* ---------- events & reminders ---------- */
  function nextOcc(dateStr, repeat) {
    const t = parseD(todayStr()), d = parseD(dateStr);
    if (repeat === 'yearly') {
      const n = new Date(t.getFullYear(), d.getMonth(), d.getDate()); if (n < t) n.setFullYear(n.getFullYear() + 1);
      return { date: n, days: dayDiff(t, n), years: n.getFullYear() - d.getFullYear() };
    }
    return { date: d, days: dayDiff(t, d), years: 0 };
  }

  function events() {
    const out = [], t = parseD(todayStr());
    if (db.her && db.her.birthday) { const o = nextOcc(db.her.birthday, 'yearly'); out.push({ key: 'bday', kind: 'birthday', title: `วันเกิด${herName()}`, days: o.days, date: o.date, remind: 7, src: 'auto' }); }
    if (db.her && db.her.met) {
      const m = parseD(db.her.met); let n = (t.getFullYear() - m.getFullYear()) * 12 + t.getMonth() - m.getMonth();
      let c = new Date(m.getFullYear(), m.getMonth() + n, m.getDate()); if (c < t) { n++; c = new Date(m.getFullYear(), m.getMonth() + n, m.getDate()); }
      if (n >= 1) out.push({ key: 'month' + n, kind: 'anniversary', title: n % 12 === 0 ? `ครบ ${n / 12} ปีที่รู้จักกัน` : `ครบ ${n} เดือนที่รู้จักกัน`, days: dayDiff(t, c), date: c, remind: 3, src: 'auto' });
    }
    db.memories.forEach((m) => { if (!m.date) return; const o = nextOcc(m.date, 'yearly'); if (o.years >= 1) out.push({ key: 'mem' + m.id, kind: 'memory', title: `ครบ ${o.years} ปี: ${m.title}`, days: o.days, date: o.date, remind: 3, src: 'auto' }); });
    db.dates.forEach((d) => { const o = nextOcc(d.date, d.repeat); out.push({ key: 'd' + d.id, kind: d.kind || 'special', title: d.title, days: o.days, date: o.date, remind: +d.remind || 0, src: 'date', ref: d }); });
    db.plans.filter((p) => p.status !== 'done' && p.date).forEach((p) => out.push({ key: 'p' + p.id, kind: 'plan', title: `แผนเดต: ${p.title}`, days: dayDiff(t, parseD(p.date)), date: parseD(p.date), remind: 2, src: 'plan', ref: p }));
    return out.sort((a, b) => a.days - b.days);
  }
  const dueEvents = () => events().filter((e) => e.remind > 0 && e.days >= 0 && e.days <= e.remind);

  /* local notifications (work while the page/app is open) */
  function checkNotify() {
    if (!db.settings.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
    const today = todayStr(); let changed = false;
    dueEvents().forEach((e) => {
      const k = `${e.key}|${today}`; if (db.settings.notified[k]) return;
      try { new Notification('Heartlog · ' + e.title, { body: inDays(e.days) + (e.date ? ' · ' + fmtDate(ymd(e.date)) : ''), tag: k }); } catch { /* ignore */ }
      db.settings.notified[k] = 1; changed = true;
    });
    const keys = Object.keys(db.settings.notified); if (keys.length > 80) keys.slice(0, keys.length - 80).forEach((k) => delete db.settings.notified[k]);
    if (changed) save();
  }
  async function enableNotify() {
    if (!('Notification' in window)) { toast('เบราว์เซอร์นี้ไม่รองรับการแจ้งเตือน'); return false; }
    const p = await Notification.requestPermission(); db.settings.notify = p === 'granted'; save();
    if (p === 'granted') { checkNotify(); toast('เปิดการแจ้งเตือนแล้ว'); } else toast('ไม่ได้รับอนุญาตให้แจ้งเตือน');
    return db.settings.notify;
  }

  /* calendar export (.ics) — most reliable phone reminders */
  const icsEsc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const icsDate = (s) => s.replace(/-/g, '');
  function icsEvent({ id, title, date, time, repeat, remind, note, place, lat, lng }) {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const L = ['BEGIN:VEVENT', `UID:${id}@heartlog`, `DTSTAMP:${stamp}`];
    if (time) {
      const [hh, mm] = time.split(':'); const end = new Date(parseD(date).getTime() + (+hh + 2) * 36e5 + (+mm) * 6e4);
      L.push(`DTSTART:${icsDate(date)}T${hh}${mm}00`, `DTEND:${ymd(end).replace(/-/g, '')}T${pad(end.getHours())}${pad(end.getMinutes())}00`);
    } else { const nx = new Date(parseD(date).getTime() + 864e5); L.push(`DTSTART;VALUE=DATE:${icsDate(date)}`, `DTEND;VALUE=DATE:${ymd(nx).replace(/-/g, '')}`); }
    L.push(`SUMMARY:${icsEsc(title)}`);
    if (note) L.push(`DESCRIPTION:${icsEsc(note)}`); if (place) L.push(`LOCATION:${icsEsc(place)}`); if (lat != null && lng != null) L.push(`GEO:${lat};${lng}`);
    if (repeat === 'yearly') L.push('RRULE:FREQ=YEARLY');
    if (remind > 0) L.push('BEGIN:VALARM', `TRIGGER:-P${remind}D`, 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(title)}`, 'END:VALARM');
    L.push('END:VEVENT'); return L;
  }
  function downloadIcs(items, name) {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Heartlog//TH', 'CALSCALE:GREGORIAN', ...items.flatMap(icsEvent), 'END:VCALENDAR'];
    const a = h('a', { href: URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' })), download: name });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  const allIcsItems = () => {
    const it = [];
    if (db.her && db.her.birthday) it.push({ id: 'bday', title: `วันเกิด${herName()}`, date: db.her.birthday, repeat: 'yearly', remind: 7 });
    db.dates.forEach((d) => it.push({ id: 'd' + d.id, title: d.title, date: d.date, repeat: d.repeat, remind: +d.remind || 0, note: d.note }));
    db.plans.filter((p) => p.status !== 'done' && p.date).forEach((p) => it.push({ id: 'p' + p.id, title: 'เดต: ' + p.title, date: p.date, time: p.time, remind: 1, note: p.note, place: p.place, lat: p.lat, lng: p.lng }));
    return it;
  };

  /* ---------- modal & widgets ---------- */
  function openModal(title, ...content) {
    const m = $('modal'); m.replaceChildren();
    const sheet = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, h('h2', null, h('span', null, title), btnIcon('x', 'ปิด', closeModal, 'icon-btn small')), content);
    m.append(sheet); m.hidden = false;
    m.onpointerdown = (e) => { if (e.target === m) closeModal(); };
    const first = sheet.querySelector('input:not([type=checkbox]),textarea,select'); if (first && matchMedia('(pointer:fine)').matches) first.focus();
  }
  function closeModal() { $('modal').hidden = true; $('modal').replaceChildren(); }
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('modal').hidden) closeModal(); });

  const field = (label, ...ctl) => h('div', { class: 'field' }, h('label', null, label), ctl);

  function rating(value, icon, cls = '') {
    const st = { value }, box = h('div', { class: 'rate ' + cls, role: 'radiogroup' });
    const paint = () => [...box.children].forEach((b, i) => { b.classList.toggle('on', i < st.value); b.setAttribute('aria-checked', String(i + 1 === st.value)); });
    for (let i = 1; i <= 5; i++) box.append(h('button', { type: 'button', role: 'radio', 'aria-label': `${i} จาก 5`, onclick: () => { st.value = st.value === i ? i - 1 : i; paint(); } }, ic(icon)));
    paint(); st.el = box; return st;
  }

  /* ข้อมูลอื่นๆ: pick a topic from a list, then tick ready-made choices (or type your own) */
  const ZODIAC = ['เมษ', 'พฤษภ', 'เมถุน', 'กรกฎ', 'สิงห์', 'กันย์', 'ตุลย์', 'พิจิก', 'ธนู', 'มังกร', 'กุมภ์', 'มีน'];
  const MBTI = ['INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP'];
  const FACT_CATALOG = [
    ['อาหารที่ชอบ', ['ข้าว', 'ก๋วยเตี๋ยว', 'อาหารญี่ปุ่น', 'อาหารเกาหลี', 'ปิ้งย่าง / เนื้อกะทะ', 'ของหวาน', 'สลัด / สุขภาพ', 'ฟาสต์ฟู้ด']],
    ['เครื่องดื่มที่ชอบ', ['ชาไทย', 'ชานมไข่มุก', 'กาแฟ', 'โกโก้', 'ชาเขียว', 'น้ำผลไม้', 'น้ำเปล่า']],
    ['ระดับความหวาน', ['0%', '25%', '50%', '75%', '100%']],
    ['สีโปรด', ['ชมพู', 'แดง', 'ส้ม', 'เหลือง', 'เขียว', 'ฟ้า', 'น้ำเงิน', 'ม่วง', 'ขาว', 'ดำ']],
    ['ของที่แพ้', ['อาหารทะเล', 'ถั่ว', 'นม', 'ไข่', 'แมว', 'ฝุ่น', 'ไม่มี']],
    ['สัตว์ที่ชอบ', ['แมว', 'หมา', 'กระต่าย', 'แฮมสเตอร์', 'นก', 'ปลา', 'ไม่ชอบสัตว์เลี้ยง']],
    ['งานอดิเรก', ['ดูหนัง', 'ฟังเพลง', 'อ่านหนังสือ', 'เล่นเกม', 'วาดรูป', 'ถ่ายรูป', 'ออกกำลังกาย', 'ทำอาหาร', 'เที่ยว']],
    ['แนวหนัง', ['โรแมนติก', 'คอมเมดี้', 'สยองขวัญ', 'แอ็กชัน', 'ดราม่า', 'อนิเมะ']],
    ['แนวเพลง', ['ป็อป', 'อินดี้', 'ร็อก', 'ลูกทุ่ง', 'เคป็อป', 'แจ๊ส', 'ฮิปฮอป']],
    ['ของขวัญที่ชอบ', ['ตุ๊กตา', 'ดอกไม้', 'ขนม', 'เครื่องประดับ', 'หนังสือ', 'ของใช้น่ารัก', 'ตั๋วคอนเสิร์ต']],
    ['ภาษารัก', ['คำพูดดีๆ', 'เวลาคุณภาพ', 'ของขวัญ', 'การกระทำ', 'การสัมผัส']],
    ['ช่วงเวลาที่ว่าง', ['เช้า', 'กลางวัน', 'เย็น', 'ดึก', 'เสาร์-อาทิตย์']],
    ['กรุ๊ปเลือด', ['A', 'B', 'AB', 'O']],
    ['ราศี', ZODIAC],
    ['MBTI', MBTI],
    ['ไซส์เสื้อ', ['XS', 'S', 'M', 'L', 'XL', 'XXL']],
    ['สิ่งที่กลัว', ['แมลง', 'ความสูง', 'ผี', 'ที่แคบ', 'เข็มฉีดยา']]
  ];
  const CUSTOM_TOPIC = '__custom';
  function kvEditor(items) {
    const box = h('div', { class: 'kv-list' }), rows = [];
    const add = (k = '', v = '') => {
      const cat = FACT_CATALOG.find((c) => c[0] === k), isCustom = !cat;
      const topic = dropdown([...FACT_CATALOG.map((c) => [c[0], c[0]]), [CUSTOM_TOPIC, 'พิมพ์หัวข้อเอง…', 'edit']], k ? (cat ? k : CUSTOM_TOPIC) : '', { placeholder: 'เลือกหัวข้อ', label: 'หัวข้อ' });
      const title = h('input', { value: isCustom ? k : '', maxlength: 40, placeholder: 'ชื่อหัวข้อ เช่น สถานที่ที่อยากไป', 'aria-label': 'ชื่อหัวข้อ' });
      const chosen = new Set(), picks = h('div', { class: 'chips fact-chips' }), note = h('input', { maxlength: 160, placeholder: 'พิมพ์เพิ่มหรือกรอกเอง', 'aria-label': 'รายละเอียด' });
      const parts = String(v || '').split(/\s*,\s*/).filter(Boolean); const rest = [];
      parts.forEach((p) => { if (cat && cat[1].includes(p)) chosen.add(p); else rest.push(p); }); note.value = rest.join(', ');
      const r = { topic, title, chosen, note, cat: () => FACT_CATALOG.find((c) => c[0] === topic.value) };
      const drawPicks = () => {
        picks.replaceChildren(); const c = r.cat(); title.hidden = topic.value !== CUSTOM_TOPIC; picks.hidden = !c;
        if (c) c[1].forEach((o) => picks.append(h('button', { type: 'button', class: 'chip-btn' + (chosen.has(o) ? ' on' : ''), 'aria-pressed': String(chosen.has(o)), onclick: (e) => { chosen.has(o) ? chosen.delete(o) : chosen.add(o); e.currentTarget.classList.toggle('on'); e.currentTarget.setAttribute('aria-pressed', String(chosen.has(o))); } }, chosen.has(o) ? ic('check') : null, o)));
      };
      topic.addEventListener('change', () => { chosen.clear(); drawPicks(); });
      r.el = h('div', { class: 'kv2' }, h('div', { class: 'kv2-top' }, topic, btnIcon('x', 'ลบหัวข้อนี้', () => { rows.splice(rows.indexOf(r), 1); r.el.remove(); }, 'sq')), title, picks, note);
      drawPicks(); rows.push(r); box.append(r.el);
    };
    (items || []).forEach((x) => add(x.k, x.v));
    return { el: h('div', null, box, h('button', { type: 'button', class: 'chip-btn add-topic', onclick: () => { add(); box.lastElementChild.querySelector('.dd').focus(); } }, ic('plus'), 'เพิ่มข้อมูล')), add,
      get: () => rows.map((r) => { const k = r.topic.value === CUSTOM_TOPIC ? r.title.value.trim() : r.topic.value, v = [...r.chosen, ...r.note.value.split(/\s*,\s*/).filter(Boolean)].join(', '); return { k, v }; }).filter((x) => x.k && x.v) };
  }

  function checklistEditor(items) {
    const box = h('div'), rows = [];
    const add = (t = '', done = false) => {
      const r = { cb: h('input', { type: 'checkbox', checked: done, 'aria-label': 'ทำแล้ว' }), t: h('input', { placeholder: 'รายการที่ต้องเตรียม', value: t, maxlength: 100 }) };
      r.el = h('div', { class: 'ck' }, r.cb, r.t, btnIcon('x', 'ลบรายการ', () => { rows.splice(rows.indexOf(r), 1); r.el.remove(); }, 'sq'));
      rows.push(r); box.append(r.el);
    };
    (items || []).forEach((x) => add(x.t, x.done));
    return { el: h('div', null, box, h('button', { type: 'button', class: 'chip-btn', onclick: () => add() }, ic('plus'), 'เพิ่มรายการ')), add, clear: () => { rows.length = 0; box.replaceChildren(); },
      get: () => rows.map((r) => ({ t: r.t.value.trim(), done: r.cb.checked })).filter((x) => x.t) };
  }

  const downscale = (file, max = 900) => new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.82)); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });

  /* ---------- forms ---------- */
  function herForm() {
    const p = db.her || {};
    const name = h('input', { value: p.name || '', required: true, maxlength: 60, placeholder: 'ชื่อ-นามสกุล หรือชื่อที่เรียก' });
    const nick = h('input', { value: p.nick || '', maxlength: 30, placeholder: 'ชื่อเล่น' });
    const bday = dateField(p.birthday, { back: 100, fwd: 0 }), met = dateField(p.met, { back: 40, fwd: 1 });
    const likes = h('textarea', { placeholder: 'อาหาร งานอดิเรก ของสะสม', maxlength: 500 }, p.likes || '');
    const dislikes = h('textarea', { placeholder: 'ของแพ้ สิ่งที่ไม่ชอบ', maxlength: 500 }, p.dislikes || '');
    const notes = h('textarea', { placeholder: 'สิ่งที่อยากจดจำเกี่ยวกับเธอ', maxlength: 800 }, p.notes || '');
    const kv = kvEditor(p.extra);
    openModal(db.her ? 'แก้ไขข้อมูล' : 'ข้อมูลของเธอ', h('form', { onsubmit: (e) => {
      e.preventDefault(); if (!name.value.trim()) return;
      db.her = { ...(db.her || { stage: 0, closeness: 1 }), name: name.value.trim(), nick: nick.value.trim(), birthday: bday.value, met: met.value, likes: likes.value.trim(), dislikes: dislikes.value.trim(), notes: notes.value.trim(), extra: kv.get() };
      if (save()) { closeModal(); render(); toast('บันทึกแล้ว'); }
    } }, field('ชื่อ *', name), field('ชื่อเล่น', nick), field('วันเกิด', bday), field('วันที่เริ่มรู้จักกัน', met),
      field('สิ่งที่เธอชอบ', likes), field('สิ่งที่เธอไม่ชอบ', dislikes), field('บันทึกเพิ่มเติม', notes), field('ข้อมูลอื่นๆ', kv.el),
      h('div', { class: 'actions' }, h('button', { class: 'btn primary', type: 'submit' }, 'บันทึก'))));
  }

  function factForm() {
    if (!db.her) return herForm();
    const kv = kvEditor([]); kv.add();
    openModal('เพิ่มข้อมูลเกี่ยวกับเธอ', h('form', { onsubmit: (e) => {
      e.preventDefault(); const items = kv.get(); if (!items.length) return toast('เลือกหัวข้อและรายละเอียดอย่างน้อยหนึ่งอย่าง');
      db.her.extra = [...(db.her.extra || []), ...items]; if (save()) { closeModal(); render(); toast('บันทึกแล้ว'); }
    } }, kv.el, h('div', { class: 'actions' }, h('button', { class: 'btn primary', type: 'submit' }, 'บันทึก'))));
  }

  function photoPicker(ids) {
    const box = h('div', { class: 'ph-grid' });
    const draw = () => {
      box.replaceChildren();
      ids.forEach((id, i) => box.append(h('div', { class: 'ph-item' }, h('img', { src: Photos.get(id), alt: `รูปที่ ${i + 1}` }),
        btnIcon('x', 'ลบรูปนี้', () => { ids.splice(i, 1); draw(); }, 'icon-btn small ph-x'))));
      const input = h('input', { type: 'file', accept: 'image/*', multiple: true, onchange: async () => {
        const files = [...input.files]; if (!files.length) return;
        for (const f of files) { try { ids.push(await Photos.add(await Photos.fromFile(f))); } catch { toast('ไม่สามารถเปิดรูปบางรูปได้'); } }
        draw();
      } });
      box.append(h('label', { class: 'ph-add' }, ic('plus'), h('span', null, 'เพิ่มรูป'), input));
    };
    draw(); return box;
  }

  // square PNG, keeps transparency (Photos.fromFile makes JPEG)
  function emojiFromFile(file, size = 128) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'), s = Math.min(size / img.width, size / img.height);
        c.width = c.height = size;
        const w = img.width * s, hh = img.height * s;
        c.getContext('2d').drawImage(img, (size - w) / 2, (size - hh) / 2, w, hh); URL.revokeObjectURL(url); res(c.toDataURL('image/png'));
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
      img.src = url;
    });
  }

  function memoryForm(m, pre) {
    const isNew = !m; m = m || { id: uid(), date: todayStr(), stars: 3, mood: 'happy', tags: [], photos: [], ...(pre || {}) };
    const ids = [...(m.photos || [])], orig = [...ids]; let mood = moodKey(m.mood);
    const title = h('input', { value: m.title || '', required: true, maxlength: 80, placeholder: 'ชื่อความทรงจำ' });
    const date = dateField(m.date, { back: 60, fwd: 1 });
    const note = h('textarea', { placeholder: 'เล่าสั้นๆ ว่าเกิดอะไรขึ้นและรู้สึกอย่างไร', maxlength: 800 }, m.note || '');
    const tags = h('input', { value: (m.tags || []).join(', '), placeholder: 'คั่นด้วยจุลภาค เช่น เดต, กาแฟ' });
    const stars = rating(m.stars, 'star');
    const moodBox = h('div', { class: 'rate mood', role: 'radiogroup' });
    const drawMoods = () => {
      moodBox.replaceChildren();
      const pick = (k, label, node, extra) => h('span', { class: 'mood-cell' }, h('button', { type: 'button', role: 'radio', title: label, 'aria-label': label, class: k === mood ? 'on' : '', onclick: () => { mood = k; drawMoods(); } }, node),
        extra || null);
      MOODS.forEach(([k, label]) => moodBox.append(pick(k, label, moodNode(k))));
      (db.emojis || []).forEach((e) => moodBox.append(pick('e:' + e.id, e.name || 'อิโมจิของฉัน', moodNode('e:' + e.id),
        h('button', { type: 'button', class: 'emo-x', 'aria-label': 'ลบอิโมจินี้', onclick: async () => {
          if (!confirm('ลบอิโมจินี้? ความทรงจำที่ใช้อยู่จะกลับเป็นหน้าสุขใจ')) return;
          const prev = db.emojis; db.emojis = prev.filter((x) => x.id !== e.id);
          db.memories.forEach((x) => { if (x.mood === 'e:' + e.id) x.mood = 'happy'; });
          if (mood === 'e:' + e.id) mood = 'happy';
          if (save()) { Photos.remove(e.photoId); } else db.emojis = prev;
          drawMoods();
        } }, '×'))));
      const input = h('input', { type: 'file', accept: 'image/*', onchange: async () => {
        const f = input.files[0]; if (!f) return;
        try {
          const id = await Photos.add(await emojiFromFile(f)), name = (prompt('ตั้งชื่ออิโมจินี้ (ไม่ใส่ก็ได้)') || '').trim().slice(0, 20);
          const ne = { id: uid(), photoId: id, name };
          db.emojis = [...(db.emojis || []), ne]; if (!save()) { db.emojis.pop(); Photos.remove(id); return; }
          mood = 'e:' + ne.id; drawMoods();
        } catch { toast('ไม่สามารถเปิดรูปนี้ได้'); }
      } });
      moodBox.append(h('label', { class: 'mood-add', title: 'อัปโหลดอิโมจิของคุณเอง' }, ic('plus'), input));
    };
    drawMoods();
    const picker = photoPicker(ids);
    const actions = h('div', { class: 'actions' });
    if (!isNew) actions.append(h('button', { type: 'button', class: 'btn danger', onclick: () => { if (confirm('ลบความทรงจำนี้พร้อมรูปภาพ?')) { (m.photos || []).forEach((id) => Photos.remove(id)); db.memories = db.memories.filter((x) => x.id !== m.id); save(); closeModal(); render(); } } }, 'ลบ'));
    actions.append(h('button', { class: 'btn primary', type: 'submit' }, 'บันทึก'));
    openModal(isNew ? 'บันทึกความทรงจำ' : 'ความทรงจำ', h('form', { onsubmit: (e) => {
      e.preventDefault(); if (!title.value.trim()) return;
      const next = { ...m, title: title.value.trim(), date: date.value, note: note.value.trim(), stars: stars.value || 1, mood, photos: ids, tags: tags.value.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 8) };
      delete next.photo;
      const prevList = db.memories; db.memories = isNew ? [next, ...prevList] : prevList.map((x) => (x.id === m.id ? next : x));
      if (!save()) { db.memories = prevList; return; }
      orig.filter((id) => !ids.includes(id)).forEach((id) => Photos.remove(id));
      closeModal(); render(); toast('บันทึกความทรงจำแล้ว');
    } }, field('ชื่อ *', title), field('วันที่', date), field('ความรู้สึก', moodBox), field('ความสำคัญ', stars.el), field('เรื่องราว', note), field('แท็ก', tags), field('รูปภาพ (เลือกได้หลายรูป)', picker), actions));
  }

  function dateForm(d) {
    if (!db.her) return herForm();
    const isNew = !d; d = d || { id: uid(), kind: 'special', repeat: 'yearly', remind: 7, date: todayStr() };
    const title = h('input', { value: d.title || '', required: true, maxlength: 80, placeholder: 'เช่น วันครบรอบวันแรกที่เจอกัน' });
    const date = dateField(d.date, { back: 60, fwd: 15 });
    const kind = dropdown(KINDS.map(([k, t, i]) => [k, t, i]), d.kind);
    const repeat = dropdown([['yearly', 'ทุกปี'], ['once', 'ครั้งเดียว']], d.repeat);
    const remind = dropdown([['0', 'ไม่เตือน', 'clock'], ['1', '1 วันก่อน', 'bell'], ['3', '3 วันก่อน', 'bell'], ['7', '7 วันก่อน', 'bell'], ['14', '14 วันก่อน', 'bell'], ['30', '30 วันก่อน', 'bell']], String(d.remind));
    const note = h('textarea', { placeholder: 'บันทึกช่วยจำ เช่น ของขวัญที่คิดไว้', maxlength: 400 }, d.note || '');
    const actions = h('div', { class: 'actions' });
    if (!isNew) actions.append(h('button', { type: 'button', class: 'btn danger', onclick: () => { if (confirm('ลบวันสำคัญนี้?')) { db.dates = db.dates.filter((x) => x.id !== d.id); save(); closeModal(); render(); } } }, 'ลบ'));
    actions.append(h('button', { class: 'btn primary', type: 'submit' }, 'บันทึก'));
    openModal(isNew ? 'เพิ่มวันสำคัญ' : 'วันสำคัญ', h('form', { onsubmit: (e) => {
      e.preventDefault(); if (!title.value.trim()) return; if (!date.value) return toast('กรุณาเลือกวัน เดือน และปี ให้ครบ');
      const next = { ...d, title: title.value.trim(), date: date.value, kind: kind.value, repeat: repeat.value, remind: +remind.value, note: note.value.trim() };
      db.dates = isNew ? [next, ...db.dates] : db.dates.map((x) => (x.id === d.id ? next : x)); save(); closeModal(); ui.tab = 'plan'; ui.seg = 'dates'; render(); toast('บันทึกวันสำคัญแล้ว');
    } }, field('ชื่อ *', title), h('div', { class: 'two' }, field('ประเภท', kind), field('การเกิดซ้ำ', repeat)), field('วันที่ *', date), field('เตือนล่วงหน้า', remind), field('บันทึก', note), actions));
  }

  /* ---------- place picker: drop a pin on a map (Leaflet + OpenStreetMap) and fetch its name ----------
     Nothing is requested until you open the picker; coordinates go to OpenStreetMap's Nominatim only when you pin or search. */
  let leafletP = null;
  const loadLeaflet = () => (window.L ? Promise.resolve(window.L) : (leafletP ||= new Promise((ok, no) => {
    document.head.append(h('link', { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css' }));
    const sc = h('script', { src: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js' });
    sc.onload = () => ok(window.L); sc.onerror = () => { leafletP = null; no(new Error('โหลดแผนที่ไม่สำเร็จ ตรวจสอบอินเทอร์เน็ต')); }; document.head.append(sc);
  })));
  const NOM = 'https://nominatim.openstreetmap.org';
  const shortName = (j) => { const a = j.address || {}; return j.name || a.amenity || a.shop || a.tourism || a.building || a.road || String(j.display_name || '').split(',')[0].trim(); };
  const mapsLink = (lat, lng) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  function mapPicker(init, onPick) {
    const ov = h('div', { class: 'mp', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'ปักหมุดสถานที่' });
    const status = h('p', { class: 'muted mp-status', 'aria-live': 'polite' }, 'แตะบนแผนที่หรือลากหมุด แล้วระบบจะหาชื่อสถานที่ให้');
    const q = h('input', { type: 'search', placeholder: 'ค้นหาชื่อสถานที่', 'aria-label': 'ค้นหาสถานที่', maxlength: 100 });
    const results = h('div', { class: 'mp-res' }), mapEl = h('div', { class: 'mp-map' });
    const name = h('input', { placeholder: 'ชื่อสถานที่ (แก้ได้)', maxlength: 100, value: init.name || '', 'aria-label': 'ชื่อสถานที่' });
    let pos = init.lat != null ? { lat: init.lat, lng: init.lng } : null, map = null, marker = null, ctl = null;
    const close = () => { document.removeEventListener('keydown', esc); if (ctl) ctl.abort(); if (map) map.remove(); ov.remove(); };
    const esc = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', esc);
    const lookup = async () => {
      if (ctl) ctl.abort(); ctl = new AbortController(); status.textContent = 'กำลังหาชื่อสถานที่…';
      try {
        const r = await fetch(`${NOM}/reverse?format=jsonv2&zoom=18&accept-language=th&lat=${pos.lat}&lon=${pos.lng}`, { signal: ctl.signal });
        if (!r.ok) throw new Error(r.status); const j = await r.json(); if (j.error) throw new Error(j.error);
        name.value = shortName(j).slice(0, 100); status.textContent = j.display_name ? String(j.display_name).slice(0, 140) : 'ได้ชื่อแล้ว แก้ได้';
      } catch (e) { if (e.name !== 'AbortError') status.textContent = 'หาชื่อไม่ได้ พิมพ์ชื่อเองได้'; }
    };
    const setPos = (lat, lng, o = {}) => {
      pos = { lat: +lat.toFixed(6), lng: +lng.toFixed(6) };
      if (!marker) { marker = window.L.marker([lat, lng], { draggable: true, icon: window.L.divIcon({ className: 'mp-pin', html: '<svg viewBox="0 0 34 42" width="34" height="42"><path d="M17 40C17 40 3 26 3 16a14 14 0 0 1 28 0c0 10-14 24-14 24z" fill="#c4476a" stroke="#fff" stroke-width="2.5"/><circle cx="17" cy="16" r="5.5" fill="#fff"/></svg>', iconSize: [34, 42], iconAnchor: [17, 40] }) }).addTo(map); marker.on('dragend', () => { const c = marker.getLatLng(); setPos(c.lat, c.lng); }); }
      else marker.setLatLng([lat, lng]);
      if (o.pan) map.setView([lat, lng], Math.max(map.getZoom(), 16));
      if (o.label != null) { name.value = o.label; status.textContent = o.sub || ''; } else lookup();
      use.disabled = false;
    };
    const search = async () => {
      const t = q.value.trim(); if (!t) return; status.textContent = 'กำลังค้นหา…'; results.replaceChildren();
      try {
        const r = await fetch(`${NOM}/search?format=jsonv2&limit=5&accept-language=th&q=${encodeURIComponent(t)}`); if (!r.ok) throw new Error(r.status); const list = await r.json();
        status.textContent = list.length ? 'เลือกผลลัพธ์ที่ต้องการ' : 'ไม่พบสถานที่นี้';
        results.replaceChildren(...list.map((j) => h('button', { type: 'button', class: 'mp-item', onclick: () => { results.replaceChildren(); setPos(+j.lat, +j.lon, { pan: true, label: shortName(j).slice(0, 100), sub: String(j.display_name || '').slice(0, 140) }); } }, h('b', null, shortName(j)), h('small', null, String(j.display_name || '')))));
      } catch { status.textContent = 'ค้นหาไม่สำเร็จ ตรวจสอบอินเทอร์เน็ต'; }
    };
    const here = () => {
      if (!navigator.geolocation) { status.textContent = 'อุปกรณ์นี้ไม่รองรับการหาตำแหน่ง'; return; } status.textContent = 'กำลังหาตำแหน่งปัจจุบัน…';
      navigator.geolocation.getCurrentPosition((g) => setPos(g.coords.latitude, g.coords.longitude, { pan: true }), (e) => { status.textContent = e.code === 1 ? 'ยังไม่ได้อนุญาตให้ใช้ตำแหน่ง เปิดสิทธิ์ในเบราว์เซอร์ หรือแตะแผนที่เอง' : 'หาตำแหน่งไม่ได้ ลองแตะบนแผนที่แทน'; }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
    };
    const use = h('button', { type: 'button', class: 'btn primary', disabled: !pos, onclick: () => { if (!pos) return; onPick({ place: name.value.trim() || `${pos.lat.toFixed(5)}, ${pos.lng.toFixed(5)}`, lat: pos.lat, lng: pos.lng }); close(); } }, ic('check'), 'ใช้ที่นี่');
    ov.append(h('div', { class: 'mp-bar' }, h('b', null, 'ปักหมุดสถานที่'), btnIcon('x', 'ปิด', close, 'icon-btn small')),
      h('form', { class: 'mp-search', onsubmit: (e) => { e.preventDefault(); search(); } }, q, h('button', { class: 'btn', type: 'submit' }, 'ค้นหา')), results, mapEl, status,
      h('div', { class: 'mp-foot' }, name, h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn', onclick: here }, ic('target'), 'ตำแหน่งปัจจุบัน'), use)));
    document.body.append(ov);
    loadLeaflet().then((L) => {
      map = L.map(mapEl, { zoomControl: true }).setView(pos ? [pos.lat, pos.lng] : [13.7563, 100.5018], pos ? 16 : 12);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
      map.on('click', (e) => setPos(e.latlng.lat, e.latlng.lng));
      if (pos) setPos(pos.lat, pos.lng, { label: init.name || '' });
      setTimeout(() => map.invalidateSize(), 150);
    }).catch((e) => { status.textContent = e.message; });
  }

  function planForm(p, pre) {
    if (!db.her) return herForm();
    const isNew = !p; p = p || { id: uid(), status: 'planned', items: [], ...(pre || {}) };
    const title = h('input', { value: p.title || '', required: true, maxlength: 80, placeholder: 'ชื่อแผน เช่น ดินเนอร์ริมแม่น้ำ' });
    const date = dateField(p.date, { back: 1, fwd: 5 }), time = timeField(p.time);
    const place = h('input', { value: p.place || '', maxlength: 100, placeholder: 'สถานที่' });
    let geo = p.lat != null ? { lat: p.lat, lng: p.lng } : null;
    const geoTxt = h('small', { class: 'muted geo-txt', 'aria-live': 'polite' });
    const drawGeo = () => { geoTxt.replaceChildren(...(geo ? [ic('pin'), `ปักหมุดแล้ว ${geo.lat.toFixed(4)}, ${geo.lng.toFixed(4)} `, h('button', { type: 'button', class: 'link-btn', onclick: () => { geo = null; drawGeo(); } }, 'ล้างหมุด')] : [])); };
    drawGeo();
    const pinBtn = h('button', { type: 'button', class: 'icon-btn pin-btn', 'aria-label': 'ปักหมุดบนแผนที่', title: 'ปักหมุดบนแผนที่', onclick: () => mapPicker({ name: place.value.trim(), ...(geo || {}) }, (r) => { place.value = r.place; geo = { lat: r.lat, lng: r.lng }; drawGeo(); }) }, ic('pin'));
    const budget = h('input', { type: 'number', min: '0', inputmode: 'numeric', value: p.budget || '', placeholder: 'งบประมาณ (บาท)' });
    const note = h('textarea', { placeholder: 'รายละเอียด สิ่งที่อยากให้เกิดขึ้นในวันนั้น', maxlength: 600 }, p.note || '');
    const ck = checklistEditor(p.items);
    const tpl = h('div', { class: 'chips' }, PLAN_TEMPLATES.map((t) => h('button', { type: 'button', class: 'chip-btn', onclick: () => { if (!title.value.trim()) title.value = t.name; ck.clear(); t.items.forEach((i) => ck.add(i)); } }, t.name)));
    const actions = h('div', { class: 'actions' });
    if (!isNew) actions.append(h('button', { type: 'button', class: 'btn danger', onclick: () => { if (confirm('ลบแผนนี้?')) { db.plans = db.plans.filter((x) => x.id !== p.id); save(); closeModal(); render(); } } }, 'ลบ'));
    actions.append(h('button', { class: 'btn primary', type: 'submit' }, 'บันทึก'));
    openModal(isNew ? 'สร้างแผนเดต' : 'แก้ไขแผนเดต', h('form', { onsubmit: (e) => {
      e.preventDefault(); if (!title.value.trim()) return;
      const next = { ...p, title: title.value.trim(), date: date.value, time: time.value, place: place.value.trim(), lat: geo ? geo.lat : null, lng: geo ? geo.lng : null, budget: +budget.value || 0, note: note.value.trim(), items: ck.get() };
      db.plans = isNew ? [next, ...db.plans] : db.plans.map((x) => (x.id === p.id ? next : x)); save(); closeModal(); ui.tab = 'plan'; ui.seg = 'plans'; render(); toast('บันทึกแผนแล้ว');
    } }, isNew ? field('เริ่มจากแม่แบบ', tpl) : null, field('ชื่อแผน *', title), field('วันที่', date), field('เวลา', time),
      field('สถานที่', h('div', { class: 'place-row' }, place, pinBtn), geoTxt), h('div', { class: 'two' }, field('งบประมาณ', budget)), field('รายละเอียด', note), field('รายการที่ต้องเตรียม', ck.el), actions));
  }

  function planDetail(p) {
    const done = (p.items || []).filter((i) => i.done).length, total = (p.items || []).length;
    const list = h('div');
    const draw = () => {
      list.replaceChildren();
      (p.items || []).forEach((it) => list.append(h('label', { class: 'ck-view' }, h('input', { type: 'checkbox', checked: it.done, onchange: (e) => { it.done = e.target.checked; save(); render(); } }), h('span', { class: it.done ? 'done-text' : '' }, it.t))));
      if (!total) list.append(h('p', { class: 'muted' }, 'ยังไม่มีรายการเตรียมตัว'));
    };
    draw();
    const li = (label, val) => (val ? h('li', null, h('span', null, label), h('span', null, val)) : null);
    openModal('แผนเดต', h('p', { class: 'kind' }, p.status === 'done' ? 'เสร็จสิ้นแล้ว' : 'กำลังวางแผน'), h('h3', { class: 'detail-title' }, p.title),
      h('ul', { class: 'detail-list' }, li('วันที่', [fmtDate(p.date), p.time ? p.time + ' น.' : ''].filter(Boolean).join(' · ')), li('สถานที่', p.place), li('งบประมาณ', money(p.budget)), li('รายละเอียด', p.note)),
      h('div', { class: 'section-title tight' }, 'รายการเตรียมตัว', h('small', null, `${done}/${total}`)), list,
      h('div', { class: 'actions' },
        h('button', { class: 'btn', onclick: () => { closeModal(); planForm(p); } }, ic('edit'), 'แก้ไข'),
        p.lat != null ? h('a', { class: 'btn', href: mapsLink(p.lat, p.lng), target: '_blank', rel: 'noopener noreferrer' }, ic('pin'), 'เปิดแผนที่') : null,
        p.date ? h('button', { class: 'btn', onclick: () => downloadIcs([{ id: 'p' + p.id, title: 'เดต: ' + p.title, date: p.date, time: p.time, remind: 1, note: p.note, place: p.place, lat: p.lat, lng: p.lng }], 'heartlog-date.ics') }, ic('calendar'), 'เพิ่มลงปฏิทิน') : null,
        p.status === 'done'
          ? h('button', { class: 'btn', onclick: () => { p.status = 'planned'; save(); closeModal(); render(); } }, 'ย้อนกลับเป็นแผน')
          : h('button', { class: 'btn primary', onclick: () => { p.status = 'done'; save(); closeModal(); render(); if (confirm('บันทึกเดตครั้งนี้เป็นความทรงจำเลยไหม?')) memoryForm(null, { title: p.title, date: p.date || todayStr(), note: p.note || '', tags: ['เดต'] }); } }, ic('check'), 'เสร็จสิ้น')));
  }

  function questForm() {
    if (!db.her) return herForm();
    const title = h('input', { required: true, maxlength: 100, placeholder: 'เช่น ชวนเธอไปดูภาพยนตร์' }), due = dateField('', { back: 0, fwd: 3 });
    const xp = dropdown([[10, '10 XP · ง่าย'], [20, '20 XP · ปกติ'], [30, '30 XP · ท้าทาย'], [50, '50 XP · ยาก']], 20);
    openModal('เพิ่มภารกิจ', h('form', { onsubmit: (e) => { e.preventDefault(); addQuest(title.value.trim(), +xp.value, due.value); closeModal(); ui.tab = 'plan'; ui.seg = 'quests'; render(); } },
      field('ภารกิจ *', title), field('กำหนด (ถ้ามี)', due), field('ระดับความยาก', xp), h('div', { class: 'actions' }, h('button', { class: 'btn primary', type: 'submit' }, 'เพิ่ม'))));
  }
  function addQuest(title, xp = 20, due = '') { if (!title) return; db.quests.unshift({ id: uid(), title, xp, due, done: false }); save(); }
  function toggleQuest(q) {
    q.done = !q.done; q.doneAt = q.done ? todayStr() : null; db.xp = Math.max(0, db.xp + (q.done ? q.xp : -q.xp)); save();
    flash = q.done ? 'happy' : null; render(); if (q.done) toast(`ภารกิจสำเร็จ +${q.xp} XP`);
  }

  function chooser() {
    const pick = (icon, t, s, fn) => h('button', { class: 'pick', onclick: () => { closeModal(); fn(); } }, ic(icon), h('span', null, h('b', null, t), h('small', null, s)));
    openModal('เพิ่มรายการ', h('div', { class: 'pick-grid' },
      pick('photo', 'บันทึกความทรงจำ', 'ช่วงเวลาที่อยากเก็บ พร้อมรูปและระดับความสำคัญ', () => memoryForm()),
      pick('calendar', 'สร้างแผนเดต', 'กำหนดวัน สถานที่ งบประมาณ และรายการเตรียมตัว', () => planForm()),
      pick('bell', 'เพิ่มวันสำคัญ', 'ตั้งเตือนล่วงหน้า เช่น วันเกิด วันครบรอบ', () => dateForm()),
      pick('target', 'เพิ่มภารกิจ', 'สิ่งที่จะทำเพื่อเธอ ทำแล้วได้ XP', questForm),
      pick('gift', 'สร้างเซอร์ไพรส์', 'ขอเป็นแฟน วันเกิด ขอโทษ หรือข้อความพิเศษ', () => surpriseForm()),
      pick('heart', 'จดข้อมูลเกี่ยวกับเธอ', 'ของที่ชอบ ของที่แพ้ และเรื่องที่ควรจำ', factForm)));
  }

  /* ---------- profile: first-time gender pick + line-art avatar editor with random + sticker pack ---------- */
  const GENDERS = [['f', 'ผู้หญิง'], ['m', 'ผู้ชาย'], ['x', 'ไม่ระบุ']];
  /* one avatar node: line-art builder (falls back to the old chibi if a profile ever has another style) */
  const avatarEl = (cfg, mood, o = {}) => {
    const c = Profile.sane(cfg), box = h('span', { class: 'av-box' });
    if (c.style !== 'line') { if (o.bg) box.style.background = c.c.bg; Avatars.mount(box, c.style, mood); } else box.innerHTML = Profile.svg(c, mood, o);
    return box;
  };
  function genderPicker() {
    const cards = GENDERS.map(([g, t]) => {
      const cfg = Profile.random(g);
      return h('button', { type: 'button', class: 'style-card gp', onclick: () => { db.profile = cfg; save(); profileEditor({ first: true }); } }, h('span', { class: 'gp-av' }, avatarEl(cfg, 'smile', { bg: true })), h('b', null, t));
    });
    openModal('เริ่มต้นสร้างโปรไฟล์', h('p', { class: 'muted' }, 'เลือกก่อนว่าตัวคุณเป็นแบบไหน จะได้ชุดผมและเสื้อผ้าที่เหมาะ แล้วแต่งต่อหรือกดสุ่มได้เลย ปรับเปลี่ยนได้ทุกเมื่อ'), h('div', { class: 'gp-grid' }, cards),
      h('div', { class: 'actions' }, h('button', { class: 'btn', onclick: () => { closeModal(); render(); } }, 'ไว้ก่อน')));
  }
  function profileEditor(opts = {}) {
    let cfg = Profile.sane(db.profile || Profile.random('x')), tab = 'hair', mood = 'smile';
    const preview = h('div', { class: 'pe-preview', title: 'แตะเพื่อเปลี่ยนสีหน้า', onclick: () => { const L = ['smile', 'happy', 'love', 'wink', 'shy', 'laugh', 'cool']; mood = L[(L.indexOf(mood) + 1) % L.length]; drawPreview(); } });
    const drawPreview = () => { preview.style.background = cfg.c.bg; preview.replaceChildren(avatarEl(cfg, mood, { bg: true })); };
    const panel = h('div', { class: 'pe-panel' }), tabs = h('div', { class: 'seg pe-tabs', role: 'tablist' }), where = h('div', { class: 'pe-where', 'aria-live': 'polite' });
    const TABS_LINE = [['hair', 'ผม'], ['face', 'หน้า'], ['body', 'ตัว'], ['items', 'แต่งตัว'], ['color', 'สี'], ['sticker', 'สติ๊กเกอร์']];
    const thumb = (c, crop) => { const s = h('span', { class: 'pe-th' }); s.innerHTML = Profile.svg(c, 'smile', { bg: true, crop }); return s; };
    const pickOpt = (selected, label, th, on) => h('button', { type: 'button', class: 'pe-opt', 'aria-pressed': selected, 'aria-label': label, onclick: on }, th, h('small', null, label));
    const optGrid = (part, crop, label) => h('div', { class: 'pe-grid' }, Profile.listFor(part, cfg.g).map((id) => pickOpt(cfg[part] === id, label[id], thumb({ ...cfg, [part]: id }, crop), () => { cfg = { ...cfg, [part]: id }; drawPreview(); paint(); })));
    const colorRow = (key, title) => h('div', { class: 'pe-colors' }, h('span', { class: 'muted' }, title), h('div', { class: 'pe-dots' }, Profile.PAL[key].map((col) => h('button', { type: 'button', class: 'pe-dot', style: `background:${col}`, 'aria-label': col, 'aria-pressed': cfg.c[key].toLowerCase() === col, onclick: () => { cfg = { ...cfg, c: { ...cfg.c, [key]: col } }; drawPreview(); paint(); } }))));
    const sub = (t) => h('div', { class: 'muted pe-sub' }, t);
    const gSeg = h('div', { class: 'seg' });
    function paint() {
      const TABS = TABS_LINE;
      gSeg.replaceChildren(...GENDERS.map(([g, t]) => h('button', { type: 'button', 'aria-pressed': cfg.g === g, onclick: () => { cfg = Profile.sane({ ...Profile.random(g), style: cfg.style, c: cfg.c }); drawPreview(); paint(); } }, t)));
      tabs.replaceChildren(...TABS.map(([k, t]) => h('button', { type: 'button', role: 'tab', 'aria-selected': tab === k, 'aria-pressed': tab === k, onclick: () => { tab = k; paint(); } }, t)));
      const ti = TABS.findIndex((x) => x[0] === tab); where.replaceChildren(h('b', null, TABS[ti][1]), h('span', { class: 'muted' }, `ขั้นที่ ${ti + 1} จาก ${TABS.length}`));
      const N = Profile.NAMES;
      if (tab === 'sticker') panel.replaceChildren(h('p', { class: 'muted' }, 'ชุดอิโมจิและสติ๊กเกอร์สร้างให้อัตโนมัติจากโปรไฟล์ของคุณ ใช้เป็นอารมณ์ในความทรงจำได้เลย'), h('div', { class: 'pe-stk' }, MOODS.map(([k, t]) => h('div', { class: 'pe-sw' }, h('div', { class: 'pe-s' }, avatarEl(cfg, k, { sticker: true, crop: '30 30 240 240' })), h('small', null, t)))));
      else if (tab === 'hair') panel.replaceChildren(optGrid('hair', '40 40 220 200', N.hair));
      else if (tab === 'face') panel.replaceChildren(sub('ตา'), optGrid('eyes', '90 100 120 80', N.eyes), sub('คิ้ว'), optGrid('brow', '90 100 120 80', N.brow), sub('ลายบนใบหน้า'), optGrid('extra', '85 95 130 120', N.extra), sub('ปาก'), optGrid('mouth', '100 130 100 80', N.mouth), sub('จมูก'), optGrid('nose', '100 120 100 80', N.nose), sub('แก้ม'), optGrid('cheek', '90 125 120 70', N.cheek));
      else if (tab === 'body') panel.replaceChildren(optGrid('body', '20 120 260 180', N.body));
      else if (tab === 'items') panel.replaceChildren(sub('แว่นตา'), optGrid('glasses', '70 90 160 110', N.glasses), sub('ของแต่งหัว'), optGrid('acc', '60 30 180 150', N.acc), sub('ต่างหู'), optGrid('ear', '70 110 160 80', N.ear));
      else panel.replaceChildren(colorRow('hair', 'สีผม'), colorRow('skin', 'สีผิว'), colorRow('clothes', 'สีเสื้อผ้า'), colorRow('bg', 'สีพื้นหลัง'), colorRow('line', 'สีเส้น'));
    }
    const randomize = () => { cfg = Profile.random(cfg.g); drawPreview(); paint(); };
    drawPreview(); paint();
    openModal(opts.first ? 'แต่งโปรไฟล์ของคุณ' : 'โปรไฟล์ของฉัน', preview, h('div', { class: 'actions pe-act' },
      h('button', { type: 'button', class: 'btn', onclick: randomize }, ic('shuffle'), 'สุ่มให้เลย'),
      h('button', { type: 'button', class: 'btn primary', onclick: () => { db.profile = cfg; if (save()) { closeModal(); render(); toast('บันทึกโปรไฟล์แล้ว'); } } }, ic('check'), 'บันทึก')),
      gSeg, tabs, where, panel);
  }

  /* "Sign in with Google": our own button, Google's popup (token client). The access token goes only to our /api/auth/google */
  const G_LOGO = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
  function googleButton(el, clientId, onToken) {
    const btn = h('button', { type: 'button', class: 'gsign', disabled: true }, h('span', { class: 'gl' }), h('span', null, 'กำลังเตรียมปุ่ม Google…'));
    btn.firstChild.innerHTML = G_LOGO; el.replaceChildren(btn);
    const label = (t) => { btn.lastChild.textContent = t; };
    const arm = () => {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId, scope: 'openid email profile',
        callback: (r) => { btn.classList.remove('busy'); if (r && r.access_token) onToken({ access_token: r.access_token }); else if (r && r.error !== 'popup_closed') toast('เข้าสู่ระบบด้วย Google ไม่สำเร็จ'); },
        error_callback: () => { btn.classList.remove('busy'); }
      });
      btn.disabled = false; label('ดำเนินการต่อด้วย Google');
      btn.onclick = () => { btn.classList.add('busy'); client.requestAccessToken({ prompt: 'select_account' }); };
    };
    if (window.google && window.google.accounts && window.google.accounts.oauth2) return arm();
    const sc = document.createElement('script'); sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.onload = arm;
    sc.onerror = () => label('โหลด Google ไม่สำเร็จ ตรวจสอบอินเทอร์เน็ต'); document.head.append(sc);
  }

  /* owner only: approve or refuse people who asked to sign in */
  function adminSection() {
    const box = h('div', { class: 'adm' }), list = h('div'), status = h('p', { class: 'muted', 'aria-live': 'polite' }, 'กำลังโหลดรายการ…');
    const label = { pending: 'รออนุมัติ', approved: 'อนุมัติแล้ว', denied: 'ปฏิเสธแล้ว' };
    const decide = async (email, action) => { try { await Cloud.decideUser(email, action); toast(action === 'approve' ? 'อนุมัติแล้ว' : action === 'deny' ? 'ปฏิเสธแล้ว' : 'ลบแล้ว'); load(); } catch (e) { toast(e.message); } };
    const row = (u) => h('div', { class: 'urow' },
      h('div', { class: 'uinfo' }, h('b', null, u.name || u.email), h('span', { class: 'muted' }, u.name ? u.email : ''), h('span', { class: 'ustat ' + u.status }, label[u.status] || u.status)),
      h('div', { class: 'uact' },
        u.status !== 'approved' ? h('button', { class: 'btn primary sm', onclick: () => decide(u.email, 'approve') }, 'อนุมัติ') : null,
        u.status === 'pending' ? h('button', { class: 'btn sm', onclick: () => decide(u.email, 'deny') }, 'ปฏิเสธ') : null,
        u.status !== 'pending' ? h('button', { class: 'btn sm', onclick: () => { if (confirm('ลบ ' + u.email + ' ออกจากรายการ? เขาจะเข้าใช้ไม่ได้ จนกว่าจะขอใหม่และได้รับอนุมัติ')) decide(u.email, 'remove'); } }, 'ลบ') : null));
    async function load() {
      try {
        const us = await Cloud.adminUsers(); list.replaceChildren(...us.map(row));
        const n = us.filter((u) => u.status === 'pending').length;
        status.textContent = us.length ? (n ? `มี ${n} คำขอรออนุมัติ` : 'ไม่มีคำขอรออนุมัติ') : 'ยังไม่มีใครขอเข้าใช้งาน ให้เขากดเข้าสู่ระบบด้วย Google แล้วคำขอจะขึ้นที่นี่';
      } catch (e) { status.textContent = e.message; }
    }
    box.append(h('div', { class: 'section-title tight' }, 'คำขอเข้าใช้งาน'),
      h('p', { class: 'muted' }, 'คนอื่นกดเข้าสู่ระบบด้วย Google แล้วจะเข้าคิวรอที่นี่ จนกว่าคุณจะอนุมัติ ข้อมูลของแต่ละคนแยกจากกัน'), status, list);
    load(); return box;
  }

  /* optional cloud database: your own Vercel deployment (api/ function + Postgres SQL) */
  function cloudSection() {
    const c = Cloud.config(), box = h('div');
    const url = h('input', { value: c.url, placeholder: 'เว้นว่างถ้าเปิดแอปจากเว็บที่ deploy แล้ว หรือ https://xxx.vercel.app', autocomplete: 'off', inputmode: 'url' });
    const showUrl = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || !!c.url; /* on the deployed site the API is on the same origin */
    const token = h('input', { type: 'password', placeholder: 'รหัสผ่านเข้าใช้ (APP_TOKEN)', autocomplete: 'current-password' });
    const status = h('p', { class: 'muted', 'aria-live': 'polite' }, Cloud.ready() ? 'เชื่อมต่อฐานข้อมูลแล้ว' : 'ยังไม่ได้เชื่อมต่อ');
    const run = async (label, fn) => { status.textContent = label + '…'; try { await fn(); } catch (e) { status.textContent = e.message; toast(e.message); } };
    const gBox = h('div', { class: 'gbtn' });
    if (!Cloud.ready()) Cloud.authConfig().then((cid) => { if (cid) googleButton(gBox, cid, (cred) => run('กำลังเข้าสู่ระบบ', async () => { await Cloud.loginGoogle(url.value, cred); closeModal(); toast('เข้าสู่ระบบแล้ว'); if (!db.profile) genderPicker(); else settings(); })); });
    box.append(h('div', { class: 'section-title tight' }, 'ฐานข้อมูลคลาวด์ (Postgres)'),
      h('p', { class: 'muted' }, 'สำรองข้อมูลและรูปขึ้นฐานข้อมูล SQL ของคุณเอง ใช้ได้หลายเครื่อง และสร้างลิงก์ให้เธอเปิดดูได้ ไม่มีอะไรถูกส่งออกจนกว่าคุณจะเข้าสู่ระบบ ข้อมูลของแต่ละบัญชีแยกกัน'),
      Cloud.ready() ? (c.user ? h('p', { class: 'muted' }, 'เข้าสู่ระบบเป็น ' + (c.user.name ? c.user.name + ' · ' : '') + c.user.email) : null)
        : h('div', null, showUrl ? field('ที่อยู่เว็บของเซิร์ฟเวอร์', url) : null, gBox,
          h('details', { class: 'muted' }, h('summary', null, 'ใช้รหัสผ่านแทน'), field('รหัสผ่านเข้าใช้', token))), status,
      Cloud.ready() ? h('div', { class: 'actions' },
        h('button', { class: 'btn primary', onclick: () => run('กำลังสำรองข้อมูล', async () => {
          const data = JSON.parse(JSON.stringify(db)); const ids = [...usedPhotoIds()]; data.__photoIds = ids;
          const r = await Cloud.backup(data, ids, (id) => Photos.get(id), (n, t) => { status.textContent = `อัปโหลดรูป ${n}/${t}…`; }); status.textContent = `สำรองข้อมูลแล้ว (อัปโหลดรูปใหม่ ${r.photos} รูป)`; toast('สำรองขึ้นคลาวด์แล้ว');
        }) }, ic('upload'), 'สำรองขึ้นคลาวด์'),
        h('button', { class: 'btn', onclick: () => run('กำลังกู้คืน', async () => {
          if (!confirm('การกู้คืนจะแทนที่ข้อมูลในเครื่องนี้ด้วยข้อมูลบนคลาวด์ ต้องการดำเนินการต่อหรือไม่?')) { status.textContent = 'ยกเลิกแล้ว'; return; }
          const row = await Cloud.restore(), d = row.data, ids = d.__photoIds || []; delete d.__photoIds; let n = 0;
          for (const id of ids) { if (!Photos.has(id)) { await Photos.put(id, await Cloud.downloadPhoto(id)); n++; status.textContent = `ดาวน์โหลดรูป ${n}…`; } }
          Cloud.markUploaded(ids); localStorage.setItem(KEY, JSON.stringify(d)); db = load(); await migratePhotos(); closeModal(); render(); toast('กู้คืนข้อมูลแล้ว');
        }) }, ic('download'), 'กู้คืนจากคลาวด์'),
        h('button', { class: 'btn', onclick: () => { Cloud.signOut(); closeModal(); settings(); } }, 'ตัดการเชื่อมต่อ'))
        : h('div', { class: 'actions' }, h('button', { class: 'btn primary', onclick: () => run('กำลังเชื่อมต่อ', async () => { await Cloud.connect(url.value, token.value); token.value = ''; closeModal(); settings(); toast('เชื่อมต่อแล้ว'); }) }, 'เชื่อมต่อ')));
    return box;
  }

  function settings() {
    const imp = h('input', { type: 'file', accept: 'application/json', onchange: () => {
      const f = imp.files[0]; if (!f) return; const r = new FileReader();
      r.onload = async () => { try { const d = JSON.parse(r.result); if (!d || !Array.isArray(d.memories) || !Array.isArray(d.quests)) throw 0; if (!confirm('การนำเข้าจะแทนที่ข้อมูลปัจจุบันทั้งหมด ต้องการดำเนินการต่อหรือไม่?')) return; await importData(d); } catch { toast('ไฟล์นี้ไม่ใช่ข้อมูลสำรองของ Heartlog'); } };
      r.readAsText(f);
    } });
    const supported = 'Notification' in window, perm = supported ? Notification.permission : 'unsupported';
    const nBtn = h('button', { class: 'btn', onclick: async () => { if (db.settings.notify) { db.settings.notify = false; save(); } else await enableNotify(); closeModal(); settings(); } }, ic('bell'), db.settings.notify && perm === 'granted' ? 'ปิดการแจ้งเตือน' : 'เปิดการแจ้งเตือน');
    openModal('ตั้งค่า',
      h('div', { class: 'actions' }, h('button', { class: 'btn', onclick: () => { closeModal(); db.profile ? profileEditor() : genderPicker(); } }, ic('user'), 'โปรไฟล์ของฉัน และสติ๊กเกอร์')),
      h('div', { class: 'section-title tight' }, 'การเตือน'),
      h('p', { class: 'muted' }, 'การแจ้งเตือนในเบราว์เซอร์ทำงานเมื่อเปิดหน้านี้ไว้ ส่วนบน iPhone และ iPad ต้องเพิ่มเว็บไว้ที่หน้าจอโฮมก่อน หากต้องการให้โทรศัพท์เตือนแม้ไม่ได้เปิดแอป ให้ส่งออกเป็นไฟล์ปฏิทินแล้วเปิดด้วยแอปปฏิทิน'),
      h('div', { class: 'actions' }, nBtn, h('button', { class: 'btn', onclick: () => { const items = allIcsItems(); if (!items.length) return toast('ยังไม่มีวันสำคัญหรือแผนให้ส่งออก'); downloadIcs(items, 'heartlog.ics'); } }, ic('calendar'), 'ส่งออกไฟล์ปฏิทิน')),
      h('div', { class: 'section-title tight' }, 'ข้อมูล'),
      h('p', { class: 'muted' }, 'ข้อมูลทั้งหมดเก็บในเบราว์เซอร์เครื่องนี้เท่านั้น ไม่ได้ส่งออกไปที่ใด ควรดาวน์โหลดไฟล์สำรองเป็นระยะ'),
      h('div', { class: 'actions' }, h('button', { class: 'btn primary', onclick: () => { const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(exportData(), null, 2)], { type: 'application/json' })), download: `heartlog-${todayStr()}.json` }); document.body.append(a); a.click(); a.remove(); } }, ic('download'), 'ดาวน์โหลดไฟล์สำรอง')),
      field('นำเข้าจากไฟล์สำรอง', imp),
      cloudSection(),
      Cloud.ready() && Cloud.config().admin ? adminSection() : null,
      h('div', { class: 'actions' }, h('button', { class: 'btn danger', onclick: () => { if (confirm('ลบข้อมูลทั้งหมดถาวร? ไม่สามารถย้อนกลับได้')) { Photos.clear(); db = empty(); save(); closeModal(); ui.tab = 'today'; render(); } } }, ic('trash'), 'ลบข้อมูลทั้งหมด')));
  }

  /* ---------- view pieces ---------- */
  const starRow = (n) => h('span', { class: 'stars', 'aria-label': `ความสำคัญ ${n} จาก 5` }, Array.from({ length: Math.max(1, Math.min(5, n || 1)) }, () => ic('star')));
  const empt = (t, s) => h('div', { class: 'empty' }, h('b', null, t), s);
  const sectionTitle = (t, small) => h('div', { class: 'section-title' }, t, small ? h('small', null, small) : null);

  function companion(mood) {
    const d = h('div', { class: 'companion' });
    if (!db.profile) return { el: d, api: Avatars.mount(d, 'chibi', mood) };
    const put = (m) => d.replaceChildren(avatarEl(db.profile, m, { bg: true })); put(mood);
    return { el: d, api: { set(m) { put(m); return this; } } };
  }

  function onboarding() {
    const c = companion('smile');
    return h('div', { class: 'card hero' }, c.el, h('div', { class: 'hero-text' },
      h('p', { class: 'hero-msg' }, 'ระบบนี้ออกแบบมาเพื่อใส่ใจคนคนเดียว เริ่มจากกรอกข้อมูลของเธอ'),
      h('div', { class: 'actions' }, h('button', { class: 'btn primary', onclick: herForm }, 'เริ่มต้น'))));
  }

  function eventRow(e, showDate = true) {
    const row = h('div', { class: 'row' + (e.src === 'date' ? ' clickable' : ''), onclick: e.src === 'date' ? () => dateForm(e.ref) : e.src === 'plan' ? () => planDetail(e.ref) : null },
      h('span', { class: 'ico-badge' }, ic(KIND_ICON[e.kind] || 'flag')),
      h('div', { class: 'grow' }, h('div', { class: 't' }, e.title), showDate ? h('div', { class: 's' }, fmtDate(ymd(e.date))) : null),
      h('span', { class: 'badge' + (e.days <= 3 ? ' hot' : '') }, inDays(e.days)));
    return row;
  }

  function thumbOf(m) {
    const src = Photos.get((m.photos || [])[0]);
    return src ? h('div', { class: 'thumb-wrap' }, h('img', { class: 'thumb', src, alt: '' }), m.photos.length > 1 ? h('span', { class: 'thumb-n' }, m.photos.length) : null) : h('div', { class: 'thumb' }, moodNode(moodKey(m.mood)));
  }

  function memoryItem(m) {
    return h('div', { class: 'row clickable', onclick: () => memoryForm(m) }, thumbOf(m),
      h('div', { class: 'grow' }, h('div', { class: 't' }, m.title), h('div', { class: 's' }, fmtDate(m.date), ' ', starRow(m.stars)),
        m.note ? h('div', { class: 's clamp' }, m.note) : null, h('div', null, (m.tags || []).map((t) => h('span', { class: 'tag' }, t)))));
  }

  function planCard(p) {
    const total = (p.items || []).length, done = (p.items || []).filter((i) => i.done).length, d = p.date ? parseD(p.date) : null;
    const days = d ? dayDiff(parseD(todayStr()), d) : null;
    return h('article', { class: 'card plan', tabindex: '0', onclick: () => planDetail(p), onkeydown: (e) => { if (e.key === 'Enter') planDetail(p); } },
      h('div', { class: 'plan-head' }, h('div', null, h('span', { class: 'kind' }, p.status === 'done' ? 'เสร็จสิ้น' : days != null && days >= 0 ? inDays(days) : days != null ? 'เลยกำหนด' : 'ยังไม่กำหนดวัน'), h('h3', null, p.title)),
        d ? h('div', { class: 'datebox' }, h('b', null, d.getDate()), h('span', null, TH_MS[d.getMonth()])) : null),
      h('div', { class: 'plan-meta' }, p.time ? h('span', null, ic('clock'), p.time + ' น.') : null, p.place ? h('span', null, ic('pin'), p.place) : null, p.budget ? h('span', null, ic('wallet'), money(p.budget)) : null),
      total ? h('div', { class: 'progress', role: 'progressbar', 'aria-valuenow': done, 'aria-valuemax': total, 'aria-label': 'ความพร้อม' }, h('i', { style: `width:${(done / total) * 100}%` })) : null,
      total ? h('div', { class: 's', style: 'margin-top:6px' }, `เตรียมแล้ว ${done} จาก ${total} รายการ`) : null);
  }

  function questRow(q) {
    return h('div', { class: 'row' },
      h('button', { class: 'check' + (q.done ? ' done' : ''), 'aria-label': q.done ? 'ยกเลิกสถานะสำเร็จ' : 'ทำสำเร็จ', onclick: () => toggleQuest(q) }, q.done ? ic('check') : null),
      h('div', { class: 'grow' }, h('div', { class: 't' + (q.done ? ' done-text' : '') }, q.title), q.due ? h('div', { class: 's' }, `กำหนด ${fmtDate(q.due)}${!q.done && q.due < todayStr() ? ' · เลยกำหนด' : ''}`) : null),
      h('span', { class: 'xp' }, `+${q.xp}`),
      btnIcon('x', 'ลบภารกิจ', () => { db.quests = db.quests.filter((x) => x.id !== q.id); if (q.done) db.xp = Math.max(0, db.xp - q.xp); save(); render(); }, 'icon-btn small'));
  }

  /* ---------- views ---------- */
  function viewToday() {
    const v = h('div');
    if (!db.her) { v.append(onboarding(), empt('ยังไม่มีข้อมูล', 'เริ่มจากกรอกข้อมูลเธอ จากนั้นจึงเก็บความทรงจำและวางแผน')); return v; }
    const evs = events(), due = dueEvents(), open = db.quests.filter((q) => !q.done), nick = herName(), todayEvt = evs.find((e) => e.days === 0);
    if (due.length) v.append(h('section', { class: 'banner', 'aria-label': 'การเตือน' }, h('h3', null, ic('bell'), 'ใกล้ถึงแล้ว'), due.slice(0, 4).map((e) => h('div', { class: 'b-row' }, h('span', null, e.title), h('span', null, inDays(e.days))))));
    const mood = flash || (todayEvt ? 'love' : open.length ? 'smile' : 'neutral'), c = companion(mood), { lvl, pct } = level();
    const msg = todayEvt ? `วันนี้มีเรื่องสำคัญของ${nick}` : open.length ? `วันนี้มี ${open.length} ภารกิจเพื่อ${nick}` : `ยังไม่มีภารกิจ ลองเพิ่มสักอย่างให้${nick}`;
    v.append(h('div', { class: 'card hero' }, c.el, h('div', { class: 'hero-text' }, h('p', { class: 'hero-msg' }, msg),
      h('div', { class: 'level' }, h('span', null, `เลเวล ${lvl}`), h('span', null, `${db.xp} XP`)), h('div', { class: 'bar' }, h('i', { style: `width:${pct}%` })))));
    if (flash) { flash = null; setTimeout(() => c.api.set(open.length ? 'smile' : 'neutral'), 1800); }

    const left = h('div'), right = h('div');
    left.append(sectionTitle('ภารกิจ', `${open.length} รายการ`));
    const qc = h('div', { class: 'card' }); if (!open.length) qc.append(empt('ไม่มีภารกิจค้าง', 'เพิ่มได้จากแท็บวางแผน')); open.slice(0, 4).forEach((q) => qc.append(questRow(q))); left.append(qc);
    left.append(sectionTitle('วันสำคัญที่ใกล้ถึง'));
    const up = evs.filter((e) => e.days >= 0 && e.days <= 45 && e.kind !== 'plan').slice(0, 5), uc = h('div', { class: 'card' });
    if (!up.length) uc.append(empt('ยังไม่มีรายการ', 'ใส่วันเกิดในหน้า “เธอ” หรือเพิ่มวันสำคัญเพื่อรับการเตือน')); up.forEach((e) => uc.append(eventRow(e))); left.append(uc);

    right.append(sectionTitle('แผนเดตถัดไป'));
    const np = db.plans.filter((p) => p.status !== 'done').sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'))[0];
    right.append(np ? planCard(np) : h('div', { class: 'card' }, empt('ยังไม่มีแผน', h('button', { class: 'btn small', style: 'margin-top:10px', onclick: () => planForm() }, 'สร้างแผนเดต'))));
    right.append(sectionTitle('ความทรงจำที่สำคัญ'));
    const top = [...db.memories].sort((a, b) => b.stars - a.stars || (b.date || '').localeCompare(a.date || '')).slice(0, 3), mc = h('div', { class: 'card' });
    if (!top.length) mc.append(empt('ยังไม่มีความทรงจำ', 'กดปุ่มเพิ่มเพื่อบันทึกช่วงเวลาแรก')); top.forEach((m) => mc.append(memoryItem(m))); right.append(mc);
    v.append(h('div', { class: 'cols' }, left, right));
    return v;
  }

  function albumItems() {
    const out = [];
    db.memories.forEach((m) => (m.photos || []).forEach((id) => out.push({ id, src: Photos.get(id), cap: m.title, date: m.date, mem: m })));
    db.album.forEach((a) => out.push({ id: a.photoId, src: Photos.get(a.photoId), cap: a.caption || '', date: a.date, album: a }));
    return out.filter((x) => x.src).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }

  function lightbox(items, i) {
    let idx = i;
    const img = h('img', { alt: '' }), cap = h('p', { class: 'lb-cap' }), tools = h('div', { class: 'lb-tools' }), cnt = h('span', { class: 'lb-n' });
    const lb = h('div', { class: 'lb', role: 'dialog', 'aria-modal': 'true' }, btnIcon('x', 'ปิด', close, 'lb-btn lb-x'), img,
      items.length > 1 ? btnIcon('left', 'ก่อนหน้า', () => go(-1), 'lb-btn lb-p') : null, items.length > 1 ? btnIcon('right', 'ถัดไป', () => go(1), 'lb-btn lb-nx') : null, h('div', { class: 'lb-c' }, cap, cnt, tools));
    function paint() {
      const it = items[idx]; img.src = it.src; cap.textContent = it.cap || ''; cnt.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : ''; tools.replaceChildren();
      if (it.mem) tools.append(h('button', { class: 'btn small', onclick: () => { close(); memoryForm(it.mem); } }, 'เปิดความทรงจำ'));
      if (it.album) tools.append(
        h('button', { class: 'btn small', onclick: () => { const t = prompt('คำอธิบายรูป', it.album.caption || ''); if (t != null) { it.album.caption = t.trim(); it.cap = it.album.caption; save(); paint(); } } }, 'แก้คำอธิบาย'),
        h('button', { class: 'btn small danger', onclick: () => { if (!confirm('ลบรูปนี้ออกจากอัลบั้ม?')) return; Photos.remove(it.album.photoId); db.album = db.album.filter((a) => a !== it.album); save(); close(); render(); } }, 'ลบรูป'));
    }
    function go(d) { idx = (idx + d + items.length) % items.length; paint(); }
    function close() { document.removeEventListener('keydown', key); lb.remove(); }
    function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); }
    let sx = null; lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50 && items.length > 1) go(dx < 0 ? 1 : -1); sx = null; });
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', key); paint(); document.body.append(lb);
  }

  function viewMemories() {
    const v = h('div');
    v.append(h('div', { class: 'seg' }, [['memories', 'ความทรงจำ'], ['album', 'อัลบั้มรูป']].map(([k, t]) => h('button', { 'aria-pressed': ui.mseg === k, onclick: () => { ui.mseg = k; render(); } }, t))));
    if (ui.mseg === 'album') {
      const items = albumItems();
      const input = h('input', { type: 'file', accept: 'image/*', multiple: true, onchange: async () => {
        const files = [...input.files]; if (!files.length) return; let n = 0;
        for (const f of files) { try { const id = await Photos.add(await Photos.fromFile(f)); db.album.unshift({ id: uid(), photoId: id, caption: '', date: todayStr() }); n++; } catch { /* skip bad file */ } }
        if (n) { save(); render(); toast(`เพิ่ม ${n} รูปแล้ว`); } else toast('ไม่สามารถเปิดรูปที่เลือกได้');
      } });
      v.append(h('div', { class: 'toolbar' }, h('label', { class: 'btn primary add-photo' }, ic('plus'), 'เพิ่มรูปเข้าอัลบั้ม', input), h('span', { class: 'muted', style: 'align-self:center' }, `${items.length} รูป`)));
      if (!items.length) v.append(h('div', { class: 'card' }, empt('ยังไม่มีรูปภาพ', 'เพิ่มรูปได้หลายรูปพร้อมกัน หรือแนบรูปในความทรงจำ')));
      else v.append(h('div', { class: 'agrid' }, items.map((it, i) => h('button', { class: 'aitem', 'aria-label': it.cap || 'ดูรูป', onclick: () => lightbox(items, i) }, h('img', { src: it.src, alt: it.cap || '', loading: 'lazy' })))));
      return v;
    }
    if (db.memories.some((m) => (m.photos || []).length)) v.append(h('button', { class: 'btn primary block-btn', onclick: () => previewShare({ all: true, start: 'story' }) }, ic('play'), 'เล่นความทรงจำเต็มจอ'));
    const q = h('input', { type: 'search', placeholder: 'ค้นหาความทรงจำ', value: ui.q, 'aria-label': 'ค้นหา', oninput: () => { ui.q = q.value; list(); } });
    const sel = dropdown([['0', 'ทุกระดับ'], ['3', '3 ดาวขึ้นไป', 'star'], ['5', '5 ดาว', 'star']], String(ui.stars), { label: 'กรองตามความสำคัญ' }); sel.addEventListener('change', () => { ui.stars = +sel.value; list(); });
    v.append(h('div', { class: 'toolbar' }, q, sel)); const box = h('div', { class: 'grid' }); v.append(box);
    function list() {
      box.replaceChildren(); const k = ui.q.trim().toLowerCase();
      const items = db.memories.filter((m) => m.stars >= ui.stars && (!k || [m.title, m.note, ...(m.tags || [])].join(' ').toLowerCase().includes(k))).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      if (!items.length) { box.append(h('div', { class: 'card span' }, empt(db.memories.length ? 'ไม่พบความทรงจำที่ตรงกัน' : 'ยังไม่มีความทรงจำ', db.memories.length ? 'ลองเปลี่ยนคำค้นหรือตัวกรอง' : 'กดปุ่มเพิ่มเพื่อบันทึกช่วงเวลาแรก'))); return; }
      items.forEach((m) => box.append(h('div', { class: 'card tight-card' }, memoryItem(m))));
    }
    list(); return v;
  }

  function viewPlan() {
    const v = h('div');
    if (!db.her) { v.append(onboarding()); return v; }
    const segs = [['plans', 'แผนเดต'], ['dates', 'วันสำคัญ'], ['quests', 'ภารกิจ']];
    v.append(h('div', { class: 'seg', role: 'tablist' }, segs.map(([k, t]) => h('button', { role: 'tab', 'aria-pressed': ui.seg === k, onclick: () => { ui.seg = k; render(); } }, t))));

    if (ui.seg === 'plans') {
      const act = db.plans.filter((p) => p.status !== 'done').sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999')), past = db.plans.filter((p) => p.status === 'done');
      const g = h('div', { class: 'grid' }); act.forEach((p) => g.append(planCard(p)));
      if (!act.length) g.append(h('div', { class: 'card span' }, empt('ยังไม่มีแผนเดต', 'สร้างแผนพร้อมรายการเตรียมตัว งบประมาณ และเวลา')));
      v.append(g, h('button', { class: 'add-line', style: 'margin-top:14px', onclick: () => planForm() }, ic('plus'), 'สร้างแผนเดต'));
      if (past.length) { v.append(sectionTitle('เสร็จสิ้นแล้ว', `${past.length} ครั้ง`)); const pg = h('div', { class: 'grid' }); past.forEach((p) => pg.append(planCard(p))); v.append(pg); }
    } else if (ui.seg === 'dates') {
      const evs = events().filter((e) => e.kind !== 'plan' && e.days >= 0 && e.days <= 400), card = h('div', { class: 'card' });
      if (!evs.length) card.append(empt('ยังไม่มีวันสำคัญ', 'เพิ่มวันเกิด วันครบรอบ หรือนัดหมาย แล้วตั้งเตือนล่วงหน้า')); evs.forEach((e) => card.append(eventRow(e)));
      v.append(card, h('button', { class: 'add-line', onclick: () => dateForm() }, ic('plus'), 'เพิ่มวันสำคัญ'));
      const past = db.dates.filter((d) => d.repeat === 'once' && dayDiff(parseD(todayStr()), parseD(d.date)) < 0);
      if (past.length) { v.append(sectionTitle('ผ่านมาแล้ว')); const pc = h('div', { class: 'card' }); past.forEach((d) => pc.append(h('div', { class: 'row clickable', onclick: () => dateForm(d) }, h('span', { class: 'ico-badge' }, ic(KIND_ICON[d.kind] || 'flag')), h('div', { class: 'grow' }, h('div', { class: 't' }, d.title), h('div', { class: 's' }, fmtDate(d.date)))))); v.append(pc); }
      v.append(h('p', { class: 'muted note-line' }, 'ต้องการให้โทรศัพท์เตือนเอง? ไปที่ตั้งค่า แล้วส่งออกไฟล์ปฏิทิน'));
    } else {
      const seg = h('div', { class: 'seg' }, [['open', 'รอทำ'], ['done', 'สำเร็จแล้ว']].map(([k, t]) => h('button', { 'aria-pressed': ui.qseg === k, onclick: () => { ui.qseg = k; render(); } }, t)));
      const list = db.quests.filter((q) => (ui.qseg === 'done' ? q.done : !q.done)), card = h('div', { class: 'card' });
      if (!list.length) card.append(empt(ui.qseg === 'done' ? 'ยังไม่มีภารกิจที่สำเร็จ' : 'ไม่มีภารกิจค้าง', ui.qseg === 'done' ? 'เริ่มจากภารกิจแรก' : 'เลือกไอเดียด้านล่างหรือเพิ่มเอง')); list.forEach((q) => card.append(questRow(q)));
      v.append(seg, card);
      if (ui.qseg === 'open') {
        v.append(sectionTitle(`ไอเดียสำหรับขั้น “${STAGES[stageIdx()]}”`));
        const ex = new Set(db.quests.filter((q) => !q.done).map((q) => q.title));
        v.append(h('div', { class: 'chips' }, TEMPLATES[stageIdx()].filter((t) => !ex.has(t)).map((t) => h('button', { class: 'chip-btn', onclick: () => { addQuest(t); render(); toast('เพิ่มภารกิจแล้ว'); } }, ic('plus'), t))),
          h('button', { class: 'add-line', style: 'margin-top:14px', onclick: questForm }, ic('plus'), 'เพิ่มภารกิจของตัวเอง'));
      }
    }
    return v;
  }

  function viewHer() {
    const v = h('div');
    if (!db.her) { v.append(onboarding()); return v; }
    const p = db.her, idx = stageIdx(), days = p.met ? dayDiff(parseD(p.met), parseD(todayStr())) : null;
    v.append(h('div', { class: 'card' }, h('div', { class: 'row' }, h('div', { class: 'monogram' }, (p.nick || p.name || '?').slice(0, 1)),
      h('div', { class: 'grow' }, h('div', { class: 't big' }, p.name), h('div', { class: 's' }, [p.nick ? `${p.nick}` : '', p.birthday ? ` · วันเกิด ${fmtDate(p.birthday)}` : ''].join('')), days != null && days >= 0 ? h('div', { class: 's' }, `รู้จักกันมา ${days} วัน`) : null),
      h('button', { class: 'btn small', onclick: herForm }, ic('edit'), 'แก้ไข'))));
    const left = h('div'), right = h('div');
    left.append(sectionTitle('ความสัมพันธ์', 'แตะเพื่อเปลี่ยนขั้น'));
    const sc = h('div', { class: 'card' });
    sc.append(h('div', { class: 'chips' }, STAGES.map((s, i) => h('button', { class: 'chip-btn' + (i === idx ? ' on' : ''), onclick: () => { db.her.stage = i; save(); render(); } }, s))), h('div', { class: 'stage' }, STAGES.map((_, i) => h('i', { class: i <= idx ? 'on' : '' }))));
    const cl = rating(+p.closeness || 1, 'heart', 'heart'); cl.el.addEventListener('click', () => { db.her.closeness = cl.value || 1; save(); });
    sc.append(h('div', { class: 'field', style: 'margin:16px 0 0' }, h('label', null, 'ความใกล้ชิดตอนนี้'), cl.el)); left.append(sc);
    const done = db.quests.filter((q) => q.done).length;
    left.append(sectionTitle('สถิติ'), h('div', { class: 'card' },
      h('div', { class: 'row' }, h('div', { class: 'grow t' }, 'ความทรงจำ'), h('b', { class: 'num' }, db.memories.length)),
      h('div', { class: 'row' }, h('div', { class: 'grow t' }, 'ความทรงจำสำคัญสูงสุด'), h('b', { class: 'num' }, db.memories.filter((m) => m.stars === 5).length)),
      h('div', { class: 'row' }, h('div', { class: 'grow t' }, 'เดตที่ผ่านมา'), h('b', { class: 'num' }, db.plans.filter((x) => x.status === 'done').length)),
      h('div', { class: 'row' }, h('div', { class: 'grow t' }, 'ภารกิจสำเร็จ'), h('b', { class: 'num' }, done))));

    right.append(sectionTitle('สิ่งที่รู้เกี่ยวกับเธอ'));
    const facts = h('div', { class: 'card' });
    const addFact = (label, val) => { if (val) facts.append(h('div', { class: 'row' }, h('div', { class: 'grow' }, h('div', { class: 's' }, label), h('div', { class: 't pre' }, val)))); };
    addFact('ชอบ', p.likes); addFact('ไม่ชอบ', p.dislikes); addFact('บันทึก', p.notes);
    (p.extra || []).forEach((x, i) => facts.append(h('div', { class: 'row' }, h('div', { class: 'grow' }, h('div', { class: 's' }, x.k), h('div', { class: 't' }, x.v)), btnIcon('x', 'ลบข้อมูลนี้', () => { db.her.extra.splice(i, 1); save(); render(); }, 'icon-btn small'))));
    if (!facts.children.length) facts.append(empt('ยังไม่มีข้อมูล', 'จดสิ่งที่เธอชอบ ของที่แพ้ และเรื่องเล็กๆ ที่เธอเล่า'));
    right.append(facts, h('button', { class: 'add-line', onclick: factForm }, ic('plus'), 'เพิ่มข้อมูล'));
    v.append(h('div', { class: 'cols' }, left, right));
    return v;
  }

  /* ---------- photo housekeeping & backup ---------- */
  const usedPhotoIds = () => new Set([...db.memories.flatMap((m) => m.photos || []), ...db.album.map((a) => a.photoId), ...db.surprises.map((x) => x.photoId), ...db.emojis.map((e) => e.photoId), db.puzzle].filter(Boolean));
  const allPhotoIds = () => [...new Set([...db.memories.flatMap((m) => m.photos || []), ...db.album.map((a) => a.photoId)])].filter((id) => Photos.get(id));

  async function migratePhotos() {
    let ch = false;
    for (const m of db.memories) {
      if (!Array.isArray(m.photos)) { m.photos = []; ch = true; }
      if (m.photo) { m.photos.push(await Photos.add(m.photo)); delete m.photo; ch = true; }
    }
    if (ch) save();
  }
  async function gcPhotos() { const used = usedPhotoIds(); for (const id of Photos.ids()) if (!used.has(id)) await Photos.remove(id); }

  function exportData() {
    const out = { ...db, __photos: {} };
    usedPhotoIds().forEach((id) => { const src = Photos.get(id); if (src) out.__photos[id] = src; });
    return out;
  }
  async function importData(d) {
    const ph = d.__photos || {}; delete d.__photos;
    await Photos.clear();
    for (const [id, src] of Object.entries(ph)) if (typeof src === 'string' && src.startsWith('data:image/')) await Photos.put(id, src);
    localStorage.setItem(KEY, JSON.stringify(d)); db = load(); await migratePhotos();
    closeModal(); render(); toast('นำเข้าข้อมูลแล้ว');
  }

  /* ---------- surprises ---------- */
  const SURPRISE_KINDS = [['proposal', 'ขอเป็นแฟน', 'heart'], ['birthday', 'วันเกิด', 'cake'], ['anniversary', 'วันครบรอบ', 'calendar'], ['apology', 'ขอโทษ', 'note'], ['custom', 'ข้อความพิเศษ', 'gift']];
  const KIND_LABEL = Object.fromEntries(SURPRISE_KINDS.map(([k, t]) => [k, t]));
  const KIND_ICO = Object.fromEntries(SURPRISE_KINDS.map(([k, , i]) => [k, i]));
  const PRESETS = {
    proposal: { title: 'มีเรื่องอยากถามเธอ', message: 'ตลอดเวลาที่ผ่านมา เธอเป็นส่วนที่ดีที่สุดของแต่ละวัน\nฉันอยากดูแลเธอให้ดีกว่านี้ และอยากให้เธออยู่ในทุกความทรงจำต่อจากนี้\n\nเป็นแฟนกับฉันได้ไหม', yes: 'ตกลง', no: 'ขอคิดดูก่อน' },
    birthday: { title: 'สุขสันต์วันเกิด', message: 'ขอให้ปีนี้เต็มไปด้วยรอยยิ้ม สุขภาพแข็งแรง และสิ่งดีๆ ที่เธอสมควรได้รับ\nขอบคุณที่เกิดมา และให้ฉันได้รู้จักเธอ' },
    anniversary: { title: 'ครบรอบของเรา', message: 'ขอบคุณสำหรับทุกช่วงเวลาที่ผ่านมา ขอสัญญาว่าจะทำให้ช่วงเวลาข้างหน้าดียิ่งกว่าเดิม' },
    apology: { title: 'ขอโทษจากใจ', message: 'ฉันขอโทษสำหรับเรื่องที่ผ่านมา ฉันเข้าใจความรู้สึกของเธอมากขึ้น และตั้งใจจะปรับปรุงตัว' },
    custom: { title: '', message: '' }
  };

  const SURPRISE_STYLES = {
    envelope: ['ซองจดหมาย', 'mail', 'แตะซองเพื่อเปิด'], hold: ['กดค้างที่หัวใจ', 'hold', 'กดค้างจนวงแหวนเต็ม'], gift: ['เขย่ากล่องของขวัญ', 'gift', 'เขย่า 3 ครั้งแล้วกล่องเปิด'],
    scratch: ['ลูบเพื่อเปิด', 'scratch', 'ลูบการ์ดทองเพื่ออ่านข้อความ'], balloons: ['ปาลูกโป่ง', 'balloon', 'แตะลูกโป่งทีละใบ ข้อความโผล่ทีละช่วง'], rain: ['ฝนหยุดตก', 'cloud', 'กดค้างเพื่อให้อภัย ฝนหยุด ดอกไม้บาน']
  };
  const STYLES_BY_KIND = { proposal: ['envelope', 'hold', 'gift'], birthday: ['envelope', 'hold', 'gift'], anniversary: ['scratch', 'balloons', 'envelope', 'gift', 'hold'], custom: ['scratch', 'balloons', 'envelope', 'gift', 'hold'], apology: ['rain', 'envelope', 'hold', 'gift', 'balloons'] };
  const DEFAULT_STYLE = { proposal: 'envelope', birthday: 'envelope', anniversary: 'scratch', custom: 'scratch', apology: 'rain' };
  const THEME_SWATCH = { rose: ['#8c2447', 'ชมพูเข้ม'], teal: ['#2e5558', 'เขียวหยก'], gold: ['#8a6a1f', 'ทอง'], sky: ['#2f5f8f', 'ฟ้า'], plum: ['#5b3a8c', 'ม่วง'] };

  function surpriseForm(s, kindPre) {
    const isNew = !s, k0 = kindPre || 'proposal';
    s = s || { id: uid(), kind: k0, ...PRESETS[k0], playful: true, unlock: '', photoId: '' };
    let photoId = s.photoId || ''; const origPhoto = photoId; let touched = !isNew; let styleKey = s.style || DEFAULT_STYLE[s.kind] || 'envelope', theme = s.theme || 'rose';
    const kind = dropdown(SURPRISE_KINDS.map(([k, t, i]) => [k, t, i]), s.kind);
    const title = h('input', { value: s.title || '', maxlength: 80, required: true, placeholder: 'หัวข้อ', oninput: () => { touched = true; } });
    const message = h('textarea', { maxlength: 900, style: 'min-height:150px', placeholder: 'ข้อความที่อยากบอกเธอ', oninput: () => { touched = true; } }, s.message || '');
    const yes = h('input', { value: s.yes || 'ตกลง', maxlength: 40 }), no = h('input', { value: s.no || 'ขอคิดดูก่อน', maxlength: 40 });
    const playful = h('input', { type: 'checkbox', checked: s.playful !== false });
    const unlock = dateField(s.unlock, { back: 0, fwd: 10 });
    const prop = h('div', null, h('div', { class: 'two' }, field('ปุ่มตอบรับ', yes), field('ปุ่มปฏิเสธ', no)), h('label', { class: 'check-line' }, playful, 'ให้ปุ่มปฏิเสธหนีเมื่อแตะ (แบบสนุก) ถ้าไม่ติ๊ก ปุ่มจะกดได้ปกติ'));
    const nextBday = () => (db.her && db.her.birthday ? ymd(nextOcc(db.her.birthday, 'yearly').date) : '');
    if (isNew && s.kind === 'birthday' && !unlock.value) unlock.value = nextBday();
    const typed = h('input', { type: 'checkbox', checked: !!s.typed });
    const styleBox = h('div', { class: 'style-grid', role: 'radiogroup', 'aria-label': 'รูปแบบการเปิด' });
    const drawStyles = () => {
      const allowed = STYLES_BY_KIND[kind.value] || ['envelope']; if (!allowed.includes(styleKey)) styleKey = DEFAULT_STYLE[kind.value] || allowed[0];
      styleBox.replaceChildren(...allowed.map((k) => { const [name, icon, desc] = SURPRISE_STYLES[k]; return h('button', { type: 'button', role: 'radio', 'aria-checked': String(k === styleKey), class: 'style-card' + (k === styleKey ? ' on' : ''), onclick: () => { styleKey = k; drawStyles(); } }, ic(icon), h('b', null, name), h('small', null, desc)); }));
    };
    const themeBox = h('div', { class: 'swatches', role: 'radiogroup', 'aria-label': 'ธีมสี' }, Object.entries(THEME_SWATCH).map(([k, [col, name]]) => h('button', { type: 'button', role: 'radio', title: name, 'aria-label': name, 'aria-checked': String(k === theme), class: k === theme ? 'on' : '', style: 'background:' + col, onclick: (e) => { theme = k; [...themeBox.children].forEach((b) => { b.classList.toggle('on', b === e.currentTarget); b.setAttribute('aria-checked', String(b === e.currentTarget)); }); } })));
    const sync = () => { drawStyles(); prop.hidden = kind.value !== 'proposal'; if (kind.value === 'birthday' && !unlock.value) unlock.value = nextBday(); }; sync();
    kind.addEventListener('change', () => { if (!touched) { const p = PRESETS[kind.value]; title.value = p.title; message.value = p.message; if (p.yes) { yes.value = p.yes; no.value = p.no; } } sync(); });
    const prev = h('img', { class: 'preview', alt: '', hidden: !photoId, src: photoId ? Photos.get(photoId) : null });
    const file = h('input', { type: 'file', accept: 'image/*', onchange: async () => {
      const f = file.files[0]; if (!f) return;
      try { const id = await Photos.add(await Photos.fromFile(f)); if (photoId && photoId !== origPhoto) Photos.remove(photoId); photoId = id; prev.src = Photos.get(id); prev.hidden = false; } catch { toast('ไม่สามารถเปิดรูปนี้ได้'); }
    } });
    const collect = () => ({ ...s, kind: kind.value, title: title.value.trim(), message: message.value.trim(), yes: yes.value.trim(), no: no.value.trim(), playful: playful.checked, unlock: unlock.value, photoId, style: styleKey, theme, typed: typed.checked });
    const actions = h('div', { class: 'actions' });
    if (!isNew) actions.append(h('button', { type: 'button', class: 'btn danger', onclick: () => { if (confirm('ลบเซอร์ไพรส์นี้?')) { [origPhoto, photoId].filter(Boolean).forEach((id) => Photos.remove(id)); db.surprises = db.surprises.filter((x) => x.id !== s.id); save(); closeModal(); render(); } } }, 'ลบ'));
    actions.append(h('button', { type: 'button', class: 'btn', onclick: () => { if (!title.value.trim()) return toast('ใส่หัวข้อก่อนดูตัวอย่าง'); previewShare({ only: collect() }); } }, ic('eye'), 'ดูตัวอย่าง'), h('button', { class: 'btn primary', type: 'submit' }, 'บันทึก'));
    openModal(isNew ? 'สร้างเซอร์ไพรส์' : 'เซอร์ไพรส์', h('form', { onsubmit: (e) => {
      e.preventDefault(); if (!title.value.trim() || !message.value.trim()) return toast('กรุณากรอกหัวข้อและข้อความ');
      const next = collect(); db.surprises = isNew ? [next, ...db.surprises] : db.surprises.map((x) => (x.id === s.id ? next : x));
      if (origPhoto && origPhoto !== photoId) Photos.remove(origPhoto);
      save(); closeModal(); ui.tab = 'gift'; ui.gseg = 'surprise'; render(); toast('บันทึกเซอร์ไพรส์แล้ว');
    } }, field('ประเภท', kind), field('หัวข้อ *', title), field('ข้อความ *', message), h('label', { class: 'check-line' }, typed, 'ให้ข้อความพิมพ์ขึ้นทีละตัวอักษร'), prop, field('รูปแบบการเปิด (ลูกเล่น)', styleBox), field('ธีมสี', themeBox), field('รูปประกอบ (ถ้ามี)', file, prev),
      field('นับถอยหลังและล็อกจนถึงวันที่ (ถ้าต้องการ)', unlock), h('p', { class: 'muted' }, 'เธอจะเห็นการนับถอยหลังแบบสด เมื่อถึงเที่ยงคืนของวันนั้นจะเปิดอัตโนมัติ (สำหรับวันเกิด จะมีเค้กใหญ่ และเทียนจะดับเองอัตโนมัติ) ตรวจจากนาฬิกาของอุปกรณ์เธอ เหมาะกับความสนุก ไม่ใช่ระบบรักษาความปลอดภัย'), actions));
  }

  function surprisePanel() {
    const w = h('div');
    w.append(h('p', { class: 'muted' }, 'สร้างข้อความหรือของขวัญที่เธอจะเปิดดูเอง และตั้งวันที่ให้เปิดได้ในวันสำคัญ'),
      h('div', { class: 'chips', style: 'margin:14px 0' }, SURPRISE_KINDS.map(([k, t, i]) => h('button', { class: 'chip-btn', onclick: () => surpriseForm(null, k) }, ic(i), t))));
    const card = h('div', { class: 'card' });
    if (!db.surprises.length) card.append(empt('ยังไม่มีเซอร์ไพรส์', 'เลือกประเภทด้านบนเพื่อเริ่มสร้าง'));
    db.surprises.forEach((x) => card.append(h('div', { class: 'row clickable', onclick: () => surpriseForm(x) }, h('span', { class: 'ico-badge' }, ic(KIND_ICO[x.kind] || 'gift')),
      h('div', { class: 'grow' }, h('div', { class: 't' }, x.title || 'ไม่มีหัวข้อ'), h('div', { class: 's' }, [KIND_LABEL[x.kind] || '', ' · ', (SURPRISE_STYLES[x.style || DEFAULT_STYLE[x.kind]] || [''])[0]].join(''))), x.unlock ? h('span', { class: 'badge gold' }, ic('lock'), fmtDate(x.unlock)) : null)));
    w.append(card, h('p', { class: 'muted' }, 'เมื่อพร้อม ไปที่แท็บ “แชร์ให้เธอ” เพื่อส่งให้เธอเปิดดู'));
    return w;
  }

  /* ---------- games ---------- */
  const Q_TYPES = [['choice', 'เลือกคำตอบ'], ['text', 'พิมพ์ตอบเอง'], ['yesno', 'ใช่ / ไม่ใช่'], ['scale', 'ให้คะแนน 1–5']];
  const qTypeLabel = (t) => (Q_TYPES.find((x) => x[0] === (t || 'choice')) || ['', ''])[1];
  const qSub = (q) => { const t = q.type || 'choice'; return t === 'choice' && typeof q.a === 'number' && q.a >= 0 && q.o[q.a] ? `${qTypeLabel(t)} · เฉลย: ${q.o[q.a]}` : qTypeLabel(t); };

  function quizForm(q) {
    const isNew = !q; q = q || { id: uid(), q: '', type: 'choice', o: ['', '', '', ''], a: 0 };
    const qi = h('input', { value: q.q, required: true, maxlength: 200, placeholder: 'เช่น ฉันชอบกินอะไรมากที่สุด' });
    const type = dropdown(Q_TYPES, q.type || 'choice');
    const hasKey = h('input', { type: 'checkbox', checked: typeof q.a === 'number' && q.a >= 0 });
    const rows = [], optBox = h('div');
    const addOpt = (t = '', checked = false) => {
      const r = { t: h('input', { value: t, maxlength: 100, placeholder: `ตัวเลือกที่ ${rows.length + 1}` }), r: h('input', { type: 'radio', name: 'ans', checked, 'aria-label': 'คำตอบที่ถูก' }) };
      r.el = h('div', { class: 'opt-row' }, r.r, r.t); rows.push(r); optBox.append(r.el);
    };
    const base = (q.o && q.o.length ? q.o : ['', '', '', '']); base.forEach((t, i) => addOpt(t, i === q.a));
    const choiceBox = h('div', null, field('ตัวเลือก', optBox, h('button', { type: 'button', class: 'chip-btn', onclick: () => { if (rows.length < 6) addOpt(); } }, ic('plus'), 'เพิ่มตัวเลือก')),
      h('label', { class: 'check-line' }, hasKey, 'มีคำตอบที่ถูก (เลือกวงกลมหน้าคำตอบ) ถ้าไม่ติ๊ก จะถือเป็นการถามความชอบ ไม่มีถูกผิด'));
    const hint = h('input', { value: q.hint || '', maxlength: 100, placeholder: 'ข้อความตัวอย่างในช่องตอบ (ไม่บังคับ)' });
    const yes = h('input', { value: q.yes || 'ใช่', maxlength: 30 }), no = h('input', { value: q.no || 'ไม่ใช่', maxlength: 30 });
    const lo = h('input', { value: q.lo || '', maxlength: 30, placeholder: 'เช่น ไม่ชอบเลย' }), hi = h('input', { value: q.hi || '', maxlength: 30, placeholder: 'เช่น ชอบมาก' });
    const boxes = { choice: choiceBox, text: h('div', null, field('คำใบ้ในช่องตอบ', hint)), yesno: h('div', { class: 'two' }, field('ปุ่มแรก', yes), field('ปุ่มที่สอง', no)), scale: h('div', { class: 'two' }, field('ความหมายของ 1', lo), field('ความหมายของ 5', hi)) };
    const sync = () => Object.entries(boxes).forEach(([k, el]) => { el.hidden = k !== type.value; }); type.addEventListener('change', sync); sync();
    const actions = h('div', { class: 'actions' });
    if (!isNew) actions.append(h('button', { type: 'button', class: 'btn danger', onclick: () => { db.quiz = db.quiz.filter((x) => x.id !== q.id); save(); closeModal(); render(); } }, 'ลบ'));
    actions.append(h('button', { class: 'btn primary', type: 'submit' }, 'บันทึก'));
    openModal(isNew ? 'เพิ่มคำถาม' : 'แก้ไขคำถาม', h('form', { onsubmit: (e) => {
      e.preventDefault(); if (!qi.value.trim()) return;
      const next = { id: q.id, q: qi.value.trim(), type: type.value, o: [], a: -1 };
      if (type.value === 'choice') {
        const texts = rows.map((r) => r.t.value.trim()), idx = rows.findIndex((r) => r.r.checked);
        if (texts.filter(Boolean).length < 2) return toast('ต้องมีตัวเลือกอย่างน้อย 2 ข้อ');
        if (hasKey.checked && (idx < 0 || !texts[idx])) return toast('กรุณาเลือกวงกลมหน้าคำตอบที่ถูก');
        next.o = texts; next.a = hasKey.checked ? idx : -1;
      } else if (type.value === 'text') next.hint = hint.value.trim();
      else if (type.value === 'yesno') { next.yes = yes.value.trim() || 'ใช่'; next.no = no.value.trim() || 'ไม่ใช่'; }
      else { next.lo = lo.value.trim(); next.hi = hi.value.trim(); }
      db.quiz = isNew ? [...db.quiz, next] : db.quiz.map((x) => (x.id === q.id ? next : x)); save(); closeModal(); render();
    } }, field('คำถามที่จะถามเธอ *', qi), field('รูปแบบคำตอบ', type), choiceBox, boxes.text, boxes.yesno, boxes.scale, actions));
  }

  /* answers coming back from her (pasted text containing #HL:<base64>) */
  function parseAnswers(text) {
    const m = String(text).match(/#HL:([A-Za-z0-9+/=]+)/);
    if (m) { try { const d = JSON.parse(decodeURIComponent(escape(atob(m[1])))); if (d && Array.isArray(d.items)) return { id: uid(), date: d.date || todayStr(), title: d.title || '', items: d.items.map((x) => ({ q: String(x.q || ''), a: String(x.a || '') })) }; } catch { /* fall through to plain text */ } }
    return { id: uid(), date: todayStr(), title: '', items: [{ q: 'ข้อความจากเธอ', a: String(text).trim() }] };
  }
  function answersPanel() {
    const w = h('div'), ta = h('textarea', { placeholder: 'วางข้อความคำตอบที่เธอส่งกลับมาที่นี่', style: 'min-height:120px' });
    w.append(h('p', { class: 'muted' }, 'เมื่อเธอตอบคำถามเสร็จ เธอจะกดส่งคำตอบกลับมาทางแชต คัดลอกข้อความนั้นมาวางที่นี่เพื่อเก็บคำตอบไว้ในระบบ'),
      field('คำตอบจากเธอ', ta),
      h('div', { class: 'actions' }, h('button', { class: 'btn primary', onclick: () => { if (!ta.value.trim()) return toast('วางข้อความก่อน'); db.answers.unshift(parseAnswers(ta.value)); save(); render(); toast('เก็บคำตอบแล้ว'); } }, 'เก็บคำตอบ')));
    w.append(sectionTitle('คำตอบที่เก็บไว้', `${db.answers.length} ชุด`));
    if (!db.answers.length) w.append(h('div', { class: 'card' }, empt('ยังไม่มีคำตอบ', 'ส่งคำถามให้เธอจากแท็บ “แชร์ให้เธอ”')));
    db.answers.forEach((a) => {
      const c = h('div', { class: 'card' }, h('div', { class: 'row' }, h('div', { class: 'grow' }, h('div', { class: 't' }, a.title || 'คำตอบจากเธอ'), h('div', { class: 's' }, fmtDate(a.date))),
        btnIcon('trash', 'ลบชุดคำตอบ', () => { if (confirm('ลบชุดคำตอบนี้?')) { db.answers = db.answers.filter((x) => x.id !== a.id); save(); render(); } }, 'icon-btn small')));
      a.items.forEach((x) => c.append(h('div', { class: 'row' }, h('div', { class: 'grow' }, h('div', { class: 's' }, x.q), h('div', { class: 't pre' }, x.a)))));
      c.append(h('div', { class: 'actions' }, h('button', { class: 'btn small', onclick: () => { db.her.extra = [...(db.her.extra || []), ...a.items.filter((x) => x.a && x.a !== '(ข้าม)').map((x) => ({ k: x.q.slice(0, 40), v: x.a.slice(0, 200) }))]; save(); toast('จดลงข้อมูลเธอแล้ว'); } }, ic('heart'), 'จดลงข้อมูลเธอ')));
      w.append(c);
    });
    return w;
  }

  function gamesPanel() {
    const w = h('div'), pool = allPhotoIds();
    w.append(h('p', { class: 'muted' }, 'เกมเหล่านี้จะอยู่ในไฟล์ที่แชร์ให้เธอ เธอเล่นได้ทันทีโดยไม่ต้องติดตั้งอะไร'));
    w.append(sectionTitle('จับคู่ภาพ'), h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', { class: 'ico-badge' }, ic('photo')),
      h('div', { class: 'grow' }, h('div', { class: 't' }, 'พลิกการ์ดหาภาพที่เหมือนกัน'), h('div', { class: 's' }, pool.length >= 2 ? `ใช้รูปจากความทรงจำและอัลบั้ม (${pool.length} รูป)` : 'ต้องมีรูปอย่างน้อย 2 รูป เพิ่มได้ที่แท็บความทรงจำ')),
      h('span', { class: 'badge' + (pool.length >= 2 ? ' ok' : '') }, pool.length >= 2 ? 'พร้อม' : 'ยังไม่พร้อม'))));

    w.append(sectionTitle('คำถามถึงเธอ', `${db.quiz.length} ข้อ`));
    const qc = h('div', { class: 'card' });
    if (!db.quiz.length) qc.append(empt('ยังไม่มีคำถาม', 'ตั้งคำถามได้เองทุกแบบ เช่น เลือกคำตอบ พิมพ์ตอบเอง ใช่/ไม่ใช่ หรือให้คะแนน'));
    db.quiz.forEach((q, i) => qc.append(h('div', { class: 'row clickable', onclick: () => quizForm(q) }, h('span', { class: 'ico-badge num' }, String(i + 1)), h('div', { class: 'grow' }, h('div', { class: 't' }, q.q), h('div', { class: 's' }, qSub(q))))));
    const closing = h('textarea', { placeholder: 'ข้อความท้ายชุดคำถาม (ถ้าไม่ใส่ ระบบจะใช้ข้อความตามคะแนน)', maxlength: 300, onchange: () => { db.quizMsg = closing.value.trim(); save(); } }, db.quizMsg || '');
    const qTitle = h('input', { value: db.quizTitle || '', maxlength: 50, placeholder: 'ชื่อชุดคำถาม เช่น เธอรู้จักฉันแค่ไหน', onchange: () => { db.quizTitle = qTitle.value.trim(); save(); } });
    w.append(qc, h('button', { class: 'add-line', onclick: () => quizForm() }, ic('plus'), 'เพิ่มคำถาม'), field('ชื่อชุดคำถาม', qTitle), field('ข้อความท้ายชุดคำถาม', closing));

    w.append(sectionTitle('ปริศนาภาพ', 'เลือกรูป'));
    const pc = h('div', { class: 'card' });
    if (!pool.length) pc.append(empt('ยังไม่มีรูป', 'เพิ่มรูปในแท็บความทรงจำก่อน'));
    else {
      const grid = h('div', { class: 'pick-photos' });
      const draw = () => { grid.replaceChildren(h('button', { type: 'button', class: 'pp auto' + (!db.puzzle ? ' on' : ''), onclick: () => { db.puzzle = ''; save(); draw(); } }, 'อัตโนมัติ'), ...pool.map((id) => h('button', { type: 'button', class: 'pp' + (db.puzzle === id ? ' on' : ''), 'aria-label': 'เลือกรูปนี้', onclick: () => { db.puzzle = id; save(); draw(); } }, h('img', { src: Photos.get(id), alt: '' })))); };
      draw(); pc.append(grid);
    }
    w.append(pc);
    w.append(h('div', { class: 'actions', style: 'margin-top:18px' }, h('button', { class: 'btn primary', onclick: () => previewShare({ all: true, start: 'games' }) }, ic('eye'), 'ทดลองเล่นเกม')));
    return w;
  }

  /* ---------- sharing: the user ticks exactly what goes into the file ---------- */
  const shareState = () => {
    if (db.share && 'exMem' in db.share) db.share = { to: db.share.to, from: db.share.from, message: db.share.message }; // old "send everything" format
    db.share = { to: '', from: 'พี่หมี', message: '', incMem: [], incSur: [], incQ: [], album: false, ...(db.share || {}) };
    db.share.games = { match: false, puzzle: false, ...(db.share.games || {}) };
    ['incMem', 'incSur', 'incQ'].forEach((k) => { if (!Array.isArray(db.share[k])) db.share[k] = []; });
    return db.share;
  };

  function buildPayload(opts = {}) {
    const sh = shareState(), inc = (arr, id) => opts.all || arr.includes(id);
    const mems = opts.only ? [] : db.memories.filter((m) => inc(sh.incMem, m.id)).sort((a, b) => (a.date || '').localeCompare(b.date || ''))
      .map((m) => ({ title: m.title, date: m.date, note: m.note, stars: m.stars, tags: m.tags || [], photos: (m.photos || []).map((id) => Photos.get(id)).filter(Boolean) }));
    const album = opts.only || !(opts.all || sh.album) ? [] : db.album.map((a) => ({ src: Photos.get(a.photoId), cap: a.caption })).filter((a) => a.src);
    const sur = (opts.only ? [{ ...opts.only, unlock: '' }] : db.surprises.filter((x) => inc(sh.incSur, x.id)))
      .map((x) => ({ kind: x.kind, title: x.title, message: x.message, yes: x.yes, no: x.no, playful: x.playful !== false, unlock: x.unlock || '', style: x.style, theme: x.theme, typed: !!x.typed, photo: x.photoId ? Photos.get(x.photoId) : '' }));
    const qs = opts.only ? [] : db.quiz.filter((q) => inc(sh.incQ, q.id)).map((q) => ({ q: q.q, type: q.type || 'choice', o: q.o || [], a: typeof q.a === 'number' ? q.a : -1, hint: q.hint, yes: q.yes, no: q.no, lo: q.lo, hi: q.hi }));
    const pool = [...mems.flatMap((m) => m.photos), ...album.map((a) => a.src)];
    const want = opts.all ? { match: true, puzzle: true } : opts.only ? {} : sh.games;
    const puzzleSrc = (db.puzzle && Photos.get(db.puzzle)) || pool[0] || '';
    const to = sh.to || herName();
    return { title: `ถึง ${to}`, to, from: sh.from, message: opts.only ? '' : sh.message, memories: mems, album, surprises: sur, photoCount: pool.length,
      games: { match: !!want.match && pool.length >= 2, quiz: qs.length > 0, puzzle: !!want.puzzle && !!puzzleSrc },
      quiz: qs, quizTitle: db.quizTitle, quizMsg: db.quizMsg, puzzle: puzzleSrc, start: opts.only ? 'surprise' : opts.start };
  }

  function openHtml(html) {
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' })), w = window.open(url, '_blank');
    if (!w) toast('เบราว์เซอร์บล็อกหน้าต่างใหม่ กรุณาอนุญาตป๊อปอัป'); setTimeout(() => URL.revokeObjectURL(url), 120000);
  }
  const previewShare = (opts) => openHtml(Viewer.buildHtml(buildPayload(opts)));
  function downloadHtml(html, name) {
    const a = h('a', { href: URL.createObjectURL(new Blob([html], { type: 'text/html' })), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  async function shareFile(html, title) {
    const file = new File([html], 'for-her.html', { type: 'text/html' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    downloadHtml(html, 'for-her.html'); toast('ดาวน์โหลดไฟล์แล้ว ส่งผ่านแอปแชตที่ใช้ได้เลย');
  }

  async function publishLink() {
    const p = buildPayload(); if (!sharedAnything(p)) return toast('เลือกเนื้อหาอย่างน้อยหนึ่งอย่างก่อน');
    toast('กำลังอัปโหลด…');
    try {
      const id = await Cloud.publishShare(Viewer.buildHtml(p), p.title), link = Cloud.shareLink(id);
      try { await navigator.clipboard.writeText(link); } catch { /* clipboard optional */ }
      const box = h('input', { value: link, readonly: true, onfocus: () => box.select() });
      openModal('ลิงก์สำหรับเธอ', h('p', { class: 'muted' }, 'คัดลอกลิงก์นี้ส่งให้เธอได้เลย ใครมีลิงก์ก็เปิดดูได้ จึงควรส่งเฉพาะคนที่ต้องการ และยกเลิกลิงก์ได้ตลอด ลิงก์ชี้ไปที่เว็บที่ deploy ไว้บน Vercel'),
        field('ลิงก์', box), h('div', { class: 'actions' },
          h('button', { class: 'btn', onclick: async () => { try { await Cloud.deleteShare(id); closeModal(); toast('ยกเลิกลิงก์แล้ว'); } catch (e) { toast(e.message); } } }, ic('trash'), 'ยกเลิกลิงก์นี้'),
          h('button', { class: 'btn primary', onclick: async () => { if (navigator.share) { try { await navigator.share({ url: link, title: p.title }); } catch { /* cancelled */ } } else { try { await navigator.clipboard.writeText(link); toast('คัดลอกลิงก์แล้ว'); } catch { box.select(); } } } }, ic('share'), 'ส่งลิงก์')));
    } catch (e) { toast(e.message); }
  }
  const sharedAnything = (p) => p.memories.length || p.surprises.length || p.album.length || p.quiz.length || p.games.match || p.games.puzzle;

  function sharePanel() {
    const sh = shareState(), w = h('div'), sizeEl = h('p', { class: 'muted' }), sumEl = h('p', { class: 'sum' });
    const refresh = () => setTimeout(() => {
      const p = buildPayload(), b = Viewer.buildHtml(p).length, parts = [];
      if (p.memories.length) parts.push(`${p.memories.length} ความทรงจำ`); if (p.album.length) parts.push(`${p.album.length} รูปอัลบั้ม`); if (p.surprises.length) parts.push(`${p.surprises.length} เซอร์ไพรส์`);
      if (p.quiz.length) parts.push(`${p.quiz.length} คำถาม`); if (p.games.match) parts.push('เกมจับคู่'); if (p.games.puzzle) parts.push('ปริศนาภาพ');
      sumEl.textContent = parts.length ? 'จะส่ง: ' + parts.join(' · ') : 'ยังไม่ได้เลือกอะไร ติ๊กรายการด้านล่างที่ต้องการส่ง';
      sizeEl.textContent = parts.length ? `ขนาดไฟล์โดยประมาณ ${(b / 1048576).toFixed(1)} MB${b > 15 * 1048576 ? ' (ใหญ่มาก ลองเลือกรูปให้น้อยลง)' : ''}` : '';
    }, 0);
    const to = h('input', { value: sh.to, placeholder: herName(), maxlength: 40, oninput: () => { sh.to = to.value; save(); } });
    const from = h('input', { value: sh.from, placeholder: 'ชื่อที่จะแสดงว่าส่งจากใคร', maxlength: 40, oninput: () => { sh.from = from.value; save(); } });
    const msg = h('textarea', { placeholder: 'ข้อความต้อนรับในหน้าแรก', maxlength: 500, oninput: () => { sh.message = msg.value; save(); } }, sh.message);
    const chk = (label, sub, checked, fn) => h('label', { class: 'pick-row' }, h('input', { type: 'checkbox', checked, onchange: (e) => { fn(e.target.checked); save(); refresh(); } }), h('span', null, h('b', null, label), sub ? h('small', null, sub) : null));
    const toggle = (arr, id, on) => { const i = arr.indexOf(id); if (on && i < 0) arr.push(id); if (!on && i >= 0) arr.splice(i, 1); };
    const group = (title, count, ids, arr) => sectionTitle(title, [`${arr.filter((x) => ids.includes(x)).length}/${count}  `, h('button', { class: 'link-btn', onclick: () => { ids.forEach((id) => toggle(arr, id, true)); save(); render(); } }, 'เลือกทั้งหมด'), ' · ', h('button', { class: 'link-btn', onclick: () => { ids.forEach((id) => toggle(arr, id, false)); save(); render(); } }, 'ล้าง')]);

    w.append(h('p', { class: 'muted' }, 'เลือกเองว่าจะส่งอะไรให้เธอ ติ๊กเฉพาะรายการที่ต้องการ ไฟล์ที่ได้เป็นไฟล์เดียว เปิดได้ทุกอุปกรณ์ ไม่ต้องมีเซิร์ฟเวอร์'),
      h('div', { class: 'two', style: 'margin-top:14px' }, field('ส่งถึง', to), field('ส่งจาก', from)), field('ข้อความหน้าแรก', msg));

    const mids = db.memories.map((m) => m.id), mc = h('div', { class: 'card' });
    if (!db.memories.length) mc.append(empt('ยังไม่มีความทรงจำ', 'เพิ่มได้ที่แท็บความทรงจำ'));
    db.memories.forEach((m) => mc.append(chk(m.title, `${fmtDate(m.date)} · ${(m.photos || []).length} รูป`, sh.incMem.includes(m.id), (on) => toggle(sh.incMem, m.id, on))));
    w.append(group('ความทรงจำ', mids.length, mids, sh.incMem), mc, h('div', { class: 'card' }, chk('อัลบั้มรูป', `${db.album.length} รูป`, !!sh.album, (on) => { sh.album = on; })));

    const sids = db.surprises.map((x) => x.id), sc = h('div', { class: 'card' });
    if (!db.surprises.length) sc.append(empt('ยังไม่มีเซอร์ไพรส์', 'สร้างได้ที่แท็บเซอร์ไพรส์'));
    db.surprises.forEach((x) => sc.append(chk(x.title || 'ไม่มีหัวข้อ', KIND_LABEL[x.kind] + (x.unlock ? ` · เปิดได้ ${fmtDate(x.unlock)}` : ''), sh.incSur.includes(x.id), (on) => toggle(sh.incSur, x.id, on))));
    w.append(group('เซอร์ไพรส์', sids.length, sids, sh.incSur), sc);

    const qids = db.quiz.map((q) => q.id), qc = h('div', { class: 'card' });
    if (!db.quiz.length) qc.append(empt('ยังไม่มีคำถาม', 'ตั้งคำถามได้ที่แท็บเกม'));
    db.quiz.forEach((q) => qc.append(chk(q.q, qTypeLabel(q.type), sh.incQ.includes(q.id), (on) => toggle(sh.incQ, q.id, on))));
    w.append(group('คำถามถึงเธอ', qids.length, qids, sh.incQ), qc);

    w.append(sectionTitle('เกม'), h('div', { class: 'card' },
      chk('จับคู่ภาพ', 'ใช้รูปจากความทรงจำและอัลบั้มที่เลือกส่ง (ต้องมีอย่างน้อย 2 รูป)', sh.games.match, (on) => { sh.games.match = on; }),
      chk('ปริศนาภาพ', 'สลับชิ้นภาพ 3×3 (ใช้รูปที่เลือกไว้ในแท็บเกม)', sh.games.puzzle, (on) => { sh.games.puzzle = on; })));

    const send = (fn) => () => { const p = buildPayload(); if (!sharedAnything(p)) return toast('เลือกเนื้อหาอย่างน้อยหนึ่งอย่างก่อน'); fn(p); };
    w.append(sumEl, sizeEl, h('p', { class: 'muted' }, 'ไฟล์ฝังเฉพาะรูปและข้อความที่ติ๊กไว้ ส่งให้เฉพาะคนที่ต้องการให้เห็นเท่านั้น และเธอส่งคำตอบกลับมาหาคุณได้'),
      h('div', { class: 'actions' },
        h('button', { class: 'btn', onclick: send((p) => openHtml(Viewer.buildHtml(p))) }, ic('eye'), 'ดูตัวอย่าง'),
        h('button', { class: 'btn primary', onclick: send((p) => shareFile(Viewer.buildHtml(p), p.title)) }, ic('share'), 'แชร์ให้เธอ'),
        h('button', { class: 'btn', onclick: send((p) => downloadHtml(Viewer.buildHtml(p), 'for-her.html')) }, ic('download'), 'ดาวน์โหลดไฟล์'),
        Cloud.ready() ? h('button', { class: 'btn', onclick: publishLink }, ic('share'), 'สร้างลิงก์ออนไลน์') : null));
    refresh();
    return w;
  }

  function viewGift() {
    const v = h('div');
    if (!db.her) { v.append(onboarding()); return v; }
    v.append(h('div', { class: 'seg' }, [['surprise', 'เซอร์ไพรส์'], ['games', 'เกมและคำถาม'], ['share', 'แชร์ให้เธอ'], ['answers', 'คำตอบ']].map(([k, t]) => h('button', { 'aria-pressed': ui.gseg === k, onclick: () => { ui.gseg = k; render(); } }, t))));
    v.append(ui.gseg === 'surprise' ? surprisePanel() : ui.gseg === 'games' ? gamesPanel() : ui.gseg === 'answers' ? answersPanel() : sharePanel());
    return v;
  }

  /* soft floating-hearts background (kept subtle so content stays readable) */
  function appHearts() {
    const c = h('canvas', { id: 'bg', 'aria-hidden': 'true' }); document.body.prepend(c);
    const ctx = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let W = 0, H = 0;
    const fit = () => { W = c.width = innerWidth; H = c.height = innerHeight; }; fit(); addEventListener('resize', fit);
    const ps = Array.from({ length: 22 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, s: 7 + Math.random() * 13, v: 0.15 + Math.random() * 0.4, a: 0.06 + Math.random() * 0.12, ph: Math.random() * 6 }));
    const heart = (x, y, s) => { ctx.beginPath(); ctx.moveTo(x, y + s * 0.35); ctx.bezierCurveTo(x + s, y - s * 0.35, x + s * 0.55, y - s, x, y - s * 0.45); ctx.bezierCurveTo(x - s * 0.55, y - s, x - s, y - s * 0.35, x, y + s * 0.35); ctx.fill(); };
    (function loop(t) {
      if (!document.hidden) {
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#8c2447';
        ps.forEach((p) => { if (!still) { p.y -= p.v; p.x += Math.sin(t / 1500 + p.ph) * 0.3; if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; } } ctx.globalAlpha = p.a; heart(p.x, p.y, p.s); }); ctx.globalAlpha = 1;
      }
      requestAnimationFrame(loop);
    })(0);
  }

  /* ---------- render ---------- */
  function render() {
    const view = $('view'); view.replaceChildren();
    $('pageTitle').textContent = ui.tab === 'her' && db.her ? herName() : TITLES[ui.tab];
    $('pageEyebrow').textContent = ui.tab === 'today' ? fmtToday() : EYEBROWS[ui.tab];
    view.append({ today: viewToday, memories: viewMemories, plan: viewPlan, gift: viewGift, her: viewHer }[ui.tab]());
    document.querySelectorAll('#tabbar [data-tab]').forEach((b) => (b.dataset.tab === ui.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  }

  document.querySelectorAll('#tabbar [data-tab]').forEach((b) => b.addEventListener('click', () => { ui.tab = b.dataset.tab; render(); scrollTo({ top: 0 }); }));
  $('btnAdd').addEventListener('click', () => (db.her ? chooser() : herForm()));
  $('btnSettings').addEventListener('click', settings);
  (async () => {
    const ok = await Photos.init();
    await migratePhotos();
    if (ok) await gcPhotos(); else toast('เบราว์เซอร์ไม่อนุญาตให้เก็บรูปถาวร รูปที่เพิ่มจะหายเมื่อปิดหน้านี้');
    appHearts(); render(); checkNotify(); setInterval(() => { checkNotify(); }, 30 * 60 * 1000);
  })();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { checkNotify(); if ($('modal').hidden) render(); } });
})();
