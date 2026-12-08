// Hero banner, typing line, section headers, divider and footer.
import { C, text, measure, svgDoc, sparkles, particles, starPath, label, frame, rng } from '../lib/svg.mjs';

const r1 = (n) => Math.round(n * 10) / 10;

// ── Hero ────────────────────────────────────────────────────────────────────
export function hero() {
  const W = 1200, H = 470, cx = W / 2;
  const horizon = 352;

  // perspective floor
  let floor = '';
  for (let i = -16; i <= 16; i++) {
    const x2 = cx + i * 115;
    const x1 = cx + i * 22;
    floor += `<line x1="${x1}" y1="${horizon}" x2="${x2}" y2="${H + 10}"/>`;
  }
  let hlines = '';
  for (let k = 1; k <= 9; k++) {
    const y = r1(horizon + 125 * Math.pow(k / 9, 1.9));
    hlines += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  }
  const R = rng(11);
  let streaks = '';
  for (let i = -12; i <= 12; i += 2) {
    const j = i + (R() > 0.5 ? 1 : 0);
    const d = r1(2.6 + R() * 2.5), dl = r1(-R() * 5);
    streaks += `<line x1="${cx + j * 22}" y1="${horizon}" x2="${cx + j * 115}" y2="${H + 10}" pathLength="100" stroke-dasharray="7 93" class="flow" style="animation-duration:${d}s;animation-delay:${dl}s"/>`;
  }

  // Name
  const nameOpts = { x: cx, y: 214, font: 'display:800', size: 94, ls: 5, anchor: 'middle' };
  const nameW = measure('DENISA LUPU', 'display:800', 94, 5);
  const nameD = text('DENISA LUPU', { ...nameOpts, id: 'nm', inline: true });

  // Subtitle with a glowing ×
  const sF = 'sans:500', sS = 30, gap = 22;
  const a = 'Computer Science', b = 'Computer Engineering';
  const wa = measure(a, sF, sS, 0.5), wb = measure(b, sF, sS, 0.5), wx = measure('×', 'sans:400', 36);
  const total = wa + wx + gap * 2 + wb;
  const sx = cx - total / 2;
  const subtitle = text(a, { x: sx, y: 274, font: sF, size: sS, ls: 0.5, fill: C.white }) +
    text('×', { x: sx + wa + gap, y: 276, font: 'sans:400', size: 36, fill: C.neon, attrs: 'filter="url(#fGlow)" class="br"' }) +
    text(b, { x: sx + wa + gap * 2 + wx, y: 274, font: sF, size: sS, ls: 0.5, fill: C.white });

  const tag = 'Where technology meets creativity.';
  const tagW = measure(tag, 'sans:400', 21, 0.4);
  const ty = 318;
  const tagline = text(tag, { x: cx, y: ty, font: 'sans:400', size: 21, ls: 0.4, fill: C.crystal, anchor: 'middle' }) +
    `<g stroke="url(#gFadeL)" stroke-width="1.2"><line x1="${cx - tagW / 2 - 150}" y1="${ty - 7}" x2="${cx - tagW / 2 - 24}" y2="${ty - 7}"/></g>
     <g stroke="url(#gFadeR)" stroke-width="1.2"><line x1="${cx + tagW / 2 + 24}" y1="${ty - 7}" x2="${cx + tagW / 2 + 150}" y2="${ty - 7}"/></g>
     <path transform="translate(${cx - tagW / 2 - 16} ${ty - 7})" d="${starPath(5)}" fill="${C.neon}"/>
     <path transform="translate(${cx + tagW / 2 + 16} ${ty - 7})" d="${starPath(5)}" fill="${C.neon}"/>`;

  const top = 'SOFTWARE  ·  AI  ·  DATA  ·  DESIGN';

  const orbit = `M${cx - 500} 200a500 92 0 1 0 1000 0a500 92 0 1 0 -1000 0`;

  const body = `
<defs>
  <linearGradient id="gShine" gradientUnits="userSpaceOnUse" x1="${cx - nameW / 2 - 300}" y1="0" x2="${cx - nameW / 2}" y2="0">
    <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    <animateTransform attributeName="gradientTransform" type="translate" values="0 0;0 0;${nameW + 320} 0" keyTimes="0;.55;1" dur="7s" repeatCount="indefinite"/>
  </linearGradient>
  <linearGradient id="gName" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#fff"/><stop offset=".75" stop-color="#FFE3F6"/><stop offset="1" stop-color="${C.crystal}"/></linearGradient>
  <linearGradient id="gFadeL"><stop offset="0" stop-color="${C.neon}" stop-opacity="0"/><stop offset="1" stop-color="${C.neon}"/></linearGradient>
  <linearGradient id="gFadeR"><stop offset="0" stop-color="${C.neon}"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>
  <linearGradient id="gFloorFade" x1="0" y1="${horizon}" x2="0" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff"/></linearGradient>
  <linearGradient id="gSideFade" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".2" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
  <mask id="mFloor"><rect y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#gFloorFade)"/></mask>
  <mask id="mSide"><rect width="${W}" height="${H}" fill="url(#gSideFade)"/></mask>
  <clipPath id="clipHero"><rect width="${W}" height="${H}" rx="30"/></clipPath>
  <linearGradient id="gHorizon"><stop offset="0" stop-color="${C.neon}" stop-opacity="0"/><stop offset=".5" stop-color="${C.crystal}"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>
</defs>
<g clip-path="url(#clipHero)">
  <rect width="${W}" height="${H}" fill="${C.deep}"/>
  <rect width="${W}" height="${H}" fill="url(#pGrid)" opacity=".55"/>
  <ellipse cx="${cx}" cy="215" rx="560" ry="230" fill="url(#gGlow)" class="br" opacity=".6"/>
  <ellipse cx="120" cy="40" rx="260" ry="160" fill="url(#gGlowSoft)"/>
  <ellipse cx="1110" cy="420" rx="300" ry="180" fill="url(#gGlowSoft)"/>

  <g mask="url(#mFloor)"><g stroke="${C.neon}" stroke-opacity=".45" stroke-width="1">${floor}${hlines}</g>
  <g stroke="${C.crystal}" stroke-width="2" stroke-linecap="round">${streaks}</g></g>
  <rect x="0" y="${horizon - 1}" width="${W}" height="2" fill="url(#gHorizon)" filter="url(#fGlow)"/>

  <g mask="url(#mSide)">
    <path d="${orbit}" stroke="url(#gHolo)" stroke-width="1.3" opacity=".55" transform="rotate(-5 ${cx} 200)"/>
    <path d="M${cx - 440} 205a440 64 0 1 0 880 0a440 64 0 1 0 -880 0" stroke="${C.electric}" stroke-dasharray="2 10" stroke-linecap="round" opacity=".45" transform="rotate(4 ${cx} 205)"/>
    <g transform="rotate(-5 ${cx} 200)"><circle r="4.5" fill="#fff" filter="url(#fGlow)"><animateMotion dur="14s" repeatCount="indefinite" path="${orbit}"/></circle></g>
  </g>

  ${sparkles(30, { x: 30, y: 20, w: W - 60, h: 330 }, 5, { min: 2.5, max: 8 })}
  ${particles(46, { x: 20, y: 60, w: W - 40, h: 400 }, 9, { rise: 70 })}

  ${label(top, cx, 104, { size: 15, ls: 3.2, anchor: 'middle', fill: C.electric })}

  <g>
    <use href="#nm" fill="${C.neon}" filter="url(#fBlur)" class="br" opacity=".9"/>
    <use href="#nm" fill="${C.electric}" filter="url(#fSoft)" opacity=".55"/>
    ${nameD.replace('<path ', '<path fill="url(#gName)" ')}
    <use href="#nm" fill="url(#gShine)" opacity=".85"/>
  </g>
  <g transform="translate(${cx + nameW / 2 + 26} 128)"><path d="${starPath(15)}" fill="#fff" filter="url(#fGlow)" class="tw" style="--d:4.5s"/></g>
  <g transform="translate(${cx - nameW / 2 - 22} 222)"><path d="${starPath(10)}" fill="${C.crystal}" filter="url(#fGlow)" class="tw" style="--d:5.5s;--dl:-2s"/></g>

  ${subtitle}
  ${tagline}

  <g transform="translate(46 42)">
    <rect x="0" y="0" width="38" height="38" rx="10" transform="rotate(45 19 19)" stroke="${C.neon}" stroke-width="1.5" fill="${C.neon}" fill-opacity=".08"/>
    ${text('DL', { x: 19, y: 25, font: 'display:700', size: 15, fill: C.white, anchor: 'middle' })}
  </g>
  <g>
    <circle cx="${r1(W - 46 - measure('BASED IN ROMANIA', 'mono:500', 13, 2.4) - 18)}" cy="61" r="4" fill="${C.neon}"/><circle cx="${r1(W - 46 - measure('BASED IN ROMANIA', 'mono:500', 13, 2.4) - 18)}" cy="61" r="4" fill="none" stroke="${C.neon}" class="pulse"/>
    ${label('BASED IN ROMANIA', W - 46, 66, { size: 13, ls: 2.4, anchor: 'end', fill: C.crystal })}
  </g>
</g>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="30" stroke="url(#gEdge)" stroke-width="1.5"/>`;

  return svgDoc({
    w: W, h: H,
    title: 'Denisa Lupu — Computer Science × Computer Engineering',
    desc: 'Animated hero banner: the name DENISA LUPU in glowing white and neon pink above a perspective grid, with sparkling stars, rising light particles and a holographic orbit. Tagline: Where technology meets creativity.',
    css: `.flow{animation:flow 3s linear infinite}@keyframes flow{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}`,
    body,
  });
}

