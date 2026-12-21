// Content cards: about, education, tech universe, projects, experience,
// achievements, horizon and contact buttons.
import { C, text, measure, para, svgDoc, sparkles, particles, starPath, label, frame, chip, chips, rng } from '../lib/svg.mjs';
import { icon } from '../lib/icons.mjs';
import fs from 'node:fs';

const r1 = (n) => Math.round(n * 10) / 10;
const fit = (s, font, size, maxW, ls = 0) => { while (size > 10 && measure(s, font, size, ls) > maxW) size -= 0.5; return size; };
const title = (s, x, y, size = 30, o = {}) => text(s, { x, y, font: 'display:700', size, ls: o.ls ?? 0.4, fill: o.fill ?? 'url(#gWhite)', anchor: o.anchor });
const body = (s, x, y, width, o = {}) => para(s, { x, y, width, font: o.font ?? 'sans:400', size: o.size ?? 17, lh: o.lh ?? 26, fill: o.fill ?? '#EBDDE6', ls: 0.1 });
const pill = (s, xRight, y, o = {}) => {
  const w = measure(s, 'mono:500', 13, 1.4) + 26;
  return chip(s, xRight - w, y, { size: 13, ls: 1.4, h: 28, padX: 13, bgo: 0.16, fill: C.white, ...o }).svg;
};
const star = (x, y, r, fill = '#fff', cls = 'tw', style = '') =>
  `<g transform="translate(${r1(x)} ${r1(y)})"><path d="${starPath(r)}" fill="${fill}" class="${cls}" style="${style}"/></g>`;

// ── About: quick-facts bento ────────────────────────────────────────────────
export function about() {
  const W = 1200, H = 400;
  // Tile A
  const a = frame(0, 0, 580, H, { gx: 0.2, gy: 0.9, delay: 0 });
  const aTitle = ['Two degrees.', 'One direction.'].map((l, i) => title(l, 40, 128 + i * 50, 40)).join('');
  const aText = body('Computer Science in Bucharest and Computer Engineering in Galați, studied side by side — a mix of theory and hands-on engineering.', 40, 238, 470, { size: 18, lh: 28 });
  // interlocking rings
  const rings = `<g transform="translate(470 92)" fill="none" stroke-width="1.6">
    <circle r="34" cx="-20" stroke="${C.neon}" opacity=".9"/><circle r="34" cx="20" stroke="${C.crystal}" opacity=".9"/>
    <circle r="34" cx="-20" stroke="${C.neon}" filter="url(#fSoft)" class="br"/>
    <circle r="3.5" fill="#fff" stroke="none" filter="url(#fGlow)"><animateMotion dur="6s" repeatCount="indefinite" path="M0-27a34 34 0 1 1 0 54a34 34 0 1 1 0-54"/></circle></g>`;

  // Tile B: focus
  const b = frame(600, 0, 600, 190, { gx: 0.9, gy: 0.2, delay: -2 });
  const bChips = chips(['Software Development', 'Artificial Intelligence', 'Data Analytics', 'Business Intelligence', 'Web Development', 'UI/UX Design', 'Creative Technology'], 632, 74, 540, { size: 14, h: 30, gap: 9 });

  // Tile C: location
  const c = frame(600, 210, 290, 190, { gx: 0.5, gy: 0.6, delay: -4, corners: false });
  const pin = `<g transform="translate(830 268)"><circle r="7" fill="${C.neon}" filter="url(#fGlow)"/><circle r="7" fill="none" stroke="${C.neon}" stroke-width="1.5" class="pulse"/><circle r="7" fill="none" stroke="${C.crystal}" class="pulse" style="animation-delay:-1.3s"/></g>`;

  // Tile D: languages
  const d = frame(910, 210, 290, 190, { gx: 0.5, gy: 0.6, delay: -6, corners: false });
  const langs = [['Romanian', 'Native'], ['English', 'C1*'], ['German', 'B1–B2*']].map(([l, v], i) =>
    text(l, { x: 940, y: 298 + i * 30, font: 'sans:500', size: 18, fill: C.white }) +
    text(v, { x: 1170, y: 298 + i * 30, font: 'mono:500', size: 14, fill: C.electric, anchor: 'end' })).join('');

  const svg = `
${a}${label('// CURRENTLY', 40, 62)}${rings}${aTitle}${aText.svg}
${chip('CS · YEAR 3', 40, 330, { size: 13, h: 30, ls: 1.2 }).svg}${chip('CE · YEAR 4', 40 + measure('CS · YEAR 3', 'mono:500', 13, 1.2) + 40, 330, { size: 13, h: 30, ls: 1.2 }).svg}
${sparkles(6, { x: 300, y: 320, w: 240, h: 50 }, 41, { min: 2, max: 5 })}
${b}${label('// FOCUS AREAS', 632, 50)}${bChips.svg}
${c}${label('// BASED IN', 630, 260)}${title('Romania', 630, 318, 34)}${text('Studying in Bucharest & Galați', { x: 630, y: 352, font: 'sans:400', size: 15, fill: C.crystal, attrs: 'opacity=".8"' })}${pin}
${d}${label('// LANGUAGES', 940, 260)}${langs}${text('*self-assessed', { x: 1170, y: 381, font: 'mono:500', size: 11, fill: C.crystal, anchor: 'end', attrs: 'opacity=".6"' })}`;
  return svgDoc({ w: W, h: H, title: 'Quick facts about Denisa', desc: 'Two degrees, one direction: Computer Science in Bucharest and Computer Engineering in Galați. Focus areas: software development, AI, data analytics, business intelligence, web development, UI/UX design, creative technology. Based in Romania. Languages: Romanian (native), English (C1, self-assessed), German (B1–B2, self-assessed).', body: svg });
}

// ── Education ───────────────────────────────────────────────────────────────
export function education() {
  const W = 1200, H = 430;
  const card = (x, o) => {
    const f = frame(x, 0, 580, H, { gx: o.gx, gy: 0.15, delay: o.delay });
    const num = text(o.n, { x: x + 540, y: 118, font: 'display:800', size: 96, anchor: 'end', fill: 'none', inline: true, attrs: `stroke="${C.neon}" stroke-width="1.4" opacity=".55"` });
    const uni = para(o.uni, { x: x + 40, y: 210, width: 480, font: 'sans:600', size: 22, lh: 30, fill: C.white });
    const fac = para(o.faculty, { x: x + 40, y: 210 + uni.height + 6, width: 470, font: 'sans:400', size: 17, lh: 25, fill: C.crystal });
    return `${f}
      ${label(o.kind, x + 40, 62)}
      ${num}
      ${title(o.degree, x + 40, 158, fit(o.degree, 'display:700', 36, 500, 0.4))}
      ${uni.svg}${fac.svg}
      <rect x="${x + 40}" y="${H - 92}" width="500" height="1" fill="${C.neon}" opacity=".35"/>
      ${chip(o.years, x + 40, H - 70, { size: 14, h: 32 }).svg}
      ${pill(o.year, x + 540, H - 68, { bgo: 0.2 })}`;
  };
  const svg = `
${card(0, { n: '01', kind: "// BACHELOR'S DEGREE", degree: 'Computer Science', uni: 'University of Bucharest', faculty: 'Faculty of Mathematics and Computer Science', years: '2024 — PRESENT', year: 'CURRENTLY · YEAR 3', gx: 0.15, delay: 0 })}
${card(620, { n: '02', kind: "// BACHELOR'S DEGREE", degree: 'Computer Engineering', uni: '“Dunărea de Jos” University of Galați', faculty: 'Faculty of Automation, Computers, Electrical and Electronics Engineering', years: '2023 — PRESENT', year: 'CURRENTLY · YEAR 4', gx: 0.85, delay: -4.5 })}
<g transform="translate(600 215)">
  <circle r="30" fill="${C.deep}" stroke="${C.neon}" stroke-width="1.5"/>
  <circle r="30" fill="none" stroke="${C.neon}" class="pulse" style="animation-duration:3.2s"/>
  ${text('×', { x: 0, y: 11, font: 'sans:400', size: 34, fill: C.white, anchor: 'middle', attrs: 'filter="url(#fGlow)"' })}
</g>`;
  return svgDoc({ w: W, h: H, title: 'Education: two degrees in parallel', desc: "1) Bachelor's degree in Computer Science, University of Bucharest, Faculty of Mathematics and Computer Science, 2024 – present, currently in year 3. 2) Bachelor's degree in Computer Engineering, “Dunărea de Jos” University of Galați, Faculty of Automation, Computers, Electrical and Electronics Engineering, 2023 – present, currently in year 4.", body: svg });
}

