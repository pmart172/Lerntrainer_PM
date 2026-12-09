{
/* ---------- state ---------- */
const S = { hist: { parent: [], kid: [] }, cmp: 'neu', role: 'parent', dev: 'phone', narrow: false, land: false, look: 'heft', scheme: 'light', nav: 'C', zoom: 'fit',
  scr: { parent: 'heute', kid: 'heute' }, kid: 'mia', toast: null, note: true, sub: {}, sc: { parent: 'normal', kid: 'normal' }, kiv: false, v: 4 };
try { Object.assign(S, JSON.parse(localStorage.getItem('ltux2') || '{}'), { toast: null }); } catch (e) {}
if (!S.hist || !S.hist.parent) S.hist = { parent: [], kid: [] }; if (!S.sub) S.sub = {};
if (!S.sc || !S.sc.parent) S.sc = { parent: 'normal', kid: 'normal' };
if (S.v !== 4) { S.nav = 'C'; S.v = 4; S.scr = { parent: 'heute', kid: 'heute' }; } /* round 4: the review picked C for children */
const save = () => { try { localStorage.setItem('ltux2', JSON.stringify({ cmp: S.cmp, role: S.role, dev: S.dev, narrow: S.narrow, look: S.look, scheme: S.scheme, nav: S.nav, zoom: S.zoom, scr: S.scr, note: S.note, land: S.land, sc: S.sc, kiv: S.kiv, v: 4 })); } catch (e) {} };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- icons: the app's 24px line style (stroke 2); today/kids/credits/settings/feedback from parent.js, flame/star/flag from look.js ---------- */
const P = {
  today: '<path d="M4 5h11l5 5v9H4z"/><path d="M8 11h8M8 15h6"/>',
  kids: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.9.4 5 2.8 5 5.8"/>',
  credits: '<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
  settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  feedback: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M12 7.6l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z"/>',
  blocks: '<rect x="4" y="7" width="13" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/><path d="M8 12h5M8 16h3"/>',
  progress: '<path d="M4 20h16"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
  account: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.6 18.2c1.2-2 3.2-3.2 5.4-3.2s4.2 1.2 5.4 3.2"/>',
  learn: '<path d="M4 6c2.7-1.3 5.3-1.3 8 0v13c-2.7-1.3-5.3-1.3-8 0z"/><path d="M12 6c2.7-1.3 5.3-1.3 8 0v13c-2.7-1.3-5.3-1.3-8 0"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
  wish: '<path d="M5 4h14v16l-7-4-7 4z"/><path d="M12 8v5M9.5 10.5h5"/>',
  design: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="15.5" cy="10" r="1.3"/><path d="M12 21a2.5 2.5 0 0 1 0-5h1.5a2 2 0 0 0 0-4"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  fix: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  out: '<path d="M14 4h6v16h-6M10 8l-4 4 4 4M6 12h10"/>',
  send: '<path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  chest: '<path d="M4 10h16v10H4z"/><path d="M4 10a8 5 0 0 1 16 0"/><path d="M10 13h4v3h-4z"/>',
  speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  retry: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>'
};
const ic = (k, extra = '') => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + extra + '>' + P[k] + '</svg>';
const FILL = {
  flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1.2 3.4 4.8 5.2 4.8 9.6a4.8 4.8 0 0 1-9.6 0c0-2.2 1-3.6 2.2-4.6 0 2 1 3.2 2.2 3.4C11 7.6 10.6 5 12 2z" fill="currentColor"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.4 7 .7-5.3 4.6 1.6 6.9L12 17.5l-6.2 3.6 1.6-6.9L2.1 9.6l7-.7z" fill="currentColor"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4m0 0h11l-2.5 4L17 12H6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  ball: '<svg viewBox="0 0 24 24" aria-hidden="true">{{BALL}}</svg>'
};
const CHEV = '<svg class="chev" viewBox="0 0 9 15" aria-hidden="true"><path d="M1.5 1.5L7.5 7.5 1.5 13.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- simulated data (Beispielfamilie, keine echten Personen) ---------- */
const TODAY = 'Mittwoch, 9. Dezember';
const KIDS = {
  mia: { id: 'mia', name: 'Mia', klasse: 7, c: '#2347b5', heute: false, week: [24, 18, 0, 0, 0, 0, 0],
    goal: { fach: 'Mathe', titel: 'Brüche und Prozentrechnung', art: 'Klassenarbeit', datum: 'Mo, 14. Dez.', tag: 'Mo', nr: '14', tage: 5, done: 2, total: 5, last: 78, lastWhen: 'gestern',
      uebungen: ['Brüche kürzen und erweitern', 'Brüche addieren', 'Prozentsatz berechnen', 'Probearbeit', 'Generalprobe'], res: [92, 78], cnt: [[23, 25], [18, 23]] } },
  ben: { id: 'ben', name: 'Ben', klasse: 5, c: '#b4530a', heute: true, week: [15, 0, 20, 0, 0, 0, 0],
    goal: { fach: 'Englisch', titel: 'Simple past', art: 'Thema üben', datum: null, done: 5, total: 5, last: 85, lastWhen: 'heute',
      uebungen: ['Regelmäßige Verben', 'Unregelmäßige Verben', 'Fragen mit did', 'Verneinung', 'Probearbeit'], res: [80, 72, 88, 90, 85], cnt: [[16, 20], [13, 18], [22, 25], [18, 20], [17, 20]] } }
};
KIDS.lena = { id: 'lena', name: 'Lena', klasse: 2, c: '#0f766e', heute: true, week: [12, 10, 14, 0, 0, 0, 0], goal: null };
/* Zustand (scenario) per role – picked in the demo bar; every screen reads it, so all screens agree */
const P_SC = [['normal', 'Normal: 2 Kinder, 3 Entscheidungen'], ['ruhig', 'Nichts zu entscheiden'], ['leer', 'Noch kein Kind angelegt'], ['wenig', 'Zu wenig Übungsblöcke'],
  ['fehler', 'Block konnte nicht erstellt werden'], ['upload', 'Hochladen klappt nicht (mit Fotos)'], ['kamera', 'Kamera nicht erlaubt'], ['lern', 'Abo nur Lernbereich (ohne KI)'], ['klein', 'Nur ein Kind in Klasse 2']];
const K_SC = [['normal', 'Normal: Block läuft'], ['keinblock', 'Kein Übungsblock'], ['wartet', 'Wunsch wartet auf Freigabe'], ['fertig', 'Block geschafft, Auswertung da'],
  ['klein', 'Klasse 2 (Piraten-Insel)'], ['nurlern', 'Abo ohne KI'], ['kamera', 'Kamera nicht erlaubt'], ['upload', 'Senden klappt nicht']];
const PS = () => S.sc.parent, KS = () => S.sc.kid;
const kidsP = () => PS() === 'leer' ? [] : PS() === 'klein' ? ['lena'] : ['mia', 'ben'];
/* resolved decisions; „Nichts zu entscheiden“ = everything already decided */
const R = () => Object.assign(PS() === 'ruhig' ? { freigabe: 'ok', auswertung: 'weiter', design: 'ok' } : {}, S.sub.res || {});
const setRes = (id, v) => { (S.sub.res || (S.sub.res = {}))[id] = v; };
const balance = () => (['wenig', 'lern', 'klein'].includes(PS()) ? 0 : PS() === 'leer' ? 2 : 3) - (S.sub.spent || 0) + (S.sub.bought || 0);
const blk = n => n + ' Übungsblock' + (n === 1 ? '' : 'e');
const aiOK = () => !['klein', 'nurlern'].includes(KS());
const wide = () => S.dev === 'desktop' || (S.dev === 'tablet' && S.land);
const A_FREI = { id: 'freigabe', kid: 'ben', go: 'freigabe', t: 'Ben wünscht sich einen Übungsblock', s: 'Deutsch · Klassenarbeit am Fr, 18. Dez. · 2 Fotos', when: 'vor 2 Std.' };
const A_AUSW = { id: 'auswertung', kid: 'ben', go: 'auswertung', t: 'Bens Block ist geschafft', s: 'Englisch · Simple past · Auswertung ist da – nächster Block oder Ziel abschließen?', when: 'gestern' };
const A_DES = { id: 'design', kid: 'ben', go: 'design', t: 'Ben wünscht sich ein eigenes Design', s: 'Mein Design · freischalten oder ablehnen', when: 'gestern' };
const A_FEHL = { id: 'fehler', kid: 'mia', go: 'bloecke', pre: 'bs:wartet;bk:alle', t: 'Mias Übungsblock hat nicht geklappt', s: 'Englisch · Unit 3 · der Block wurde zurückgebucht – noch einmal anfordern?', when: 'vor 1 Std.' };
const actsAll = () => ({ normal: [A_FREI, A_AUSW, A_DES], wenig: [A_FREI, A_AUSW], fehler: [A_FEHL, A_FREI, A_AUSW], upload: [A_FREI, A_AUSW, A_DES], kamera: [A_FREI, A_AUSW, A_DES], lern: [A_FREI, A_AUSW] })[PS()] || [];

const ACTIONS = { get length() { return acts().length; } };
const acts = () => actsAll().filter(x => !R()[x.id]);
/* ---------- words per look (existing: Heft texts in kid.js, Arcade = WORT_LEVEL, Fußball = BEISPIELE.fussball.woerter) ---------- */
const W = {
  heft: { block: 'Dein Block', boss: 'Klassenarbeit', gruss: 'Hallo {n}!', termin: 'Noch {t} Tage bis Mathe', next: 'Heute dran', unit: 'Übung', los: 'Weiter üben', pts: 'Punkte', week: 'Diese Woche', rew: 'Deine Sticker' },
  arcade: { block: 'Missionsplan', boss: 'Boss: Klassenarbeit', gruss: 'Hi {n}, bereit?', termin: 'Boss in {t} Tagen', next: 'Heutige Mission', unit: 'Mission', los: 'Start', pts: 'XP', week: 'Diese Woche', rew: 'Level 6' },
  fussball: { block: 'Dein Spielplan', boss: 'Endspiel: Klassenarbeit', gruss: 'Anpfiff, {n}!', termin: 'Endspiel in {t} Tagen', next: 'Nächstes Spiel', unit: 'Spiel', los: 'Anpfiff', pts: 'Tore', week: 'Trainingswoche', rew: 'Deine Saison' }
};
const w = k => W[S.look][k];

/* ---------- navigation variants ---------- */
const NAV = {
  parent: { A: [['heute', 'Heute', 'today'], ['kinder', 'Kinder', 'kids'], ['bloecke', 'Übungsblöcke', 'blocks', 'Blöcke'], ['fortschritt', 'Fortschritt', 'progress'], ['konto', 'Konto', 'account']],
            B: [['heute', 'Heute', 'today'], ['kinder', 'Kinder', 'kids'], ['abo', 'Abo & Blöcke', 'credits', 'Abo'], ['konto', 'Konto', 'account']] },
  kid: { A: [['heute', 'Heute', 'today'], ['lernen', 'Lernen', 'learn'], ['*kit', 'KI-Hilfe', 'spark'], ['fortschritt', 'Fortschritt', 'progress'], ['profil', 'Profil', 'profile']],
         B: [['heute', 'Heute', 'today'], ['lernen', 'Lernen', 'learn'], ['fortschritt', 'Fortschritt', 'progress'], ['profil', 'Profil', 'profile']],
         C: [['heute', 'Heute', 'today'], ['lernen', 'Lernen', 'learn'], ['*ki', 'Fragen', 'spark'], ['fortschritt', 'Fortschritt', 'progress'], ['profil', 'Profil', 'profile']],
         K: [['heute', 'Start', 'today'], ['lernen', 'Insel', 'map'], ['schatz', 'Schätze', 'chest']] }
};
/* which tab owns a sub screen */
const OWNER = { parent: { start: 'heute', kind: 'kinder', ziel: 'kinder', neu: 'bloecke', freigabe: 'heute', auswertung: 'kinder', design: 'heute', abo: 'abo', material: 'bloecke' },
                kid: { material: 'lernen', chat: 'lernen', wunsch: 'lernen', ziel: 'lernen', design: 'profil', schatz: 'schatz' } };
const navOf = r => r === 'parent' ? NAV.parent.A : KS() === 'klein' ? NAV.kid.K : (NAV.kid[S.nav] || NAV.kid.C).filter(x => aiOK() || x[0][0] !== '*');
const tabOf = () => { const r = S.role, s = S.scr[r], items = navOf(r).map(x => x[0]); if (items.includes(s)) return s;
  const h0 = (S.hist[r] || [])[0]; if (h0 && items.includes(h0)) return h0;
  let o = (OWNER[r] || {})[s] || 'heute'; if (!items.includes(o)) o = r === 'parent' ? (s === 'abo' ? 'konto' : o === 'bloecke' || o === 'fortschritt' ? 'kinder' : 'heute') : 'heute'; return o; };

const LOGO = { light: '{{LOGO}}', dark: '{{LOGO_HELL}}' };
const KIAV = { heft: '{{KI_HEFT}}', arcade: '{{KI_ARCADE}}' };
const logo = () => '<img class="logo" alt="Lerntrainer" src="' + ((S.role === 'parent' && S.scheme === 'dark') || S.look === 'arcade' && S.role === 'kid' ? LOGO.dark : LOGO.light) + '">';
const kiav = () => '<img class="kiav" alt="" src="' + (S.look === 'arcade' ? KIAV.arcade : KIAV.heft) + '">';
const av = (k, cls = '') => '<span class="av ' + cls + '" style="--c:' + KIDS[k].c + '" aria-hidden="true">' + KIDS[k].name[0] + '</span>';
const segs = (d, t, now) => '<span class="segs" aria-label="' + d + ' von ' + t + ' Übungen geschafft">' + Array.from({ length: t }, (_, i) => '<i class="' + (i < d ? 'd' : i === d && now ? 'now' : '') + '"></i>').join('') + '</span>';
const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

/* ======================= PARENT ======================= */
/* status of a child's running or failed requests – shown inside the child's card (review item 3) */
function procOf(k) {
  const r = R(), out = [];
  if (k === 'mia' && !['leer', 'klein', 'lern'].includes(PS())) {
    if (PS() === 'fehler' && r.fehler !== 'retry') out.push(['err', 'Englisch · Unit 3 hat nicht geklappt', 'Der Block wurde zurückgebucht.']);
    else out.push(['run', 'Englisch · Unit 3 wird erstellt', r.fehler === 'retry' ? 'neu angefordert · meist ein bis zwei Stunden' : 'angefordert vor 10 Min. · meist ein bis zwei Stunden']);
  }
  if (k === 'ben') {
    if (r.freigabe === 'ok') out.push(['run', 'Deutsch · Kommas wird erstellt', 'freigegeben · meist ein bis zwei Stunden']);
    if (r.auswertung === 'weiter') out.push(['run', 'Englisch · nächster Block wird erstellt', 'baut auf der Auswertung auf']);
  }
  (S.sub.reqs || []).filter(q => q.kid === k).forEach(q => out.push(['run', q.f + ' wird erstellt', 'gerade angefordert · meist ein bis zwei Stunden']));
  return out;
}
const procHtml = k => procOf(k).map(([kind, t, s]) => '<div class="kproc ' + kind + '">' + (kind === 'run' ? '<span class="spin" role="img" aria-label="läuft"></span>' : '<span class="ic red">' + ic('warn') + '</span>') +
  '<span class="tx"><b>' + t + '</b><span>' + s + '</span></span>' + (kind === 'err' ? '<button class="btn tinted sm" data-sub="sheet:retry">' + ic('retry') + 'Noch einmal</button>' : '') + '</div>').join('');
const lastTxt = g => 'Übung ' + g.res.length + ': ' + g.res[g.res.length - 1] + ' % richtig';
function kidCard(k) {
  const K = KIDS[k], g = K.goal, r = R();
  const hd = '<button class="hd" data-go="kind" data-kid="' + k + '" style="width:100%;border:0;background:none;padding:0;text-align:left;color:inherit">' + av(k) + '<span class="tx"><b style="font-size:17px">' + K.name + '</b><span class="muted small" style="display:block">Klasse ' + K.klasse + '</span></span>' +
    (K.heute ? '<span class="pill green">' + ic('check') + 'heute geübt</span>' : '<span class="pill">heute noch nicht</span>') + '</button>';
  if (!g) return '<div class="kidcard">' + hd + '<span class="goal" style="display:block">Lernbereich · Mathe: Die Uhr</span><span class="meta"><span class="muted small">heute 14 Min. · 3 Lernseiten diese Woche</span></span>' +
    '<p class="muted small" style="margin:8px 0 0">Übungsblöcke und „Frag den Lerntrainer“ gibt es ab Klasse 3.</p></div>';
  const ben = k === 'ben', st = ben ? (r.auswertung === 'zu' ? 'Ziel abgeschlossen' : r.auswertung === 'weiter' ? 'Block 1 geschafft · Auswertung gesehen' : 'Block geschafft · Auswertung da') : g.done + ' von ' + g.total + ' Übungen';
  return '<div class="kidcard">' + hd +
    '<button data-go="ziel" data-kid="' + k + '" style="display:block;width:100%;border:0;background:none;padding:0;text-align:left;color:inherit"><span class="goal" style="display:block">' + g.fach + ' · ' + g.titel + '</span>' + segs(g.done, g.total) +
    '<span class="meta"><span class="muted small">' + st + '</span><span class="small nw"><span class="muted">' + lastTxt(g) + '</span></span></span></button>' + procHtml(k) +
    '<span class="meta" style="margin-top:8px"><span class="small muted">' + (g.datum ? 'Klassenarbeit ' + g.datum : 'ohne Termin') + '</span><button class="btn plain" style="min-height:32px;padding:0;font-size:14px" data-toast="Öffnet die Übung mit den meisten Fehlern, mit allen Antworten (nur lesen).">Fehler ansehen</button></span></div>';
}

function weekCard() {
  const max = 30, ks = kidsP();
  return '<div class="card"><div class="weekgrid" style="display:grid;grid-template-columns:52px repeat(7,1fr) 64px;gap:6px;align-items:end;font-size:12px" role="table" aria-label="Lernzeit je Tag diese Woche in Minuten">' +
    '<span></span>' + DAYS.map((d, i) => '<span class="muted" style="text-align:center;font-weight:' + (i === 2 ? 700 : 600) + '">' + d + '</span>').join('') + '<span class="muted" style="text-align:right">Summe</span>' +
    ks.map(k => KIDS[k]).map(K => '<b style="font-size:14px;align-self:center">' + K.name + '</b>' + K.week.map((m, i) => '<span title="' + m + ' Min." style="display:flex;flex-direction:column;justify-content:flex-end;height:38px"><i style="display:block;border-radius:4px;height:' + (m ? Math.max(18, m / max * 100) : 8) + '%;background:' + (m ? 'var(--blue)' : 'var(--fill-2)') + (i === 2 && !m ? ';outline:1.5px dashed var(--line-strong);background:transparent' : '') + '"></i></span>').join('') +
      '<span class="sumc" style="text-align:right;align-self:center;font-size:14px"><b>' + K.week.reduce((a, b) => a + b, 0) + '</b> <span class="muted">Min.</span></span>').join('') +
    '</div><p class="muted small" style="margin:10px 0 0">' + (PS() === 'klein' ? 'Lernzeit im Lernbereich.' : 'Lernzeit in den Übungen.') + ' Heute ist Mittwoch.</p></div>';
}

/* review item 3: decisions → children (with running/failed requests inside the card) → dates → week → other processing → subscription */
function pHeute() {
  const ks = kidsP(), r = R();
  if (!ks.length) return pStart();
  const AA = acts();
  const att = AA.length ? '<div class="sec"><h2>Braucht deine Entscheidung</h2><span class="n">' + AA.length + '</span></div><div class="list att">' +
    AA.map(x => '<button class="li" data-go="' + x.go + '" data-kid="' + x.kid + '"' + (x.pre ? ' data-pre="' + x.pre + '"' : '') + '>' + av(x.kid) + '<span class="tx"><span class="t">' + x.t + '</span><span class="s">' + x.s + '</span></span><span class="when">' + x.when + '</span>' + CHEV + '</button>').join('') + '</div>'
    : '<div class="card calm"><span class="ic green">' + ic('check') + '</span><span><b>Nichts zu entscheiden</b><span class="muted small" style="display:block">Wünsche deiner Kinder und fertige Blöcke erscheinen hier.</span></span></div>';
  const kids = '<div class="sec"><h2>Deine Kinder</h2>' + (ks.length > 1 ? '<button class="more" data-tab="kinder">Alle</button>' : '') + '</div><div class="kids">' + ks.map(kidCard).join('') + '</div>';
  const miles = [];
  if (ks.includes('mia')) miles.push(['Mo', '14', 'Mathe-Klassenarbeit · Mia', 'Brüche und Prozentrechnung · 2 von 5 Übungen', 'ziel', 'mia']);
  if (ks.includes('ben') && r.freigabe === 'ok') miles.push(['Fr', '18', 'Deutsch-Klassenarbeit · Ben', 'Block wird erstellt', '', 'ben']);
  if (ks.includes('mia')) miles.push(['So', '20', 'Mias Block ist voraussichtlich geschafft', 'wenn sie jeden Tag eine Übung macht – dann kommt die Auswertung', '', 'mia']);
  const next = '<div class="sec"><h2>Als Nächstes</h2></div>' + (miles.length ? '<div class="list">' + miles.map(([d, n, t, s, go, kid]) =>
    '<' + (go ? 'button data-go="' + go + '" data-kid="' + kid + '"' : 'div') + ' class="mile" style="width:100%;border:0;background:none;text-align:left;color:inherit"><span class="cal"><small>' + d + '</small><b>' + n + '</b></span><span class="tx"><b>' + t + '</b><span class="muted small" style="display:block">' + s + '</span></span></' + (go ? 'button' : 'div') + '>').join('') + '</div>'
    : '<div class="card muted small">Keine Termine eingetragen. Klassenarbeiten trägst du beim Anfordern eines Blocks ein – ab Klasse 3.</div>');
  const week = '<div class="sec"><h2>Diese Woche</h2></div>' + weekCard();
  const plan = PS() === 'lern' || PS() === 'klein' ? 'Abo „Lernbereich“ · ' + (ks.length > 1 ? ks.length + ' Kinder' : '1 Kind') : 'Abo „Mit Übungsblöcken“ · 2 Kinder · nächste Zahlung 20. Dez.';
  const abo = '<div class="sec"><h2>Abo & Übungsblöcke</h2></div><button class="card" data-go="abo" style="display:flex;align-items:center;gap:14px;width:100%;text-align:left;color:inherit">' +
    '<span class="ic">' + ic('credits') + '</span><span style="flex:1"><b style="display:block">' + (PS() === 'klein' ? 'Lernbereich mit Vorlesen' : blk(balance()) + ' verfügbar') + '</b><span class="muted small">' + plan + '</span></span>' + CHEV + '</button>';
  const foot = '<p class="foot">' + (wide() ? '' : 'Impressum · Datenschutz · AGB · Widerrufsbelehrung · Vertrag widerrufen · Verträge hier kündigen · Kontakt<br>') + 'Die Übungen werden mit KI (Claude von Anthropic) erstellt und automatisch geprüft. Sie können trotzdem Fehler enthalten.</p>';
  const head = '<p class="date">' + TODAY + '</p><h1 class="h1">Heute</h1>';
  if (wide()) return head + '<div class="cols"><div>' + att + kids + '</div><div>' + next + week + abo + '</div></div>' + foot;
  return head + att + kids + next + week + abo + foot;
}

/* ======================= CHILD ======================= */
function stamps(g) {
  const out = [], L = S.look === 'arcade' ? 'M' : S.look === 'fussball' ? 'S' : 'Ü';
  for (let i = 0; i < g.total; i++) {
    const n = i + 1, done = i < g.done, now = i === g.done;
    let inner = String(n), cls = done ? 'done' : now ? 'now' : 'open';
    if (done) inner = S.look === 'heft' ? (i % 2 ? FILL.heart : FILL.star) : S.look === 'fussball' ? FILL.ball : ic('check');
    out.push('<span class="stamp ' + cls + '" aria-label="' + w('unit') + ' ' + n + (done ? ' geschafft' : now ? ' ist dran' : ' offen') + '">' + inner + '<small>' + (now ? 'jetzt' : L + n) + '</small></span>');
  }
  return '<div class="stamps">' + out.join('') + '<span class="stamp flag" aria-label="' + w('boss') + ' am ' + KIDS.mia.goal.datum + '">' + FILL.flag + '<small>' + KIDS.mia.goal.tag + ' ' + KIDS.mia.goal.nr + '.</small></span></div>';
}

/* review item 4: same structure in every look – short greeting, compact notices, then the learning step; the picture lives in the learning card */
const mGoal = () => KS() === 'fertig' ? Object.assign({}, KIDS.mia.goal, { done: 5, res: [92, 78, 85, 80, 88], cnt: [[23, 25], [18, 23], [17, 20], [16, 20], [22, 25]] }) : KIDS.mia.goal;
const runs = () => !['keinblock', 'wartet', 'fertig'].includes(KS());
const nrow = (attr, icon, t, s, cls) => '<button class="nrow' + (cls ? ' ' + cls : '') + '" ' + attr + '><span class="ic">' + ic(icon) + '</span><span class="tx"><b>' + t + '</b>' + (s ? '<span>' + s + '</span>' : '') + '</span>' + CHEV + '</button>';
const ART = () => S.look === 'fussball' ? '<div class="nart" aria-hidden="true">{{FUSSBALL_BILD}}</div>' : '';
function lernNext() {
  const sc = KS();
  return '<section class="card next" aria-label="Als Nächstes">' + ART() + '<p class="eyebrow">Weiterlernen · Lernbereich</p><h2 class="ttl">' + (sc === 'wartet' ? 'das oder dass' : 'Prozentrechnung') + '</h2>' +
    '<p class="muted small" style="margin:2px 0 12px">' + (sc === 'wartet' ? 'Deutsch · Klasse 7 · passt zu deinem Wunsch' : sc === 'fertig' ? 'Mathe · Klasse 7 · zum Wiederholen vor der Arbeit am Montag' : 'Mathe · Klasse 7 · Lernseite 2 von 4') + '</p>' +
    '<button class="btn primary wide" data-toast="Öffnet die Lernseite (Lernbereich bleibt unverändert).">Lernseite öffnen</button>' +
    (sc === 'keinblock' ? '<p style="text-align:center;margin:10px 0 0"><button class="btn plain" data-go="wunsch">Übungsblock wünschen</button></p>'
      : sc === 'fertig' ? '<p style="text-align:center;margin:10px 0 0"><button class="btn plain" data-go="wunsch" data-pre="wz:mehr">Neuen Block dazu wünschen</button></p>' : '') + '</section>';
}
function kHeute() {
  const K = KIDS.mia, sc = KS(), g = mGoal(), run = runs(), n = g.done + 1;
  const chips = S.look === 'arcade' ? '<span class="chip lv">Lv 6</span><span class="chip flame">' + FILL.flame + '2</span>' : '<span class="chip flame">' + FILL.flame + '2</span><span class="chip star">' + (S.look === 'fussball' ? FILL.ball : FILL.star) + '1560</span>';
  const cheer = run ? w('termin').replace('{t}', g.tage) : sc === 'fertig' ? 'Alle 5 geschafft – viel Erfolg am Montag!' : sc === 'wartet' ? 'Dein Wunsch ist unterwegs.' : 'Schön, dass du da bist.';
  const head = '<div class="khead"><div style="min-width:0"><h1 class="h1">' + w('gruss').replace('{n}', K.name) + '</h1><p class="cheer">' + cheer + '</p></div><div class="kchips">' + chips + '</div></div>';
  const N = [];
  if (['normal', 'kamera', 'upload', 'nurlern'].includes(sc)) N.push(nrow('data-go="design"', 'design', 'Deine vier Skizzen sind fertig', 'Ausprobieren und eine aussuchen'));
  if (sc === 'wartet') N.push(nrow('data-go="wunsch" data-pre="wsent:true"', 'wish', 'Dein Wunsch wartet auf Papa', 'Deutsch · Kommas und das/dass'));
  if (sc === 'fertig') N.push(nrow('data-go="ziel"', 'check', 'Deine Auswertung ist da', 'Mathe · Brüche und Prozentrechnung', 'ok'));
  const coming = !run ? '' : ('<div class="nrow quiet" style="margin-top:12px"><span class="spin" role="img" aria-label="wird vorbereitet"></span><span class="tx"><b>Englisch · Unit 3</b><span>Papa hat zugestimmt · deine Übungen werden vorbereitet</span></span></div>');
  const notes = N.length ? '<div class="nlist">' + N.join('') + '</div>' : '';
  const next = run ? '<section class="card next" aria-label="Als Nächstes">' + ART() + '<p class="eyebrow">' + w('next') + ' · ' + g.fach + '</p>' +
    '<h2 class="ttl"><span class="pen">' + w('unit') + ' ' + n + (S.look === 'arcade' ? '/' + g.total : '') + '</span>' + g.uebungen[g.done] + '</h2>' +
    '<p class="muted small" style="margin:2px 0 0">' + g.titel + ' · ' + w('boss') + ' am ' + g.datum + '</p>' +
    '<button class="btn primary wide" data-go="uebung" style="margin-top:12px">' + w('los') + ' · ca. 20 Min.</button>' + stamps(g) +
    '<p style="margin:10px 0 0;text-align:center"><button class="btn plain" style="min-height:36px;font-size:15px" data-go="ziel">' + w('block') + ' ansehen</button></p></section>' : lernNext();
  const entries = '<div class="grid2" style="margin-top:14px">' +
    '<button class="entry" data-tab="lernen"><span class="ic">' + ic('learn') + '</span><b>Lernbereich</b><span>Erklärungen und Tests für Klasse 7</span></button>' +
    (aiOK() ? '<button class="entry" data-ai="open"><span class="ic amber">' + ic('spark') + '</span><b>Lerntrainer fragen</b><span>Hausaufgabe, Klassenarbeit, Fehler</span></button>'
      : '<button class="entry" data-go="wunsch"><span class="ic amber">' + ic('wish') + '</span><b>Block wünschen</b><span>Bald eine Arbeit? Wünsch dir Übungen</span></button>') + '</div>';
  const week = '<div class="card" style="margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>' + w('week') + '</b><span class="muted small">an 2 von 7 Tagen</span></div>' +
    '<div class="week">' + DAYS.map((d, i) => '<span>' + d + '<i class="' + (K.week[i] ? 'y' : i === 2 ? 't' : '') + '">' + (K.week[i] ? ic('check') : '') + '</i></span>').join('') + '</div></div>';
  const rew = '<div style="margin-top:14px">' + rewards() + '</div>';
  if (S.dev === 'phone') return head + notes + next + coming + entries + week + rew;
  return '<div class="kgrid"><div>' + head + notes + next + coming + entries + '</div><div>' + week.replace('margin-top:14px', 'margin-top:0') + rew + '</div></div>';
}

/* ======================= placeholders for screens built in the next step ======================= */
const TITLES = { parent: { start: 'Willkommen (Einrichtung)', heute: 'Heute', kinder: 'Kinder', kind: 'Kind', ziel: 'Ziel', bloecke: 'Übungsblöcke', neu: 'Neuer Übungsblock', freigabe: 'Wunsch freigeben', auswertung: 'Auswertung', fortschritt: 'Fortschritt', abo: 'Abo & Übungsblöcke', design: 'Mein Design', konto: 'Konto' },
                 kid: { heute: 'Heute', lernen: 'Lernen', schatz: 'Schätze (Klasse 1–2)', material: 'Hausaufgabe zeigen', chat: 'Deine Hausaufgabe', wunsch: 'Block wünschen', ziel: 'Dein Block', fortschritt: 'Fortschritt', profil: 'Profil', design: 'Mein Design', uebung: 'Übung' } };
const placeholder = () => '<h1 class="h1" style="margin-top:8px">' + TITLES[S.role][S.scr[S.role]] + '</h1><div class="card placeholder"><p style="margin:0 0 6px;font-weight:600;color:var(--ink)">Dieser Bildschirm folgt im nächsten Schritt.</p><p style="margin:0">Der Prototyp zeigt zuerst Heute und die Navigation, damit du die Richtung entscheiden kannst.</p></div>';
/*SCREENS*/
const KLEIN = { heute: kKleinHeute, lernen: kKleinInsel, schatz: kKleinSchatz };
const SCREENS = { parent: { heute: pHeute, kinder: pKinder, kind: pKind, bloecke: pBloecke, neu: pNeu, freigabe: pFreigabe, auswertung: pAuswertung, fortschritt: pFortschritt, abo: pAbo, design: pDesign, konto: pKonto, ziel: pZiel, start: pStart },
  kid: { heute: kHeute, lernen: kLernen, material: kMaterial, chat: kChat, wunsch: kWunsch, ziel: kZiel, fortschritt: kFortschritt, profil: kProfil, design: kDesign } };

/* ======================= shell ======================= */
const FLOWS = { parent: ['neu'], kid: ['material', 'wunsch'] };
function shell(body) {
  const r = S.role, items = navOf(r), cur = tabOf(), aiOpen = r === 'kid' && aiOK() && !!S.sub.ai;
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const aiLbl = 'Lerntrainer KI – Chat zu dieser Seite ' + (aiOpen ? 'schließen' : 'öffnen');
  const tabs = items.map(([id, l, i, sh]) => id === '*ki' ? '<button class="tab mid" data-ai="toggle" aria-expanded="' + aiOpen + '" aria-label="' + aiLbl + '"><span class="midb">' + (aiOpen ? X : kiav()) + '</span><span>' + (aiOpen ? 'Schließen' : 'Fragen') + '</span></button>'
    : id === '*kit' ? '<button class="tab kit" data-ai="toggle" aria-expanded="' + aiOpen + '" aria-label="' + aiLbl + '">' + (aiOpen ? X : ic(i)) + '<span>' + (aiOpen ? 'Schließen' : l) + '</span></button>'
    : '<button class="tab" data-tab="' + id + '"' + (cur === id ? ' aria-current="page"' : '') + (sh && S.narrow ? ' aria-label="' + l + '"' : '') + '>' + ic(i) + '<span>' + (sh && S.narrow ? sh : l) + '</span></button>').join('');
  const navs = items.map(([id, l, i]) => id[0] === '*' ? '<button class="nav" data-ai="toggle" aria-expanded="' + aiOpen + '" aria-label="' + aiLbl + '">' + ic(i) + '<span>' + (id === '*kit' ? l : S.dev === 'tablet' ? 'Fragen' : 'Lerntrainer fragen') + '</span></button>' : '<button class="nav" data-tab="' + id + '"' + (cur === id ? ' aria-current="page"' : '') + '>' + ic(i) + '<span>' + l + '</span></button>').join('');
  const bellS = r === 'parent' ? '<button class="icbtn" data-tab="heute" aria-label="Offene Entscheidungen: ' + acts().length + '" style="margin-left:auto">' + ic('bell') + (acts().length ? '<span class="dot">' + acts().length + '</span>' : '') + '</button>' : '';
  let side = '<nav class="side" aria-label="Hauptmenü"><div class="brand" style="display:flex;align-items:center">' + (S.dev === 'tablet' ? '<img class="logo" style="height:28px" alt="Lerntrainer" src="{{SYMBOL}}">' : logo() + bellS) + '</div>' + (S.dev === 'tablet' ? bellS.replace('margin-left:auto', 'margin:0 auto 6px') : '') + navs;
  if (r === 'parent') side += (kidsP().length ? '<p class="lbl">Kinder</p>' : '') + kidsP().map(k => '<button class="nav only-desk" data-go="kind" data-kid="' + k + '">' + av(k, 'sm') + '<span>' + KIDS[k].name + '</span></button>').join('') +
    '<div class="push only-desk"><button class="shortcut" data-go="abo">' + ic('credits') + '<span><b>Abo & Blöcke</b><small>' + (PS() === 'leer' ? 'Startmonat' : blk(balance()) + ' verfügbar') + '</small></span></button>' +
    '<p class="legal">Impressum · Datenschutz · AGB · Widerrufsbelehrung · Vertrag widerrufen · Verträge hier kündigen · Kontakt</p></div>';
  side += '</nav>';
  const bell = r === 'parent' ? '<button class="icbtn" data-tab="heute" aria-label="Offene Entscheidungen: ' + ACTIONS.length + '">' + ic('bell') + (ACTIONS.length ? '<span class="dot">' + ACTIONS.length + '</span>' : '') + '</button>' : '';
  const flow = S.dev === 'phone' && (FLOWS[r] || []).includes(S.scr[r]);
  const top = '<header class="topbar">' + (r === 'kid' && KS() === 'klein' ? '<span class="wbrand"><span class="pico">{{PICO}}</span>Piraten-Insel</span>' : r === 'kid' && S.look === 'arcade' ? '<b style="font:700 15px var(--f-pix);color:var(--lime);letter-spacing:.08em">LERNTRAINER</b>' : logo()) + '<span class="sp"></span>' + bell + '</header>';
  const fab = r === 'kid' && S.nav === 'B' && aiOK() && KS() !== 'klein' && !aiOpen && !flow ? '<button class="fab" data-ai="toggle" aria-expanded="false" aria-label="' + aiLbl + '">' + kiav() + 'Lerntrainer fragen</button>' : '';
  return '<div class="shell' + (flow ? ' flow' : '') + (aiOpen ? ' ai-open' : '') + '">' + side + '<div class="main screen-bg">' + top + '<main class="page">' + body + '</main></div></div>' + (aiOpen ? aiPanel() : '') + (flow ? '' : '<nav class="tabbar" aria-label="Hauptmenü">' + tabs + '</nav>') + fab + '<span class="simtag" aria-hidden="true">Beispieldaten</span>';
}

/* ======================= render ======================= */
const BASE = {{BASE}};
const DEV = { phone: [390, 844], narrow: [320, 640], tablet: [768, 1024], tabletq: [1024, 768], desktop: [1440, 900] };
function render() {
  const r = S.role, s = S.scr[r], fn = (r === 'kid' && KS() === 'klein' && KLEIN[s]) || (SCREENS[r] || {})[s] || placeholder;
  if (S.cmp === 'vorher') return renderBefore(r, s);
  const dk = S.dev === 'phone' && S.narrow ? 'narrow' : S.dev === 'tablet' && S.land ? 'tabletq' : S.dev, [fw, fh] = DEV[dk];
  const look = r === 'kid' ? (KS() === 'klein' ? 'welt' : S.look) : '';
  const app = '<div class="app dev-' + S.dev + (S.narrow ? ' w320' : '') + (S.land && S.dev === 'tablet' ? ' land' : '') + '" data-role="' + r + '" data-look="' + look + '" data-scheme="' + S.scheme + '" data-nav="' + S.nav + '" lang="de">' + shell(fn()) + (S.sub.sheet && SHEETS[S.sub.sheet] ? '<div class="scrim" data-scrim="1"><div class="sheet" role="dialog" aria-modal="true">' + SHEETS[S.sub.sheet]() + '</div></div>' : '') + (S.toast ? '<div class="toast" role="status"><b class="simb">Simuliert</b> ' + esc(S.toast) + '</div>' : '') + '</div>';
  const frame = document.getElementById('frame'), scr = document.getElementById('screen');
  frame.className = 'frame ' + (S.dev === 'desktop' ? 'desktop' : S.dev === 'tablet' ? 'tablet' + (S.land ? ' land' : '') : 'phone');
  scr.style.width = fw + 'px'; scr.style.height = fh + 'px';
  const keep = scr.querySelector('.main') ? scr.querySelector('.main').scrollTop : 0;
  scr.innerHTML = app;
  if (S.keepScroll) { const m = scr.querySelector('.main'); if (m) m.scrollTop = keep; } S.keepScroll = false;
  const aib = scr.querySelector('.aib'); if (aib && S.sub.aiEnd) aib.scrollTop = aib.scrollHeight; S.sub.aiEnd = false;
  fit(); syncDemo(); save();
}
function renderBefore(r, s) {
  const set = (BASE[r] || {})[r === 'kid' && s === 'heute' && S.look !== 'heft' ? 'heute_' + S.look : s], frame = document.getElementById('frame'), scr = document.getElementById('screen');
  const desk = set && set.desktop && S.dev === 'desktop', src = set && (desk ? set.desktop : set.phone);
  frame.className = 'frame ' + (desk ? 'desktop' : 'phone'); scr.style.width = (desk ? 1000 : 390) + 'px'; scr.style.height = (desk ? 700 : 844) + 'px';
  scr.innerHTML = '<div class="scroll-y" style="background:#fff">' + (src ? '<div style="position:sticky;top:0;z-index:2;background:#ffd23f;color:#1d1d1f;font:600 12px/1.3 system-ui;padding:6px 10px;text-align:center">Vorher: aktuelle App (e890af2, Testdaten) · Bildschirmfoto' + (S.dev !== 'phone' && !desk ? ' (nur Handy vorhanden)' : '') + '</div><img alt="Bildschirmfoto der aktuellen App" src="' + src + '" style="display:block;width:100%">'
    : '<div style="padding:60px 24px;text-align:center;font:15px/1.5 system-ui;color:#555">Für diesen Bildschirm gibt es in der aktuellen App kein eigenes Gegenstück' + (r === 'parent' ? ' (zum Beispiel ist „Übungsblöcke“ oder „Fortschritt“ neu)' : '') + '.</div>') + '</div>';
  fit(); syncDemo(); save();
}
function fit() {
  const st = document.getElementById('stage'), sc = document.getElementById('scaler'), fr = document.getElementById('frame');
  fr.style.transform = 'none';
  const fw = fr.offsetWidth, fh = fr.offsetHeight, avail = st.clientWidth - 32, availH = st.clientHeight - 44;
  let k = 1;
  if (S.zoom === 'fit') k = S.dev === 'phone' && S.cmp !== 'vorher' ? Math.min(1, avail / fw) : Math.max(.2, Math.min(1, avail / fw, availH / fh));
  /* the scaler takes the scaled size in the layout, so nothing overflows to the left of a centred stage */
  sc.style.width = Math.round(fw * k) + 'px'; sc.style.height = Math.round(fh * k) + 'px';
  fr.style.transformOrigin = '0 0'; fr.style.transform = 'scale(' + k + ')';
}
const ro = new ResizeObserver(fit); ro.observe(document.getElementById('stage'));

/* ---------- demo controls ---------- */
const SCR_LIST = () => Object.entries(TITLES[S.role]).filter(([k]) => k !== 'uebung' && (S.role === 'parent' || (KS() === 'klein' ? ['heute', 'lernen', 'schatz'].includes(k) : k !== 'schatz')));
function syncDemo() {
  document.querySelectorAll('[data-set]').forEach(b => { const [k, v] = b.dataset.set.split(':');
    b.setAttribute('aria-pressed', String(k === 'dev' ? (v === 'narrow' ? S.dev === 'phone' && S.narrow : v === 'tabletq' ? S.dev === 'tablet' && S.land : S.dev === v && !(v === 'phone' && S.narrow) && !(v === 'tablet' && S.land)) : k === 'kiv' ? String(S.kiv) === v : String(S[k]) === v)); });
  document.getElementById('navgrp').hidden = S.role === 'parent' || KS() === 'klein';
  document.getElementById('kivgrp').hidden = S.role === 'parent' || !aiOK();
  document.getElementById('lookgrp').hidden = S.role !== 'kid' || KS() === 'klein'; document.getElementById('schemegrp').hidden = S.role !== 'parent';
  const sc = document.getElementById('scen'); sc.innerHTML = (S.role === 'parent' ? P_SC : K_SC).map(([k, t]) => '<option value="' + k + '"' + (S.sc[S.role] === k ? ' selected' : '') + '>' + t + '</option>').join('');
  const sel = document.getElementById('jump'); sel.innerHTML = SCR_LIST().map(([k, t]) => '<option value="' + k + '"' + (S.scr[S.role] === k ? ' selected' : '') + '>' + t + '</option>').join('');
  document.getElementById('note').hidden = !S.note;
}
document.querySelector('.demo').addEventListener('click', e => {
  const b = e.target.closest('[data-set]'); if (!b) return; const [k, v] = b.dataset.set.split(':');
  if (k === 'dev') { S.narrow = v === 'narrow'; S.land = v === 'tabletq'; S.dev = v === 'narrow' ? 'phone' : v === 'tabletq' ? 'tablet' : v; }
  else if (k === 'kiv') { S.kiv = v === 'true'; S.sub.ai = true; }
  else S[k] = v;
  if (k === 'role' && KS() === 'klein' && !['heute', 'lernen', 'schatz'].includes(S.scr.kid)) S.scr.kid = 'heute';
  if (k === 'nav') S.hist = { parent: [], kid: [] };
  S.toast = null; render();
});
document.getElementById('scen').addEventListener('change', e => { S.sc[S.role] = e.target.value; S.sub = {}; S.hist = { parent: [], kid: [] }; S.scr[S.role] = 'heute'; if (S.role === 'parent') S.kid = kidsP()[0] || 'mia'; S.toast = null; render(); });
document.getElementById('jump').addEventListener('change', e => { S.hist[S.role] = []; resetFlow(e.target.value, null); delete S.sub.sheet; S.scr[S.role] = e.target.value; S.toast = null; render(); });
document.getElementById('screen').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && e.target.closest('.aip textarea')) { e.preventDefault(); const b = document.querySelector('#screen .aip [data-ai=send]'); if (b) b.click(); } });
document.getElementById('screen').addEventListener('input', e => { const f = e.target.dataset && e.target.dataset.f; if (!f) return; S.sub[f] = e.target.value;
  document.querySelectorAll('#screen [data-sum="' + f + '"]').forEach(x => { x.textContent = e.target.value.trim() || x.dataset.empty || '–'; });
  document.querySelectorAll('#screen [data-need]').forEach(x => { x.hidden = needOk(x.dataset.need); });
  document.querySelectorAll('#screen [data-enable]').forEach(x => { x.disabled = !needOk(x.dataset.enable); }); });
