/* Avatars — cartoon styles of "พี่หมี" (round teal glasses, black fringe, white polo + yellow collar).
   Usage: const a = Avatars.mount(el, 'chibi', 'smile'); a.set('love'); a.style('bear');
   Styles: chibi | sticker | flat | bear     Moods: neutral | smile | happy | love | shy */
(function () {
  const INK = '#2b1a16', HAIR = '#15100e', TEAL = '#2e5558', YEL = '#f6b92b', SHIRT = '#f6f5f0';
  let uid = 0;

  const CSS = `
  .avt{width:100%;height:100%;overflow:visible}
  .avt .bob{animation:avBob 3.4s ease-in-out infinite;transform-origin:150px 300px}
  .avt .blink{animation:avBlink 4.6s infinite;transform-box:fill-box;transform-origin:center}
  .avt .wisp{animation:avWisp 2.6s ease-in-out infinite;transform-origin:150px 40px}
  @keyframes avBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  @keyframes avBlink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
  @keyframes avWisp{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}
  @media (prefers-reduced-motion:reduce){.avt *{animation:none!important}}`;

  /* ---------- shared parts ---------- */
  const heart = (cx, cy, s) =>
    `<path d="M${cx} ${cy + s} C${cx - s * 1.5} ${cy - s * .2} ${cx - s * .9} ${cy - s * 1.2} ${cx} ${cy - s * .4} C${cx + s * .9} ${cy - s * 1.2} ${cx + s * 1.5} ${cy - s * .2} ${cx} ${cy + s}Z" fill="#ff3d7f"/>`;

  const eyes = (m, x1, x2, y, s, flat) => {
    const one = (x) => {
      if (m === 'love') return heart(x, y, s * 1.05);
      if (m === 'happy') return `<path d="M${x - s} ${y + s * .4} q${s} ${-s * 1.5} ${s * 2} 0" stroke="${INK}" stroke-width="${s * .5}" fill="none" stroke-linecap="round"/>`;
      const dx = m === 'shy' ? -s * .3 : 0, dy = m === 'shy' ? s * .35 : 0;
      return `<g class="blink"><ellipse cx="${x + dx}" cy="${y + dy}" rx="${s * .8}" ry="${s}" fill="${INK}"/>` +
        (flat ? '' : `<circle cx="${x + dx + s * .28}" cy="${y + dy - s * .32}" r="${s * .3}" fill="#fff"/>`) + `</g>`;
    };
    return one(x1) + one(x2);
  };

  const mouth = (m, cx, y, w) => {
    const st = `stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
    if (m === 'happy' || m === 'love')
      return `<path d="M${cx - w / 2} ${y} q${w / 2} ${w * .95} ${w} 0Z" fill="#8a2236" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
        `<ellipse cx="${cx}" cy="${y + w * .3}" rx="${w * .2}" ry="${w * .1}" fill="#ff8aa5"/>`;
    if (m === 'smile') return `<path d="M${cx - w / 2} ${y} q${w / 2} ${w * .55} ${w} 0" ${st}/>`;
    if (m === 'shy') return `<path d="M${cx - w * .35} ${y + 3} q${w * .17} ${-w * .17} ${w * .35} 0 q${w * .17} ${w * .17} ${w * .35} 0" ${st}/>`;
    return `<path d="M${cx - w * .3} ${y} q${w * .3} ${w * .14} ${w * .6} 0" ${st}/>`;
  };

  const blush = (m, x1, x2, y, r) => {
    const o = m === 'shy' || m === 'love' ? .85 : .4;
    return `<g fill="#ff7a9c" opacity="${o}"><ellipse cx="${x1}" cy="${y}" rx="${r}" ry="${r * .6}"/><ellipse cx="${x2}" cy="${y}" rx="${r}" ry="${r * .6}"/></g>`;
  };

  const glasses = (x1, x2, y, rx, ry, sw, studs) =>
    `<ellipse cx="${x1}" cy="${y}" rx="${rx}" ry="${ry}" fill="#79b0aa" fill-opacity=".22" stroke="${TEAL}" stroke-width="${sw}"/>` +
    `<ellipse cx="${x2}" cy="${y}" rx="${rx}" ry="${ry}" fill="#79b0aa" fill-opacity=".22" stroke="${TEAL}" stroke-width="${sw}"/>` +
    `<path d="M${x1 + rx - 2} ${y - 4} q${(x2 - x1 - 2 * rx) / 2 + 2} -8 ${x2 - x1 - 2 * rx + 4} 0" stroke="${TEAL}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>` +
    `<path d="M${x1 - rx + 6} ${y - ry * .55} q8 -8 18 -8 M${x2 - rx + 6} ${y - ry * .55} q8 -8 18 -8" stroke="#fff" stroke-opacity=".55" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    (studs ? `<path d="M${x1 - rx - 2} ${y - ry * .5} l4 -5 l4 5 l-4 5Z M${x2 + rx - 6} ${y - ry * .5} l4 -5 l4 5 l-4 5Z" fill="#dfe3e6"/>` : '');

  const stubble = (c) => {
    let s = '';
    for (let i = 0; i < 14; i++) s += `<circle cx="${(150 + Math.cos(i * 2.4) * 28).toFixed(1)}" cy="${(238 + Math.abs(Math.sin(i * 1.9)) * 12).toFixed(1)}" r="1.6"/>`;
    return `<g fill="${c}" opacity=".3">${s}</g>`;
  };

  const body = (o) => `
    <path d="M52 300 C64 258 108 248 150 248 C192 248 236 258 248 300Z" fill="${SHIRT}" ${o}/>
    <path d="M118 252 L150 290 L150 262Z M182 252 L150 290 L150 262Z" fill="${YEL}" ${o}/>
    <path d="M136 280 L142 300" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;

  /* ---------- styles ---------- */
  const chibi = (m, outline) => {
    const o = outline ? `stroke="${INK}" stroke-width="5" stroke-linejoin="round"` : '';
    const skin = '#e3ad86';
    // zigzag fringe hairstyle (confirmed by user's screenshot) — no top wisps/tuft
    const hair = `<path d="M34 152 C26 40 100 16 150 16 C206 16 276 42 266 152 C264 122 254 104 240 96 C226 108 206 112 192 114 L180 130 L164 108 L150 132 L136 108 L120 130 L106 108 L90 128 L74 100 C56 110 44 128 34 152Z" fill="${HAIR}" ${o}/>`;
    return `<g class="bob">
      ${body(o)}
      <ellipse cx="38" cy="162" rx="15" ry="21" fill="${skin}" ${o}/><ellipse cx="262" cy="162" rx="15" ry="21" fill="${skin}" ${o}/>
      <ellipse cx="150" cy="150" rx="114" ry="106" fill="${skin}" ${o}/>
      ${stubble('#5a3b30')}
      ${hair}
      ${eyes(m, 108, 192, 168, 12)}
      ${glasses(108, 192, 168, 38, 34, 7, true)}
      <path d="M143 198 q7 7 14 0" stroke="#b77c58" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${blush(m, 66, 234, 202, 17)}
      ${mouth(m, 150, 224, 42)}
    </g>`;
  };

  const flat = (m) => {
    const skin = '#d99f77';
    return `<defs><clipPath id="c${uid}"><circle cx="150" cy="150" r="148"/></clipPath></defs>
      <g clip-path="url(#c${uid})"><rect width="300" height="300" fill="#fbd5e4"/>
      <g class="bob">
        <ellipse cx="150" cy="320" rx="130" ry="76" fill="${SHIRT}"/>
        <path d="M112 262 L150 306 L150 270Z M188 262 L150 306 L150 270Z" fill="${YEL}"/>
        <rect x="120" y="208" width="60" height="64" rx="20" fill="#c58a62"/>
        <rect x="54" y="62" width="192" height="186" rx="92" fill="${skin}"/>
        <path d="M50 160 C42 54 108 30 152 30 C206 30 260 56 250 160 C242 126 230 112 216 108 C192 120 118 120 88 108 C72 114 56 132 50 160Z" fill="${HAIR}"/>
        ${eyes(m, 108, 192, 172, 10, true)}
        ${glasses(108, 192, 172, 34, 31, 8, false).replace(/fill="#79b0aa" fill-opacity=".22"/g, 'fill="none"').replace(/<path d="M[^"]*" stroke="#fff"[^>]*\/>/, '')}
        ${blush(m, 76, 224, 206, 15)}
        ${mouth(m, 150, 222, 38)}
      </g></g>`;
  };

  const bear = (m) => {
    const fur = '#8d5a3a', furL = '#e6bd98';
    return `<g class="bob">
      ${body('')}
      <circle cx="66" cy="74" r="36" fill="${fur}"/><circle cx="66" cy="74" r="19" fill="#d9a07d"/>
      <circle cx="234" cy="74" r="36" fill="${fur}"/><circle cx="234" cy="74" r="19" fill="#d9a07d"/>
      <ellipse cx="150" cy="156" rx="112" ry="98" fill="${fur}"/>
      <path d="M62 118 C60 52 108 38 150 38 C194 38 242 52 238 118 C226 100 208 94 194 100 L180 116 L164 94 L150 118 L136 94 L120 116 L104 96 C88 98 74 106 62 118Z" fill="${HAIR}"/>      <ellipse cx="150" cy="204" rx="52" ry="40" fill="${furL}"/>
      ${eyes(m, 108, 192, 166, 11)}
      ${glasses(108, 192, 166, 36, 32, 7, true)}
      <ellipse cx="150" cy="188" rx="18" ry="12" fill="${INK}"/>
      <path d="M150 198 v8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      ${blush(m, 70, 230, 204, 16)}
      ${mouth(m === 'neutral' ? 'smile' : m, 150, 210, 40)}
    </g>`;
  };

  const STYLES = {
    chibi: (m) => chibi(m, false),
    sticker: (m) => chibi(m, true),
    flat: flat,
    bear: bear
  };

  const render = (style, mood) => {
    uid++;
    const inner = STYLES[style](mood);
    if (style !== 'sticker') return `<svg class="avt" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวละคร พี่หมี">${inner}</svg>`;
    const f = `s${uid}`;
    return `<svg class="avt" viewBox="-14 -24 328 338" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวละคร พี่หมี (สติกเกอร์)">
      <defs><filter id="${f}" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d"/>
      <feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/>
      <feDropShadow in="w" dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".35" result="ws"/>
      <feMerge><feMergeNode in="ws"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <g filter="url(#${f})">${inner}</g></svg>`;
  };

  let injected = false;
  window.Avatars = {
    styles: Object.keys(STYLES),
    moods: ['neutral', 'smile', 'happy', 'love', 'shy'],
    mount(el, style = 'chibi', mood = 'smile') {
      if (!injected) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); injected = true; }
      const state = { style, mood };
      const draw = () => { el.innerHTML = render(state.style, state.mood); };
      draw();
      const api = {
        set(m) { if (window.Avatars.moods.includes(m)) { state.mood = m; draw(); } return api; },
        style(s) { if (STYLES[s]) { state.style = s; draw(); } return api; }
      };
      return api;
    }
  };
})();