// ── Tech universe ───────────────────────────────────────────────────────────
const TW = 80, TH = 92, TG = 9;
function tile(name, labelText, x, y) {
  const lw = measure(labelText, 'mono:500', 11.5, 0.3);
  const size = lw > 70 ? 10 : 11.5;
  return `<g>
  <rect x="${x}" y="${y}" width="${TW}" height="${TH}" rx="16" fill="${C.neon}" fill-opacity=".06" stroke="${C.neon}" stroke-opacity=".35"/>
  <rect x="${x + 18}" y="${y + 1}" width="${TW - 36}" height="1.5" rx=".75" fill="${C.crystal}" opacity=".7"/>
  <g filter="url(#fSoft)" opacity=".75">${icon(name, x + 23, y + 16, 34, C.neon)}</g>
  ${icon(name, x + 23, y + 16, 34, '#fff')}
  ${text(labelText, { x: x + TW / 2, y: y + 76, font: 'mono:500', size, ls: 0.3, fill: C.crystal, anchor: 'middle' })}
</g>`;
}
function panel(x, y, w, h, heading, items, o = {}) {
  let s = frame(x, y, w, h, { r: 22, corners: false, gx: o.gx ?? 0.9, gy: 0.1, delay: o.delay ?? 0 });
  s += label(heading, x + 24, y + 38, { size: 14 });
  items.forEach(([n, l], i) => { s += tile(n, l, x + 24 + i * (TW + TG), y + 56); });
  return s;
}
export function stack() {
  const W = 1200, H = 560, PH = 170;
  const r2 = PH + 20, r3 = 2 * (PH + 20);
  const langs = [['python', 'Python'], ['java', 'Java'], ['c', 'C'], ['cplusplus', 'C++'], ['csharp', 'C#'], ['php', 'PHP'], ['sql', 'SQL'], ['r', 'R']];
  const svg = `
${panel(0, 0, 760, PH, '// PROGRAMMING LANGUAGES', langs, { delay: 0 })}
${panel(780, 0, 420, PH, '// GAME DEVELOPMENT', [['unity', 'Unity'], ['csharp', 'C#']], { delay: -3 })}
${text('Unity 6 · URP', { x: 1000, y: 98, font: 'sans:500', size: 17, fill: C.white })}
${text('3D gameplay, UI,', { x: 1000, y: 124, font: 'sans:400', size: 15, fill: C.crystal })}
${text('physics, animation', { x: 1000, y: 146, font: 'sans:400', size: 15, fill: C.crystal })}
${panel(0, r2, 590, PH, '// WEB DEVELOPMENT', [['html', 'HTML'], ['css', 'CSS'], ['php', 'PHP'], ['mysql', 'MySQL'], ['nodejs', 'Node.js'], ['pnpm', 'pnpm']], { delay: -5 })}
${panel(610, r2, 590, PH, '// DATA & ANALYTICS', [['python', 'Python'], ['r', 'R'], ['sql', 'SQL'], ['mysql', 'MySQL']], { delay: -7 })}
${text('Simulation', { x: 1022, y: r2 + 92, font: 'sans:500', size: 17, fill: C.white })}
${text('Monte Carlo methods', { x: 1022, y: r2 + 118, font: 'sans:400', size: 15, fill: C.crystal })}
${text('in Python and R', { x: 1022, y: r2 + 140, font: 'sans:400', size: 15, fill: C.crystal })}
${panel(0, r3, 1200, PH, '// DEVELOPER TOOLS & WORKFLOW', [['git', 'Git'], ['github', 'GitHub'], ['linux', 'Linux'], ['visualstudio', 'Visual Studio'], ['vscode', 'VS Code'], ['autocad', 'AutoCAD']], { delay: -9 })}
${chips(['Feature branches', 'Pull requests', 'Code reviews', 'Merge conflicts', 'Automated checks'], 570, r3 + 64, 610, { size: 14, h: 32, gap: 10 }).svg}
${sparkles(4, { x: 1080, y: r3 + 20, w: 100, h: 30 }, 61, { min: 2, max: 5 })}`;
  return svgDoc({ w: W, h: H, title: 'My Tech Universe', desc: 'Programming languages: Python, Java, C, C++, C#, PHP, SQL, R. Game development: Unity, C#. Web development: HTML, CSS, PHP, MySQL, Node.js, pnpm. Data and analytics: Python, R, SQL, MySQL, simulation with Monte Carlo methods. Developer tools: Git, GitHub, Linux, Visual Studio, VS Code, AutoCAD. Workflow: feature branches, pull requests, code reviews, merge conflicts, automated checks.', body: svg });
}

// ── Projects ────────────────────────────────────────────────────────────────
function cta(x, y) {
  return `<g>${text('VIEW REPOSITORY', { x, y, font: 'mono:500', size: 14, ls: 2, fill: C.neon })}
  <g transform="translate(${r1(x + measure('VIEW REPOSITORY', 'mono:500', 14, 2) + 12)} ${y - 5})"><path d="M0 0h18m-6-6 6 6-6 6" stroke="${C.neon}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nudge"/></g></g>`;
}
const nudgeCSS = `.nudge{animation:nudge 1.8s ease-in-out infinite}@keyframes nudge{50%{transform:translateX(5px)}}`;

