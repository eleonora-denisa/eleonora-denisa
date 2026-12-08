// Generates real GitHub statistics cards from the GraphQL API.
// Usage: GITHUB_TOKEN=... GH_USER=<login> node scripts/generate-stats.mjs
// Outputs: assets/generated/{stats,languages,activity}.svg
import { C, text, measure, svgDoc, sparkles, label, frame, write } from './lib/svg.mjs';

const token = process.env.GITHUB_TOKEN;
const login = process.env.GH_USER || process.env.GITHUB_REPOSITORY_OWNER;
if (!token || !login) {
  console.error('GITHUB_TOKEN and GH_USER (or GITHUB_REPOSITORY_OWNER) are required.');
  process.exit(1);
}

const query = `query($login:String!){
  user(login:$login){
    login
    contributionsCollection{
      totalCommitContributions totalPullRequestContributions totalIssueContributions
      totalPullRequestReviewContributions restrictedContributionsCount
      contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount } } }
    }
    repositories(first:100, ownerAffiliations:OWNER, isFork:false, privacy:PUBLIC){
      totalCount
      nodes{ name stargazerCount languages(first:10, orderBy:{field:SIZE, direction:DESC}){ edges{ size node{ name } } } }
    }
  }
}`;

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'profile-stats-generator' },
  body: JSON.stringify({ query, variables: { login } }),
});
const json = await res.json();
if (!res.ok || json.errors) {
  console.error('GitHub API error:', JSON.stringify(json.errors || json).slice(0, 500));
  process.exit(1);
}
const u = json.data.user;
const cc = u.contributionsCollection;
// The profile repository itself (named after the user) is excluded from language stats.
const repos = u.repositories.nodes.filter((r) => r.name.toLowerCase() !== login.toLowerCase());
// Languages from bundled third-party code (e.g. Unity's TextMesh Pro shaders in CodeBot) are
// excluded by default so the card reflects code written in the repositories. Override with
// EXCLUDE_LANGUAGES="" to show GitHub's raw numbers.
const excluded = (process.env.EXCLUDE_LANGUAGES ?? 'ShaderLab,HLSL').split(',').map((s) => s.trim()).filter(Boolean);
const stars = u.repositories.nodes.reduce((a, r) => a + r.stargazerCount, 0);
const updated = new Date().toISOString().slice(0, 10);
const r1 = (n) => Math.round(n * 10) / 10;
const fmt = (n) => n.toLocaleString('en-US');

// ── Stats card ──────────────────────────────────────────────────────────────
{
  const W = 590, H = 340;
  const items = [
    ['CONTRIBUTIONS', cc.contributionCalendar.totalContributions],
    ['COMMITS', cc.totalCommitContributions],
    ['PULL REQUESTS', cc.totalPullRequestContributions],
    ['ISSUES', cc.totalIssueContributions],
    ['PUBLIC REPOS', u.repositories.totalCount],
    ['STARS EARNED', stars],
  ];
  const tiles = items.map(([k, v], i) => {
    const x = 32 + (i % 3) * 178, y = 92 + Math.floor(i / 3) * 102;
    return `<rect x="${x}" y="${y}" width="166" height="88" rx="16" fill="${C.neon}" fill-opacity=".06" stroke="${C.neon}" stroke-opacity=".3"/>
      ${text(fmt(v), { x: x + 18, y: y + 46, font: 'display:700', size: 28, fill: 'url(#gWhite)' })}
      ${text(k, { x: x + 18, y: y + 72, font: 'mono:500', size: 11, ls: 1.4, fill: C.electric })}`;
  }).join('');
  const body = `${frame(0, 0, W, H, { gx: 0.85, gy: 0.1 })}
${label('// GITHUB AT A GLANCE', 32, 50)}
${text('LAST 12 MONTHS', { x: W - 32, y: 50, font: 'mono:500', size: 12, ls: 1.6, fill: C.crystal, anchor: 'end', attrs: 'opacity=".7"' })}
${tiles}
${text(`Updated ${updated} · GitHub GraphQL API`, { x: 32, y: H - 22, font: 'mono:500', size: 11, ls: 0.6, fill: C.crystal, attrs: 'opacity=".55"' })}`;
  const desc = items.map(([k, v]) => `${k.toLowerCase()}: ${v}`).join(', ');
  write('assets/generated/stats.svg', svgDoc({ w: W, h: H, title: 'GitHub statistics (last 12 months)', desc: `Real GitHub statistics for ${login}, updated ${updated}: ${desc}.`, body }));
}

