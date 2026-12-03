// Visual + functional checks: screenshots at 390/768/1440, console errors,
// horizontal overflow, language switch, theme switch, internal links.
// Usage: node tests/check.js [baseUrl] [outDir]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:4000';
const OUT = process.argv[3] || 'screenshots';
const WIDTHS = [390, 768, 1440];
const PAGES = ['/', '/experience/', '/projects/', '/blog/', '/blog/2026/12/benvenuti/', '/blog/2026/12/hackathon-buildathon/'];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  // Behind a proxy (e.g. cloud sandboxes) use it for remote URLs.
  const proxy = process.env.HTTPS_PROXY && !BASE.includes('127.0.0.1') ? { server: process.env.HTTPS_PROXY } : undefined;
  const browser = await chromium.launch(proxy ? { proxy } : {});
  const problems = [];
  const links = new Set();
  for (const w of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') problems.push(`[console ${w}] ${page.url()} ${m.text()}`); });
    page.on('pageerror', e => problems.push(`[pageerror ${w}] ${page.url()} ${e.message}`));
    for (const p of PAGES) {
      for (const lang of ['it', 'en', 'es']) {
        for (const theme of (lang === 'it' ? ['dark', 'light'] : ['dark'])) {
          await page.addInitScript(([l, t]) => { localStorage.setItem('mp-lang', l); localStorage.setItem('mp-theme', t); }, [lang, theme]);
          await page.goto(BASE + p, { waitUntil: 'networkidle' });
          // scroll through to trigger lazy charts/reveal
          await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
          await page.waitForTimeout(400);
          const info = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth - window.innerWidth,
            lang: document.documentElement.lang,
            canvases: [...document.querySelectorAll('canvas')].map(c => ({ id: c.id, h: c.clientHeight, w: c.clientWidth, drawn: !!window.Chart && !!Chart.getChart(c) })),
            missing: [...document.querySelectorAll('[data-i18n]')].filter(e => !e.textContent.trim()).map(e => e.getAttribute('data-i18n')),
            wide: [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > window.innerWidth + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('.table-wrap,.site-nav,details:not([open])'); }).slice(0, 5).map(e => e.tagName + '.' + e.className),
            hrefs: [...document.querySelectorAll('a[href]')].map(a => a.href)
          }));
          info.hrefs.forEach(h => links.add(h));
          const tag = `${p === '/' ? 'home' : p.split('/').filter(Boolean).pop()}-${w}-${lang}-${theme}`;
          if (info.overflow > 0) problems.push(`[overflow ${tag}] ${info.overflow}px ${info.wide.join(', ')}`);
          if (info.lang !== lang) problems.push(`[lang ${tag}] html lang=${info.lang}`);
          info.canvases.forEach(c => { if (!c.drawn || c.h < 100) problems.push(`[chart ${tag}] ${c.id} drawn=${c.drawn} h=${c.h}`); });
          if (info.missing.length) problems.push(`[i18n ${tag}] empty: ${info.missing.join(',')}`);
          if (lang === 'it' || w === 1440) await page.screenshot({ path: path.join(OUT, tag + '.png'), fullPage: true });
        }
      }
    }
    // mobile menu
    if (w === 390) {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.click('.nav-toggle');
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(OUT, 'menu-390.png') });
      const vis = await page.isVisible('.site-nav a[href$="/projects/"]');
      if (!vis) problems.push('[menu 390] nav links not visible after toggle');
    }
    await ctx.close();
  }
  // language switch by clicking + theme toggle (live, no reload)
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  for (const [btn, word] of [['es', 'Métricas de impacto'], ['en', 'Impact metrics'], ['it', 'Metriche di impatto']]) {
    await page.click(`.lang-switch [data-lang="${btn}"]`);
    const txt = await page.textContent('#kpi-title');
    if (txt.trim() !== word) problems.push(`[switch] ${btn}: got "${txt}"`);
  }
  const before = await page.getAttribute('html', 'data-theme');
  await page.click('.theme-toggle');
  const after = await page.getAttribute('html', 'data-theme');
  if (before === after) problems.push('[theme] toggle did not change theme');
  // blog: one file = one article listed
  await page.goto(BASE + '/blog/', { waitUntil: 'networkidle' });
  const visiblePosts = await page.$$eval('.post-item', els => els.filter(e => !e.hidden).length);
  if (visiblePosts < 1) problems.push('[blog] no posts visible');
  // CV report builds
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const repLen = await page.$eval('#print-report', e => e.textContent.length);
  if (repLen < 2000) problems.push('[cv] report too short: ' + repLen);
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: path.join(OUT, 'cv-it.pdf'), format: 'A4', printBackground: true });
  await page.emulateMedia({ media: 'screen' });

  // link check
  const results = [];
  for (const href of links) {
    if (href.startsWith('mailto:') || href.startsWith('tel:')) { results.push([href, 'skip (mailto/tel)']); continue; }
    if (!href.startsWith(BASE)) { results.push([href, 'external']); continue; }
    const r = await page.request.get(href.split('#')[0]);
    results.push([href, r.status()]);
    if (r.status() !== 200) problems.push(`[link] ${href} -> ${r.status()}`);
  }
  // assets referenced in pages
  for (const p of PAGES) {
    const html = await (await page.request.get(BASE + p)).text();
    for (const m of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
      const r = await page.request.get(new URL(m[1], BASE).href);
      if (r.status() !== 200) problems.push(`[asset] ${p} ${m[1]} -> ${r.status()}`);
    }
  }
  fs.writeFileSync(path.join(OUT, 'links.json'), JSON.stringify(results, null, 1));
  await browser.close();
  console.log('internal+external links found:', results.length);
  results.forEach(r => console.log('  ', r[1], r[0]));
  console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'ALL CHECKS PASSED');
  process.exit(problems.length ? 1 : 0);
})();