export function projectCodebot() {
  const W = 1200, H = 500;
  const s = 34, ox = 812, oy = 160;
  const iso = (i, j) => [ox + (i - j) * s, oy + (i + j) * s / 2];
  const cell = (i, j) => { const [x, y] = iso(i, j); return `M${x} ${y - s / 2}L${x + s} ${y}L${x} ${y + s / 2}L${x - s} ${y}Z`; };
  // path the robot follows
  const route = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2], [4, 2]];
  const obstacles = [[3, 0], [1, 2], [3, 3], [0, 4]];
  let grid = '';
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) grid += `<path d="${cell(i, j)}"/>`;
  const routeCells = route.map(([i, j], k) => `<path d="${cell(i, j)}" fill="${C.neon}" fill-opacity="0"><animate attributeName="fill-opacity" values="0;0;.35;.35;0" keyTimes="0;${(k / 9).toFixed(3)};${((k + 0.3) / 9).toFixed(3)};.9;1" dur="9s" repeatCount="indefinite"/></path>`).join('');
  const cube = (cx, cy, h, top, side1, side2, extra = '') => `<g ${extra}><path d="M${cx} ${cy - s / 2 - h + 6}L${cx + s * 0.62} ${cy - h + 6 - s * 0.19}L${cx} ${cy - h + 6 + s * 0.12}L${cx - s * 0.62} ${cy - h + 6 - s * 0.19}Z" fill="${top}"/><path d="M${cx - s * 0.62} ${cy - h + 6 - s * 0.19}L${cx} ${cy - h + 6 + s * 0.12}L${cx} ${cy + 6 + s * 0.12}L${cx - s * 0.62} ${cy + 6 - s * 0.19}Z" fill="${side1}"/><path d="M${cx + s * 0.62} ${cy - h + 6 - s * 0.19}L${cx} ${cy - h + 6 + s * 0.12}L${cx} ${cy + 6 + s * 0.12}L${cx + s * 0.62} ${cy + 6 - s * 0.19}Z" fill="${side2}"/></g>`;
  const obs = obstacles.map(([i, j]) => { const [x, y] = iso(i, j); return cube(x, y, 26, '#2A1A26', '#170E15', '#1F131C'); }).join('');
  const [gx, gy] = iso(4, 2);
  const goal = `<g transform="translate(${gx} ${gy})"><ellipse rx="20" ry="10" fill="none" stroke="${C.crystal}" stroke-width="2" filter="url(#fGlow)"/><ellipse rx="20" ry="10" fill="none" stroke="${C.neon}" class="pulse"/></g>`;
  // robot motion: time per step 1s; hold on turns
  const pts = route.map(([i, j]) => iso(i, j));
  const [sx, sy] = pts[0];
  const vals = [...pts.map(([x, y]) => `${r1(x - sx)} ${r1(y - sy)}`), `${r1(pts[6][0] - sx)} ${r1(pts[6][1] - sy)}`, '0 0'];
  const robot = `<g><animateTransform attributeName="transform" type="translate" values="${vals.join(';')}" keyTimes="0;.111;.222;.333;.444;.555;.666;.9;1" calcMode="spline" keySplines="${Array(8).fill('.5 0 .5 1').join(';')}" dur="9s" repeatCount="indefinite"/>
    <ellipse cx="${sx}" cy="${sy + 2}" rx="17" ry="8" fill="${C.neon}" opacity=".45" filter="url(#fSoft)"/>
    ${cube(sx, sy, 30, '#FFE3F6', '#FF69D4', '#FF1493')}
    <circle cx="${sx + 8}" cy="${sy - 14}" r="3" fill="#fff" filter="url(#fGlow)"/><circle cx="${sx - 6}" cy="${sy - 17}" r="2.2" fill="#fff"/>
  </g>`;
  // program blocks synced with the robot
  const blocks = [['REPEAT ×2', 'FORWARD', 0, 2], ['TURN', 'RIGHT', 2, 2.4], ['REPEAT ×2', 'FORWARD', 2.4, 4.4], ['TURN', 'LEFT', 4.4, 4.8], ['FORWARD', '', 4.8, 6]];
  const bx = 996, by = 116;
  const blk = blocks.map(([a, b2, t0, t1], k) => {
    const y = by + k * 50;
    const on = (t) => (t / 9).toFixed(3);
    return `<g><rect x="${bx}" y="${y}" width="170" height="40" rx="10" fill="${C.neon}" fill-opacity=".07" stroke="${C.neon}" stroke-opacity=".45"/>
      <rect x="${bx}" y="${y}" width="170" height="40" rx="10" fill="${C.neon}" fill-opacity=".35" stroke="${C.crystal}" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${on(t0)};${on(t0 + 0.05)};${on(t1)};${on(t1 + 0.05)};1" dur="9s" repeatCount="indefinite"/></rect>
      ${text(a, { x: bx + 14, y: y + 25, font: 'mono:500', size: 12.5, ls: 0.5, fill: C.white })}
      ${b2 ? text(b2, { x: bx + 156, y: y + 25, font: 'mono:500', size: 12.5, ls: 0.5, fill: C.crystal, anchor: 'end' }) : ''}</g>`;
  }).join('');
  const desc = body('A 3D programming puzzle game built in Unity 6. Players assemble a program from command blocks — move, turn, jump, interact, wait, repeat — and a robot executes it step by step to bring a research station back online, across 12 levels in 3 zones.', 44, 196, 560, { size: 18, lh: 28 });
  const desc2 = body('Includes EditMode and PlayMode tests, a BFS level solver in Python and an editor tool that generates the game’s content.', 44, 196 + desc.height + 10, 560, { size: 16, lh: 24, fill: C.crystal });
  const svg = `
${frame(0, 0, W, H, { gx: 0.72, gy: 0.4 })}
${label('// FEATURED · 3D PUZZLE GAME', 44, 64)}
${title('CodeBot', 44, 128, 54)}
${text('Program the robot.', { x: 44, y: 164, font: 'sans:500', size: 20, fill: C.electric })}
${desc.svg}${desc2.svg}
${chips(['Unity 6', 'C#', 'URP', 'NUnit tests', 'Python tooling'], 44, H - 104, 600, { size: 13.5, h: 30, gap: 8 }).svg}
${cta(44, H - 34)}
<g stroke="${C.neon}" stroke-opacity=".35" fill="${C.neon}" fill-opacity=".03">${grid}</g>
${routeCells}${goal}${obs}${robot}
${label('// PROGRAM', bx, by - 16, { size: 12 })}${blk}
${sparkles(7, { x: 660, y: 40, w: 500, h: 60 }, 91, { min: 2, max: 6 })}
${particles(16, { x: 640, y: 300, w: 520, h: 140 }, 92, { rise: 60 })}`;
  return svgDoc({ w: W, h: H, title: 'CodeBot — 3D programming puzzle game (Unity, C#)', desc: 'CodeBot: a 3D programming puzzle game built in Unity 6. Players assemble a program from command blocks and a robot executes it step by step across 12 levels in 3 zones. Includes EditMode and PlayMode tests, a BFS level solver in Python and a content-generation editor tool. Animated illustration: a robot walking an isometric grid while program blocks highlight in sync.', body: svg, css: nudgeCSS });
}

