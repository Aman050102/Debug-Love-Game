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

  const spark = (cx, cy, r, c = '#ffc933') =>
    `<path d="M${cx} ${cy - r} Q${cx + r * .18} ${cy - r * .18} ${cx + r} ${cy} Q${cx + r * .18} ${cy + r * .18} ${cx} ${cy + r} Q${cx - r * .18} ${cy + r * .18} ${cx - r} ${cy} Q${cx - r * .18} ${cy - r * .18} ${cx} ${cy - r}Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const ARC = ['happy', 'laugh', 'party', 'fire', 'gift'];
  const CLOSED = ['sleepy', 'sick'];

  const eyes = (m, x1, x2, y, s, flat) => {
    const one = (x, side) => {
      if (m === 'love') return heart(x, y, s * 1.05);
      if (m === 'star') return spark(x, y, s * 1.5, '#ffd24a');
      if (m === 'kiss' || (m === 'wink' && side === 0)) return `<path d="M${x - s} ${y + s * .4} q${s} ${-s * 1.5} ${s * 2} 0" stroke="${INK}" stroke-width="${s * .5}" fill="none" stroke-linecap="round"/>`;
      if (CLOSED.includes(m)) return `<path d="M${x - s} ${y - s * .2} q${s} ${s * 1.1} ${s * 2} 0" stroke="${INK}" stroke-width="${s * .45}" fill="none" stroke-linecap="round"/>`;
      if (m === 'wow') return `<g class="blink"><ellipse cx="${x}" cy="${y}" rx="${s * .95}" ry="${s * 1.25}" fill="${INK}"/><circle cx="${x + s * .3}" cy="${y - s * .4}" r="${s * .35}" fill="#fff"/></g>`;
      if (m === 'cry') return `<g class="blink"><ellipse cx="${x}" cy="${y}" rx="${s * .85}" ry="${s * 1.05}" fill="${INK}"/><circle cx="${x + s * .28}" cy="${y - s * .32}" r="${s * .42}" fill="#fff"/><circle cx="${x - s * .3}" cy="${y + s * .3}" r="${s * .2}" fill="#fff"/></g>`;
      if (ARC.includes(m)) return `<path d="M${x - s} ${y + s * .4} q${s} ${-s * 1.5} ${s * 2} 0" stroke="${INK}" stroke-width="${s * .5}" fill="none" stroke-linecap="round"/>`;
      if (m === 'think') return `<g class="blink"><ellipse cx="${x + s * .5}" cy="${y - s * .35}" rx="${s * .75}" ry="${s * .95}" fill="${INK}"/><circle cx="${x + s * .75}" cy="${y - s * .65}" r="${s * .27}" fill="#fff"/></g>`;
      if (m === 'angry') return `<g class="blink"><ellipse cx="${x}" cy="${y + s * .2}" rx="${s * .75}" ry="${s * .85}" fill="${INK}"/></g>`;
      if (m === 'happy') return `<path d="M${x - s} ${y + s * .4} q${s} ${-s * 1.5} ${s * 2} 0" stroke="${INK}" stroke-width="${s * .5}" fill="none" stroke-linecap="round"/>`;
      const dx = m === 'shy' ? -s * .3 : 0, dy = m === 'shy' ? s * .35 : 0;
      return `<g class="blink"><ellipse cx="${x + dx}" cy="${y + dy}" rx="${s * .8}" ry="${s}" fill="${INK}"/>` +
        (flat ? '' : `<circle cx="${x + dx + s * .28}" cy="${y + dy - s * .32}" r="${s * .3}" fill="#fff"/>`) + `</g>`;
    };
    return one(x1, 0) + one(x2, 1);
  };

  const mouth = (m, cx, y, w) => {
    const st = `stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
    if (m === 'wow') return `<ellipse cx="${cx}" cy="${y + 8}" rx="${w * .17}" ry="${w * .27}" fill="#8a2236" stroke="${INK}" stroke-width="4"/>`;
    if (m === 'sleepy') return `<ellipse cx="${cx}" cy="${y + 6}" rx="7" ry="9" fill="#8a2236" stroke="${INK}" stroke-width="3.5"/>`;
    if (m === 'kiss') return `<path d="M${cx - 2} ${y + 3} c-12 -12 -22 6 2 17 c24 -11 14 -29 2 -17z" fill="#e0556e" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
    if (m === 'think') return `<path d="M${cx - w * .25} ${y + 4} l${w * .55} ${-w * .12}" ${st}/>`;
    if (m === 'sad' || m === 'angry') return `<path d="M${cx - w * .32} ${y + 10} q${w * .32} ${-w * .36} ${w * .64} 0" ${st}/>`;
    if (m === 'cry') return `<path d="M${cx - w * .34} ${y + 14} q${w * .34} ${-w * .5} ${w * .68} 0Z" fill="#8a2236" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    if (m === 'sick') return `<path d="M${cx - w * .4} ${y + 5} q${w * .13} ${-w * .17} ${w * .27} 0 q${w * .13} ${w * .17} ${w * .27} 0 q${w * .13} ${-w * .17} ${w * .27} 0" ${st}/>`;
    if (m === 'cool') return `<path d="M${cx - w * .4} ${y + 2} q${w * .45} ${w * .3} ${w * .9} ${-w * .12}" ${st}/>`;
    if (m === 'wink' || m === 'gift') return `<path d="M${cx - w / 2} ${y} q${w / 2} ${w * .7} ${w} 0" ${st}/>`;
    if (['happy', 'love', 'laugh', 'party', 'star', 'fire'].includes(m))
      return `<path d="M${cx - w / 2} ${y} q${w / 2} ${w * .95} ${w} 0Z" fill="#8a2236" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
        `<ellipse cx="${cx}" cy="${y + w * .3}" rx="${w * .2}" ry="${w * .1}" fill="#ff8aa5"/>`;
    if (m === 'smile') return `<path d="M${cx - w / 2} ${y} q${w / 2} ${w * .55} ${w} 0" ${st}/>`;
    if (m === 'shy') return `<path d="M${cx - w * .35} ${y + 3} q${w * .17} ${-w * .17} ${w * .35} 0 q${w * .17} ${w * .17} ${w * .35} 0" ${st}/>`;
    return `<path d="M${cx - w * .3} ${y} q${w * .3} ${w * .14} ${w * .6} 0" ${st}/>`;
  };

  const blush = (m, x1, x2, y, r) => {
    const o = ['shy', 'love', 'kiss', 'fire', 'angry'].includes(m) ? .85 : .4;
    const col = m === 'angry' ? '#ff4b3e' : m === 'sick' ? '#9fd48c' : '#ff7a9c';
    return `<g fill="${col}" opacity="${o}"><ellipse cx="${x1}" cy="${y}" rx="${r}" ry="${r * .6}"/><ellipse cx="${x2}" cy="${y}" rx="${r}" ry="${r * .6}"/></g>`;
  };

  const glasses = (x1, x2, y, rx, ry, sw, studs) =>
    `<ellipse cx="${x1}" cy="${y}" rx="${rx}" ry="${ry}" fill="#79b0aa" fill-opacity=".22" stroke="${TEAL}" stroke-width="${sw}"/>` +
    `<ellipse cx="${x2}" cy="${y}" rx="${rx}" ry="${ry}" fill="#79b0aa" fill-opacity=".22" stroke="${TEAL}" stroke-width="${sw}"/>` +
    `<path d="M${x1 + rx - 2} ${y - 4} q${(x2 - x1 - 2 * rx) / 2 + 2} -8 ${x2 - x1 - 2 * rx + 4} 0" stroke="${TEAL}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>` +
    `<path d="M${x1 - rx + 6} ${y - ry * .55} q8 -8 18 -8 M${x2 - rx + 6} ${y - ry * .55} q8 -8 18 -8" stroke="#fff" stroke-opacity=".55" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    (studs ? `<path d="M${x1 - rx - 2} ${y - ry * .5} l4 -5 l4 5 l-4 5Z M${x2 + rx - 6} ${y - ry * .5} l4 -5 l4 5 l-4 5Z" fill="#dfe3e6"/>` : '');

  const brows = (m) => {
    const st = `stroke="${INK}" stroke-width="9" stroke-linecap="round" fill="none"`;
    if (m === 'angry') return `<path d="M80 134 L134 154 M220 134 L166 154" ${st}/>`;
    if (m === 'sad' || m === 'cry') return `<path d="M80 154 L134 138 M220 154 L166 138" ${st} stroke-width="7"/>`;
    if (m === 'wow') return `<path d="M82 136 q26 -14 52 0 M166 136 q26 -14 52 0" ${st} stroke-width="7"/>`;
    if (m === 'think') return `<path d="M166 140 q26 -16 52 -2" ${st} stroke-width="7"/>`;
    return '';
  };
  const extras = (m) => {
    switch (m) {
      case 'cool': return `<g><rect x="66" y="146" width="80" height="48" rx="20" fill="#16161e"/><rect x="154" y="146" width="80" height="48" rx="20" fill="#16161e"/><path d="M146 160 q4 -6 8 0" stroke="#16161e" stroke-width="6" fill="none"/><path d="M78 158 l16 -4 M166 158 l16 -4" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/></g>`;
      case 'laugh': return `<g fill="#7cc4f2" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"><path d="M64 150 c-16 -2 -26 8 -28 16 c12 4 26 -2 28 -16z"/><path d="M236 150 c16 -2 26 8 28 16 c-12 4 -26 -2 -28 -16z"/></g>`;
      case 'cry': return `<g fill="#7cc4f2" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"><path d="M96 206 c-14 20 -4 40 6 46 c12 -8 14 -26 -6 -46z"/><path d="M204 206 c-14 20 -4 40 6 46 c12 -8 14 -26 -6 -46z"/></g>`;
      case 'angry': return `<path d="M236 50 q12 8 4 22 M262 50 q-12 8 -4 22 M236 98 q12 -8 4 -22 M262 98 q-12 -8 -4 -22" stroke="#e53935" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      case 'sleepy': return `<g transform="translate(34 -4)" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M226 66 h28 l-28 32 h28"/><path d="M266 28 h18 l-18 20 h18"/></g>`;
      case 'think': return `<g transform="translate(30 -6)"><g stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"><path d="M236 62 q0 -20 18 -20 q18 0 18 16 q0 12 -16 18 v8"/></g><circle cx="256" cy="98" r="4.500" fill="${INK}"/></g>`;
      case 'kiss': return heart(242, 140, 11) + heart(262, 108, 7);
      case 'sick': return `<path d="M246 96 c-12 18 -4 32 6 34 c10 -4 14 -18 -6 -34z" fill="#7cc4f2" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/>`;
      case 'star': return spark(36, 64, 14) + spark(266, 84, 11) + spark(262, 22, 8, '#ff9ec2');
      case 'fire': return `<path d="M254 34 c6 16 22 24 22 46 a22 22 0 0 1 -44 0 c0 -9 4 -15 9 -20 c0 9 4 13 9 13 c-4 -16 -2 -28 4 -39z" fill="#ff7a2f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M254 62 c4 8 12 12 12 22 a12 12 0 0 1 -24 0 c0 -6 4 -10 12 -22z" fill="#ffd24a"/>`;
      case 'party': return `<path d="M112 28 L150 -26 L188 28Z" fill="#ff6fa5" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M128 6 l30 -8 M136 -8 l22 -6" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="-28" r="9" fill="#ffd24a" stroke="${INK}" stroke-width="4"/><g><circle cx="30" cy="70" r="6" fill="#4cc3ff"/><rect x="258" y="60" width="12" height="7" rx="2" fill="#ff7a9c" transform="rotate(30 264 63)"/><circle cx="270" cy="130" r="5" fill="#ffd24a"/><rect x="18" y="120" width="12" height="7" rx="2" fill="#7bd88f" transform="rotate(-25 24 123)"/></g>`;
      case 'gift': return `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round"><rect x="96" y="236" width="108" height="64" rx="8" fill="#ff5d8f"/><rect x="144" y="236" width="12" height="64" fill="#ffd54f" stroke-width="3"/><path d="M150 236 c-30 -26 -42 -2 -16 2 z M150 236 c30 -26 42 -2 16 2 z" fill="#ffd54f"/></g>`;
      default: return '';
    }
  };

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
      ${brows(m)}
      ${extras(m)}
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
    return `<svg class="avt" viewBox="-24 -44 348 358" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวละคร พี่หมี (สติกเกอร์)">
      <defs><filter id="${f}" x="-25%" y="-35%" width="150%" height="170%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d"/>
      <feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/>
      <feDropShadow in="w" dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".35" result="ws"/>
      <feMerge><feMergeNode in="ws"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <g filter="url(#${f})">${inner}</g></svg>`;
  };

  let injected = false;
  window.Avatars = {
    styles: Object.keys(STYLES),
    moods: ['neutral', 'smile', 'happy', 'love', 'shy', 'laugh', 'wow', 'think', 'sad', 'cry', 'angry', 'sleepy', 'wink', 'kiss', 'cool', 'sick', 'party', 'star', 'fire', 'gift'],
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
