/* UX V2 after-shots (I1–I10): the baseline capture plus the new tabs. Same seed and widths as capture.cjs.
   I0 baseline (audit 08/13): screenshots of the CURRENT parent and student app with synthetic data and the app repo's
   mock Supabase (no real accounts, payments or AI calls). Run after `npm run build` in the app repo:
     node baseline/capture.cjs <path to learntrainer checkout> <output folder>
   Parent: 320/390/768/1440 light, 390/1440 dark. Student app: 320/390/768/1440 in Heft, Arcade and the existing
   "Fußball" sample design (Mein Design → Beispiel zum Ausprobieren). Writes index.json with screen id, file and notes. */
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const APP = path.resolve(process.argv[2] || '../learntrainer'), OUT = path.resolve(process.argv[3] || 'baseline/shots');
let pw; try { pw = require(path.join(APP, 'node_modules', 'playwright')); } catch (e) { pw = require('playwright'); }
const { chromium } = pw;
const PORT = 4399, URL_ = 'http://localhost:' + PORT;
const WIDTHS = [[320, 640], [390, 844], [768, 1024], [1440, 900]];

const seed = LEGAL => {
  const u = 'u1', iso = n => { const t = new Date(); t.setDate(t.getDate() + n); return t; }, now = iso(0).toISOString();
  const dk = n => { const t = iso(n); return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); };
  const Q = [['Bestimme die Steigung von y = 2x + 1.', '2', '1'], ['Wo schneidet y = 3x − 6 die x-Achse?', 'bei x = 2', 'bei x = −6'], ['Welche Gerade ist steiler?', 'y = 4x', 'y = 0,5x'], ['Steigung der Geraden durch (0|1) und (2|5)?', '2', '4']];
  const day = (g, n, title) => ({ id: g + '-d0' + n, n, block: 1, title, minutes: 20, focus: [], exercises: [
    { id: g + n + 'a', type: 'choice', title: 'Was passt?', skill: 'R', items: Q.map(([q, a, b]) => ({ q, opts: [a, b], a: 0, ex: '„' + a + '“ ist richtig.' })) }] });
  const res = (kid, g, n, pct, ago) => ({ kid_id: kid, result_id: 'r' + g + n, block: 1, day_key: g + '-d0' + n, goal_id: g, created_at: iso(-ago).toISOString(),
    data: { block: 1, dayId: g + '-d0' + n, dayN: n, dayTitle: 'Teil ' + n, startedAt: iso(-ago).toISOString(), finishedAt: iso(-ago).toISOString(), minutes: 14, score: { c: pct, t: 100, pct }, skills: { R: { c: pct, t: 100 } }, ex: [], writing: [], feeling: 2 } });
  const TITEL = ['Steigung ablesen', 'Nullstellen', 'Geraden zeichnen', 'Probearbeit', 'Generalprobe'];
  const d = {
    kids: [{ id: 'k1', parent_id: u, name: 'Lena', grade: '7', parent_label: 'Papa', created_at: iso(-30).toISOString() }, { id: 'k2', parent_id: u, name: 'Tom', grade: '9', parent_label: 'Papa', created_at: iso(-29).toISOString() }],
    school_years: [{ id: 'y1', kid_id: 'k1', label: '2026/27', grade: '7', created_at: now }, { id: 'y2', kid_id: 'k2', label: '2026/27', grade: '9', created_at: now }],
    subjects: [{ id: 's1', kid_id: 'k1', year_id: 'y1', name: 'Deutsch', created_at: now }, { id: 's2', kid_id: 'k2', year_id: 'y2', name: 'Mathematik', created_at: now }, { id: 's3', kid_id: 'k2', year_id: 'y2', name: 'Englisch', created_at: now }],
    goals: [
      { id: 'gde', kid_id: 'k1', year_id: 'y1', subject_id: 's1', type: 'nachbereiten', title: 'Kommas und das/dass', status: 'aktiv', due_date: null, created_at: now, plan: { block: 1, title: 'Kommas und das/dass', skills: { R: { m: 'R', l: 'das/dass' } } },
        analysis: { summary: 'Kommas sitzen fast immer, bei das/dass noch zwei Fehler.', kid: 'Super gemacht! Bei das/dass hilft dir die Ersatzprobe.', focus: ['wörtliche Rede'], criteria: [{ label: 'Kommas', got: 9, max: 10 }, { label: 'das/dass', got: 7, max: 10 }] } },
      { id: 'gma', kid_id: 'k2', year_id: 'y2', subject_id: 's2', type: 'vorbereiten', title: 'Lineare Funktionen', status: 'aktiv', due_date: dk(5), created_at: now, plan: { block: 1, title: 'Lineare Funktionen', skills: { R: { m: 'R', l: 'Steigung' } } } }],
    days: [1, 2, 3, 4, 5].map(n => ({ kid_id: 'k1', goal_id: 'gde', day_key: 'gde-d0' + n, block: 1, n, content: day('gde', n, 'Teil ' + n) }))
      .concat([1, 2, 3, 4, 5].map(n => ({ kid_id: 'k2', goal_id: 'gma', day_key: 'gma-d0' + n, block: 1, n, content: day('gma', n, TITEL[n - 1]) }))),
    results: [res('k1', 'gde', 1, 78, 5), res('k1', 'gde', 2, 85, 4), res('k1', 'gde', 3, 90, 3), res('k1', 'gde', 4, 94, 1), res('k1', 'gde', 5, 96, 0), res('k2', 'gma', 1, 70, 2), res('k2', 'gma', 2, 82, 1)],
    exams: [{ id: 'm1', kid_id: 'k1', goal_id: 'gde', kind: 'klassenarbeit', title: 'Klassenarbeit 2', subject: 'Deutsch', exam_date: dk(-8), grade: '3', files: [], status: 'ausgewertet', created_at: now, inhalt: 'Aufgabe 1: das/dass. 4 von 7 Punkten.' }],
    devices: [{ id: 'dev1', kid_id: 'k1', token: 'tok-lena', label: 'iPad', created_at: now }, { id: 'dev2', kid_id: 'k2', token: 'tok-tom', label: 'Handy', created_at: now }],
    settings: [], pairing: [], files: {}, kid_push: [{ id: 'p1', kid_id: 'k1', device_id: 'dev1' }, { id: 'p2', kid_id: 'k2', device_id: 'dev2' }],
    users: [{ id: u, email: 'eltern@example.com', pw: 'x', meta: { agb: LEGAL.agb, datenschutz: LEGAL.datenschutz, aenderung: LEGAL.aenderung } }],
    credit_ledger: [{ id: 'l1', parent_id: u, delta: 100, kind: 'gutschrift', ref: 'start:u1', created_at: now }],
    abos: [{ parent_id: u, stufe: 'bloecke', status: 'aktiv', kinder: 2, stripe_sub: 'sub_1', period_start: iso(-10).toISOString(), period_end: iso(20).toISOString(), cancel_at: null, start_at: iso(-10).toISOString() }],
    withdrawals: [], jobs: [], kid_members: [], invites: [], kid_photos: [],
    kid_requests: [{ id: 'rq1', kid_id: 'k2', goal_id: null, subject: 'Englisch', kind: 'vorbereiten', title: 'Klassenarbeit Englisch', due_date: dk(9), note: 'Simple past und die Vokabeln aus Unit 3', files: [], status: 'offen', created_at: now }],
    kid_themen: [{ kid_id: 'k1', status: 'gewuenscht', gewuenscht_at: now }] };
  localStorage.setItem('__mockdb', JSON.stringify(d));
  localStorage.setItem('__mocksession', JSON.stringify({ user: { id: u, email: 'eltern@example.com', user_metadata: { agb: LEGAL.agb, datenschutz: LEGAL.datenschutz, aenderung: LEGAL.aenderung } } }));
  ['lt-eltern:hint-app:k1', 'lt-eltern:hint-app:k2', 'lt-eltern:hint-ref'].forEach(k => localStorage.setItem(k, '1'));
};