// ── Languages card ──────────────────────────────────────────────────────────
{
  const W = 590, H = 340;
  const totals = {};
  for (const r of repos) for (const e of r.languages.edges) if (!excluded.includes(e.node.name)) totals[e.node.name] = (totals[e.node.name] || 0) + e.size;
  const sum = Object.values(totals).reduce((a, b) => a + b, 0) || 1;
  let langs = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const top = langs.slice(0, 5);
  const rest = langs.slice(5).reduce((a, [, v]) => a + v, 0);
  if (rest > 0) top.push(['Other', rest]);
  const shades = [C.neon, C.electric, C.crystal, '#FFFFFF', '#B5156F', '#6E3A5E'];
  let bx = 32;
  const bw = W - 64;
  const bar = top.map(([n, v], i) => {
    const w = Math.max(2, (v / sum) * bw);
    const s = `<rect x="${r1(bx)}" y="104" width="${r1(Math.max(0, w - 3))}" height="14" rx="4" fill="${shades[i]}"/>`;
    bx += w;
    return s;
  }).join('');
  const legend = top.map(([n, v], i) => {
    const x = 32 + (i % 2) * 270, y = 166 + Math.floor(i / 2) * 44;
    const pct = ((v / sum) * 100).toFixed(1) + '%';
    return `<circle cx="${x + 7}" cy="${y - 6}" r="6" fill="${shades[i]}"/>
      ${text(n, { x: x + 24, y, font: 'sans:500', size: 17, fill: C.white })}
      ${text(pct, { x: x + 250, y, font: 'mono:500', size: 14, fill: C.electric, anchor: 'end' })}`;
  }).join('');
  const body = `${frame(0, 0, W, H, { gx: 0.15, gy: 0.1, delay: -4 })}
${label('// REPOSITORY LANGUAGES', 32, 50)}
${text('Share of code (bytes) across my public repositories', { x: 32, y: 80, font: 'sans:400', size: 14.5, fill: C.crystal, attrs: 'opacity=".85"' })}
<rect x="32" y="104" width="${bw}" height="14" rx="4" fill="#fff" fill-opacity=".06"/>
<g filter="url(#fSoft)" opacity=".6">${bar}</g>${bar}
${legend}
${text(`Not a proficiency measure${excluded.length ? ' · bundled shaders excluded' : ''} · ${updated}`, { x: 32, y: H - 22, font: 'mono:500', size: 11, ls: 0.6, fill: C.crystal, attrs: 'opacity=".55"' })}`;
  const desc = top.map(([n, v]) => `${n} ${((v / sum) * 100).toFixed(1)}%`).join(', ');
  write('assets/generated/languages.svg', svgDoc({ w: W, h: H, title: 'Repository language breakdown', desc: `Share of code bytes across public repositories (not proficiency${excluded.length ? `; excluding bundled ${excluded.join('/')} shader code` : ''}): ${desc}.`, body }));
}

