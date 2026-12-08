// Shared SVG toolkit for the Cyber Glam profile assets.
// Text is converted to vector outlines so every asset renders identically on
// GitHub (which displays SVGs as <img> and cannot load external web fonts).

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import opentype from 'opentype.js';

const require = createRequire(import.meta.url);
const fontsDir = (pkg) => path.join(path.dirname(require.resolve(`@fontsource/${pkg}/package.json`)), 'files');

// ── Palette ────────────────────────────────────────────────────────────────
export const C = {
  midnight: '#09090D',
  deep: '#050508',
  neon: '#FF1493',
  electric: '#FF69D4',
  crystal: '#FFC2EF',
  white: '#FFFFFF',
};

// ── Fonts ──────────────────────────────────────────────────────────────────
function loadFamily(pkg, file, weight) {
  const dir = fontsDir(pkg);
  const load = (subset) =>
    opentype.parse(fs.readFileSync(path.join(dir, `${file}-${subset}-${weight}-normal.woff`)).buffer);
  return [load('latin'), load('latin-ext')];
}

const cache = {};
export function font(name) {
  if (cache[name]) return cache[name];
  const [family, weight] = name.split(':');
  const map = { display: ['unbounded', 'unbounded'], sans: ['space-grotesk', 'space-grotesk'], mono: ['jetbrains-mono', 'jetbrains-mono'] };
  const [pkg, file] = map[family];
  return (cache[name] = loadFamily(pkg, file, weight));
}

// ── Text → outlines ────────────────────────────────────────────────────────
function glyphFor(fonts, ch) {
  for (const f of fonts) {
    const idx = f.charToGlyphIndex(ch);
    if (idx > 0) return { f, g: f.glyphs.get(idx) };
  }
  return { f: fonts[0], g: fonts[0].charToGlyph(ch) };
}

function layout(str, fontName, size, ls = 0) {
  const fonts = font(fontName);
  const items = [];
  let x = 0;
  let prev = null;
  for (const ch of [...str]) {
    const { f, g } = glyphFor(fonts, ch);
    const scale = size / f.unitsPerEm;
    if (prev && prev.f === f) x += f.getKerningValue(prev.g, g) * scale;
    items.push({ ch, f, g, x, scale });
    x += g.advanceWidth * scale + ls;
    prev = { f, g };
  }
  return { items, width: Math.max(0, x - ls) };
}

// opentype.js 2.0's toPathData() can emit NaN when rounding; serialise ourselves.
const fmt = (n) => {
  const v = Math.round(n * 10) / 10;
  return (Object.is(v, -0) ? 0 : v).toString();
};
function pathData(cmds) {
  let s = '';
  for (const c of cmds) {
    if (c.type === 'M' || c.type === 'L') s += `${c.type}${fmt(c.x)} ${fmt(c.y)}`;
    else if (c.type === 'Q') s += `Q${fmt(c.x1)} ${fmt(c.y1)} ${fmt(c.x)} ${fmt(c.y)}`;
    else if (c.type === 'C') s += `C${fmt(c.x1)} ${fmt(c.y1)} ${fmt(c.x2)} ${fmt(c.y2)} ${fmt(c.x)} ${fmt(c.y)}`;
    else if (c.type === 'Z') s += 'Z';
  }
  return s;
}

export function measure(str, fontName, size, ls = 0) {
  return layout(str, fontName, size, ls).width;
}

