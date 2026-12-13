// Usage: node tools/publish.mjs   (run from the repo root)
// Copies each NN-slug/NN-slug.html to <site>/public/showcase/opus-5-5/<slug>/index.html,
// copies the brief NN-slug.txt next to it, copies thumbnails, and writes the gallery index page.
import {readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync} from 'node:fs'
import {homedir} from 'node:os'
import {resolve} from 'node:path'
import {PROJECTS, COLLECTION} from './projects.mjs'

const out = resolve(homedir(), 'projects/personal-site/public/showcase', COLLECTION.slug)
rmSync(out, {recursive: true, force: true})
mkdirSync(out, {recursive: true})
const esc = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]))

const ready = []
for (const p of PROJECTS) {
  const dir = `${p.nn}-${p.slug}`
  const html = resolve(dir, dir + '.html')
  if (!existsSync(html)) { console.log('skip (not built): ' + dir); continue }
  mkdirSync(resolve(out, p.slug), {recursive: true})
  copyFileSync(html, resolve(out, p.slug, 'index.html'))
  copyFileSync(resolve(dir, dir + '.txt'), resolve(out, p.slug, dir + '.txt'))
  if (existsSync(resolve(dir, 'thumb.jpg'))) copyFileSync(resolve(dir, 'thumb.jpg'), resolve(out, p.slug, 'thumb.jpg'))
  ready.push(p)
}

const cards = ready.map(p => `
    <li class="card">
      <a href="${p.slug}/">
        <img src="${p.slug}/thumb.jpg" alt="" width="720" height="450" loading="lazy">
        <span class="nn">Nº ${p.nn} · ${esc(p.track)}</span>
        <strong>${esc(p.title)}</strong>
        <span class="hook">${esc(p.hook)}</span>
        <span class="meta">${esc(p.style)} · ${esc(p.place)}</span>
      </a>
    </li>`).join('')

writeFileSync(resolve(out, 'index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(COLLECTION.name)} · Mehdi Talebi</title>
<meta name="description" content="Ten single-file web products about Munich, Bavaria and the European energy sector, each built by ${esc(COLLECTION.model)} from one prompt.">
<meta name="theme-color" content="#f4f1ea">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="canonical" href="https://mehditalebi.dev/showcase/${COLLECTION.slug}/">
<style>
  :root { --ink:#1d1b18; --paper:#f4f1ea; --muted:#5c574e; --line:#d8d1c3; --accent:#b4441f; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--paper); color:var(--ink); font:16px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  a { color:inherit; }
  .top { display:flex; gap:1rem; align-items:center; padding:.75rem clamp(1rem,4vw,3rem); border-bottom:1px solid var(--line); font-size:.9rem; }
  .top a { text-decoration:none; } .top a:hover { text-decoration:underline; }
  header.intro { padding:clamp(2rem,6vw,5rem) clamp(1rem,4vw,3rem) 2rem; max-width:70rem; }
  h1 { font-size:clamp(2.2rem,6vw,4.5rem); line-height:1; margin:0 0 1rem; letter-spacing:-.02em; }
  header.intro p { color:var(--muted); max-width:44rem; margin:.25rem 0; }
  ul { list-style:none; margin:0; padding:0 clamp(1rem,4vw,3rem) 4rem; display:grid; gap:1.5rem; grid-template-columns:repeat(auto-fill,minmax(min(100%,20rem),1fr)); }
  .card a { display:flex; flex-direction:column; gap:.3rem; text-decoration:none; height:100%; }
  .card img { width:100%; height:auto; aspect-ratio:16/10; object-fit:cover; border-radius:6px; border:1px solid var(--line); background:#ddd; transition:transform .2s ease; }
  .card a:hover img, .card a:focus-visible img { transform:translateY(-3px); }
  .card a:focus-visible { outline:3px solid var(--accent); outline-offset:4px; border-radius:6px; }
  .nn { font-size:.8rem; color:var(--accent); font-weight:600; letter-spacing:.04em; text-transform:uppercase; margin-top:.4rem; }
  .card strong { font-size:1.35rem; line-height:1.2; }
  .hook { color:var(--ink); }
  .meta { color:var(--muted); font-size:.85rem; }
  footer { padding:1.5rem clamp(1rem,4vw,3rem); border-top:1px solid var(--line); color:var(--muted); font-size:.85rem; }
  @media (prefers-reduced-motion: reduce) { .card img { transition:none; } }
</style>
</head>
<body>
<nav class="top" aria-label="Site"><a href="/">← mehditalebi.dev</a><a href="/projects/">Projects</a></nav>
<header class="intro">
  <h1>${esc(COLLECTION.name)}</h1>
  <p>Ten single-file web products: pitch sites for local businesses, public tools for Bavaria, energy-market explainers and two Munich games.</p>
  <p>Each page was built by ${esc(COLLECTION.model)} from one written brief. Every page works offline, sets no cookies and loads no external files. Each footer links to its prompt.</p>
</header>
<main><ul>${cards}
</ul></main>
<footer>© 2026 Mehdi Talebi · Source on <a href="https://github.com/mehditalebidev/${COLLECTION.repo}">GitHub</a></footer>
</body>
</html>
`)
console.log(`published ${ready.length} projects to ${out}`)