(async () => {
  const { LEGAL } = await import(path.join(APP, 'supabase/functions/_shared/legal.js'));
  fs.mkdirSync(OUT, { recursive: true });
  const srv = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { cwd: APP });
  await new Promise(r => setTimeout(r, 3000));
  const b = await chromium.launch(), index = [], errs = [];
  const ctxFor = async (w, h, scheme) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: 'de-DE', colorScheme: scheme, deviceScaleFactor: w < 800 ? 2 : 1 });
    await ctx.addInitScript({ path: path.join(APP, 'test/mock-supabase.js') }); ctx.setDefaultTimeout(6000); return ctx;
  };
  const snap = async (p, id, name, meta) => {
    await p.waitForTimeout(400); const f = id + '-' + name + '.png';
    await p.screenshot({ path: path.join(OUT, f), fullPage: true }); index.push(Object.assign({ id, file: f }, meta));
  };
  const tryStep = async (what, fn) => { try { await fn(); return true; } catch (e) { errs.push(what + ': ' + e.message.split('\n')[0]); return false; } };
  try {
    // ---------------- parent app ----------------
    const parentRuns = WIDTHS.map(([w, h]) => [w, h, 'light']).concat([[390, 844, 'dark'], [1440, 900, 'dark']]);
    for (const [w, h, scheme] of process.env.ONLY === 'kid' ? [] : parentRuns) {
      const ctx = await ctxFor(w, h, scheme), p = await ctx.newPage(), tag = w + '-' + scheme;
      p.on('pageerror', e => errs.push('parent ' + tag + ': ' + e.message));
      await p.goto(URL_ + '/?anmelden'); await p.evaluate(seed, LEGAL);
      const home = async () => { await p.goto(URL_ + '/'); await p.waitForSelector('.acts', { timeout: 8000 }); };
      const m = { app: 'parent', width: w, scheme };
      if (await tryStep('P02 ' + tag, home)) await snap(p, 'P02', 'heute-' + tag, m);
      if (await tryStep('P03 ' + tag, async () => { await home(); await p.click('[data-act=kids-tab]'); await p.waitForTimeout(500); })) await snap(p, 'P03', 'kinder-' + tag, m);
      if (await tryStep('P04 ' + tag, async () => { await p.locator('[data-act=goal]:visible').first().click(); await p.waitForTimeout(500); })) await snap(p, 'P04', 'ziel-' + tag, m);
      if (await tryStep('P05 ' + tag, async () => { await home(); await p.click('[data-act=kids-tab]'); await p.waitForTimeout(400); await p.locator('[data-act=newgoal]:visible').first().click(); await p.waitForTimeout(800); })) await snap(p, 'P05', 'neuer-block-' + tag, m);
      if (await tryStep('P09 ' + tag, async () => { await p.goto(URL_ + '/?anfrage=rq1'); await p.waitForTimeout(1500); })) await snap(p, 'P09', 'wunsch-' + tag, m);
      if (await tryStep('P06 ' + tag, async () => { await home(); await p.click('[data-act=bloecke-tab]'); await p.waitForTimeout(500); })) await snap(p, 'P06', 'uebungsbloecke-' + tag, m);
      if (await tryStep('P11 ' + tag, async () => { await home(); await p.click('[data-act=fort-tab]'); await p.waitForTimeout(500); })) await snap(p, 'P11', 'fortschritt-' + tag, m);
      if (await tryStep('P15 ' + tag, async () => { await home(); await p.click('.tabbar [data-act=settings]'); await p.waitForTimeout(600); })) await snap(p, 'P15', 'konto-' + tag, m);
      if (await tryStep('P13 ' + tag, async () => { await home(); await p.locator('[data-act=design]').first().click(); await p.waitForTimeout(700); })) await snap(p, 'P13', 'design-' + tag, m);
      if (await tryStep('P14 ' + tag, async () => { await p.goto(URL_ + '/?abo'); await p.waitForSelector('#abo', { timeout: 8000 }); })) await snap(p, 'P14', 'abo-' + tag, m);
      if (await tryStep('P20 ' + tag, async () => { await home(); await p.click('.tabbar [data-act=settings]'); await p.waitForTimeout(400); await p.click('[data-act=feedback-tab]'); await p.waitForTimeout(400); })) await snap(p, 'P20', 'feedback-' + tag, m);
      if (await tryStep('P19 ' + tag, async () => { await p.goto(URL_ + '/?einstellungen'); await p.waitForTimeout(900); })) await snap(p, 'P19', 'einstellungen-' + tag, m);
      await ctx.close();
    }
    // ---------------- student app (Tom, class 9: block 2 of 5 done, exam in 5 days) ----------------
    for (const look of process.env.ONLY === 'parent' ? [] : ['heft', 'arcade', 'fussball']) for (const [w, h] of WIDTHS) {
      const ctx = await ctxFor(w, h, 'light'), k = await ctx.newPage(), tag = look + '-' + w;
      await ctx.addInitScript(() => { window.__FRAG_MOCK__ = b => b.status ? { status: 200, json: { ready: true, left: 300 } } : { status: 200, json: {} }; });
      k.on('pageerror', e => errs.push('kid ' + tag + ': ' + e.message));
      await k.goto(URL_ + '/kind/'); await k.evaluate(seed, LEGAL);
      await k.evaluate(l => { localStorage.setItem('lt-device', 'tok-tom'); localStorage.setItem('lt-look', l === 'arcade' ? 'arcade' : 'heft'); localStorage.setItem('lt-kl', '9'); }, look);
      const home = async () => { await k.goto(URL_ + '/kind/'); await k.waitForSelector('#goals:not([hidden])', { timeout: 8000 }); };
      if (look === 'fussball' && !(await tryStep('Fußball ' + tag, async () => { await k.goto(URL_ + '/kind/#design'); await k.reload(); await k.waitForSelector('.thprev[data-k=fussball]', { timeout: 8000 }); await k.click('.thprev[data-k=fussball]'); await k.waitForSelector('.thprobe'); }))) { await ctx.close(); continue; }
      const m = { app: 'kid', width: w, look };
      if (await tryStep('K02 ' + tag, home)) await snap(k, 'K02', 'start-' + tag, m);
      if (await tryStep('K03 ' + tag, async () => { await home(); await k.click('#ktabs [data-ktab=lernen]'); await k.waitForTimeout(300); await k.locator('.gcard[data-goal=gma]').first().click(); await k.waitForSelector('.today, [data-act=start]', { timeout: 5000 }); })) await snap(k, 'K03', 'ziel-' + tag, m);
      if (await tryStep('K04 ' + tag, async () => { await home(); await k.click('#ktabs [data-ktab=lernen]'); await k.waitForTimeout(500); })) await snap(k, 'K04', 'lernen-' + tag, m);
      if (await tryStep('K07 ' + tag, async () => { await home(); await k.click('#ktabs [data-ktab=lernen]'); await k.waitForTimeout(400); await k.locator('[data-wish=open]:visible').first().click(); await k.waitForTimeout(600); })) await snap(k, 'K07', 'wunsch-' + tag, m);
      if (await tryStep('K08 ' + tag, async () => { await home(); await k.click('#ktabs [data-ktab=fortschritt]'); await k.waitForTimeout(500); })) await snap(k, 'K08', 'fortschritt-' + tag, m);
      if (await tryStep('K09 ' + tag, async () => { await home(); await k.click('#ktabs [data-ktab=profil]'); await k.waitForTimeout(500); })) await snap(k, 'K09', 'profil-' + tag, m);
      if (await tryStep('K05 ' + tag, async () => { await home(); await k.waitForSelector('#ktabs [data-kmid]', { timeout: 6000 }); await k.click('#ktabs [data-kmid]'); await k.waitForTimeout(500); })) await snap(k, 'K05', 'lerntrainer-' + tag, m);
      if (await tryStep('K10 ' + tag, async () => { await k.goto(URL_ + '/kind/#hausaufgabe'); await k.reload(); await k.waitForTimeout(1500); })) await snap(k, 'K10', 'hausaufgabe-' + tag, m);
      if (look !== 'fussball' && await tryStep('K14 ' + tag, async () => { await k.goto(URL_ + '/kind/#design'); await k.reload(); await k.waitForTimeout(1500); })) await snap(k, 'K14', 'mein-design-' + tag, m);
      await ctx.close();
    }
  } finally {
    fs.writeFileSync(path.join(OUT, 'index' + (process.env.ONLY ? '-' + process.env.ONLY : '') + '.json'), JSON.stringify({ created: new Date().toISOString(), screens: index, problems: errs }, null, 1));
    console.log(index.length + ' screenshots, ' + errs.length + ' problems'); errs.forEach(e => console.log(' - ' + e));
    await b.close(); srv.kill(); process.exit(0);
  }
})();
