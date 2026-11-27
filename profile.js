/* Profile — minimal line-art avatar builder (original artwork, drawn as SVG).
   cfg = { g:'f'|'m'|'x', hair, body, glasses, acc, c:{hair,skin,clothes,bg,line} }
   Profile.svg(cfg, mood, {bg, sticker, crop}) -> svg string      Profile.random(g)  Profile.default(g)
   Moods match the app's mood keys (happy, love, laugh, wow, think, sad, shy, wink, kiss, cool, sleepy, cry, angry, sick, party, star, fire, gift, smile, neutral). */
(function () {
  const PAL = {
    hair: ['#1a1412', '#5a3a2e', '#a9503f', '#e7b84a', '#6b6f8f', '#d97ba0', '#e9e2d6'],
    skin: ['#ffffff', '#fde4d4', '#f3c9a5', '#d9a06b', '#a96b42', '#6e4529'],
    clothes: ['#ffffff', '#ff5a45', '#f9a836', '#69d08a', '#58a7e8', '#d9a7ee', '#2c2c3a'],
    bg: ['#f5f3f0', '#4f86ee', '#f9a836', '#10b872', '#6a5bb0', '#ff5a45', '#f7c6d4'],
    line: ['#111111', '#0b3036', '#3a3050', '#9a4650', '#1e7a5a', '#4a4a8f']
  };
  const NAMES = {
    hair: { bob: 'บ็อบ', long: 'ยาวตรง', ponytail: 'หางม้า', bun: 'มวย', twin: 'แกละ', curly: 'ลอน', wavy: 'ยาวลอน', cap: 'สั้นเก๋', short: 'สั้น', side: 'แสกข้าง', curlym: 'หยิกสั้น', buzz: 'เกรียน', fringe: 'หน้าม้า', messy: 'ยุ่งๆ' },
    body: { tee: 'เสื้อยืด', hoodie: 'ฮู้ด', collar: 'เสื้อโปโล', sweater: 'สเวตเตอร์', dress: 'เดรส', blazer: 'เบลเซอร์', tank: 'แขนกุด' },
    glasses: { none: 'ไม่ใส่', round: 'กลม', small: 'เล็ก', square: 'เหลี่ยม' },
    acc: { none: 'ไม่มี', bow: 'โบว์', flower: 'ดอกไม้', cap: 'หมวกแก๊ป', cat: 'หูแมว', band: 'ที่คาดผม', star: 'กิ๊บดาว', heart: 'กิ๊บหัวใจ' }
  };
  const LISTS = {
    hair: { f: ['bob', 'long', 'ponytail', 'bun', 'twin', 'curly', 'wavy', 'cap'], m: ['short', 'side', 'curlym', 'buzz', 'fringe', 'messy'] },
    body: { f: ['tee', 'hoodie', 'collar', 'dress', 'sweater', 'tank', 'blazer'], m: ['tee', 'hoodie', 'collar', 'sweater', 'blazer', 'tank'] },
    glasses: ['none', 'round', 'small', 'square'],
    acc: ['none', 'bow', 'flower', 'cap', 'cat', 'band', 'star', 'heart']
  };
  LISTS.hair.x = [...LISTS.hair.f, ...LISTS.hair.m]; LISTS.body.x = [...LISTS.body.f];
  const listFor = (part, g) => (LISTS[part][g] ? LISTS[part][g] : LISTS[part]);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const defaults = (g) => ({ g, hair: LISTS.hair[g][0], body: 'tee', glasses: 'none', acc: 'none', c: { hair: PAL.hair[0], skin: PAL.skin[0], clothes: PAL.clothes[0], bg: PAL.bg[0], line: PAL.line[0] } });
  const random = (g = 'x') => ({
    g, hair: pick(LISTS.hair[g]), body: pick(LISTS.body[g]), glasses: Math.random() < .35 ? pick(LISTS.glasses.slice(1)) : 'none', acc: Math.random() < .5 ? pick(LISTS.acc.slice(1)) : 'none',
    c: { hair: pick(PAL.hair), skin: pick(PAL.skin), clothes: pick(PAL.clothes), bg: pick(PAL.bg.slice(0, 1).concat(PAL.bg.slice(1))), line: PAL.line[0] }
  });
  const sane = (cfg) => { // tolerate old/partial data
    const g = ['f', 'm', 'x'].includes(cfg && cfg.g) ? cfg.g : 'x', d = defaults(g), c = (cfg && cfg.c) || {};
    const ok = (v, a, f) => (a.includes(v) ? v : f);
    return { g, hair: ok(cfg && cfg.hair, LISTS.hair[g], d.hair), body: ok(cfg && cfg.body, LISTS.body[g], d.body), glasses: ok(cfg && cfg.glasses, LISTS.glasses, 'none'), acc: ok(cfg && cfg.acc, LISTS.acc, 'none'),
      c: { hair: /^#[0-9a-f]{6}$/i.test(c.hair) ? c.hair : d.c.hair, skin: /^#[0-9a-f]{6}$/i.test(c.skin) ? c.skin : d.c.skin, clothes: /^#[0-9a-f]{6}$/i.test(c.clothes) ? c.clothes : d.c.clothes, bg: /^#[0-9a-f]{6}$/i.test(c.bg) ? c.bg : d.c.bg, line: /^#[0-9a-f]{6}$/i.test(c.line) ? c.line : d.c.line } };
  };

  /* ---------- drawing ---------- */
  let n = 0;
  function svg(input, mood = 'smile', o = {}) {
    const cfg = sane(input), { hair: H, skin: S, clothes: C, bg: B, line: L } = cfg.c, id = 'pf' + (++n);
    const P = (d, fill, sw = 4, extra = '') => `<path d="${d}" fill="${fill}" stroke="${L}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
    const line = (d, sw = 4) => `<path d="${d}" fill="none" stroke="${L}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}"/>`;
    const circ = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${L}" stroke-width="4"/>`;
    const heartPath = (x, y, s) => `M${x} ${y + s} C${x - s * 1.6} ${y - s * .2} ${x - s * .9} ${y - s * 1.3} ${x} ${y - s * .4} C${x + s * .9} ${y - s * 1.3} ${x + s * 1.6} ${y - s * .2} ${x} ${y + s} Z`;
    const bangs = 'M97 132 Q98 82 150 78 Q202 82 203 132 Q186 98 150 100 Q112 98 97 132 Z';
    const cap = 'M98 130 Q96 72 150 68 Q204 72 202 130 Z';
    const curls = (pts, r) => pts.map(([x, y]) => circ(x, y, r, H)).join('');

    const HAIR = {
      bob: { b: P('M96 136 Q90 70 150 66 Q210 70 204 136 L210 196 Q180 206 168 190 L132 190 Q120 206 90 196 Z', H), f: P(bangs, H) },
      long: { b: P('M94 134 Q88 62 150 60 Q212 62 206 134 L220 268 Q150 282 80 268 Z', H), f: P('M97 134 Q102 82 150 76 Q198 82 203 134 Q176 94 138 104 Q112 112 97 134 Z', H) },
      ponytail: { b: P(cap, H) + P('M196 96 Q252 96 244 176 Q238 206 216 196 Q232 150 192 122 Z', H) + circ(200, 106, 6, L), f: P(bangs, H) },
      bun: { b: circ(150, 58, 22, H) + P(cap, H), f: P(bangs, H) },
      twin: { b: P(cap, H) + P('M100 112 Q56 122 62 196 Q70 214 88 200 Q86 160 108 136 Z', H) + P('M200 112 Q244 122 238 196 Q230 214 212 200 Q214 160 192 136 Z', H), f: P('M97 130 Q96 82 150 78 Q204 82 203 130 L196 108 Q150 96 104 108 Z', H) },
      curly: { b: curls([[100, 112], [92, 142], [100, 172], [200, 112], [208, 142], [200, 172], [118, 82], [150, 72], [182, 82]], 22), f: curls([[124, 94], [150, 90], [176, 94]], 15) },
      wavy: { b: P('M94 134 Q82 62 150 60 Q218 62 206 134 Q222 180 208 214 Q226 250 196 268 Q170 254 150 270 Q130 254 104 268 Q74 250 92 214 Q78 180 94 134 Z', H), f: P('M97 134 Q102 82 150 76 Q198 82 203 134 Q176 94 138 104 Q112 112 97 134 Z', H) },
      cap: { b: '', f: P('M96 142 Q90 74 150 70 Q210 74 204 142 Q196 112 150 108 Q104 112 96 142 Z', H) },
      short: { b: '', f: P('M98 126 Q96 74 150 70 Q204 74 202 126 Q190 98 150 96 Q110 98 98 126 Z', H) },
      side: { b: '', f: P('M97 130 Q92 72 150 68 Q208 74 203 128 Q196 102 170 100 Q130 106 97 130 Z', H) + line('M106 108 Q132 82 178 88', 3) },
      curlym: { b: '', f: curls([[108, 98], [128, 80], [150, 74], [172, 80], [192, 98]], 16) + P('M100 124 Q100 100 150 98 Q200 100 200 124 Q184 106 150 106 Q116 106 100 124 Z', H) },
      buzz: { b: '', f: P('M99 122 Q98 80 150 76 Q202 80 201 122 Q190 100 150 98 Q110 100 99 122 Z', H, 3, 'fill-opacity=".4"') },
      fringe: { b: '', f: P('M97 130 Q94 76 150 70 Q206 76 203 130 L192 108 L180 124 L166 104 L150 122 L134 104 L120 124 L108 108 Z', H) },
      messy: { b: '', f: P('M96 128 Q88 84 112 70 L120 86 L134 62 L148 82 L164 60 L176 84 L194 68 Q214 90 204 128 Q190 100 150 100 Q112 100 96 128 Z', H) }
    }[cfg.hair];

    const T = 'M62 300 Q64 236 116 214 Q150 232 184 214 Q236 236 238 300 Z', neck = `<path d="M130 184 L130 218 Q150 232 170 218 L170 184 Z" fill="${S}" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>`;
    const BODY = {
      tee: neck + P(T, C) + line('M92 262 Q88 282 90 300', 3) + line('M208 262 Q212 282 210 300', 3),
      hoodie: P('M100 214 Q90 246 112 254 Q150 272 188 254 Q210 246 200 214 Q150 246 100 214 Z', C) + neck + P(T, C) + line('M138 240 L136 270') + line('M162 240 L164 270') + line('M108 292 Q150 270 192 292', 3),
      collar: neck + P(T, C) + P('M118 214 L136 238 L150 224 Z', '#fff') + P('M182 214 L164 238 L150 224 Z', '#fff') + line('M150 226 L150 300', 3) + dot(150, 252, 2.5) + dot(150, 274, 2.5),
      sweater: neck + P(T, C) + line('M118 214 Q150 236 182 214', 8) + line('M62 288 Q150 298 238 288', 4),
      dress: neck + P('M100 300 Q102 238 124 216 Q150 232 176 216 Q198 238 200 300 Z', C) + line('M104 264 Q150 276 196 264', 3),
      blazer: neck + P(T, C) + P('M126 216 L150 262 L174 216 Q150 232 126 216 Z', '#fff') + line('M118 214 L146 264 L132 300') + line('M182 214 L154 264 L168 300'),
      tank: P('M62 300 Q66 244 112 220 L120 234 Q88 254 86 300 Z', S) + P('M238 300 Q234 244 188 220 L180 234 Q212 254 214 300 Z', S) + neck + P('M104 300 Q106 244 126 218 Q150 234 174 218 Q194 244 196 300 Z', C)
    }[cfg.body];

    /* face */
    const arc = (x) => line(`M${x - 8} 146 Q${x} 134 ${x + 8} 146`);
    const dots = dot(130, 142, 5.5) + dot(170, 142, 5.5);
    const hearts = `<path d="${heartPath(130, 141, 7)}" fill="#ff5a6e" stroke="${L}" stroke-width="2.5"/><path d="${heartPath(170, 141, 7)}" fill="#ff5a6e" stroke="${L}" stroke-width="2.5"/>`;
    const starE = (x) => `<path d="M${x} 130 L${x + 4} 139 L${x + 13} 140 L${x + 6} 146 L${x + 8} 155 L${x} 150 L${x - 8} 155 L${x - 6} 146 L${x - 13} 140 L${x - 4} 139 Z" fill="#ffc933" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const closed = line('M121 143 L137 143') + line('M163 143 L179 143');
    const brow = (a) => line(`M${120} ${130 + a} L${138} ${130 - a}`, 3.5) + line(`M${162} ${130 - a} L${180} ${130 + a}`, 3.5);
    const blush = `<ellipse cx="112" cy="160" rx="10" ry="6" fill="#ff8fa3" fill-opacity=".55"/><ellipse cx="188" cy="160" rx="10" ry="6" fill="#ff8fa3" fill-opacity=".55"/>`;
    const smile = line('M138 166 Q150 178 162 166'), open = P('M136 164 Q150 190 164 164 Z', '#fff', 4);
    const m = { neutral: 'neutral', smile: 'smile', happy: 'happy', love: 'love', laugh: 'laugh', wow: 'wow', think: 'think', sad: 'sad', shy: 'shy', wink: 'wink', kiss: 'kiss', cool: 'cool', sleepy: 'sleepy', cry: 'cry', angry: 'angry', sick: 'sick', party: 'party', star: 'star', fire: 'fire', gift: 'gift' }[mood] || 'smile';
    let eyes = dots, mouth = smile, extra = '';
    switch (m) {
      case 'neutral': mouth = line('M141 170 L159 170'); break;
      case 'happy': eyes = arc(130) + arc(170); mouth = open; extra = blush; break;
      case 'laugh': eyes = arc(130) + arc(170); mouth = P('M132 162 Q150 198 168 162 Z', L, 4); break;
      case 'love': eyes = hearts; extra = blush; break;
      case 'wow': eyes = `<circle cx="130" cy="142" r="8" fill="#fff" stroke="${L}" stroke-width="4"/>${dot(130, 142, 3)}<circle cx="170" cy="142" r="8" fill="#fff" stroke="${L}" stroke-width="4"/>${dot(170, 142, 3)}`; mouth = `<ellipse cx="150" cy="174" rx="7" ry="9" fill="${L}"/>`; break;
      case 'think': eyes = dot(132, 138, 5.5) + dot(172, 138, 5.5); mouth = line('M142 172 L160 169'); extra = `<text x="204" y="104" font-size="30" font-family="serif" font-weight="700" fill="${L}">?</text>`; break;
      case 'sad': eyes = dots + brow(6); mouth = line('M138 178 Q150 166 162 178'); break;
      case 'shy': eyes = dot(130, 146, 5) + dot(170, 146, 5); mouth = line('M142 169 Q150 175 158 169'); extra = blush + line('M104 154 L112 164', 2.5) + line('M110 152 L118 162', 2.5); break;
      case 'wink': eyes = dot(130, 142, 5.5) + arc(170); mouth = smile; extra = blush; break;
      case 'kiss': eyes = dot(130, 142, 5.5) + arc(170); mouth = `<path d="${heartPath(150, 172, 6)}" fill="#ff5a6e" stroke="${L}" stroke-width="2.5"/>`; extra = blush; break;
      case 'cool': eyes = `<rect x="112" y="132" width="34" height="20" rx="8" fill="${L}"/><rect x="154" y="132" width="34" height="20" rx="8" fill="${L}"/>` + line('M146 140 L154 140', 3); mouth = line('M140 169 Q152 178 164 165'); break;
      case 'sleepy': eyes = closed; mouth = `<ellipse cx="150" cy="172" rx="5" ry="4" fill="${L}"/>`; extra = `<text x="196" y="108" font-size="24" font-family="serif" font-weight="700" fill="${L}">z</text><text x="212" y="90" font-size="18" font-family="serif" font-weight="700" fill="${L}">z</text>`; break;
      case 'cry': eyes = dots; mouth = line('M138 178 Q150 166 162 178'); extra = `<path d="M128 150 Q123 166 128 176 Q133 166 128 150Z" fill="#58a7e8" stroke="${L}" stroke-width="2.5"/><path d="M172 150 Q167 166 172 176 Q177 166 172 150Z" fill="#58a7e8" stroke="${L}" stroke-width="2.5"/>`; break;
      case 'angry': eyes = dots + brow(-6); mouth = line('M138 176 Q150 168 162 176'); extra = `<path d="M96 102 q6 -2 6 -8 q6 4 10 -2" fill="none" stroke="#ff5a45" stroke-width="3.5" stroke-linecap="round"/>`; break;
      case 'sick': eyes = closed; mouth = line('M138 172 Q144 166 150 172 Q156 178 162 172'); extra = `<path d="M196 118 Q202 132 196 138 Q190 132 196 118Z" fill="#6ec3ff" stroke="${L}" stroke-width="2.5"/>`; break;
      case 'party': eyes = arc(130) + arc(170); mouth = open; extra = blush + `<path d="M96 70 L110 100 L84 96 Z" fill="#f9a836" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><circle cx="214" cy="84" r="4" fill="#ff5a45"/><circle cx="226" cy="110" r="3.5" fill="#58a7e8"/><circle cx="76" cy="120" r="3.5" fill="#69d08a"/>`; break;
      case 'star': eyes = starE(130) + starE(170); mouth = open; break;
      case 'fire': eyes = arc(130) + arc(170); mouth = open; extra = blush + `<path d="M210 110 C214 98 226 92 224 76 C240 90 242 112 228 124 C218 132 204 126 210 110Z" fill="#ff7a45" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`; break;
      case 'gift': eyes = arc(130) + arc(170); mouth = open; extra = blush; break;
    }

    const GL = {
      none: '', round: `<circle cx="130" cy="142" r="16" fill="none" stroke="${L}" stroke-width="3.5"/><circle cx="170" cy="142" r="16" fill="none" stroke="${L}" stroke-width="3.5"/>` + line('M146 140 L154 140', 3.5),
      small: `<circle cx="130" cy="142" r="11" fill="none" stroke="${L}" stroke-width="3.5"/><circle cx="170" cy="142" r="11" fill="none" stroke="${L}" stroke-width="3.5"/>` + line('M141 140 L159 140', 3.5),
      square: `<rect x="112" y="130" width="34" height="26" rx="6" fill="none" stroke="${L}" stroke-width="3.5"/><rect x="154" y="130" width="34" height="26" rx="6" fill="none" stroke="${L}" stroke-width="3.5"/>` + line('M146 140 L154 140', 3.5)
    }[cfg.glasses];
    const ACC = {
      none: '',
      bow: P('M118 72 L96 60 L96 88 Z', '#ff7a95') + P('M118 72 L140 60 L140 88 Z', '#ff7a95') + circ(118, 74, 6, '#ff7a95'),
      flower: [0, 72, 144, 216, 288].map((a) => `<circle cx="${(188 + 13 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(78 + 13 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="9" fill="#fff" stroke="${L}" stroke-width="3"/>`).join('') + circ(188, 78, 7, '#ffc933'),
      cap: P('M98 112 Q98 66 150 64 Q202 66 202 112 Z', '#58a7e8') + P('M98 112 Q150 122 226 114 L222 104 Q170 104 98 104 Z', '#58a7e8') + circ(150, 64, 4, L),
      cat: P('M100 100 L96 56 L132 82 Z', H) + P('M200 100 L204 56 L168 82 Z', H) + P('M104 92 L102 70 L120 84 Z', '#ffb3c1', 2.5) + P('M196 92 L198 70 L180 84 Z', '#ffb3c1', 2.5),
      band: line('M98 118 Q150 52 202 118', 9).replace(`stroke="${L}"`, 'stroke="#ff7a95"') + line('M98 118 Q150 52 202 118', 2),
      star: `<path d="M118 78 L123 90 L136 92 L126 100 L129 113 L118 106 L107 113 L110 100 L100 92 L113 90 Z" fill="#ffc933" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`,
      heart: `<path d="${heartPath(184, 80, 11)}" fill="#ff5a6e" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`
    }[cfg.acc];

    const face = `<ellipse cx="150" cy="138" rx="50" ry="56" fill="${S}" stroke="${L}" stroke-width="4"/>` + circ(99, 142, 8, S) + circ(201, 142, 8, S);
    const person = (HAIR.b || '') + BODY + face + eyes + mouth + extra + (cfg.acc === 'cap' || cfg.acc === 'cat' ? '' : '') + HAIR.f + GL + ACC;
    const fid = `${id}f`, vb = o.crop || '0 0 300 300';
    const filter = o.sticker ? `<filter id="${fid}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="o"/><feDropShadow in="o" dx="0" dy="2" stdDeviation="2" flood-opacity=".25" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="pf-av" role="img" aria-label="โปรไฟล์ ${m}"><defs>${filter}<clipPath id="${id}c"><rect x="0" y="0" width="300" height="300" rx="46"/></clipPath></defs>` +
      (o.bg ? `<g clip-path="url(#${id}c)"><rect width="300" height="300" fill="${B}"/>${person}</g>` : `<g ${o.sticker ? `filter="url(#${fid})"` : ''} clip-path="url(#${id}c)">${person}</g>`) + '</svg>';
  }

  window.Profile = {
    PAL, NAMES, LISTS, listFor, defaults, random, sane,
    moods: ['neutral', 'smile', 'happy', 'love', 'laugh', 'wow', 'think', 'sad', 'shy', 'wink', 'kiss', 'cool', 'sleepy', 'cry', 'angry', 'sick', 'party', 'star', 'fire', 'gift'],
    svg,
    /** draws into el; returns { set(mood), cfg(c) } like Avatars.mount */
    mount(el, cfg, mood = 'smile', o = {}) {
      const st = { cfg, mood }; const draw = () => { el.innerHTML = svg(st.cfg, st.mood, o); };
      draw(); return { set(x) { st.mood = x; draw(); return this; }, cfg(c) { st.cfg = c; draw(); return this; } };
    }
  };
})();