export function projectEventhub() {
  const W = 590, H = 600;
  // ticket illustration
  const tx = 40, ty = 70, tw = 510, th = 150;
  const ticket = `<g>
  <path d="M${tx + 16} ${ty}H${tx + 360}a14 14 0 0 0 28 0H${tx + tw - 16}a16 16 0 0 1 16 16V${ty + th - 16}a16 16 0 0 1-16 16H${tx + 388}a14 14 0 0 0-28 0H${tx + 16}a16 16 0 0 1-16-16V${ty + 16}a16 16 0 0 1 16-16Z" fill="${C.neon}" fill-opacity=".07" stroke="url(#gHolo)" stroke-width="1.6"/>
  <line x1="${tx + 374}" y1="${ty + 22}" x2="${tx + 374}" y2="${ty + th - 22}" stroke="${C.crystal}" stroke-dasharray="4 6" opacity=".6"/>
  ${text('ADMIT ONE', { x: tx + 28, y: ty + 42, font: 'mono:500', size: 13, ls: 3, fill: C.electric })}
  ${text('EVENTHUB', { x: tx + 28, y: ty + 92, font: 'display:800', size: 40, ls: 2, fill: 'url(#gWhite)' })}
  ${text('EVENTS · TICKETS · ORGANIZERS', { x: tx + 28, y: ty + 124, font: 'mono:500', size: 12, ls: 1.6, fill: C.crystal, attrs: 'opacity=".75"' })}
  ${(() => { const R = rng(5); let b = ''; let x = tx + 400; while (x < tx + 490) { const w = R() > 0.6 ? 4 : 2; b += `<rect x="${r1(x)}" y="${ty + 34}" width="${w}" height="70" fill="#fff" opacity=".85"/>`; x += w + 2 + Math.round(R() * 3); } return b; })()}
  ${text('No. 0001', { x: tx + 445, y: ty + 126, font: 'mono:500', size: 11, fill: C.crystal, anchor: 'middle' })}
  <rect x="${tx + 400}" y="${ty + 34}" width="90" height="3" fill="${C.neon}" filter="url(#fGlow)"><animate attributeName="y" values="${ty + 34};${ty + 101};${ty + 34}" dur="3.5s" repeatCount="indefinite"/></rect>
  </g>`;
  const d = body('Event discovery and ticketing web app with client, organizer and admin roles: event, venue and ticket management, cart and checkout, PDF order reports and page-view analytics.', 40, 340, 510, { size: 17, lh: 26 });
  const d2 = body('Secured with PDO prepared statements, CSRF tokens, output escaping and hashed passwords.', 40, 340 + d.height + 8, 510, { size: 15.5, lh: 23, fill: C.crystal });
  const svg = `
${frame(0, 0, W, H, { gx: 0.8, gy: 0.2, delay: -2 })}
${label('// WEB APPLICATION', 40, 46, { size: 13.5 })}
${ticket}
${title('EventHub', 40, 296, 40)}
${d.svg}${d2.svg}
${chips(['PHP', 'MySQL', 'PDO', 'HTML', 'CSS', 'FPDF'], 40, H - 96, 510, { size: 13.5, h: 30, gap: 8 }).svg}
${cta(40, H - 34)}
${sparkles(5, { x: 420, y: 250, w: 140, h: 60 }, 101, { min: 2, max: 6 })}`;
  return svgDoc({ w: W, h: H, title: 'EventHub — event ticketing web app (PHP, MySQL)', desc: 'EventHub: event discovery and ticketing web app with client, organizer and admin roles; event, venue and ticket management, cart and checkout, PDF order reports and page-view analytics. Secured with PDO prepared statements, CSRF tokens, output escaping and hashed passwords. Stack: PHP, MySQL, PDO, HTML, CSS, FPDF.', body: svg, css: nudgeCSS });
}

export function projectVat() {
  const W = 590, H = 600;
  const nodes = ['SAMPLE', 'DISCOVER', 'CANDIDATE', 'VERIFY'];
  const nx = (i) => 85 + i * 140, ny = 128;
  const line = `M${nx(0)} ${ny}H${nx(3)}`;
  const flow = [0, 1, 2].map((k) => `<circle r="4" fill="#fff" filter="url(#fGlow)"><animateMotion dur="4.5s" begin="${-k * 1.5}s" repeatCount="indefinite" path="${line}"/></circle>`).join('');
  const nodeSvg = nodes.map((n, i) => `<g transform="translate(${nx(i)} ${ny})">
    <circle r="30" fill="${C.deep}" stroke="${i === 3 ? C.crystal : C.neon}" stroke-width="1.6"/>
    <circle r="30" fill="none" stroke="${C.neon}" class="ring" style="animation-delay:${-i * 0.65}s"/>
    ${i === 3 ? `<path d="M-10 0l7 7 13-14" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" filter="url(#fGlow)"/>` : text(String(i + 1), { x: 0, y: 7, font: 'display:700', size: 19, fill: '#fff', anchor: 'middle' })}
    ${text(n, { x: 0, y: 58, font: 'mono:500', size: 11.5, ls: 1.2, fill: C.crystal, anchor: 'middle' })}</g>`).join('');
  const vat = `<g transform="translate(0 -18)">${chip('GB ••• •••• ••', 40, 236, { size: 13, h: 28, ls: 1.2 }).svg}${`<path d="M228 248h22m-7-6 7 6-7 6" stroke="${C.neon}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` + text('VERIFIED / UNVERIFIED', { x: 264, y: 255, font: 'mono:500', size: 13, ls: 1.2, fill: C.crystal })}</g>`;
  const d = body('Proof-of-concept pipeline for finding UK VAT numbers in public sources. It samples Companies House records, filters them by industry, generates targeted search queries and records VAT candidates.', 40, 324, 510, { size: 17, lh: 26 });
  const d2 = body('Discovery is kept separate from verification, producing a clear verified / unverified result set.', 40, 324 + d.height + 8, 510, { size: 15.5, lh: 23, fill: C.crystal });
  const svg = `
${frame(0, 0, W, H, { gx: 0.2, gy: 0.2, delay: -5 })}
${label('// DATA PIPELINE · TECHNICAL CHALLENGE', 40, 46, { size: 13.5 })}
<path d="${line}" stroke="url(#gPink)" stroke-width="2" opacity=".7"/>
<path d="${line}" stroke="${C.neon}" stroke-width="6" opacity=".25" filter="url(#fSoft)"/>
${flow}${nodeSvg}${vat}
${title('VAT Identifier Discovery', 40, 282, 30)}
${d.svg}${d2.svg}
${chips(['Python', 'CSV', 'Regular expressions', 'Data pipeline'], 40, H - 96, 510, { size: 13.5, h: 30, gap: 8 }).svg}
${cta(40, H - 34)}
${sparkles(5, { x: 430, y: 220, w: 130, h: 40 }, 111, { min: 2, max: 6 })}`;
  return svgDoc({ w: W, h: H, title: 'VAT Identifier Discovery — Python data pipeline', desc: 'VAT Identifier Discovery: a proof-of-concept Python pipeline for finding UK VAT numbers in public sources. It samples Companies House records, filters by industry, generates targeted search queries and records VAT candidates, keeping discovery separate from verification to produce a verified / unverified result set. Stack: Python, CSV, regular expressions.', body: svg, css: nudgeCSS + `.ring{transform-box:fill-box;transform-origin:center;animation:ring 2.6s ease-out infinite}@keyframes ring{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.35);opacity:0}}` });
}

// ── elle.exe projects ───────────────────────────────────────────────────────
// Each card embeds a real screenshot of the live project (JPEG, data URI) — GitHub
// image SVGs cannot load external files, but inline data is allowed.
const preview = (file) => `data:image/jpeg;base64,${fs.readFileSync(new URL(`./previews/${file}`, import.meta.url)).toString('base64')}`;

export function projectMeetPixie() {
  const W = 1200, H = 520;
  const ix = 650, iy = 40, iw = 510, ih = 425;
  const shot = `<g>
  <clipPath id="clipShot"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="20"/></clipPath>
  <ellipse cx="${ix + iw / 2}" cy="${iy + ih / 2}" rx="${iw * 0.62}" ry="${ih * 0.62}" fill="url(#gGlow)" class="br" opacity=".55"/>
  <image href="${preview('meet-pixie.jpg')}" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipShot)"/>
  <rect x="${ix + 0.75}" y="${iy + 0.75}" width="${iw - 1.5}" height="${ih - 1.5}" rx="20" stroke="url(#gHolo)" stroke-width="1.6"/>
  <g transform="translate(${ix + 18} ${iy + 18})">
    <rect width="104" height="28" rx="14" fill="${C.deep}" fill-opacity=".78" stroke="${C.neon}" stroke-opacity=".7"/>
    <circle cx="16" cy="14" r="4" fill="${C.neon}" filter="url(#fGlow)"/><circle cx="16" cy="14" r="4" fill="none" stroke="${C.neon}" class="pulse"/>
    ${text('LIVE DEMO', { x: 28, y: 19, font: 'mono:500', size: 12, ls: 1.4, fill: C.white })}
  </g>
  ${text('eleonora-denisa.github.io/elle-meet-pixie', { x: ix + iw / 2, y: iy + ih + 32, font: 'mono:500', size: 13, ls: 0.6, fill: C.crystal, anchor: 'middle', attrs: 'opacity=".75"' })}
  </g>`;
  const d = body('A fluffy pink cyber kitten who lives in the browser. Her eyes follow your cursor, she purrs with happy ^^ eyes when you pet her, hunts the pointer with her paws, falls asleep when ignored — and hides a secret DJ mode.', 40, 200, 560, { size: 17, lh: 26 });
  const d2 = body('The original 2D mascot illustration comes alive through a WebGL2 shader rig: puppet-warp deformation, procedural eyes and fur eyelids, synthesized Web Audio. Tested end-to-end with Playwright.', 40, 200 + d.height + 10, 560, { size: 15.5, lh: 23, fill: C.crystal });
  const svg = `
