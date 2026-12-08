// Adds a rounded Midnight Black backdrop to the snake SVG produced by Platane/snk,
// so it keeps the dark identity on both GitHub light and dark themes.
import fs from 'node:fs';

const file = process.argv[2] || 'assets/generated/snake.svg';
let svg = fs.readFileSync(file, 'utf8');
if (svg.includes('id="cg-backdrop"')) process.exit(0);
const vb = svg.match(/viewBox="([-\d.\s]+)"/);
if (!vb) { console.error('No viewBox found in', file); process.exit(1); }
const [x, y, w, h] = vb[1].trim().split(/\s+/).map(Number);
const pad = 14;
const nx = x - pad, ny = y - pad, nw = w + pad * 2, nh = h + pad * 2;
svg = svg.replace(vb[0], `viewBox="${nx} ${ny} ${nw} ${nh}"`);
const backdrop = `<rect id="cg-backdrop" x="${nx}" y="${ny}" width="${nw}" height="${nh}" rx="18" fill="#09090D" stroke="#FF1493" stroke-opacity=".45"/>`;
svg = svg.replace(/(<svg\b[^>]*>)/, `$1${backdrop}`);
// keep width/height attributes consistent with the new viewBox
svg = svg.replace(/(<svg\b[^>]*?)\swidth="[\d.]+"/, `$1 width="${nw}"`).replace(/(<svg\b[^>]*?)\sheight="[\d.]+"/, `$1 height="${nh}"`);
fs.writeFileSync(file, svg);
console.log('Framed', file);
