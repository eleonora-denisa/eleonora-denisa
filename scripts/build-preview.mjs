// Builds preview/index.html: README.md rendered by GitHub's own Markdown API
// (same renderer + sanitiser as github.com), styled with GitHub's markdown CSS,
// inside a replica of the profile page. Toggles: dark/light theme, desktop/mobile.
// Only the README text is sent to the API; no token is used.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const cssDir = path.dirname(require.resolve('github-markdown-css/github-markdown.css'));
const login = process.env.GH_USER || 'eleonora-denisa';
const md = fs.readFileSync('README.md', 'utf8');

const res = await fetch('https://api.github.com/markdown', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'User-Agent': 'profile-preview' },
  body: JSON.stringify({ text: md, mode: 'gfm', context: `${login}/${login}` }),
});
if (!res.ok) { console.error('Markdown API error', res.status, await res.text()); process.exit(1); }
let html = await res.text();
// Relative asset paths resolve from the repo root on GitHub; preview/ is one level down.
html = html.replace(/(src|href)="assets\//g, '$1="../assets/');

const dark = fs.readFileSync(path.join(cssDir, 'github-markdown-dark.css'), 'utf8');
const light = fs.readFileSync(path.join(cssDir, 'github-markdown-light.css'), 'utf8');

const page = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Preview · ${login} · GitHub profile README</title>
<style id="md-dark">${dark}</style>
<style id="md-light" media="not all">${light}</style>
<style>
  :root{--bg:#0d1117;--fg:#e6edf3;--muted:#8d96a0;--border:#30363d;--canvas:#0d1117;--bar:#010409}
  body.light{--bg:#ffffff;--fg:#1f2328;--muted:#59636e;--border:#d1d9e0;--canvas:#ffffff;--bar:#f6f8fa}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif}
  .note{background:#1b0b16;color:#FFC2EF;border-bottom:1px solid #FF149355;padding:10px 20px;font-size:13px;display:flex;gap:16px;align-items:center;flex-wrap:wrap}
  .note b{color:#fff}
  .note button{background:#FF149322;color:#fff;border:1px solid #FF1493;border-radius:999px;padding:4px 12px;cursor:pointer;font:inherit}
  .note button.on{background:#FF1493}
  .gh-header{background:var(--bar);border-bottom:1px solid var(--border);height:64px;display:flex;align-items:center;padding:0 24px;gap:12px;color:var(--fg);font-weight:600}
  .gh-header svg{fill:var(--fg)}
  .frame{margin:0 auto;transition:max-width .3s}
  body.mobile .frame{max-width:400px;border-left:1px solid var(--border);border-right:1px solid var(--border)}
  .layout{max-width:1280px;margin:0 auto;padding:32px 24px;display:flex;gap:24px}
  body.mobile .layout{flex-direction:column;padding:16px}
  .side{width:296px;flex:none}
  body.mobile .side{width:auto;display:flex;gap:16px;align-items:center}
  .avatar{width:296px;height:296px;border-radius:50%;border:1px solid var(--border);background:#161b22 center/cover}
  body.mobile .avatar{width:64px;height:64px}
  .name{font-size:24px;font-weight:600;margin:16px 0 0}
  .login{font-size:20px;color:var(--muted);font-weight:300}
  .main{flex:1;min-width:0}
  .readme{border:1px solid var(--border);border-radius:6px;padding:24px;background:var(--canvas)}
  body.mobile .readme{padding:16px}
  .readme-title{font:12px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--muted);margin-bottom:16px}
  .markdown-body{background:transparent!important}
</style></head>
<body>
<div class="note"><span><b>Local preview — not published.</b> Rendered by GitHub's Markdown API with GitHub's stylesheet, so everything shown here is GitHub-supported. Snake &amp; 3D graph show placeholders until the first workflow run.</span>
<button id="t-theme">Light theme</button><button id="t-mobile">Mobile width</button></div>
<div class="frame">
<div class="gh-header"><svg height="32" viewBox="0 0 24 24" width="32"><path d="M12 1C5.9 1 1 5.9 1 12c0 4.9 3.2 9 7.5 10.5.6.1.8-.2.8-.5v-2c-3.1.7-3.7-1.3-3.7-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.4-.3-5-1.2-5-5.4 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10 10 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.1-5 5.4.4.3.7 1 .7 2v3c0 .3.2.6.8.5C19.8 21 23 16.9 23 12 23 5.9 18.1 1 12 1Z"/></svg>${login}</div>
<div class="layout">
  <aside class="side"><div class="avatar" style="background-image:url(https://github.com/${login}.png?size=460)"></div>
    <div><div class="name">Denisa Lupu</div><div class="login">${login}</div></div></aside>
  <main class="main"><div class="readme"><div class="readme-title">${login} / README.md</div>
    <article class="markdown-body">${html}</article></div></main>
</div></div>
<script>
  const b=document.body, tt=document.getElementById('t-theme'), tm=document.getElementById('t-mobile');
  tt.onclick=()=>{const l=b.classList.toggle('light');document.getElementById('md-dark').media=l?'not all':'all';document.getElementById('md-light').media=l?'all':'not all';tt.classList.toggle('on',l)};
  tm.onclick=()=>{tm.classList.toggle('on',b.classList.toggle('mobile'))};
  const q=new URLSearchParams(location.search); if(q.has('light')) tt.click(); if(q.has('mobile')) tm.click();
</script>
</body></html>`;

fs.mkdirSync('preview', { recursive: true });
fs.writeFileSync('preview/index.html', page);
console.log('Preview written to preview/index.html');