// ── Typing line ─────────────────────────────────────────────────────────────
export function typing(phrases) {
  const W = 1200, H = 92, cx = W / 2, y = 56;
  const F = 'sans:500', S = 28, LS = 0.3;
  const typeT = 0.065, delT = 0.028, hold = 2.4, pause = 0.5;

  // timeline
  const slots = [];
  let t = 0;
  for (const p of phrases) {
    const n = [...p].length;
    const s = { p, n, start: t, typeEnd: t + n * typeT, holdEnd: t + n * typeT + hold };
    s.delEnd = s.holdEnd + n * delT;
    t = s.delEnd + pause;
    slots.push(s);
  }
  const T = t;
  const k = (v) => (v / T).toFixed(4);

  let groups = '';
  slots.forEach((s, i) => {
    const prompt = '›';
    const pw = measure(prompt, 'mono:500', S) + 16;
    const tw = measure(s.p, F, S, LS);
    const x0 = cx - (tw + pw) / 2 + pw;
    // character boundaries
    const bounds = [0];
    for (let c = 1; c <= s.n; c++) bounds.push(measure([...s.p].slice(0, c).join(''), F, S, LS) + (c < s.n ? LS : 0));
    const vals = [0], times = [0];
    const push = (tm, v) => { times.push(tm); vals.push(v); };
    push(s.start, 0);
    for (let c = 1; c <= s.n; c++) push(s.start + c * typeT, bounds[c] + 3);
    for (let c = s.n - 1; c >= 0; c--) push(s.holdEnd + (s.n - c) * delT, c === 0 ? 0 : bounds[c] + 3);
    push(s.delEnd + pause * 0.6, 0);
    // dedupe/monotonic keyTimes and close at 1
    const kt = [], kv = [];
    times.forEach((tm, j) => { const key = k(tm); if (kt.length && kt[kt.length - 1] === key) { kv[kv.length - 1] = vals[j]; } else { kt.push(key); kv.push(vals[j]); } });
    if (kt[kt.length - 1] !== '1.0000') { kt.push('1.0000'); kv.push(0); }
    const widthVals = kv.map((v) => r1(v)).join(';');
    const cursorVals = kv.map((v) => `${r1(v)} 0`).join(';');
    const promptVals = kt.map((tm) => (Number(tm) >= Number(k(s.start)) && Number(tm) < Number(k(s.delEnd + pause * 0.6)) - 0.00001 ? 1 : 0)).join(';');
    groups += `
<clipPath id="cl${i}"><rect x="${r1(x0 - 2)}" y="${y - 34}" width="0" height="48"><animate attributeName="width" values="${widthVals}" keyTimes="${kt.join(';')}" calcMode="discrete" dur="${T.toFixed(2)}s" repeatCount="indefinite"/></rect></clipPath>
<g opacity="0"><animate attributeName="opacity" values="${promptVals}" keyTimes="${kt.join(';')}" calcMode="discrete" dur="${T.toFixed(2)}s" repeatCount="indefinite"/>
  ${text(prompt, { x: x0 - pw, y, font: 'mono:500', size: S, fill: C.neon, attrs: 'filter="url(#fGlow)"' })}
  <g clip-path="url(#cl${i})">${text(s.p, { x: x0, y, font: F, size: S, ls: LS, fill: C.white })}</g>
  <g><animateTransform attributeName="transform" type="translate" values="${cursorVals}" keyTimes="${kt.join(';')}" calcMode="discrete" dur="${T.toFixed(2)}s" repeatCount="indefinite"/>
    <rect x="${r1(x0 + 1)}" y="${y - 25}" width="3" height="32" rx="1.5" fill="${C.neon}" filter="url(#fGlow)" class="blink"/></g>
</g>`;
  });

  const body = `${frame(0, 0, W, H, { r: 22, corners: false, gx: 0.5, gy: 0.5, delay: -3 })}
${sparkles(8, { x: 40, y: 18, w: 220, h: 56 }, 31, { min: 2, max: 5 })}
${sparkles(8, { x: W - 260, y: 18, w: 220, h: 56 }, 32, { min: 2, max: 5 })}
${groups}`;

  return svgDoc({
    w: W, h: H,
    title: 'Typing animation',
    desc: `Animated typing line cycling through: ${phrases.join(' / ')}`,
    css: `.blink{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}`,
    body,
  });
}