${frame(0, 0, W, H, { gx: 0.75, gy: 0.4, delay: -1 })}
${label('// ELLE.EXE · NO. 001 · INTERACTIVE CHARACTER', 40, 62, { size: 13.5 })}
${title('Meet Pixie', 40, 150, 46)}
${star(352, 108, 9, C.crystal, 'tw', '--d:4s')}
${d.svg}${d2.svg}
${chips(['TypeScript', 'WebGL2', 'GLSL', 'Canvas 2D', 'Web Audio', 'Vite', 'Playwright'], 40, H - 138, 570, { size: 13.5, h: 30, gap: 8 }).svg}
${cta(40, H - 42)}
${shot}
${sparkles(5, { x: 420, y: 70, w: 180, h: 70 }, 121, { min: 2, max: 6 })}`;
  return svgDoc({
    w: W, h: H,
    title: 'Meet Pixie — elle.exe no. 001, interactive WebGL2 character',
    desc: 'Meet Pixie: a fluffy pink cyber kitten who lives in the browser. Her eyes follow the cursor, she purrs when petted, hunts the pointer with her paws, falls asleep when ignored and hides a secret DJ mode. The original 2D mascot illustration is animated by a WebGL2 shader rig with procedural eyes and fur eyelids, plus synthesized Web Audio. Stack: TypeScript, WebGL2, GLSL, Canvas 2D, Web Audio, Vite, Playwright. Includes a real screenshot of the live demo.',
    body: svg,
    css: nudgeCSS,
  });
}

export function projectButterflies() {
  const W = 1200, H = 520;
  const ix = 40, iy = 40, iw = 510, ih = 425; // image on the left: mirrors the Meet Pixie card
  const tx = 600;
  const shot = `<g>
  <clipPath id="clipShotB"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="20"/></clipPath>
  <ellipse cx="${ix + iw / 2}" cy="${iy + ih / 2}" rx="${iw * 0.62}" ry="${ih * 0.62}" fill="url(#gGlow)" class="br" opacity=".55"/>
  <image href="${preview('you-give-me-butterflies.jpg')}" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipShotB)"/>
  <rect x="${ix + 0.75}" y="${iy + 0.75}" width="${iw - 1.5}" height="${ih - 1.5}" rx="20" stroke="url(#gHolo)" stroke-width="1.6"/>
  <g transform="translate(${ix + 18} ${iy + 18})">
    <rect width="104" height="28" rx="14" fill="${C.deep}" fill-opacity=".78" stroke="${C.neon}" stroke-opacity=".7"/>
    <circle cx="16" cy="14" r="4" fill="${C.neon}" filter="url(#fGlow)"/><circle cx="16" cy="14" r="4" fill="none" stroke="${C.neon}" class="pulse"/>
    ${text('LIVE DEMO', { x: 28, y: 19, font: 'mono:500', size: 12, ls: 1.4, fill: C.white })}
  </g>
  ${text('eleonora-denisa.github.io/elle-butterfly-effect', { x: ix + iw / 2, y: iy + ih + 32, font: 'mono:500', size: 13, ls: 0.6, fill: C.crystal, anchor: 'middle', attrs: 'opacity=".75"' })}
  </g>`;
  const d = body('A 3D butterfly made of 12,000 rendered romantic words. Touch it and it dissolves into hundreds of tiny butterflies that gather into a beating heart — and you can send one with someone\u2019s name written in the wings.', tx, 200, 560, { size: 17, lh: 26 });
  const d2 = body('Procedural wings engraved with text, one instanced draw call, GPU wing articulation in GLSL, a flow-field swarm, shareable links and a frame-by-frame video capture mode. Tested with Playwright.', tx, 200 + d.height + 10, 560, { size: 15.5, lh: 23, fill: C.crystal });
  const svg = `
${frame(0, 0, W, H, { gx: 0.25, gy: 0.4, delay: -2 })}
${label('// ELLE.EXE · NO. 002 · 3D TYPOGRAPHY', tx, 62, { size: 13.5 })}
${title('You Give Me Butterflies', tx, 146, 33)}
${d.svg}${d2.svg}
${chips(['TypeScript', 'Three.js', 'GLSL', 'Instancing', 'Web Audio', 'Vite', 'Playwright'], tx, H - 138, 570, { size: 13.5, h: 30, gap: 8 }).svg}
${cta(tx, H - 42)}
${shot}
${sparkles(5, { x: 980, y: 70, w: 180, h: 70 }, 131, { min: 2, max: 6 })}`;
  return svgDoc({
    w: W, h: H,
    title: 'You Give Me Butterflies — elle.exe no. 002, 3D typographic butterfly',
    desc: 'You Give Me Butterflies: a 3D butterfly made of 12,000 rendered romantic word instances. Touching it dissolves it into hundreds of tiny animated butterflies that gather into a beating heart, and personalised links write a name into the wings. Procedural wings, one instanced draw call, GLSL wing articulation, a flow-field swarm and a deterministic video capture mode. Stack: TypeScript, Three.js, GLSL, Web Audio, Vite, Playwright. Includes a real render of the live demo.',
    body: svg,
    css: nudgeCSS,
  });
}

export function projectChristmas() {
  const W = 1200, H = 520;
  const ix = 650, iy = 40, iw = 510, ih = 425; // image on the right again: alternates with no. 002
  const shot = `<g>
  <clipPath id="clipShotC"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="20"/></clipPath>
  <ellipse cx="${ix + iw / 2}" cy="${iy + ih / 2}" rx="${iw * 0.62}" ry="${ih * 0.62}" fill="url(#gGlow)" class="br" opacity=".55"/>
  <image href="${preview('christmas-inside-a-wish.jpg')}" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipShotC)"/>
  <rect x="${ix + 0.75}" y="${iy + 0.75}" width="${iw - 1.5}" height="${ih - 1.5}" rx="20" stroke="url(#gHolo)" stroke-width="1.6"/>
  <g transform="translate(${ix + 18} ${iy + 18})">
    <rect width="104" height="28" rx="14" fill="${C.deep}" fill-opacity=".78" stroke="${C.neon}" stroke-opacity=".7"/>
    <circle cx="16" cy="14" r="4" fill="${C.neon}" filter="url(#fGlow)"/><circle cx="16" cy="14" r="4" fill="none" stroke="${C.neon}" class="pulse"/>
    ${text('LIVE DEMO', { x: 28, y: 19, font: 'mono:500', size: 12, ls: 1.4, fill: C.white })}
  </g>
  ${text('eleonora-denisa.github.io/elle-christmas-wonderland', { x: ix + iw / 2, y: iy + ih + 32, font: 'mono:500', size: 13, ls: 0.6, fill: C.crystal, anchor: 'middle', attrs: 'opacity=".75"' })}
  </g>`;
  const d = body('A miniature pink Christmas world inside a crystal ornament. Make a wish and its letters fly into the glass, then dive inside: a village with a moving train, a frozen lake, Pixie\u2019s cottage, and a finale where words build a Christmas tree.', 40, 200, 560, { size: 17, lh: 26 });
  const d2 = body('A real-time Three.js world rendered through the glass, a seamless camera dive between two scales, snow-globe physics, personal gift links and a frame-by-frame video capture mode. Tested with Playwright.', 40, 200 + d.height + 10, 560, { size: 15.5, lh: 23, fill: C.crystal });
  const svg = `
