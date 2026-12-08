// After a GitHub username change: node scripts/rename-username.mjs <old> <new>
// Rewrites links/handles in README.md and the build scripts, then rebuild with `npm run build`.
import fs from 'node:fs';

const [from, to] = process.argv.slice(2);
if (!from || !to) { console.error('Usage: node scripts/rename-username.mjs <old> <new>'); process.exit(1); }
const files = ['README.md', 'scripts/build-assets.mjs', 'scripts/build-preview.mjs'];
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  const n = s.split(from).length - 1;
  if (n) { fs.writeFileSync(f, s.split(from).join(to)); console.log(`${f}: ${n} replacement(s)`); }
}
fs.rmSync('assets/icons/contact-github.svg', { force: true });
console.log('Done. Now run: npm run build && npm run validate');