document.getElementById('note').addEventListener('click', e => { if (e.target.closest('button')) { S.note = false; syncDemo(); save(); } });
/* scroll the app page (not the demo page) to an element; the frame is scaled, so divide by the scale */
function scrollToId(id) { const m = document.querySelector('#screen .main'), el = document.getElementById(id); if (!m || !el) return;
  const k = m.getBoundingClientRect().height / m.offsetHeight || 1; m.scrollTop += (el.getBoundingClientRect().top - m.getBoundingClientRect().top) / k - 8; }
let tT;
const parseV = v => v === 'true' ? true : v === 'false' ? false : v === '' ? undefined : /^\d+$/.test(v) ? +v : v;
const flash = msg => { S.toast = msg; S.keepScroll = true; render(); clearTimeout(tT); tT = setTimeout(() => { S.toast = null; S.keepScroll = true; render(); }, 2800); };
/* a new request starts a fresh draft only when its context changes – going back and forth keeps what was typed */
const clearMat = () => { ['mat', 'matok', 'manual', 'nm', 'wm', 'upErr', 'upTried'].forEach(k => delete S.sub[k]); };
const resetFlow = (to, t) => {
  if (to === 'neu') { const kid = (t && t.dataset.kid) || null, mehr = S.sub.nz === 'mehr' && t && /nz:mehr/.test(t.dataset.pre || '');
    const same = S.sub.ndraft && (!kid || kid === S.sub.nk) && !mehr && S.sub.nz !== 'mehr';
    if (!same) { ['nf', 'nd', 'nt'].forEach(k => delete S.sub[k]); clearMat(); S.sub.nk = kid || (kidsP().length === 1 ? kidsP()[0] : undefined); S.sub.nkFix = !!kid; S.sub.nz = mehr ? 'mehr' : 'vor'; }
    S.sub.ndraft = true; }
  if (to === 'wunsch' && t && /wsent:true/.test(t.dataset.pre || '')) { S.sub.wdraft = true; return; }
  if (to === 'wunsch') { const pre = t && /wz:/.test(t.dataset.pre || '');
    if (S.sub.wsent || pre || !S.sub.wdraft) { ['wf', 'wd', 'wt', 'wn'].forEach(k => delete S.sub[k]); clearMat(); S.sub.wsent = false; if (!pre) S.sub.wz = KS() === 'fertig' ? 'mehr' : 'arbeit'; }
    S.sub.wdraft = true; }
  if (to === 'material') clearMat();
};
document.getElementById('screen').addEventListener('click', e => {
  if (e.target.dataset && e.target.dataset.scrim) { delete S.sub.sheet; S.keepScroll = true; render(); return; }
  const lk = e.target.closest('[data-set-look]'); if (lk) { S.look = lk.dataset.setLook; S.keepScroll = true; render(); return; }
  const ai = e.target.closest('[data-ai]');
  if (ai) { const v = ai.dataset.ai, pg = S.scr.kid; delete S.sub.sheet;
    if (v === 'toggle') S.sub.ai = !S.sub.ai;
    else if (v === 'open') S.sub.ai = true;
    else if (v === 'close') S.sub.ai = false;
    else if (v === 'end') { S.sub.ai = false; S.sub.haChat = false; if (pg === 'chat') { S.scr.kid = 'lernen'; S.hist.kid = []; } }
    else if (v.startsWith('q:')) { const c = S.sub.conv || (S.sub.conv = {}); (c[pg] || (c[pg] = [])).push(+v.slice(2)); S.sub.aiEnd = true; }
    else if (v === 'send') { const ta = document.querySelector('#screen .aip textarea'), tx = ta && ta.value.trim(); if (!tx) return;
      const c = S.sub.conv || (S.sub.conv = {}); (c[pg] || (c[pg] = [])).push(tx); S.sub.aiEnd = true; }
    S.keepScroll = true; render(); return; }
  const bk = e.target.closest('[data-back]');
  if (bk) { const r = S.role; delete S.sub.sheet; S.scr[r] = S.hist[r].pop() || bk.dataset.back; S.toast = null; render(); return; }
  const sc = e.target.closest('[data-scroll]'); if (sc && !sc.dataset.tab && !sc.dataset.go) { scrollToId(sc.dataset.scroll); return; }
  const cl = e.target.closest('[data-call]'); if (cl && !cl.disabled) { CALLS[cl.dataset.call](cl); return; }
  const rs = e.target.closest('[data-res]'); if (rs && !rs.disabled) { const [id, v] = rs.dataset.res.split(':'); setRes(id, v);
    if (rs.dataset.spend) S.sub.spent = (S.sub.spent || 0) + (+rs.dataset.spend); delete S.sub.sheet; S.toast = null;
    if (rs.dataset.then) { S.hist[S.role] = []; S.scr[S.role] = rs.dataset.then; if (rs.dataset.pre) rs.dataset.pre.split(';').forEach(x => { const [k2, v2] = x.split(':'); S.sub[k2] = parseV(v2); }); }
    if (rs.dataset.done) return flash(rs.dataset.done); render(); return; }
  const t = e.target.closest('[data-tab],[data-go],[data-toast],[data-sub]'); if (!t || t.disabled) return;
  if (t.dataset.kid && KIDS[t.dataset.kid]) S.kid = t.dataset.kid;
  if (t.dataset.pre) t.dataset.pre.split(';').forEach(x => { const [k, v] = x.split(':'); S.sub[k] = parseV(v); });
  if (t.dataset.toast) return flash(t.dataset.toast);
  if (t.dataset.sub !== undefined && !t.dataset.go) {
    const [k, v] = t.dataset.sub.split(':'); S.sub[k] = parseV(v);
    if (k === 'kidsw') S.kid = v;
    if (k === 'approved') { delete S.sub.sheet; S.scr.parent = 'freigabe'; }
    if (k === 'ns' || k === 'ws') { S.keepScroll = false; render(); const m = document.querySelector('#screen .main'); if (m) m.scrollTop = 0; return; }
    if (t.dataset.done) { delete S.sub.sheet; return flash(t.dataset.done); }
    S.keepScroll = true; render(); return;
  }
  const to = t.dataset.tab || t.dataset.go;
  if (to === 'uebung') return flash('Öffnet die bestehende Übung (Lern-Engine bleibt unverändert).');
  if (S.role === 'kid' && to === 'chat') { S.sub.haChat = true; S.sub.ai = true; S.scr.kid = 'chat'; S.hist.kid = []; render(); return; }
  /* the chat window follows the page on desktop; on phone and tablet a new page closes it so the page is visible */
  if (S.role === 'kid' && (!t.dataset.tab || S.dev !== 'desktop')) S.sub.ai = false;
  delete S.sub.sheet; resetFlow(to, t);
  const R = S.role; if (t.dataset.tab) S.hist[R] = []; else if (to !== S.scr[R]) { S.hist[R].push(S.scr[R]); if (S.hist[R].length > 12) S.hist[R].shift(); }
  if (t.dataset.tab === 'kinder' || t.dataset.tab === 'heute') S.sub.kt = 'uebersicht';
  if (S.role === 'parent' && S.nav === 'B' && to === 'bloecke') S.scr.parent = 'kinder';
  else if (S.role === 'parent' && S.nav === 'B' && to === 'fortschritt') { S.scr.parent = 'kind'; S.sub.kt = 'auswertungen'; }
  else S.scr[S.role] = to;
  S.toast = null; render();
  if (t.dataset.scroll) scrollToId(t.dataset.scroll);
  if (t.dataset.done) flash(t.dataset.done);
});
if (S.scr.kid === 'hilfe') S.scr.kid = 'lernen';
render();
}