// Glyph registry: each glyph is defined once per SVG document (in font units)
// and referenced with <use>, which keeps outlined text compact.
let registry = new Map();
const fontKey = new Map();
function glyphRef(f, g) {
  if (!fontKey.has(f)) fontKey.set(f, `f${fontKey.size}`);
  const id = `${fontKey.get(f)}g${g.index}`;
  if (!registry.has(id)) {
    const cmds = g.getPath(0, 0, f.unitsPerEm).commands;
    registry.set(id, cmds.length ? pathDataInt(cmds) : '');
  }
  return id;
}
function pathDataInt(cmds) {
  const n = (v) => Math.round(v);
  let s = '';
  for (const c of cmds) {
    if (c.type === 'M' || c.type === 'L') s += `${c.type}${n(c.x)} ${n(c.y)}`;
    else if (c.type === 'Q') s += `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
    else if (c.type === 'C') s += `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
    else if (c.type === 'Z') s += 'Z';
  }
  return s.replace(/ -/g, '-');
}
/** Returns <defs> for all glyphs used since the last call, and resets. */
export function takeGlyphDefs() {
  const out = [...registry].filter(([, d]) => d).map(([id, d]) => `<path id="${id}" d="${d}"/>`).join('');
  registry = new Map();
  return out;
}

/**
 * Render a string as outlined text.
 * opts: { x, y, font, size, ls, anchor: start|middle|end, fill, attrs, cls, id, inline }
 * inline:true emits a single <path> (needed when the shape is re-used via <use href="#id">).
 */
export function text(str, o) {
  const { items, width } = layout(str, o.font, o.size, o.ls || 0);
  let x0 = o.x;
  if (o.anchor === 'middle') x0 -= width / 2;
  if (o.anchor === 'end') x0 -= width;
  const attrs = [
    o.id ? `id="${o.id}"` : '',
    o.cls ? `class="${o.cls}"` : '',
    o.fill ? `fill="${o.fill}"` : '',
    o.attrs || '',
  ].filter(Boolean).join(' ');
  if (o.inline) {
    const d = items.map((it) => pathData(it.g.getPath(x0 + it.x, o.y, o.size).commands)).join('');
    return `<path ${attrs} d="${d}"/>`;
  }
  const uses = items
    .filter((it) => it.ch.trim())
    .map((it) => {
      const id = glyphRef(it.f, it.g);
      return `<use href="#${id}" transform="translate(${fmt(x0 + it.x)} ${fmt(o.y)})scale(${+(it.scale).toFixed(5)})"/>`;
    }).join('');
  return `<g ${attrs}>${uses}</g>`;
}

/** Greedy word wrap. Returns array of lines. */
export function wrap(str, fontName, size, maxWidth, ls = 0) {
  const words = str.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (measure(test, fontName, size, ls) <= maxWidth || !line) line = test;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  return lines;
}

/** Wrapped paragraph; returns { svg, height, lines }. */
export function para(str, o) {
  const lines = wrap(str, o.font, o.size, o.width, o.ls || 0);
  const lh = o.lh || o.size * 1.45;
  const svg = lines.map((l, i) => text(l, { ...o, y: o.y + i * lh })).join('');
  return { svg, height: lines.length * lh, lines };
}

// ── Deterministic randomness ───────────────────────────────────────────────
export function rng(seed = 7) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

// ── Shared styling ─────────────────────────────────────────────────────────
export const baseCSS = `
.tw{transform-box:fill-box;transform-origin:center;animation:tw var(--d,4s) ease-in-out var(--dl,0s) infinite}
@keyframes tw{0%,100%{opacity:.15;transform:scale(.4) rotate(0deg)}50%{opacity:1;transform:scale(1) rotate(45deg)}}
.pt{animation:pt var(--d,9s) linear var(--dl,0s) infinite}
@keyframes pt{0%{transform:translate(0,0);opacity:0}15%{opacity:var(--o,.8)}85%{opacity:var(--o,.8)}100%{transform:translate(var(--dx,0px),var(--dy,-80px));opacity:0}}
.br{animation:br 5s ease-in-out infinite}
@keyframes br{0%,100%{opacity:.55}50%{opacity:1}}
.trace{animation:trace 9s linear infinite}
@keyframes trace{to{stroke-dashoffset:-1000}}
.pulse{transform-box:fill-box;transform-origin:center;animation:pulse 2.6s ease-out infinite}
@keyframes pulse{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.4);opacity:0}}
.spin{transform-box:fill-box;transform-origin:center;animation:spin 24s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
`;

