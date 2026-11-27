/* Profile — minimal line-art avatar builder (original artwork, drawn as SVG).
   cfg = { g:'f'|'m'|'x', hair, body, glasses, acc, c:{hair,skin,clothes,bg,line} }
   Profile.svg(cfg, mood, {bg, sticker, crop}) -> svg string      Profile.random(g)  Profile.default(g)
   Moods match the app's mood keys (happy, love, laugh, wow, think, sad, shy, wink, kiss, cool, sleepy, cry, angry, sick, party, star, fire, gift, smile, neutral). */
(function () {
  const PAL = {
    hair: ['#1a1412', '#3b2a22', '#5a3a2e', '#8a5a3c', '#a9503f', '#c9794a', '#e7b84a', '#f4e3a1', '#6b6f8f', '#2b4a8f', '#3aa386', '#7a4bd1', '#d97ba0', '#e9e2d6'],
    skin: ['#ffffff', '#fde4d4', '#f8d5bd', '#f3c9a5', '#e5b48a', '#d9a06b', '#bf875a', '#a96b42', '#8a5535', '#6e4529'],
    clothes: ['#ffffff', '#f5ecd7', '#ff5a45', '#f26d8f', '#f9a836', '#ffd54a', '#69d08a', '#2e9e7d', '#58a7e8', '#3d5fc4', '#d9a7ee', '#8a6bd1', '#8a8f98', '#2c2c3a'],
    bg: ['#f5f3f0', '#fbe6ec', '#f7c6d4', '#ffe6a8', '#f9a836', '#cfeedd', '#10b872', '#cfe3fb', '#4f86ee', '#d9d2f2', '#6a5bb0', '#ff5a45'],
    line: ['#111111', '#2b1a16', '#0b3036', '#3a3050', '#9a4650', '#1e7a5a', '#4a4a8f', '#5a3a2e']
  };
  const NAMES = {
    hair: { highpony: 'หางม้าสูง', sidepony: 'หางม้าข้าง', pigtailbraid: 'เปียสองข้าง', halfup: 'มัดครึ่งหัว', lob: 'บ็อบยาว', layer: 'ซอยเลเยอร์', swept: 'ปัดข้าง', slick: 'เสยหลัง', quiff: 'ปอมปาดัวร์', curtain: 'ม่านหน้า', dread: 'เดรดล็อก', bro: 'ซอยหยัก', hime: 'ฮิเมะ', braid: 'เปียข้าง', spacebuns: 'สองมวย', shag: 'ซอยยุ่ง', bowl: 'ทรงบาวล์', afro: 'แอโฟร', undercut: 'อันเดอร์คัต', topknot: 'จุกมวย', mohawk: 'โมฮอว์ก', bald: 'หัวเลี่ยน', bob: 'บ็อบ', long: 'ยาวตรง', ponytail: 'หางม้า', bun: 'มวย', twin: 'แกละ', curly: 'ลอน', wavy: 'ยาวลอน', cap: 'สั้นเก๋', short: 'สั้น', side: 'แสกข้าง', curlym: 'หยิกสั้น', buzz: 'เกรียน', fringe: 'หน้าม้า', messy: 'ยุ่งๆ' },
    body: { cardigan: 'คาร์ดิแกน', vneck: 'คอวี', suit: 'สูทผูกไท', scarf: 'ผ้าพันคอ', apron: 'ผ้ากันเปื้อน', sailor: 'ชุดกะลาสี', polo: 'โปโล', turtleneck: 'คอเต่า', jacket: 'แจ็คเก็ต', stripe: 'ลายทาง', overall: 'เอี๊ยม', uniform: 'ชุดนักเรียน', tee: 'เสื้อยืด', hoodie: 'ฮู้ด', collar: 'เสื้อเชิ้ต', sweater: 'สเวตเตอร์', dress: 'เดรส', blazer: 'เบลเซอร์', tank: 'แขนกุด' },
    glasses: { heartg: 'หัวใจ', stars: 'ดาว', thin: 'รีบาง', teal: 'กลมหนา', cat: 'แคทอาย', sun: 'กันแดด', half: 'ครึ่งกรอบ', none: 'ไม่ใส่', round: 'กลม', small: 'เล็ก', square: 'เหลี่ยม' },
    acc: { beret: 'เบเร่ต์', bucket: 'หมวกบักเก็ต', cowboy: 'หมวกคาวบอย', sprout: 'ต้นอ่อน', bigbow: 'โบว์ใหญ่', partyhat: 'หมวกปาร์ตี้', pin: 'กิ๊บหนีบ', beanie: 'ไหมพรม', crown: 'มงกุฎ', bunny: 'หูกระต่าย', headphone: 'หูฟัง', halo: 'ฮาโล', wreath: 'มงกุฎดอกไม้', none: 'ไม่มี', bow: 'โบว์', flower: 'ดอกไม้', cap: 'หมวกแก๊ป', cat: 'หูแมว', band: 'ที่คาดผม', star: 'กิ๊บดาว', heart: 'กิ๊บหัวใจ' }
  };
  NAMES.eyes = { dot: 'จุด', lash: 'ขนตา', oval: 'วงรี', big: 'ตากลมโต', sleepy: 'ตาง่วง', sharp: 'ตาเรียว' }; NAMES.brow = { none: 'ไม่มี', soft: 'บาง', thick: 'หนา', arch: 'โค้ง', flat: 'ตรง', sad: 'หางตก' };
  NAMES.ear = { none: 'ไม่มี', stud: 'ตุ้มหู', hoop: 'ห่วง', heart: 'หัวใจ', pearl: 'ไข่มุก' }; NAMES.mouth = { smile: 'ยิ้ม', grin: 'ยิ้มกว้าง', smirk: 'ยิ้มมุมปาก', small: 'ยิ้มเล็ก', cat: 'ปากแมว', tongue: 'แลบลิ้น' }; NAMES.nose = { none: 'ไม่มี', dot: 'จุด', line: 'เส้น', button: 'กลม' }; NAMES.cheek = { none: 'ไม่มี', soft: 'อมชมพู', rosy: 'แดงระเรื่อ', stripe: 'ขีดการ์ตูน' }; NAMES.extra = { none: 'ไม่มี', freckles: 'กระ', mustache: 'หนวด', beard: 'เครา', stubble: 'เคราบางๆ', mole: 'ไฝ' };
  NAMES.style = { line: 'ลายเส้น', chibi: 'ชิบิ' };
  const STYLES = ['line'];
  const LISTS = {
    hair: { f: ['bob', 'long', 'ponytail', 'bun', 'twin', 'curly', 'wavy', 'cap', 'hime', 'braid', 'spacebuns', 'shag', 'bowl', 'highpony', 'sidepony', 'pigtailbraid', 'halfup', 'lob', 'layer', 'swept'], m: ['bro', 'short', 'side', 'curlym', 'buzz', 'fringe', 'messy', 'undercut', 'afro', 'topknot', 'mohawk', 'bowl', 'bald', 'slick', 'quiff', 'curtain', 'dread', 'swept'] },
    body: { f: ['polo', 'tee', 'hoodie', 'collar', 'dress', 'sweater', 'tank', 'blazer', 'turtleneck', 'jacket', 'stripe', 'overall', 'uniform', 'cardigan', 'vneck', 'suit', 'scarf', 'apron', 'sailor'], m: ['polo', 'tee', 'hoodie', 'collar', 'sweater', 'blazer', 'tank', 'turtleneck', 'jacket', 'stripe', 'overall', 'uniform', 'cardigan', 'vneck', 'suit', 'scarf', 'apron', 'sailor'] },
    glasses: ['none', 'round', 'teal', 'thin', 'heartg', 'stars', 'small', 'square', 'cat', 'half', 'sun'],
    eyes: ['dot', 'lash', 'oval', 'big', 'sleepy', 'sharp'], brow: ['none', 'soft', 'thick', 'arch', 'flat', 'sad'], ear: ['none', 'stud', 'hoop', 'heart', 'pearl'], mouth: ['smile', 'grin', 'smirk', 'small', 'cat', 'tongue'], nose: ['none', 'dot', 'line', 'button'], cheek: ['none', 'soft', 'rosy', 'stripe'], extra: ['none', 'freckles', 'mustache', 'beard', 'stubble', 'mole'],
    acc: ['none', 'bow', 'flower', 'cap', 'cat', 'band', 'star', 'heart', 'beanie', 'crown', 'bunny', 'headphone', 'halo', 'wreath', 'beret', 'bucket', 'cowboy', 'sprout', 'bigbow', 'partyhat', 'pin']
  };
  LISTS.hair.x = [...new Set([...LISTS.hair.f, ...LISTS.hair.m])]; LISTS.body.x = [...LISTS.body.f];
  const listFor = (part, g) => (LISTS[part][g] ? LISTS[part][g] : LISTS[part]);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const defaults = (g) => ({ style: 'line', g, hair: LISTS.hair[g][0], body: 'tee', glasses: 'none', acc: 'none', eyes: 'dot', brow: 'soft', extra: 'none', ear: 'none', mouth: 'smile', nose: 'none', cheek: 'none', c: { hair: PAL.hair[0], skin: PAL.skin[0], clothes: PAL.clothes[0], bg: PAL.bg[0], line: PAL.line[0] } });
  const random = (g = 'x') => ({
    style: 'line', g, hair: pick(LISTS.hair[g]), body: pick(LISTS.body[g]), glasses: Math.random() < .35 ? pick(LISTS.glasses.slice(1)) : 'none', acc: Math.random() < .5 ? pick(LISTS.acc.slice(1)) : 'none',
    eyes: pick(LISTS.eyes), brow: pick(LISTS.brow), ear: Math.random() < .3 ? pick(LISTS.ear.slice(1)) : 'none', mouth: pick(LISTS.mouth), nose: Math.random() < .5 ? pick(LISTS.nose.slice(1)) : 'none', cheek: Math.random() < .5 ? pick(LISTS.cheek.slice(1)) : 'none', extra: Math.random() < .3 ? pick(LISTS.extra.slice(1).filter((x) => g === 'f' ? (x === 'freckles' || x === 'mole') : g === 'm' ? true : x === 'freckles' || x === 'mole')) : 'none',
    c: { hair: pick(PAL.hair), skin: pick(PAL.skin), clothes: pick(PAL.clothes), bg: pick(PAL.bg.slice(0, 1).concat(PAL.bg.slice(1))), line: PAL.line[0] }
  });
  const sane = (cfg) => { // tolerate old/partial data
    const g = ['f', 'm', 'x'].includes(cfg && cfg.g) ? cfg.g : 'x', d = defaults(g), c = (cfg && cfg.c) || {};
    const ok = (v, a, f) => (a.includes(v) ? v : f);
    return { style: 'line', g, eyes: ok(cfg && cfg.eyes, LISTS.eyes, 'dot'), brow: ok(cfg && cfg.brow, LISTS.brow, 'soft'), extra: ok(cfg && cfg.extra, LISTS.extra, 'none'), ear: ok(cfg && cfg.ear, LISTS.ear, 'none'), mouth: ok(cfg && cfg.mouth, LISTS.mouth, 'smile'), nose: ok(cfg && cfg.nose, LISTS.nose, 'none'), cheek: ok(cfg && cfg.cheek, LISTS.cheek, 'none'), hair: ok(cfg && cfg.hair, LISTS.hair[g], d.hair), body: ok(cfg && cfg.body, LISTS.body[g], d.body), glasses: ok(cfg && cfg.glasses, LISTS.glasses, 'none'), acc: ok(cfg && cfg.acc, LISTS.acc, 'none'),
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
,
      highpony: { b: P(cap, H) + P('M168 74 Q216 40 238 88 Q244 122 222 128 Q228 96 196 86 Z', H) + circ(172, 76, 6, '#ff7a95'), f: P(bangs, H) },
      sidepony: { b: P(cap, H) + P('M104 102 Q58 110 52 170 Q50 198 74 192 Q80 152 108 130 Z', H) + circ(104, 108, 6, '#ff7a95'), f: P('M97 130 Q100 82 150 78 Q200 82 203 130 Q176 96 150 100 Q118 98 97 130 Z', H) },
      pigtailbraid: { b: P(cap, H) + [160, 182, 204].map((y) => circ(92, y, 10, H) + circ(208, y, 10, H)).join('') + circ(92, 218, 5, '#ff7a95') + circ(208, 218, 5, '#ff7a95'), f: P(bangs, H) },
      halfup: { b: P('M94 134 Q88 62 150 60 Q212 62 206 134 L220 268 Q150 282 80 268 Z', H) + circ(150, 54, 15, H) + circ(150, 66, 4, '#ff7a95'), f: P('M97 134 Q102 82 150 76 Q198 82 203 134 Q176 94 138 104 Q112 112 97 134 Z', H) },
      lob: { b: P('M92 136 Q86 66 150 62 Q214 66 208 136 L216 214 Q184 226 168 204 L132 204 Q116 226 84 214 Z', H), f: P('M97 134 Q102 82 150 76 Q198 82 203 134 Q176 94 138 104 Q112 112 97 134 Z', H) },
      layer: { b: P('M94 134 Q86 62 150 60 Q214 62 206 134 L226 250 L206 236 L204 268 L180 246 L150 276 L120 246 L96 268 L94 236 L74 250 Z', H), f: P('M97 134 Q100 82 150 76 Q200 82 203 134 Q176 98 150 112 Q124 98 97 134 Z', H) },
      swept: { b: '', f: P('M97 134 Q92 70 150 66 Q210 72 204 130 Q170 90 120 116 Q104 124 97 134 Z', H) },
      slick: { b: '', f: P('M98 124 Q94 70 150 64 Q206 70 202 124 Q196 98 150 92 Q104 98 98 124 Z', H) + line('M112 98 Q150 80 190 98', 3) + line('M104 110 Q150 90 196 110', 3) },
      quiff: { b: '', f: P('M98 126 Q86 54 150 46 Q218 54 202 126 Q194 98 160 92 Q130 90 98 126 Z', H) },
      curtain: { b: '', f: P('M97 140 Q92 76 150 70 L146 102 Q116 106 97 140 Z', H) + P('M203 140 Q208 76 150 70 L154 102 Q184 106 203 140 Z', H) },
      dread: { b: [92, 106, 120, 168, 182, 196].map((x) => `<rect x="${x}" y="108" width="12" height="86" rx="6" fill="${H}" stroke="${L}" stroke-width="3.5"/>`).join('') + P(cap, H), f: P('M98 126 Q96 74 150 70 Q204 74 202 126 Q190 98 150 96 Q110 98 98 126 Z', H) },
      bro: { b: '', f: P('M96 132 Q88 64 150 60 Q212 64 204 132 L195 104 L179 120 L164 100 L148 120 L132 100 L116 120 L104 104 Z', H) },
      hime: { b: P('M94 134 Q88 62 150 60 Q212 62 206 134 L214 262 Q150 274 86 262 Z', H), f: P('M97 128 Q96 80 150 76 Q204 80 203 128 L203 110 Q150 100 97 110 Z', H) + P('M97 118 L90 196 L108 196 L108 126 Z', H) + P('M203 118 L210 196 L192 196 L192 126 Z', H) },
      braid: { b: P(cap, H) + circ(214, 150, 11, H) + circ(218, 174, 11, H) + circ(214, 198, 11, H) + circ(206, 128, 6, '#ff7a95'), f: P(bangs, H) },
      spacebuns: { b: circ(110, 70, 19, H) + circ(190, 70, 19, H) + P(cap, H), f: P(bangs, H) },
      shag: { b: P('M94 140 L84 176 L104 164 Z M206 140 L216 176 L196 164 Z', H), f: P('M96 142 Q88 78 150 68 Q212 78 204 142 L196 118 L184 138 L172 112 L150 134 L128 112 L116 138 L104 118 Z', H) },
      bowl: { b: P('M96 136 Q90 72 150 66 Q210 72 204 136 L204 152 L196 152 L196 120 L104 120 L104 152 L96 152 Z', H), f: P('M97 128 Q96 82 150 78 Q204 82 203 128 L203 108 Q150 96 97 108 Z', H) },
      afro: { b: `<circle cx="150" cy="104" r="72" fill="${H}" stroke="${L}" stroke-width="4"/>`, f: P('M106 118 Q150 90 194 118 Q190 98 150 94 Q110 98 106 118 Z', H) },
      undercut: { b: '', f: P('M104 112 Q100 76 150 68 Q200 76 196 112 Q172 92 150 96 Q128 92 104 112 Z', H) + P('M98 126 Q98 106 106 108 L106 132 Z', H, 3, 'fill-opacity=".35"') + P('M202 126 Q202 106 194 108 L194 132 Z', H, 3, 'fill-opacity=".35"') },
      topknot: { b: circ(150, 56, 16, H), f: P('M98 126 Q96 74 150 70 Q204 74 202 126 Q190 98 150 96 Q110 98 98 126 Z', H) },
      mohawk: { b: '', f: P('M104 120 Q106 100 130 98 L170 98 Q194 100 196 120 Q170 104 130 104 Z', H, 3, 'fill-opacity=".3"') + P('M136 100 L140 54 L150 72 L158 50 L164 72 L172 56 L166 100 Z', H) },
      bald: { b: '', f: line('M120 100 Q150 84 180 100', 3) }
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
,
      polo: neck + P(T, C) + P('M118 214 L138 240 L150 226 Z', '#f6b92b') + P('M182 214 L162 240 L150 226 Z', '#f6b92b') + line('M150 228 L150 300', 3),
      cardigan: neck + P(T, '#fff') + P('M62 300 Q64 236 116 214 L150 262 L184 214 Q236 236 238 300 Z', C) + line('M150 262 L150 300', 3) + circ(150, 276, 3, L) + circ(150, 291, 3, L),
      vneck: neck + P(T, C) + P('M118 214 Q150 232 182 214 L150 258 Z', S),
      suit: neck + P(T, '#fff') + P('M62 300 Q64 236 116 214 L146 270 L130 300 Z', C) + P('M238 300 Q236 236 184 214 L154 270 L170 300 Z', C) + P('M145 236 L155 236 L159 262 L150 278 L141 262 Z', '#e84a5f'),
      scarf: neck + P(T, '#f5ecd7') + P('M112 206 Q150 238 188 206 L192 230 Q150 256 108 230 Z', C) + P('M168 232 L190 232 L196 282 L172 286 Z', C),
      apron: neck + P(T, '#fff') + P('M110 300 L116 234 L184 234 L190 300 Z', C) + line('M116 234 L124 216', 4) + line('M184 234 L176 216', 4) + `<rect x="132" y="268" width="36" height="22" rx="3" fill="none" stroke="${L}" stroke-width="3"/>`,
      sailor: neck + P(T, '#fff') + P('M104 218 L150 272 L196 218 Q150 238 104 218 Z', C) + P('M140 254 L160 254 L150 268 Z', '#e84a5f'),
      turtleneck: neck + P(T, C) + P('M124 190 L124 224 Q150 238 176 224 L176 190 Q150 198 124 190 Z', C) + line('M126 206 Q150 214 174 206', 3),
      jacket: neck + P(T, C) + P('M128 216 L150 232 L172 216 Q150 238 128 216 Z', '#fff') + P('M116 214 L136 246 L150 230 L142 214 Z', C) + P('M184 214 L164 246 L150 230 L158 214 Z', C) + line('M150 232 L150 300', 3) + line('M104 278 L124 278', 3) + line('M176 278 L196 278', 3),
      stripe: neck + P(T, C) + `<g clip-path="url(#${id}t)">` + [238, 258, 278].map((y) => `<path d="M60 ${y} L240 ${y}" stroke="#fff" stroke-width="9"/>`).join('') + '</g>' + P(T, 'none'),
      overall: neck + P(T, '#fff') + P('M96 300 L100 250 L200 250 L204 300 Z', C) + P('M108 250 L116 216 L128 218 L122 250 Z', C) + P('M192 250 L184 216 L172 218 L178 250 Z', C) + circ(122, 250, 3.5, '#ffc933') + circ(178, 250, 3.5, '#ffc933'),
      uniform: neck + P(T, '#fff') + P('M100 300 Q104 246 130 226 L150 254 L170 226 Q196 246 200 300 Z', C) + P('M118 214 L138 236 L150 224 Z', '#fff') + P('M182 214 L162 236 L150 224 Z', '#fff') + P('M140 232 L150 226 L160 232 L150 244 Z', '#e84a5f') + P('M150 244 L143 270 L150 264 L157 270 Z', '#e84a5f')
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

    if (eyes === dots) eyes = { dot: dots, lash: dots + line('M122 138 L116 134', 3) + line('M124 133 L120 128', 3) + line('M178 138 L184 134', 3) + line('M176 133 L180 128', 3), oval: `<ellipse cx="130" cy="142" rx="4.5" ry="7.5" fill="${L}"/><ellipse cx="170" cy="142" rx="4.5" ry="7.5" fill="${L}"/>`, big: `<circle cx="130" cy="142" r="8" fill="${L}"/><circle cx="170" cy="142" r="8" fill="${L}"/><circle cx="127" cy="139" r="2.6" fill="#fff"/><circle cx="167" cy="139" r="2.6" fill="#fff"/>`, sleepy: `<path d="M122 142 A8 8 0 0 0 138 142 Z" fill="${L}"/><path d="M162 142 A8 8 0 0 0 178 142 Z" fill="${L}"/>` + line('M121 142 L139 142', 3) + line('M161 142 L179 142', 3), sharp: line('M120 144 Q130 134 141 140', 4.5) + line('M180 144 Q170 134 159 140', 4.5) + dot(130, 142, 3.5) + dot(170, 142, 3.5) }[cfg.eyes] || dots;
    const BROW = { none: '', soft: line('M120 127 Q130 121 140 125', 3) + line('M160 125 Q170 121 180 127', 3), thick: line('M119 128 L140 125', 6) + line('M160 125 L181 128', 6), arch: line('M119 130 Q130 116 141 126', 3.5) + line('M159 126 Q170 116 181 130', 3.5), flat: line('M119 126 L141 126', 3.5) + line('M159 126 L181 126', 3.5), sad: line('M119 124 L141 130', 3.5) + line('M159 130 L181 124', 3.5) };
    const brows = ['neutral', 'smile', 'happy', 'laugh', 'shy', 'wink', 'kiss', 'think', 'party', 'gift', 'fire'].includes(m) ? BROW[cfg.brow] : '';
    const beard = cfg.extra === 'beard' ? P('M101 150 Q104 198 150 206 Q196 198 199 150 Q188 178 150 180 Q112 178 101 150 Z', H, 4) : '';
    const marks = { none: '', beard: '', freckles: [[118, 157], [125, 162], [132, 156], [168, 156], [175, 162], [182, 157]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9" fill="#c98a63"/>`).join(''), mustache: P('M131 165 Q140 158 150 164 Q160 158 169 165 Q160 171 150 167 Q140 171 131 165 Z', H, 3), stubble: [[110, 168], [116, 176], [124, 184], [134, 190], [146, 193], [158, 193], [168, 190], [178, 184], [186, 176], [192, 168], [128, 176], [172, 176], [140, 183], [160, 183]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${L}" fill-opacity=".55"/>`).join(''), mole: `<circle cx="168" cy="172" r="2.4" fill="${L}"/>` }[cfg.extra] || '';
    if (m === 'smile') mouth = { smile, grin: P('M134 163 Q150 188 166 163 Z', '#fff', 4), smirk: line('M140 169 Q152 177 164 166'), small: line('M144 168 Q150 172 156 168'), cat: line('M137 167 Q143 176 150 167 Q157 176 163 167'), tongue: smile + P('M144 171 Q150 187 156 171 Z', '#ff7a95', 3) }[cfg.mouth] || smile;
    const nose = { none: '', dot: dot(150, 154, 2.2), line: line('M149 150 L146 158 L152 158', 2.5), button: `<ellipse cx="150" cy="155" rx="4.5" ry="3" fill="none" stroke="${L}" stroke-width="2.5"/>` }[cfg.nose] || '';
    const cheeks = { none: '', soft: '<ellipse cx="112" cy="160" rx="10" ry="6" fill="#ff8fa3" fill-opacity=".45"/><ellipse cx="188" cy="160" rx="10" ry="6" fill="#ff8fa3" fill-opacity=".45"/>', rosy: '<ellipse cx="112" cy="160" rx="13" ry="8.5" fill="#ff6f8a" fill-opacity=".6"/><ellipse cx="188" cy="160" rx="13" ry="8.5" fill="#ff6f8a" fill-opacity=".6"/>', stripe: [[106, 154], [112, 154], [118, 154], [182, 154], [188, 154], [194, 154]].map(([x, y]) => line(`M${x} ${y} L${x - 3} ${y + 9}`, 2.5)).join('') }[cfg.cheek] || '';
    const ears = { none: '', stud: circ(99, 153, 3.2, '#ffc933') + circ(201, 153, 3.2, '#ffc933'), hoop: `<circle cx="99" cy="161" r="7" fill="none" stroke="#ffc933" stroke-width="3.5"/><circle cx="201" cy="161" r="7" fill="none" stroke="#ffc933" stroke-width="3.5"/>`, heart: `<path d="${heartPath(99, 158, 6)}" fill="#ff5a6e" stroke="${L}" stroke-width="2"/><path d="${heartPath(201, 158, 6)}" fill="#ff5a6e" stroke="${L}" stroke-width="2"/>`, pearl: circ(99, 156, 4.5, '#fff') + circ(201, 156, 4.5, '#fff') }[cfg.ear] || '';
    const GL = {
      none: '', round: `<circle cx="130" cy="142" r="16" fill="none" stroke="${L}" stroke-width="3.5"/><circle cx="170" cy="142" r="16" fill="none" stroke="${L}" stroke-width="3.5"/>` + line('M146 140 L154 140', 3.5),
      small: `<circle cx="130" cy="142" r="11" fill="none" stroke="${L}" stroke-width="3.5"/><circle cx="170" cy="142" r="11" fill="none" stroke="${L}" stroke-width="3.5"/>` + line('M141 140 L159 140', 3.5),
      square: `<rect x="112" y="130" width="34" height="26" rx="6" fill="none" stroke="${L}" stroke-width="3.5"/><rect x="154" y="130" width="34" height="26" rx="6" fill="none" stroke="${L}" stroke-width="3.5"/>` + line('M146 140 L154 140', 3.5)
,
      teal: `<circle cx="130" cy="142" r="17" fill="#2e5558" fill-opacity=".12" stroke="#2e5558" stroke-width="5"/><circle cx="170" cy="142" r="17" fill="#2e5558" fill-opacity=".12" stroke="#2e5558" stroke-width="5"/>` + `<path d="M147 140 L153 140" stroke="#2e5558" stroke-width="4.5"/><path d="M122 134 L127 134" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/><path d="M162 134 L167 134" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>`,
      thin: `<ellipse cx="130" cy="142" rx="17" ry="13" fill="none" stroke="${L}" stroke-width="2.5"/><ellipse cx="170" cy="142" rx="17" ry="13" fill="none" stroke="${L}" stroke-width="2.5"/>` + line('M147 140 L153 140', 2.5),
      heartg: `<path d="${heartPath(130, 142, 11)}" fill="none" stroke="#ff5a6e" stroke-width="3.5" stroke-linejoin="round"/><path d="${heartPath(170, 142, 11)}" fill="none" stroke="#ff5a6e" stroke-width="3.5" stroke-linejoin="round"/>` + line('M142 138 L158 138', 3),
      stars: [130, 170].map((x) => `<path d="M${x} 126 L${x + 5} 137 L${x + 17} 138 L${x + 8} 146 L${x + 11} 158 L${x} 152 L${x - 11} 158 L${x - 8} 146 L${x - 17} 138 L${x - 5} 137 Z" fill="none" stroke="#f9a836" stroke-width="3.5" stroke-linejoin="round"/>`).join('') + line('M146 140 L154 140', 3),
      cat: `<path d="M110 140 Q112 130 126 130 L146 134 Q148 150 134 154 Q114 154 110 140 Z" fill="none" stroke="${L}" stroke-width="3.5" stroke-linejoin="round"/><path d="M190 140 Q188 130 174 130 L154 134 Q152 150 166 154 Q186 154 190 140 Z" fill="none" stroke="${L}" stroke-width="3.5" stroke-linejoin="round"/>` + line('M146 138 L154 138', 3.5),
      half: line('M112 140 Q130 126 148 140', 3.5) + line('M152 140 Q170 126 188 140', 3.5) + line('M148 138 L152 138', 3.5) + line('M112 140 L112 150', 3) + line('M188 140 L188 150', 3),
      sun: `<rect x="110" y="131" width="36" height="24" rx="10" fill="#1d1d2b"/><rect x="154" y="131" width="36" height="24" rx="10" fill="#1d1d2b"/>` + line('M146 140 L154 140', 3.5) + `<path d="M118 138 L126 138" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/><path d="M162 138 L170 138" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/>`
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
,
      beret: P('M98 112 Q96 76 150 70 Q214 74 206 110 Q150 100 98 112 Z', '#c4476a') + circ(168, 68, 4, '#c4476a'),
      bucket: P('M104 108 Q106 72 150 70 Q194 72 196 108 Z', '#8aa6c8') + P('M88 112 Q150 98 212 112 Q212 124 150 120 Q88 124 88 112 Z', '#8aa6c8'),
      cowboy: P('M70 108 Q150 130 230 108 Q214 96 196 100 Q198 64 150 62 Q102 64 104 100 Q86 96 70 108 Z', '#b07a4a') + line('M106 98 Q150 106 194 98', 3),
      sprout: line('M150 84 L150 60', 4) + P('M150 64 Q130 40 112 52 Q124 74 150 64 Z', '#69d08a') + P('M150 64 Q170 40 188 52 Q176 74 150 64 Z', '#69d08a'),
      bigbow: P('M150 86 L106 58 L106 102 Z', '#ff7a95') + P('M150 86 L194 58 L194 102 Z', '#ff7a95') + circ(150, 82, 9, '#ff7a95'),
      partyhat: P('M120 102 L150 40 L180 102 Z', '#f9a836') + line('M128 86 L172 86', 3) + line('M136 68 L164 68', 3) + circ(150, 38, 6, '#ff5a6e'),
      pin: P('M164 86 L198 94 L194 104 L160 96 Z', '#ffc933', 3) + P('M164 100 L198 108 L194 118 L160 110 Z', '#ffc933', 3),
      beanie: P('M98 114 Q98 62 150 60 Q202 62 202 114 Z', '#e86a5a') + P('M95 112 L205 112 L205 126 L95 126 Z', '#d4544a') + circ(150, 58, 9, '#fff') + line('M110 112 L110 126', 3) + line('M130 112 L130 126', 3) + line('M150 112 L150 126', 3) + line('M170 112 L170 126', 3) + line('M190 112 L190 126', 3),
      crown: P('M112 86 L118 56 L134 74 L150 52 L166 74 L182 56 L188 86 Z', '#ffc933') + circ(150, 52, 4, '#ff5a6e') + circ(118, 56, 3.5, '#58a7e8') + circ(182, 56, 3.5, '#58a7e8'),
      bunny: P('M120 92 Q104 34 122 32 Q140 34 136 90 Z', '#fff') + P('M164 90 Q160 34 178 32 Q196 34 180 92 Z', '#fff') + P('M122 80 Q114 46 122 44 Q130 46 129 80 Z', '#ffb3c1', 2.5) + P('M171 80 Q168 46 178 44 Q186 46 178 80 Z', '#ffb3c1', 2.5),
      headphone: line('M96 134 Q96 60 150 60 Q204 60 204 134', 7) + `<rect x="86" y="118" width="20" height="38" rx="9" fill="#58a7e8" stroke="${L}" stroke-width="4"/><rect x="194" y="118" width="20" height="38" rx="9" fill="#58a7e8" stroke="${L}" stroke-width="4"/>`,
      halo: `<ellipse cx="150" cy="60" rx="36" ry="9" fill="none" stroke="#ffc933" stroke-width="7"/><ellipse cx="150" cy="60" rx="36" ry="9" fill="none" stroke="${L}" stroke-width="1.5"/>`,
      wreath: [200, 222, 244, 266, 288, 310, 332].map((a, i) => { const r = (a * Math.PI) / 180, x = (150 + 56 * Math.cos(r)).toFixed(1), y = (112 + 56 * Math.sin(r)).toFixed(1); return `<circle cx="${(+x + 6).toFixed(1)}" cy="${(+y + 6).toFixed(1)}" r="5" fill="#69d08a"/><circle cx="${x}" cy="${y}" r="7" fill="${['#ff7a95', '#fff', '#ffc933'][i % 3]}" stroke="${L}" stroke-width="3"/>`; }).join('')
    }[cfg.acc];

    const face = `<ellipse cx="150" cy="138" rx="50" ry="56" fill="${S}" stroke="${L}" stroke-width="4"/>` + circ(99, 142, 8, S) + circ(201, 142, 8, S);
    const person = (HAIR.b || '') + BODY + face + ears + beard + cheeks + eyes + brows + nose + mouth + marks + extra + HAIR.f + GL + ACC;
    const fid = `${id}f`, vb = o.crop || '0 0 300 300';
    const filter = o.sticker ? `<filter id="${fid}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="o"/><feDropShadow in="o" dx="0" dy="2" stdDeviation="2" flood-opacity=".25" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="pf-av" role="img" aria-label="โปรไฟล์ ${m}"><defs>${filter}<clipPath id="${id}t"><path d="${T}"/></clipPath><clipPath id="${id}c"><rect x="0" y="0" width="300" height="300" rx="46"/></clipPath></defs>` +
      (o.bg ? `<g clip-path="url(#${id}c)"><rect width="300" height="300" fill="${B}"/>${person}</g>` : `<g ${o.sticker ? `filter="url(#${fid})"` : ''} clip-path="url(#${id}c)">${person}</g>`) + '</svg>';
  }

  window.Profile = {
    PAL, NAMES, LISTS, STYLES, listFor, defaults, random, sane,
    moods: ['neutral', 'smile', 'happy', 'love', 'laugh', 'wow', 'think', 'sad', 'shy', 'wink', 'kiss', 'cool', 'sleepy', 'cry', 'angry', 'sick', 'party', 'star', 'fire', 'gift'],
    svg,
    /** draws into el; returns { set(mood), cfg(c) } like Avatars.mount */
    mount(el, cfg, mood = 'smile', o = {}) {
      const st = { cfg, mood }; const draw = () => { el.innerHTML = svg(st.cfg, st.mood, o); };
      draw(); return { set(x) { st.mood = x; draw(); return this; }, cfg(c) { st.cfg = c; draw(); return this; } };
    }
  };
})();
