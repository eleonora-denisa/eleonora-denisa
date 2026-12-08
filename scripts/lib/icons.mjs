// Technology logos (Simple Icons, CC0) plus a few custom glyphs for logos that
// Simple Icons does not ship (C#, SQL, Visual Studio, VS Code, LinkedIn, mail).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { text } from './svg.mjs';

const require = createRequire(import.meta.url);
const siDir = path.join(path.dirname(require.resolve('simple-icons')), 'icons');

function si(slug) {
  const svg = fs.readFileSync(path.join(siDir, `${slug}.svg`), 'utf8');
  return `<path d="${svg.match(/ d="([^"]+)"/)[1]}"/>`;
}

const hex = 'M12 1.2 21.4 6.6v10.8L12 22.8 2.6 17.4V6.6Z';
const mono = (s, size = 8.6, y = 15.2) => text(s, { x: 12, y, font: 'display:700', size, anchor: 'middle' });

// Custom glyphs are drawn in a 24×24 box to match Simple Icons.
const custom = {
  csharp: () => `<path d="${hex}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>${mono('C#', 8.2)}`,
  sql: () => `<g fill="none" stroke="currentColor" stroke-width="1.7"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></g>`,
  visualstudio: () => `<rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/>${mono('VS', 8.4)}`,
  vscode: () => `<rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9.5 8 5.5 12l4 4M14.5 8l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  linkedin: () => `<rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/>${mono('in', 10, 16.2)}`,
  mail: () => `<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6.5 9 6.5 9-6.5"/></g>`,
};

const alias = { java: 'openjdk', html: 'html5', nodejs: 'nodedotjs' };

/** Icon positioned at (x,y), `size` px square. */
export function icon(name, x, y, size, fill = '#fff') {
  const inner = custom[name] ? custom[name]() : si(alias[name] || name);
  const s = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${Math.round(s * 1000) / 1000})" fill="${fill}" color="${fill}">${inner}</g>`;
}