export function defs() {
  return `
<linearGradient id="gPink" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.neon}"/><stop offset=".55" stop-color="${C.electric}"/><stop offset="1" stop-color="${C.crystal}"/></linearGradient>
<linearGradient id="gWhite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${C.crystal}"/></linearGradient>
<linearGradient id="gCard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#120A14"/><stop offset=".45" stop-color="${C.midnight}"/><stop offset="1" stop-color="${C.deep}"/></linearGradient>
<linearGradient id="gEdge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.neon}" stop-opacity=".95"/><stop offset=".35" stop-color="${C.electric}" stop-opacity=".18"/><stop offset=".7" stop-color="${C.crystal}" stop-opacity=".1"/><stop offset="1" stop-color="${C.neon}" stop-opacity=".7"/></linearGradient>
<linearGradient id="gHolo" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
  <stop offset="0" stop-color="${C.neon}"/><stop offset=".25" stop-color="${C.crystal}"/><stop offset=".5" stop-color="#fff"/><stop offset=".75" stop-color="${C.electric}"/><stop offset="1" stop-color="${C.neon}"/>
  <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0" dur="7s" repeatCount="indefinite"/>
</linearGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="${C.neon}" stop-opacity=".55"/><stop offset=".5" stop-color="${C.neon}" stop-opacity=".12"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></radialGradient>
<radialGradient id="gGlowSoft"><stop offset="0" stop-color="${C.electric}" stop-opacity=".22"/><stop offset="1" stop-color="${C.electric}" stop-opacity="0"/></radialGradient>
<pattern id="pGrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="${C.neon}" stroke-opacity=".07"/></pattern>
<filter id="fGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="fBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="fSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter>`;
}

/** 4-point sparkle star centred at 0,0 */
export function starPath(r) {
  const k = r * 0.18;
  return `M0 ${-r}C${k} ${-k} ${k} ${-k} ${r} 0C${k} ${k} ${k} ${k} 0 ${r}C${-k} ${k} ${-k} ${k} ${-r} 0C${-k} ${-k} ${-k} ${-k} 0 ${-r}Z`;
}

export function sparkles(n, box, seed = 1, opts = {}) {
  const R = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = r1(box.x + R() * box.w);
    const y = r1(box.y + R() * box.h);
    const r = r1((opts.min ?? 3) + R() * ((opts.max ?? 9) - (opts.min ?? 3)));
    const fill = R() > 0.45 ? C.white : (R() > 0.5 ? C.crystal : C.electric);
    const d = r1(2.8 + R() * 3.5);
    const dl = r1(-R() * 6);
    s += `<g transform="translate(${x} ${y})"><path class="tw" style="--d:${d}s;--dl:${dl}s" fill="${fill}" d="${starPath(r)}"/></g>`;
  }
  return `<g>${s}</g>`;
}