${frame(0, 0, W, H, { gx: 0.75, gy: 0.4, delay: -3 })}
${label('// ELLE.EXE · NO. 003 · INTERACTIVE 3D WORLD', 40, 62, { size: 13.5 })}
${title('Christmas Inside a Wish', 40, 146, 33)}
${d.svg}${d2.svg}
${chips(['TypeScript', 'Three.js', 'GLSL', 'Instancing', 'Web Audio', 'Vite', 'Playwright'], 40, H - 138, 570, { size: 13.5, h: 30, gap: 8 }).svg}
${cta(40, H - 42)}
${shot}
${sparkles(5, { x: 420, y: 70, w: 180, h: 70 }, 141, { min: 2, max: 6 })}`;
  return svgDoc({
    w: W, h: H,
    title: 'Christmas Inside a Wish — elle.exe no. 003, interactive 3D Christmas world',
    desc: 'Christmas Inside a Wish: a miniature pink Christmas village inside a crystal ornament. A wish flies into the glass, the camera dives inside to explore the village, its train, frozen lake and Pixie\u2019s cottage, and a finale builds a Christmas tree from words with the wish as the star. Personal gift links, snow-globe physics and a deterministic video capture mode. Stack: TypeScript, Three.js, GLSL, Web Audio, Vite, Playwright. Includes a real render of the live demo.',
    body: svg,
    css: nudgeCSS,
  });
}

export function projectPerfume() {
  const W = 1200, H = 520;
  const ix = 40, iy = 40, iw = 510, ih = 425; // image on the left: alternates with no. 003
  const tx = 600;
  const shot = `<g>
  <clipPath id="clipShotD"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="20"/></clipPath>
  <ellipse cx="${ix + iw / 2}" cy="${iy + ih / 2}" rx="${iw * 0.62}" ry="${ih * 0.62}" fill="url(#gGlow)" class="br" opacity=".55"/>
  <image href="${preview('if-you-were-a-perfume.jpg')}" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipShotD)"/>
  <rect x="${ix + 0.75}" y="${iy + 0.75}" width="${iw - 1.5}" height="${ih - 1.5}" rx="20" stroke="url(#gHolo)" stroke-width="1.6"/>
  <g transform="translate(${ix + 18} ${iy + 18})">
    <rect width="104" height="28" rx="14" fill="${C.deep}" fill-opacity=".78" stroke="${C.neon}" stroke-opacity=".7"/>
    <circle cx="16" cy="14" r="4" fill="${C.neon}" filter="url(#fGlow)"/><circle cx="16" cy="14" r="4" fill="none" stroke="${C.neon}" class="pulse"/>
    ${text('LIVE DEMO', { x: 28, y: 19, font: 'mono:500', size: 12, ls: 1.4, fill: C.white })}
  </g>
  ${text('eleonora-denisa.github.io/elle-perfume-atelier', { x: ix + iw / 2, y: iy + ih + 32, font: 'mono:500', size: 13, ls: 0.6, fill: C.crystal, anchor: 'middle', attrs: 'opacity=".75"' })}
  </g>`;
  const d = body('An interactive luxury fragrance atelier that transforms personality-inspired choices into personalized 3D perfumes, procedural cinematic environments, and reactive visual experiences.', tx, 200, 560, { size: 17, lh: 26 });
  const d2 = body('Twelve fragrance families, procedural bottles and packaging, a GPU water simulation and pointer-driven shader worlds. Tested with Playwright.', tx, 200 + d.height + 10, 560, { size: 15.5, lh: 23, fill: C.crystal });
  const svg = `
${frame(0, 0, W, H, { gx: 0.25, gy: 0.4, delay: -4 })}
${label('// ELLE.EXE · NO. 004 · PROCEDURAL 3D ATELIER', tx, 62, { size: 13.5 })}
${title('If You Were a Perfume', tx, 146, 33)}
${d.svg}${d2.svg}
${chips(['Three.js', 'TypeScript', 'GLSL', 'Procedural generation'], tx, H - 138, 570, { size: 13.5, h: 30, gap: 8 }).svg}
${cta(tx, H - 42)}
${shot}
${sparkles(5, { x: 980, y: 70, w: 180, h: 70 }, 151, { min: 2, max: 6 })}`;
  return svgDoc({
    w: W, h: H,
    title: 'If You Were a Perfume — elle.exe no. 004, interactive luxury fragrance atelier',
    desc: 'If You Were a Perfume: an interactive luxury fragrance atelier that transforms personality-inspired choices into personalized 3D perfumes, procedural cinematic environments and reactive visual experiences. Twelve fragrance families, a deterministic generation engine, procedural bottles and packaging, a GPU water simulation, pointer-driven shader worlds, gift links and image exports. Stack: Three.js, TypeScript, GLSL, Vite, Playwright. Includes a real render of the live demo.',
    body: svg,
    css: nudgeCSS,
  });
}

// ── Experience ──────────────────────────────────────────────────────────────
function xpCard(x, y, w, h, o) {
  const inner = w - 64;
  const roleLines = para(o.role, { x: x + 32, y: y + 104, width: inner - (o.pill ? 0 : 0), font: 'display:700', size: o.big ? 26 : 21, lh: o.big ? 34 : 28, fill: 'url(#gWhite)', ls: 0.3 });
  const orgY = y + 104 + roleLines.height - (o.big ? 34 : 28) + (o.big ? 36 : 30);
  const d = body(o.desc, x + 32, orgY + (o.big ? 38 : 32), inner, { size: o.big ? 17 : 15.5, lh: o.big ? 26 : 23 });
  return `${frame(x, y, w, h, { r: 24, gx: o.gx ?? 0.85, gy: 0.15, delay: o.delay ?? 0, corners: !!o.big })}
  ${label(o.kind, x + 32, y + 52, { size: 13 })}
  ${o.pill ? pill(o.pill, x + w - 28, y + 32) : ''}
  ${roleLines.svg}
  ${text(o.org, { x: x + 32, y: orgY, font: 'sans:600', size: o.big ? 19 : 17, fill: C.electric })}
  ${d.svg}
  ${o.chips ? chips(o.chips, x + 32, y + h - 62, inner, { size: 13, h: 30, gap: 8 }).svg : ''}`;
}
export function experience() {
  const W = 1200, H = 680;
  const svg = `
