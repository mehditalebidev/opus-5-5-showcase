// Usage: node tools/check.mjs NN-slug   (run from the repo root)
// Loads NN-slug/NN-slug.html from file:// with the network blocked, at 1440x900 and 390x844.
// Reports page errors, console errors, horizontal overflow and shell problems.
// Writes screenshots to shots/NN-slug-desktop.png and shots/NN-slug-mobile.png.
import {createRequire} from 'node:module'
import {globSync, mkdirSync, existsSync} from 'node:fs'
import {homedir} from 'node:os'
import {resolve} from 'node:path'
const require = createRequire(resolve(homedir(), 'projects/personal-site/package.json'))
const {chromium} = require('playwright')

const name = process.argv[2]
if (!name) { console.error('usage: node tools/check.mjs NN-slug'); process.exit(2) }
const file = resolve(name, name + '.html')
if (!existsSync(file)) { console.error('missing ' + file); process.exit(2) }
const [nn, ...rest] = name.split('-'); const slug = rest.join('-')
mkdirSync('shots', {recursive: true})

const exe = globSync(homedir() + '/.cache/ms-playwright/chromium-*/chrome-linux*/chrome').sort().at(-1)
const browser = await chromium.launch({executablePath: exe, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']})
const problems = []
for (const [label, opts] of [
  ['desktop', {viewport: {width: 1440, height: 900}}],
  ['mobile', {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}],
]) {
  const ctx = await browser.newContext({...opts, locale: 'de-DE', timezoneId: 'Europe/Berlin'})
  const page = await ctx.newPage()
  page.on('pageerror', e => problems.push(`[${label}] pageerror: ${e.message}`))
  page.on('console', m => { if (m.type() === 'error') problems.push(`[${label}] console: ${m.text().slice(0, 200)}`) })
  await page.route('**/*', r => r.request().url().startsWith('file:') || r.request().url().startsWith('data:') ? r.continue() : r.abort())
  await page.goto('file://' + file)
  await page.waitForTimeout(2500)
  const r = await page.evaluate(({nn, slug}) => {
    const out = []
    const b = document.body
    if (b.dataset.project !== nn) out.push('body data-project is ' + b.dataset.project)
    if (b.dataset.slug !== slug) out.push('body data-slug is ' + b.dataset.slug)
    if (b.dataset.model !== 'Claude Opus 5.5') out.push('body data-model is ' + b.dataset.model)
    if (b.dataset.collection !== 'opus-5-5') out.push('body data-collection is ' + b.dataset.collection)
    for (const s of ['.shell-header', '.shell-footer', '.shell-home', '.shell-collection', '.shell-index', '.shell-title', '.shell-help', 'main#app'])
      if (!document.querySelector(s)) out.push('missing ' + s)
    const idx = document.querySelector('.shell-index')?.textContent.trim()
    if (idx && idx !== nn + ' / 10') out.push('shell-index text is "' + idx + '"')
    const foot = document.querySelector('.shell-footer')?.textContent || ''
    for (const t of ['Nº ' + nn, 'Built by Claude Opus 5.5 from one prompt', 'All 10', '© 2026 Mehdi Talebi'])
      if (!foot.includes(t)) out.push('footer lacks "' + t + '"')
    if (!document.querySelector(`.shell-footer a[href="${nn}-${slug}.txt"]`)) out.push('footer Prompt link wrong')
    if (!document.querySelector('.shell-collection[href="https://mehditalebi.dev/showcase/opus-5-5/"]')) out.push('collection link wrong')
    if (typeof CONFIG === 'undefined' && !/const CONFIG\s*=/.test(document.documentElement.innerHTML)) out.push('no CONFIG')
    const sw = document.documentElement.scrollWidth, cw = document.documentElement.clientWidth
    if (sw > cw + 1) out.push(`horizontal overflow: scrollWidth ${sw} > ${cw}`)
    const appText = (document.querySelector('#app')?.innerText || '').trim().length
    if (appText < 40 && !document.querySelector('#app canvas')) out.push('main#app looks empty')
    return out
  }, {nn, slug})
  problems.push(...r.map(x => `[${label}] ${x}`))
  // Help overlay toggles with "?"
  await page.keyboard.press('?'); await page.waitForTimeout(300)
  const helpOpen = await page.evaluate(() => !!document.querySelector('dialog[open], [role="dialog"]:not([hidden])'))
  if (!helpOpen) problems.push(`[${label}] "?" did not open a help dialog`)
  await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  await page.screenshot({path: `shots/${name}-${label}.png`, fullPage: false})
  await ctx.close()
}
await browser.close()
const lines = (await import('node:fs')).readFileSync(file, 'utf8').split('\n').length
console.log(`${name}: ${lines} lines`)
if (problems.length) { console.log(problems.join('\n')); process.exit(1) }
console.log('OK: no problems found. Screenshots in shots/.')
