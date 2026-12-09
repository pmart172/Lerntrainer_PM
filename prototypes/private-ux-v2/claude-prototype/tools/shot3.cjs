// usage: node shot3.cjs cases.json outdir  – screenshots of #screen at 100 %, plus page errors and horizontal overflow
const { chromium } = require('playwright'); const fs = require('fs');
const cases = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const out = process.argv[3];
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch(); const errs = [], over = [];
  for (const c of cases) {
    const p = await b.newPage({ viewport: { width: 1700, height: 1300 } }); p.on('pageerror', e => errs.push(c.name + ': ' + e.message));
    await p.route(/cdn\.jsdelivr\.net\/npm\/@fontsource\/([^@]+)@[^/]+\/(.*)$/, r => { const m = r.request().url().match(/@fontsource\/([^@]+)@[^/]+\/(.*)$/); r.fulfill({ path: '/home/claude/learntrainer/node_modules/@fontsource/' + m[1] + '/' + m[2] }).catch(() => r.abort()); });
    await p.addInitScript(st => localStorage.setItem('ltux2', JSON.stringify(Object.assign({ zoom: 'full', note: false, v: 4, cmp: 'neu', nav: 'C', look: 'heft', scheme: 'light', land: false, narrow: false, kiv: false }, st))), c.st);
    await p.goto('file://' + (process.env.HTML || '/home/claude/proto/dist/index.html')); await p.waitForTimeout(400);
    for (const s of (c.click || [])) {
      try { if (Array.isArray(s)) await p.fill(s[0], s[1]); else if (s.startsWith('wait')) await p.waitForTimeout(+s.slice(4)); else await p.click(s, { timeout: 3000 }); } catch (e) { errs.push(c.name + ': click ' + s + ' – ' + e.message.split('\n')[0]); }
      await p.waitForTimeout(250);
    }
    if (c.scroll) await p.evaluate(y => { const m = document.querySelector('#screen .main'); if (m) m.scrollTop = y; }, c.scroll);
    await p.waitForTimeout(150);
    const o = await p.evaluate(() => { const scr = document.getElementById('screen'), R = scr.getBoundingClientRect(), bad = [];
      scr.querySelectorAll('.page *, .aip *, .tabbar *').forEach(el => { const r = el.getBoundingClientRect(); if (r.width && r.right > R.right + 1 && getComputedStyle(el).position !== 'fixed') bad.push((el.className || el.tagName) + ' ' + Math.round(r.right - R.right)); });
      const pg = scr.querySelector('.page'); return { bad: bad.slice(0, 4), sw: pg ? pg.scrollWidth - pg.clientWidth : 0 }; });
    if (o.bad.length || o.sw > 1) over.push(c.name + ': ' + JSON.stringify(o));
    await (await p.$('#screen')).screenshot({ path: out + '/' + c.name + '.png' }); await p.close();
  }
  console.log('errors:', errs.length ? '\n' + errs.join('\n') : 'none'); console.log('overflow:', over.length ? '\n' + over.join('\n') : 'none'); await b.close();
})();