// ── Section header ──────────────────────────────────────────────────────────
export function section(num, title, sub) {
  const W = 1200, H = 132, cx = W / 2;
  const tW = measure(title, 'display:700', 38, 1.5);
  const numStr = String(num).padStart(2, '0');
  const lineL = cx - tW / 2 - 40;
  const lineR = cx + tW / 2 + 40;
  const body = `
<defs>
  <linearGradient id="gL" x1="0" x2="1"><stop offset="0" stop-color="${C.neon}" stop-opacity="0"/><stop offset="1" stop-color="${C.neon}"/></linearGradient>
  <linearGradient id="gR" x1="0" x2="1"><stop offset="0" stop-color="${C.neon}"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="${C.deep}"/>
<rect width="${W}" height="${H}" rx="22" fill="url(#pGrid)" opacity=".6"/>
<ellipse cx="${cx}" cy="${H / 2}" rx="${tW * 0.75}" ry="70" fill="url(#gGlowSoft)" class="br"/>
${text(`— ${numStr} —`, { x: cx, y: 48, font: 'mono:500', size: 15, ls: 3, fill: C.neon, anchor: 'middle' })}
${text(title, { x: cx, y: 98, font: 'display:700', size: 38, ls: 1.5, anchor: 'middle', fill: 'url(#gWhite)' })}
<rect x="${r1(lineL - 300)}" y="${82}" width="300" height="1.5" fill="url(#gL)"/>
<rect x="${r1(lineR)}" y="${82}" width="300" height="1.5" fill="url(#gR)"/>
<g transform="translate(${r1(lineL + 14)} 82.7)"><path d="${starPath(6)}" fill="${C.crystal}" class="tw" style="--d:3.5s"/></g>
<g transform="translate(${r1(lineR - 14)} 82.7)"><path d="${starPath(6)}" fill="${C.crystal}" class="tw" style="--d:3.5s;--dl:-1.7s"/></g>
<circle cx="${r1(lineL - 300)}" cy="82.7" r="3" fill="#fff" filter="url(#fGlow)"><animate attributeName="cx" values="${r1(lineL - 300)};${r1(lineL)}" dur="3.2s" repeatCount="indefinite"/><animate attributeName="cy" values="82.7;82.7" dur="3.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3.2s" repeatCount="indefinite"/></circle>
<circle cx="${r1(lineR + 300)}" cy="82.7" r="3" fill="#fff" filter="url(#fGlow)"><animate attributeName="cx" values="${r1(lineR + 300)};${r1(lineR)}" dur="3.2s" repeatCount="indefinite"/><animate attributeName="cy" values="82.7;82.7" dur="3.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3.2s" repeatCount="indefinite"/></circle>
${sub ? text(sub.toUpperCase(), { x: cx, y: 120, font: 'mono:500', size: 12, ls: 2.6, fill: C.crystal, anchor: 'middle', attrs: 'opacity=".7"' }) : ''}
${sparkles(5, { x: 60, y: 24, w: 260, h: 84 }, num * 13, { min: 2, max: 5 })}
${sparkles(5, { x: W - 320, y: 24, w: 260, h: 84 }, num * 17, { min: 2, max: 5 })}
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="22" stroke="url(#gEdge)" stroke-opacity=".7"/>`;
  return svgDoc({ w: W, h: H, title: `${numStr} — ${title}`, desc: sub ? `${title}: ${sub}` : title, body });
}

