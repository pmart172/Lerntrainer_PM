// end-to-end journeys with assertions on the simulated state
const { chromium } = require('playwright');
const S = (st) => Object.assign({ zoom: 'full', note: false, v: 4, cmp: 'neu', nav: 'C', look: 'heft', scheme: 'light', land: false, narrow: false, kiv: false, role: 'parent', dev: 'phone', sc: { parent: 'normal', kid: 'normal' }, scr: { parent: 'heute', kid: 'heute' } }, st);
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); };
(async () => {
  const b = await chromium.launch();
  const open = async st => { const p = await b.newPage({ viewport: { width: 1700, height: 1300 } }); p.on('pageerror', e => fails.push('pageerror ' + e.message));
    await p.route(/cdn\.jsdelivr\.net/, r => r.abort()); await p.addInitScript(s => localStorage.setItem('ltux2', JSON.stringify(s)), S(st));
    await p.goto('file:///home/claude/proto/dist/index.html'); await p.waitForTimeout(300); return p; };
  const c = async (p, sel) => { await p.click('#screen ' + sel, { timeout: 3000 }); await p.waitForTimeout(150); };
  const txt = p => p.$eval('#screen', e => e.innerText);
  const bell = p => p.$eval('#screen .topbar .icbtn', e => (e.querySelector('.dot') || { textContent: '0' }).textContent);

  // 1 parent: approve, next block, design → bell goes 3 → 0, cards follow
  let p = await open({});
  ok(await bell(p) === '3', 'bell starts at 3');
  await c(p, '.att [data-go=freigabe]'); await c(p, '[data-sub="sheet:freigeben"]'); await c(p, '.sheet [data-res="freigabe:ok"]');
  await c(p, '.tabbar [data-tab=heute]');
  ok(await bell(p) === '2', 'bell 2 after approval'); let t = await txt(p);
  ok(t.includes('Deutsch · Kommas wird erstellt'), 'Ben card shows the approved block'); ok(t.includes('Deutsch-Klassenarbeit · Ben'), 'milestone for Ben appears');
  await c(p, '.att [data-go=auswertung]'); await c(p, '[data-go=neu][data-kid=ben]');
  t = await txt(p); ok(t.includes('Englisch · Simple past · nächster Block'), 'next-block form knows the goal'); ok(!t.includes('Wann ist die Arbeit'), 'next-block form skips the date');
  await c(p, '.bar-bottom [data-sub="sheet:anfordern"]'); await c(p, '.sheet [data-call=submitNeu]');
  t = await txt(p); ok(t.includes('Simple past · Block 2'), 'blocks list shows the new block'); ok(await bell(p) === '1', 'bell 1 after next block');
  await c(p, '.tabbar [data-tab=heute]'); await c(p, '.att [data-go=design]');
  t = await txt(p); ok(t.includes('das reicht noch nicht'), 'design: 1 block left is not enough');
  await c(p, '[data-sub^="dok:"]'); await c(p, '.bar-bottom [data-res="design:ok"]');
  await c(p, '.tabbar [data-tab=heute]'); ok(await bell(p) === '0', 'bell 0 at the end'); ok((await txt(p)).includes('Nichts zu entscheiden'), 'calm state shown');
  await p.close();

  // 2 parent: new block keeps values when going back and forth; summary shows what was typed
  p = await open({ scr: { parent: 'kinder', kid: 'heute' } });
  await c(p, '.page [data-go=kind][data-kid=mia]'); await c(p, '.page [data-go=neu]');
  await c(p, '[data-sub="nf:Deutsch"]'); await p.fill('#screen [data-f=nt]', 'Kommas bei Aufzählungen und wörtliche Rede'); await p.fill('#screen [data-f=nd]', 'Fr, 18.12.');
  t = await txt(p); ok(t.includes('Kommas bei Aufzählungen und wörtliche Rede'), 'summary shows typed topics live');
  await c(p, '.page [data-back]'); await c(p, '.page [data-go=neu]');
  ok(await p.$eval('#screen [data-f=nt]', e => e.value) === 'Kommas bei Aufzählungen und wörtliche Rede', 'typed topics persist after back/forward');
  await c(p, '.bar-bottom [data-sub="sheet:anfordern"]'); t = await txt(p); ok(t.includes('Deutsch · Kommas bei Aufzählungen'), 'confirm sheet uses the typed values');
  await p.close();

  // 3 parent: upload failure then retry
  p = await open({ sc: { parent: 'upload', kid: 'normal' }, scr: { parent: 'bloecke', kid: 'heute' } });
  await c(p, '.bar-bottom [data-go=neu]'); await c(p, '[data-sub="nk:mia"]'); await c(p, '[data-sub="nf:Mathe"]'); await c(p, '[data-sub="nm:true"]'); await c(p, '[data-sub="mat:foto"]'); await c(p, '[data-sub^="matok:"]');
  await c(p, '.bar-bottom [data-sub="sheet:anfordern"]'); await c(p, '.sheet [data-call=submitNeu]');
  t = await txt(p); ok(t.includes('konnte nicht hochgeladen werden'), 'upload failure shown'); ok(t.includes('Mathe'), 'values kept after failure');
  await c(p, '.errc [data-sub="sheet:anfordern"]'); await c(p, '.sheet [data-call=submitNeu]');
  t = await txt(p); ok(t.includes('Angefordert'), 'retry succeeds');
  await p.close();

  // 4 parent: generation failure and retry
  p = await open({ sc: { parent: 'fehler', kid: 'normal' } });
  ok((await txt(p)).includes('hat nicht geklappt'), 'failure in decisions and card'); await c(p, '.kproc [data-sub="sheet:retry"]'); await c(p, '.sheet [data-res="fehler:retry"]');
  t = await txt(p); ok(t.includes('neu angefordert'), 'card shows the retry'); ok(await bell(p) === '2', 'failure resolved in the bell');
  await p.close();

  // 5 parent: not enough blocks → buy → approve
  p = await open({ sc: { parent: 'wenig', kid: 'normal' }, scr: { parent: 'freigabe', kid: 'heute' } });
  ok(await p.$eval('#screen .bar-bottom .btn.primary', e => e.disabled), 'approve disabled with 0 blocks'); await c(p, '[data-call=buy4]');
  ok(!(await p.$eval('#screen .bar-bottom .btn.primary', e => e.disabled)), 'approve enabled after buying');
  await p.close();

  // 6 child: wish fails, keeps everything, second send works
  p = await open({ role: 'kid', sc: { parent: 'normal', kid: 'upload' }, scr: { parent: 'heute', kid: 'lernen' } });
  await c(p, '.htiles [data-pre="wz:arbeit"]'); await c(p, '[data-sub="wf:Deutsch"]'); await p.fill('#screen [data-f=wt]', 'Kommas'); await p.fill('#screen [data-f=wn]', 'das mit dass check ich nicht');
  ok(!(await p.$eval('#screen [data-call=submitWunsch]', e => e.disabled)), 'send enabled once text is long enough');
  await c(p, '[data-call=submitWunsch]'); t = await txt(p); ok(t.includes('Senden hat nicht geklappt') && t.includes('das mit dass check ich nicht'), 'send failure keeps the text');
  await c(p, '.errc [data-call=submitWunsch]'); t = await txt(p); ok(t.includes('Dein Wunsch ist unterwegs') && t.includes('Deutsch · Kommas'), 'sent view shows the real wish');
  await p.close();

  // 7 child: centre button → homework → chat → end
  p = await open({ role: 'kid' });
  await c(p, '.tabbar [data-ai=toggle]'); await c(p, '.aip [data-go=material]'); await c(p, '[data-sub="mat:foto"]');
  ok(await p.$eval('#screen .bar-bottom .btn', e => e.disabled), 'homework needs the name check'); await c(p, '[data-sub^="matok:"]'); await c(p, '.bar-bottom [data-go=chat]');
  t = await txt(p); ok(t.includes('Deine Hausaufgabe') && t.includes('Ich komme bei 3b nicht weiter'), 'homework page with chat window');
  await c(p, '.aip [data-sub="sheet:chatende"]'); await c(p, '.sheet [data-ai=end]'); t = await txt(p); ok(t.includes('Lernen') && !t.includes('Deine Hausaufgabe läuft'), 'ending returns to Lernen');
  await p.close();

  // 7b centre button: page-aware Lerntrainer, answers carry buttons that open screens
  p = await open({ role: 'kid' });
  await c(p, '.tabbar [data-ai=toggle]'); t = await txt(p); ok(t.includes('Ich sehe: Heute'), 'centre button knows the page');
  await c(p, '.aip [data-ai="q:0"]'); t = await txt(p); ok(t.includes('Eine pro Tag reicht'), 'chip answer shown');
  await c(p, '.aip .kiacts [data-go=uebung]'); ok(!(await p.$('#screen .aip')), 'action opens the screen and closes the window');
  await c(p, '.tabbar [data-tab=lernen]'); t = await txt(p); ok(t.includes('Wobei brauchst du Hilfe?'), 'help menu lives in Lernen');
  await c(p, '.tabbar [data-ai=toggle]'); ok((await txt(p)).includes('Ich sehe: Lernen'), 'context follows the page');
  await p.close();
  p = await open({ role: 'kid', sc: { parent: 'normal', kid: 'keinblock' } }); await c(p, '.tabbar [data-ai=toggle]'); ok((await txt(p)).includes('keinen Übungsblock'), 'context follows the state'); await p.close();

  // 8 eligibility: no AI button for class 2 and plans without AI
  for (const sc of ['klein', 'nurlern']) { p = await open({ role: 'kid', sc: { parent: 'normal', kid: sc } }); ok(!(await p.$('#screen [data-ai=toggle]')), 'no AI entry for ' + sc); ok(!(await p.$('#screen [data-go=material]')), 'no homework help for ' + sc); await p.close(); }
  p = await open({ role: 'kid', sc: { parent: 'normal', kid: 'klein' }, scr: { parent: 'heute', kid: 'lernen' } }); ok(!(await txt(p)).includes('Block wünschen'), 'no block wish for class 2'); await p.close();

  console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'all flows ok'); await b.close();
})();
