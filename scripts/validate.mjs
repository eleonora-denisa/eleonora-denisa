// Pre-publication checks: SVG well-formedness and GitHub safety, README paths and
// markup, external links, and a scan for sensitive data. Exit code 1 on failure.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const errors = [];
const warn = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  if (['node_modules', '.git', 'preview'].includes(e.name)) return [];
  return e.isDirectory() ? walk(p) : [p];
});
const files = walk('.');
const svgs = files.filter((f) => f.endsWith('.svg'));

// ── SVGs ────────────────────────────────────────────────────────────────────
let hasXmllint = true;
try { execFileSync('xmllint', ['--version'], { stdio: 'ignore' }); } catch { hasXmllint = false; }
let total = 0;
for (const f of svgs) {
  const s = fs.readFileSync(f, 'utf8');
  total += s.length;
  if (hasXmllint) {
    try { execFileSync('xmllint', ['--noout', f], { stdio: 'pipe' }); } catch (e) { errors.push(`${f}: not well-formed XML\n${e.stderr}`); }
  }
  if (/NaN|undefined/.test(s)) errors.push(`${f}: contains NaN/undefined`);
  if (/<script|<foreignObject|on(load|click)=/i.test(s)) errors.push(`${f}: scripts/foreignObject are not allowed`);
  if (/(href|src)="https?:|@import|url\(\s*['"]?https?:/i.test(s)) errors.push(`${f}: references an external resource (blocked in GitHub image SVGs)`);
  if (!/<title/.test(s) && !f.includes('generated/snake') && !f.includes('generated/contrib-3d')) warn.push(`${f}: no <title>`);
  if (s.length > 300_000) warn.push(`${f}: large (${(s.length / 1024).toFixed(0)} KB)`);
}

// ── README ──────────────────────────────────────────────────────────────────
const md = fs.readFileSync('README.md', 'utf8');
const refs = [...md.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
const local = refs.filter((r) => !/^(https?|mailto):/.test(r));
const external = [...new Set(refs.filter((r) => /^https?:/.test(r)))];
for (const r of local) if (!fs.existsSync(r)) errors.push(`README: missing file ${r}`);
for (const m of md.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) errors.push(`README: <img> without alt: ${m[0].slice(0, 80)}`);
if (/<(script|style|iframe|object|embed|form|input|button|svg)\b/i.test(md)) errors.push('README: contains markup GitHub strips (script/style/iframe/svg/...)');
if (/\sstyle="/i.test(md)) warn.push('README: inline style attributes are stripped by GitHub');

// ── Links ───────────────────────────────────────────────────────────────────
for (const url of external) {
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow', headers: { 'User-Agent': 'profile-link-check' } });
    if (res.status === 999 || (/linkedin\.com/.test(url) && res.status >= 400)) warn.push(`Link ${url} → HTTP ${res.status} (LinkedIn blocks automated checks; verify manually)`);
    else if (res.status >= 400) errors.push(`Link ${url} → HTTP ${res.status}`);
    else console.log(`  link ok  ${res.status}  ${url}`);
  } catch (e) { warn.push(`Link ${url} could not be checked (${e.message})`); }
}

// ── Sensitive data ──────────────────────────────────────────────────────────
// The only address allowed is the one deliberately linked as mailto: in README.md.
const allowedEmails = [...md.matchAll(/href="mailto:([^"?]+)"/g)].map((m) => m[1]);
const patterns = [
  [/gh[pousr]_[A-Za-z0-9]{20,}/, 'GitHub token'],
  [/github_pat_[A-Za-z0-9_]{20,}/, 'GitHub token'],
  [/[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com)[A-Za-z0-9.-]+\.(com|ro|net|org|eu|io)\b/, 'email address'],
  [/(\+40|\b0)7\d{2}[\s.-]?\d{3}[\s.-]?\d{3}\b/, 'phone number'],
  [/BEGIN (RSA|OPENSSH|EC) PRIVATE KEY/, 'private key'],
];
for (const f of files.filter((f) => !/\.(png|jpe?g|gif|woff2?)$/.test(f) && !f.endsWith('package-lock.json'))) {
  const s = fs.readFileSync(f, 'utf8');
  const scrubbed = allowedEmails.reduce((t, e) => t.split(e).join(''), s);
  for (const [re, what] of patterns) if (re.test(scrubbed)) errors.push(`${f}: possible ${what}`);
}
const stray = files.filter((f) => /\.(pdf|docx?|log|env|pem|key)$/i.test(f) || /(^|\/)\.DS_Store$/.test(f));
for (const f of stray) errors.push(`Unexpected file: ${f}`);

console.log(`\n${svgs.length} SVGs (${(total / 1024).toFixed(0)} KB total)${hasXmllint ? ', XML validated with xmllint' : ''}; ${local.length} local references; ${external.length} external links.`);
warn.forEach((w) => console.log('  warn ', w));
errors.forEach((e) => console.log('  ERROR', e));
console.log(errors.length ? `\n✗ ${errors.length} problem(s)` : '\n✓ All checks passed');
process.exit(errors.length ? 1 : 0);