export function particles(n, box, seed = 2, opts = {}) {
  const R = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = r1(box.x + R() * box.w);
    const y = r1(box.y + R() * box.h);
    const r = r1(0.6 + R() * (opts.max ?? 1.8));
    const fill = R() > 0.5 ? C.white : C.electric;
    const d = r1(7 + R() * 9);
    const dl = r1(-R() * 14);
    const dx = r1((R() - 0.5) * 40);
    const dy = r1(-(opts.rise ?? 60) - R() * (opts.rise ?? 60));
    const o = r1(0.35 + R() * 0.6);
    s += `<circle class="pt" style="--d:${d}s;--dl:${dl}s;--dx:${dx}px;--dy:${dy}px;--o:${o}" cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  }
  return `<g>${s}</g>`;
}

/** Premium card frame: gradient body, grid, neon edge and a travelling light. */
export function frame(x, y, w, h, o = {}) {
  const r = o.r ?? 26;
  const id = o.id ?? `c${Math.round(x)}_${Math.round(y)}`;
  const trace = o.trace === false ? '' :
    `<rect x="${x + 0.75}" y="${y + 0.75}" width="${w - 1.5}" height="${h - 1.5}" rx="${r}" fill="none" stroke="${C.crystal}" stroke-width="2" pathLength="1000" stroke-dasharray="90 910" stroke-linecap="round" class="trace" style="animation-delay:${o.delay ?? 0}s" filter="url(#fSoft)" opacity=".9"/>
     <rect x="${x + 0.75}" y="${y + 0.75}" width="${w - 1.5}" height="${h - 1.5}" rx="${r}" fill="none" stroke="#fff" stroke-width="1.2" pathLength="1000" stroke-dasharray="40 960" stroke-linecap="round" class="trace" style="animation-delay:${(o.delay ?? 0) - 0.25}s"/>`;
  const glow = o.glow === false ? '' :
    `<ellipse cx="${x + w * (o.gx ?? 0.85)}" cy="${y + h * (o.gy ?? 0.1)}" rx="${w * 0.45}" ry="${h * 0.55}" fill="url(#gGlowSoft)"/>`;
  const c = 18;
  const corners = o.corners === false ? '' : `<g stroke="${C.neon}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9">
    <path d="M${x + 14} ${y + 14 + c}V${y + 14}H${x + 14 + c}"/><path d="M${x + w - 14 - c} ${y + h - 14}H${x + w - 14}V${y + h - 14 - c}"/></g>`;
  return `<g>
  <clipPath id="clip${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#gCard)"/>
  <g clip-path="url(#clip${id})">${glow}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#pGrid)"/></g>
  <rect x="${x + 0.75}" y="${y + 0.75}" width="${w - 1.5}" height="${h - 1.5}" rx="${r}" fill="none" stroke="url(#gEdge)" stroke-width="1.5"/>
  ${trace}${corners}</g>`;
}

/** Small mono label like "// FOCUS" */
export function label(str, x, y, o = {}) {
  return text(str, { x, y, font: 'mono:500', size: o.size ?? 15, ls: o.ls ?? 2.2, fill: o.fill ?? C.electric, anchor: o.anchor });
}

/** Pill chip with outline; returns { svg, w } */
export function chip(str, x, y, o = {}) {
  const size = o.size ?? 15;
  const padX = o.padX ?? 14;
  const h = o.h ?? 32;
  const tw = measure(str, o.font ?? 'mono:500', size, o.ls ?? 0.6);
  const w = tw + padX * 2;
  const svg = `<g><rect x="${x}" y="${y}" width="${r1(w)}" height="${h}" rx="${h / 2}" fill="${o.bg ?? C.neon}" fill-opacity="${o.bgo ?? 0.1}" stroke="${o.stroke ?? C.neon}" stroke-opacity="${o.so ?? 0.65}"/>
  ${text(str, { x: x + padX, y: y + h / 2 + size * 0.36, font: o.font ?? 'mono:500', size, ls: o.ls ?? 0.6, fill: o.fill ?? C.crystal })}</g>`;
  return { svg, w };
}

/** Lay out chips left-to-right with wrapping. Returns { svg, height }. */
export function chips(list, x, y, maxW, o = {}) {
  const gap = o.gap ?? 10;
  const h = o.h ?? 32;
  let cx = x, cy = y, out = '';
  for (const s of list) {
    const w = measure(s, o.font ?? 'mono:500', o.size ?? 15, o.ls ?? 0.6) + (o.padX ?? 14) * 2;
    if (cx + w > x + maxW && cx > x) { cx = x; cy += h + gap; }
    out += chip(s, cx, cy, o).svg;
    cx += w + gap;
  }
  return { svg: out, height: cy - y + h };
}

export function svgDoc({ w, h, title, desc = '', body, css = '' }) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t d" fill="none">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc || title)}</desc>
<style>${(baseCSS + css).replace(/\s*\n\s*/g, '')}</style>
<defs>${defs().replace(/\n\s*/g, '')}${takeGlyphDefs()}</defs>
${body}
</svg>
`;
}

export function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.replace(/>\s+</g, '><'));
  return file;
}