${xpCard(0, 0, 590, 400, { big: true, kind: '// TEACHING', pill: '2024', role: 'Junior Programming Trainer', org: 'CodeSchool Galați', desc: 'Introduced children to programming with Java, C++ and Python. Designed beginner-friendly exercises and interactive activities that build logical thinking and problem-solving skills.', chips: ['Java', 'C++', 'Python', 'Mentoring'], gx: 0.15, delay: 0 })}
${xpCard(610, 0, 590, 400, { big: true, kind: '// COLLABORATIVE DEVELOPMENT', pill: '2026', role: 'Collaborative Software Development Practice', org: 'Thecon', desc: 'Team-based web development with feature branches, pull requests, code reviews, merge-conflict resolution and automated checks. Contributed to the Huba GIS and Mini Huba collaborative projects.', chips: ['Git', 'GitHub', 'Pull requests', 'Code reviews'], gx: 0.85, delay: -3 })}
${xpCard(0, 420, 385, 260, { kind: '// PRACTICAL TRAINING', pill: '2026', role: 'IT Infrastructure & Networking', org: 'NEOHOST', desc: 'Practical training focused on IT infrastructure and networking.', delay: -5 })}
${xpCard(407, 420, 385, 260, { kind: '// PRACTICAL TRAINING', pill: '2025', role: 'Website Development', org: 'IVFuture', desc: 'Practical training focused on website development.', delay: -7 })}
${xpCard(815, 420, 385, 260, { kind: '// WORK & TRAVEL · USA', pill: '2025', role: 'Front of House', org: 'Debbie’s Drive-In', desc: 'A fast-paced, international environment that strengthened communication, teamwork, customer service and adaptability.', delay: -9 })}`;
  return svgDoc({ w: W, h: H, title: 'Experience', desc: 'Junior Programming Trainer at CodeSchool Galați (2024): introduced children to programming with Java, C++ and Python. Thecon (2026): collaborative software development practice with feature branches, pull requests, code reviews, merge conflicts and automated checks; contributed to Huba GIS and Mini Huba. NEOHOST (2026): practical training in IT infrastructure and networking. IVFuture (2025): practical training in website development. Debbie’s Drive-In, USA (2025): Front of House, Work and Travel program.', body: svg });
}

// ── Beyond the classroom ────────────────────────────────────────────────────
function badge(x, y, kind) {
  const base = `<circle cx="${x}" cy="${y}" r="28" fill="${C.neon}" fill-opacity=".1" stroke="${C.neon}" stroke-opacity=".6"/>`;
  const glyphs = {
    ai: `<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="1.6" fill="none"><circle r="4" fill="#fff"/><circle cx="-11" cy="-8" r="3"/><circle cx="11" cy="-8" r="3"/><circle cx="-11" cy="9" r="3"/><circle cx="11" cy="9" r="3"/><path d="M-8.5-6.5-3-2.5M8.5-6.5 3-2.5M-8.5 7.5-3 2.5M8.5 7.5 3 2.5"/></g>`,
    python: icon('python', x - 13, y - 13, 26, '#fff'),
    ic3: `<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="1.7" fill="none" stroke-linejoin="round"><rect x="-13" y="-10" width="26" height="17" rx="2.5"/><path d="M-6 12h12M0 7v5"/></g>`,
    sim: `<g transform="translate(${x} ${y})" fill="#fff">${[[-9, -7], [-2, 4], [6, -3], [10, 8], [-10, 8], [2, -11], [-5, -1], [8, 2]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.9"/>`).join('')}<circle r="14" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 3"/></g>`,
  };
  return base + glyphs[kind];
}
export function achievements() {
  const W = 1200, H = 540;
  // Hackathon card with an eye-scan illustration
  const ex = 295, ey = 178;
  const eye = `<g>
    <path d="M${ex - 120} ${ey}Q${ex} ${ey - 86} ${ex + 120} ${ey}Q${ex} ${ey + 86} ${ex - 120} ${ey}Z" stroke="url(#gPink)" stroke-width="2" fill="${C.neon}" fill-opacity=".05"/>
    <circle cx="${ex}" cy="${ey}" r="34" stroke="${C.crystal}" stroke-width="1.6" fill="none"/>
    <circle cx="${ex}" cy="${ey}" r="15" fill="#fff" filter="url(#fGlow)" class="br"/>
    <g stroke="${C.neon}" stroke-width="2" stroke-linecap="round" fill="none"><path d="M${ex - 160} ${ey - 64}v-18h18M${ex + 160} ${ey - 64}v-18h-18M${ex - 160} ${ey + 64}v18h18M${ex + 160} ${ey + 64}v18h-18"/></g>
    <rect x="${ex - 150}" y="${ey - 70}" width="300" height="2" fill="${C.crystal}" filter="url(#fGlow)" opacity=".9"><animate attributeName="y" values="${ey - 70};${ey + 68};${ey - 70}" dur="3.2s" repeatCount="indefinite"/></rect>
    ${chip('DROWSINESS', ex - 210, ey + 102, { size: 12, h: 26, ls: 1.4 }).svg}
    ${chip('DISTRACTION', ex + 80, ey + 102, { size: 12, h: 26, ls: 1.4 }).svg}
  </g>`;
  const hd = body('Worked in a team on a system designed to detect driver drowsiness and distraction, with the goal of helping prevent road accidents.', 40, 430, 510, { size: 17, lh: 26 });
  const tiles = [
    ['ai', 'Elements of AI', 'MAR 2024', 'AI fundamentals, core concepts and real-world applications.'],
    ['python', 'Kaggle · Python', 'MAR 2024', 'Variables, loops, functions and working with data.'],
    ['ic3', 'IC3 Digital Literacy (GS5)', 'JUN 2022', 'Computing fundamentals, key applications and digital literacy.'],
    ['sim', 'Simulation projects', 'ACADEMIC', 'Monte Carlo methods and simulation techniques in Python and R.'],
  ].map(([k, t, date, d], i) => {
    const y = i * 140;
    return `${frame(610, y, 590, 120, { r: 22, corners: false, gx: 0.1, gy: 0.5, delay: -i * 2 })}
      ${badge(666, y + 60, k)}
      ${title(t, 714, y + 52, 21)}
      ${text(d, { x: 714, y: y + 84, font: 'sans:400', size: fit(d, 'sans:400', 15.5, 460), fill: '#EBDDE6' })}
      ${pill(date, 1176, y + 26)}`;
  }).join('');
  const svg = `
${frame(0, 0, 590, H, { gx: 0.5, gy: 0.3, delay: -1 })}
${label('// HACKATHON', 40, 52)}${pill('ACIEE · 2023', 552, 32)}
${eye}
${title('Driver Drowsiness &', 40, 362, 27)}${title('Distraction Detection', 40, 398, 27)}
${hd.svg}
${sparkles(8, { x: 40, y: 70, w: 510, h: 40 }, 121, { min: 2, max: 6 })}
${tiles}`;
  return svgDoc({ w: W, h: H, title: 'Beyond the Classroom: hackathon, certifications and academic work', desc: 'ACIEE Hackathon 2023: worked in a team on a driver drowsiness and distraction detection system intended to help prevent road accidents. Certifications: Elements of AI (March 2024); Kaggle Python (March 2024); IC3 Digital Literacy Certification GS5 (June 2022). Academic simulation projects: Monte Carlo methods in Python and R.', body: svg });
}

// ── On the horizon ──────────────────────────────────────────────────────────
export function horizon() {
  const W = 1200, H = 354;
  const tw = 285, ty = 64, th = 354;
  const vis = [
    // AI for students: pulsing network
    (cx, cy) => { const n = [[-40, -18], [-40, 18], [0, -30], [0, 0], [0, 30], [40, -12], [40, 18]]; const e = [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6]]; return `<g transform="translate(${cx} ${cy})">${e.map(([a, b]) => `<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="${C.neon}" stroke-opacity=".6"/>`).join('')}${n.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 3 ? 6 : 4.5}" fill="${i % 2 ? C.crystal : '#fff'}" class="br" style="animation-delay:${-i * 0.7}s" filter="url(#fGlow)"/>`).join('')}</g>`; },
    // BI: growing bars
    (cx, cy) => `<g transform="translate(${cx - 50} ${cy + 34})">${[26, 44, 34, 60, 50].map((h, i) => `<rect x="${i * 22}" y="${-h}" width="14" height="${h}" rx="3" fill="url(#gPink)" opacity=".9" class="grow" style="animation-delay:${-i * 0.4}s"/>`).join('')}<line x1="-6" y1="0" x2="110" y2="0" stroke="${C.crystal}" stroke-opacity=".5"/></g>`,
    // Multidimensional: iso cube
    (cx, cy) => { const a = 34; const P = (x, y) => `${r1(cx + x)} ${r1(cy + y)}`; return `<g stroke="${C.crystal}" stroke-width="1.4" fill="none"><path d="M${P(0, -a)}L${P(a * 0.87, -a / 2)}L${P(a * 0.87, a / 2)}L${P(0, a)}L${P(-a * 0.87, a / 2)}L${P(-a * 0.87, -a / 2)}Z" fill="${C.neon}" fill-opacity=".08"/><path d="M${P(0, 0)}L${P(0, a)}M${P(0, 0)}L${P(a * 0.87, -a / 2)}M${P(0, 0)}L${P(-a * 0.87, -a / 2)}" stroke="${C.neon}"/><path d="M${P(-a * 0.43, -a * 0.75)}L${P(a * 0.43, -a * 0.25)}M${P(a * 0.43, -a * 0.75)}L${P(-a * 0.43, -a * 0.25)}M${P(-a * 0.43, a * 0.25)}L${P(-a * 0.43, -a * 0.25 + a * 0.5 + a * 0.5)}M${P(a * 0.43, a * 0.25)}L${P(a * 0.43, a * 0.75)}" stroke-opacity=".5"/></g><circle cx="${cx}" cy="${cy}" r="4" fill="#fff" filter="url(#fGlow)" class="br"/>`; },
    // Predictive: line + forecast
    (cx, cy) => `<g transform="translate(${cx - 60} ${cy + 20})"><path d="M0 0L20-8L40 2L60-16" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M60-16L80-24L100-30L120-42" stroke="${C.neon}" stroke-width="2.2" stroke-dasharray="5 5" fill="none" class="dash"/><path d="M60-16L120-58L120-26Z" fill="${C.neon}" opacity=".15"/><circle cx="60" cy="-16" r="4" fill="#fff" filter="url(#fGlow)"/><circle cx="120" cy="-42" r="4" fill="${C.neon}" filter="url(#fGlow)" class="br"/></g>`,
  ];
  const items = [
    ['AI for Students', 'Exploring how AI applications can support learning and student life.'],
    ['Business Intelligence', 'Turning raw data into dashboards, reports and decisions.'],
    ['Multidimensional Sales Analysis', 'Analysing sales data across multiple dimensions.'],
    ['Predictive Analytics', 'Using historical data to forecast what comes next.'],
  ];
  const tiles = items.map(([t, d], i) => {
    const x = i * (tw + 20);
    const tl = para(t, { x: x + 26, y: ty + 168, width: tw - 52, font: 'display:700', size: 19, lh: 25, fill: 'url(#gWhite)' });
    const dl = para(d, { x: x + 26, y: ty + 168 + tl.height + 8, width: tw - 52, font: 'sans:400', size: 15, lh: 22, fill: '#EBDDE6' });
    return `${frame(x, ty, tw, th - ty, { r: 22, corners: false, gx: 0.5, gy: 0.25, delay: -i * 2.2 })}
      ${vis[i](x + tw / 2, ty + 78)}${tl.svg}${dl.svg}`;
  }).join('');
  const svg = `
<rect x="0" y="0" width="${W}" height="44" rx="22" fill="${C.neon}" fill-opacity=".08" stroke="${C.neon}" stroke-opacity=".45"/>
<circle cx="26" cy="22" r="5" fill="${C.neon}"/><circle cx="26" cy="22" r="5" fill="none" stroke="${C.neon}" class="pulse"/>
${text('IN PROGRESS — CURRENT INTERESTS AND PLANNED WORK, NOT FINISHED PROJECTS', { x: 44, y: 27, font: 'mono:500', size: 13, ls: 1.6, fill: C.crystal })}
${tiles}`;
  return svgDoc({ w: W, h: H, title: 'On the Horizon: current interests and planned work', desc: 'Current interests and planned work (not finished projects): AI applications for students; business intelligence; multidimensional sales analysis; predictive analytics.', body: svg, css: `.grow{transform-box:fill-box;transform-origin:bottom;animation:grow 3.2s ease-in-out infinite}@keyframes grow{0%,100%{transform:scaleY(.55)}50%{transform:scaleY(1)}}.dash{animation:dash 1.6s linear infinite}@keyframes dash{to{stroke-dashoffset:-20}}` });
}

// ── Contact buttons ─────────────────────────────────────────────────────────
export function button(kind, top, main) {
  const W = 440, H = 96;
  const size = fit(main, 'sans:600', 19, W - 92 - 52);
  const svg = `
${frame(0, 0, W, H, { r: 48, corners: false, gx: 0.15, gy: 0.5, delay: 0 })}
<circle cx="48" cy="48" r="26" fill="${C.neon}" fill-opacity=".12" stroke="${C.neon}" stroke-opacity=".7"/>
<g filter="url(#fSoft)" opacity=".7">${icon(kind, 36, 36, 24, C.neon)}</g>${icon(kind, 36, 36, 24, '#fff')}
${text(top, { x: 92, y: 42, font: 'mono:500', size: 12, ls: 2, fill: C.electric })}
${text(main, { x: 92, y: 68, font: 'sans:600', size, fill: C.white })}
<g transform="translate(${W - 40} 48)"><path d="M-8 0h14m-5-5 5 5-5 5" stroke="${C.neon}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="nudge"/></g>`;
  return svgDoc({ w: W, h: H, title: `${top}: ${main}`, body: svg, css: nudgeCSS });
}

// ── Placeholder for assets produced by GitHub Actions ───────────────────────
export function pending(name, h = 300) {
  const W = 1200, H = h;
  const svg = `${frame(0, 0, W, H, { gx: 0.5, gy: 0.4 })}
${label('// GENERATED BY GITHUB ACTIONS', W / 2, H / 2 - 30, { anchor: 'middle' })}
${title(name, W / 2, H / 2 + 14, 30, { anchor: 'middle' })}
${text('Rendered from real contribution data on the first workflow run, then refreshed daily.', { x: W / 2, y: H / 2 + 52, font: 'sans:400', size: 17, fill: C.crystal, anchor: 'middle' })}
${sparkles(14, { x: 40, y: 30, w: W - 80, h: H - 60 }, h, { min: 2, max: 6 })}`;
  return svgDoc({ w: W, h: H, title: `${name} (generated by GitHub Actions)`, body: svg });
}