// ── Divider ─────────────────────────────────────────────────────────────────
export function divider() {
  const W = 1200, H = 36, cy = 18;
  const body = `
<defs><linearGradient id="gD" x1="0" x2="1"><stop offset="0" stop-color="${C.neon}" stop-opacity="0"/><stop offset=".5" stop-color="${C.electric}"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>
<linearGradient id="gBeam" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<rect x="60" y="${cy - 0.75}" width="${W - 120}" height="1.5" fill="url(#gD)"/>
<rect y="${cy - 1.5}" width="160" height="3" fill="url(#gBeam)" filter="url(#fSoft)"><animate attributeName="x" values="60;${W - 220}" dur="5s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="5s" repeatCount="indefinite"/></rect>
<g transform="translate(${W / 2} ${cy})"><path d="${starPath(11)}" fill="#fff" filter="url(#fGlow)" class="tw" style="--d:4s"/></g>
<circle cx="${W / 2 - 28}" cy="${cy}" r="2" fill="${C.neon}"/><circle cx="${W / 2 + 28}" cy="${cy}" r="2" fill="${C.neon}"/>`;
  return svgDoc({ w: W, h: H, title: 'Divider', desc: 'Animated neon divider line', body });
}

// ── Footer ──────────────────────────────────────────────────────────────────
export function footer() {
  const W = 1200, H = 250, cx = W / 2;
  const wave = (amp, ph, y) => {
    let d = `M0 ${y}`;
    for (let x = 0; x <= W; x += 20) d += `L${x} ${r1(y + Math.sin((x / W) * Math.PI * 3 + ph) * amp)}`;
    return d;
  };
  const waves = [0, 1, 2, 3].map((i) => {
    const y = 175 + i * 14;
    const a = wave(14 - i * 2, i * 0.8, y), b = wave(14 - i * 2, i * 0.8 + Math.PI, y);
    return `<path d="${a}" stroke="${i % 2 ? C.electric : C.neon}" stroke-opacity="${0.75 - i * 0.15}" stroke-width="${1.6 - i * 0.25}"><animate attributeName="d" values="${a};${b};${a}" dur="${9 + i * 2}s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path>`;
  }).join('');
  const body = `
<defs><clipPath id="clipF"><rect width="${W}" height="${H}" rx="30"/></clipPath>
<linearGradient id="gFade" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".2" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="mF"><rect width="${W}" height="${H}" fill="url(#gFade)"/></mask></defs>
<g clip-path="url(#clipF)">
<rect width="${W}" height="${H}" fill="${C.deep}"/>
<rect width="${W}" height="${H}" fill="url(#pGrid)" opacity=".5"/>
<ellipse cx="${cx}" cy="${H}" rx="620" ry="170" fill="url(#gGlow)" class="br"/>
<g mask="url(#mF)" filter="url(#fSoft)" opacity=".6">${waves}</g>
<g mask="url(#mF)">${waves}</g>
${sparkles(22, { x: 30, y: 16, w: W - 60, h: 140 }, 77, { min: 2, max: 7 })}
${particles(28, { x: 20, y: 120, w: W - 40, h: 130 }, 78, { rise: 80 })}
${text('Creating. Coding. Evolving.', { x: cx, y: 92, font: 'display:700', size: 34, ls: 1.2, anchor: 'middle', fill: 'url(#gWhite)' })}
${text('THANK YOU FOR STOPPING BY', { x: cx, y: 128, font: 'mono:500', size: 13, ls: 4, anchor: 'middle', fill: C.electric })}
</g>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="30" stroke="url(#gEdge)" stroke-width="1.5"/>`;
  return svgDoc({ w: W, h: H, title: 'Creating. Coding. Evolving.', desc: 'Animated footer with flowing neon waves, sparkles and the line: Creating. Coding. Evolving. Thank you for stopping by.', body });
}