// ── Activity graph (weekly contributions, last 12 months) ───────────────────
{
  const W = 1200, H = 340;
  const weeks = cc.contributionCalendar.weeks.map((w) => ({
    date: w.contributionDays[0].date,
    count: w.contributionDays.reduce((a, d) => a + d.contributionCount, 0),
  }));
  const max = Math.max(1, ...weeks.map((w) => w.count));
  const x0 = 60, x1 = W - 40, y0 = 96, y1 = H - 64;
  const px = (i) => x0 + (i / Math.max(1, weeks.length - 1)) * (x1 - x0);
  const py = (v) => y1 - (v / max) * (y1 - y0);
  const pts = weeks.map((w, i) => [px(i), py(w.count)]);
  // smooth path (Catmull-Rom → Bézier)
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, Math.min(y1, p1[1] + (p2[1] - p0[1]) / 6)];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, Math.min(y1, p2[1] - (p3[1] - p1[1]) / 6)];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  const area = `${d}L${r1(x1)} ${y1}L${x0} ${y1}Z`;
  let grid = '';
  for (let k = 0; k <= 4; k++) {
    const y = r1(y0 + ((y1 - y0) * k) / 4);
    grid += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.neon}" stroke-opacity="${k === 4 ? 0.4 : 0.1}"/>`;
  }
  let months = '';
  let last = '';
  weeks.forEach((w, i) => {
    const m = new Date(w.date + 'T00:00:00Z').toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase();
    if (m !== last && i > 0) months += text(m, { x: r1(px(i)), y: H - 36, font: 'mono:500', size: 11, ls: 1, fill: C.crystal, anchor: 'middle', attrs: 'opacity=".6"' });
    last = m;
  });
  const peakI = weeks.reduce((b, w, i) => (w.count > weeks[b].count ? i : b), 0);
  const peak = weeks[peakI].count > 0
    ? `<circle cx="${r1(pts[peakI][0])}" cy="${r1(pts[peakI][1])}" r="5" fill="#fff" filter="url(#fGlow)"/><circle cx="${r1(pts[peakI][0])}" cy="${r1(pts[peakI][1])}" r="5" fill="none" stroke="${C.neon}" class="pulse"/>`
    : '';
  const total = cc.contributionCalendar.totalContributions;
  const body = `
<defs><linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.neon}" stop-opacity=".45"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>
<clipPath id="reveal"><rect x="0" y="0" width="${W}" height="${H}"><animate attributeName="width" values="0;${W}" dur="2.4s" fill="freeze" begin="0s" calcMode="spline" keySplines=".3 0 .2 1"/></rect></clipPath></defs>
${frame(0, 0, W, H, { gx: 0.5, gy: 0.2, delay: -2 })}
${label('// CONTRIBUTION ACTIVITY', 40, 50)}
${text(`${fmt(total)} contributions in the last 12 months · weekly totals`, { x: W - 40, y: 50, font: 'mono:500', size: 12, ls: 1, fill: C.crystal, anchor: 'end', attrs: 'opacity=".8"' })}
${text(String(max), { x: x0 - 14, y: y0 + 4, font: 'mono:500', size: 11, fill: C.crystal, anchor: 'end', attrs: 'opacity=".6"' })}
${text('0', { x: x0 - 14, y: y1 + 4, font: 'mono:500', size: 11, fill: C.crystal, anchor: 'end', attrs: 'opacity=".6"' })}
${grid}${months}
<g clip-path="url(#reveal)">
<path d="${area}" fill="url(#gArea)"/>
<path d="${d}" stroke="${C.neon}" stroke-width="6" opacity=".35" filter="url(#fSoft)"/>
<path d="${d}" stroke="url(#gPink)" stroke-width="2.4" stroke-linejoin="round"/>
${peak}
</g>
${sparkles(6, { x: 400, y: 30, w: 300, h: 40 }, 201, { min: 2, max: 5 })}
${text(`Updated ${updated}`, { x: 40, y: H - 14, font: 'mono:500', size: 10.5, ls: 0.6, fill: C.crystal, attrs: 'opacity=".5"' })}`;
  write('assets/generated/activity.svg', svgDoc({ w: W, h: H, title: 'Contribution activity (last 12 months)', desc: `Weekly GitHub contributions over the last 12 months: ${total} contributions in total; busiest week had ${max}. Updated ${updated}.`, body }));
}

console.log(`Generated stats for ${login} (${updated}).`);
