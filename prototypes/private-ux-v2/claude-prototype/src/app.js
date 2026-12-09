{
/* ---------- state ---------- */
const S = { role: 'parent', dev: 'phone', narrow: false, look: 'heft', scheme: 'light', nav: 'A', zoom: 'fit',
  scr: { parent: 'heute', kid: 'heute' }, kid: 'mia', toast: null, note: true, sub: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem('ltux2') || '{}'), { toast: null }); } catch (e) {}
const save = () => { try { localStorage.setItem('ltux2', JSON.stringify({ role: S.role, dev: S.dev, narrow: S.narrow, look: S.look, scheme: S.scheme, nav: S.nav, zoom: S.zoom, scr: S.scr, note: S.note })); } catch (e) {} };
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
  out: '<path d="M14 4h6v16h-6M10 8l-4 4 4 4M6 12h10"/>'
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
      uebungen: ['Brüche kürzen und erweitern', 'Brüche addieren', 'Prozentsatz berechnen', 'Probearbeit', 'Generalprobe'], res: [92, 78] } },
  ben: { id: 'ben', name: 'Ben', klasse: 5, c: '#b4530a', heute: true, week: [15, 0, 20, 0, 0, 0, 0],
    goal: { fach: 'Englisch', titel: 'Simple past', art: 'Thema üben', datum: null, done: 5, total: 5, last: 85, lastWhen: 'heute',
      uebungen: ['Regelmäßige Verben', 'Unregelmäßige Verben', 'Fragen mit did', 'Verneinung', 'Probearbeit'], res: [80, 72, 88, 90, 85] } }
};
const ACTIONS = [
  { kid: 'ben', go: 'freigabe', t: 'Ben wünscht sich einen Übungsblock', s: 'Deutsch · Klassenarbeit am Fr, 18. Dez. · 2 Fotos', when: 'vor 2 Std.' },
  { kid: 'ben', go: 'design', t: 'Ben wünscht sich ein eigenes Design', s: 'Mein Design · du entscheidest, ob und wie', when: 'gestern' }
];

/* ---------- words per look (existing: Heft texts in kid.js, Arcade = WORT_LEVEL, Fußball = BEISPIELE.fussball.woerter) ---------- */
const W = {
  heft: { gruss: 'Hallo {n}!', termin: 'Noch {t} Tage bis Mathe', next: 'Heute dran', unit: 'Übung', los: 'Weiter üben', pts: 'Punkte', week: 'Diese Woche', rew: 'Deine Sticker' },
  arcade: { gruss: 'Hi {n}, bereit?', termin: 'Boss in {t} Tagen', next: 'Heutige Mission', unit: 'Mission', los: 'Start', pts: 'XP', week: 'Diese Woche', rew: 'Level 6' },
  fussball: { gruss: 'Anpfiff, {n}!', termin: 'Endspiel in {t} Tagen', next: 'Nächstes Spiel', unit: 'Spiel', los: 'Anpfiff', pts: 'Tore', week: 'Trainingswoche', rew: 'Deine Saison' }
};
const w = k => W[S.look][k];

/* ---------- navigation variants ---------- */
const NAV = {
  parent: { A: [['heute', 'Heute', 'today'], ['kinder', 'Kinder', 'kids'], ['bloecke', 'Übungsblöcke', 'blocks', 'Blöcke'], ['fortschritt', 'Fortschritt', 'progress'], ['konto', 'Konto', 'account']],
            B: [['heute', 'Heute', 'today'], ['kinder', 'Kinder', 'kids'], ['abo', 'Abo & Blöcke', 'credits', 'Abo'], ['konto', 'Konto', 'account']] },
  kid: { A: [['heute', 'Heute', 'today'], ['lernen', 'Lernen', 'learn'], ['hilfe', 'KI-Hilfe', 'spark'], ['fortschritt', 'Fortschritt', 'progress'], ['profil', 'Profil', 'profile']],
         B: [['heute', 'Heute', 'today'], ['lernen', 'Lernen', 'learn'], ['fortschritt', 'Fortschritt', 'progress'], ['profil', 'Profil', 'profile']] }
};
/* which tab owns a sub screen */
const OWNER = { parent: { kind: 'kinder', ziel: 'kinder', neu: 'bloecke', freigabe: 'heute', auswertung: 'kinder', design: 'heute', abo: 'abo', material: 'bloecke' },
                kid: { material: 'hilfe', chat: 'hilfe', wunsch: 'hilfe', ziel: 'lernen', design: 'profil' } };
const tabOf = () => { const r = S.role, s = S.scr[r], items = NAV[r][S.nav].map(x => x[0]); if (items.includes(s)) return s;
  let o = (OWNER[r] || {})[s] || 'heute'; if (!items.includes(o)) o = r === 'parent' ? (s === 'abo' ? 'konto' : o === 'bloecke' || o === 'fortschritt' ? 'kinder' : 'heute') : 'heute'; return o; };

const LOGO = { light: '{{LOGO}}', dark: '{{LOGO_HELL}}' };
const KIAV = { heft: '{{KI_HEFT}}', arcade: '{{KI_ARCADE}}' };
const logo = () => '<img class="logo" alt="Lerntrainer" src="' + ((S.role === 'parent' && S.scheme === 'dark') || S.look === 'arcade' && S.role === 'kid' ? LOGO.dark : LOGO.light) + '">';
const kiav = () => '<img class="kiav" alt="" src="' + (S.look === 'arcade' ? KIAV.arcade : KIAV.heft) + '">';
const av = (k, cls = '') => '<span class="av ' + cls + '" style="--c:' + KIDS[k].c + '" aria-hidden="true">' + KIDS[k].name[0] + '</span>';
const segs = (d, t, now) => '<span class="segs" aria-label="' + d + ' von ' + t + ' Übungen geschafft">' + Array.from({ length: t }, (_, i) => '<i class="' + (i < d ? 'd' : i === d && now ? 'now' : '') + '"></i>').join('') + '</span>';
const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

/* ======================= PARENT ======================= */
function kidCard(k) {
  const K = KIDS[k], g = K.goal, mins = K.week.reduce((a, b) => a + b, 0);
  return '<button class="kidcard" data-go="kind" data-kid="' + k + '"><span class="hd">' + av(k) + '<span class="tx"><b style="font-size:17px">' + K.name + '</b><span class="muted small" style="display:block">Klasse ' + K.klasse + '</span></span>' +
    (K.heute ? '<span class="pill green">' + ic('check') + 'heute geübt</span>' : '<span class="pill">heute noch nicht</span>') + '</span>' +
    '<span class="goal" style="display:block">' + g.fach + ' · ' + g.titel + '</span>' + segs(g.done, g.total) +
    '<span class="meta"><span class="muted small">' + (g.done === g.total ? 'Block geschafft · Auswertung da' : g.done + ' von ' + g.total + ' Übungen') + '</span><span class="small"><b style="color:var(--green)">' + g.last + ' %</b> <span class="muted">richtig, ' + g.lastWhen + '</span></span></span>' +
    '<span class="meta" style="margin-top:8px"><span class="small muted">' + mins + ' Min. an ' + K.week.filter(x => x).length + ' Tagen diese Woche</span></span></button>';
}
function weekCard() {
  const max = 30;
  return '<div class="card"><div style="display:grid;grid-template-columns:52px repeat(7,1fr) 64px;gap:6px;align-items:end;font-size:12px" role="table" aria-label="Lernzeit je Tag diese Woche in Minuten">' +
    '<span></span>' + DAYS.map((d, i) => '<span class="muted" style="text-align:center;font-weight:' + (i === 2 ? 700 : 600) + '">' + d + '</span>').join('') + '<span class="muted" style="text-align:right">Summe</span>' +
    Object.values(KIDS).map(K => '<b style="font-size:14px;align-self:center">' + K.name + '</b>' + K.week.map((m, i) => '<span title="' + m + ' Min." style="display:flex;flex-direction:column;justify-content:flex-end;height:38px"><i style="display:block;border-radius:4px;height:' + (m ? Math.max(18, m / max * 100) : 8) + '%;background:' + (m ? 'var(--blue)' : 'var(--fill-2)') + (i === 2 && !m ? ';outline:1.5px dashed var(--line-strong);background:transparent' : '') + '"></i></span>').join('') +
      '<span style="text-align:right;align-self:center;font-size:14px"><b>' + K.week.reduce((a, b) => a + b, 0) + '</b> <span class="muted">Min.</span></span>').join('') +
    '</div><p class="muted small" style="margin:10px 0 0">Lernzeit in Übungen und im Lernbereich. Heute ist Mittwoch.</p></div>';
}
function pHeute() {
  const att = ACTIONS.length ? '<div class="sec"><h2>Braucht deine Entscheidung</h2><span class="n">' + ACTIONS.length + '</span></div><div class="list att">' +
    ACTIONS.map(a => '<button class="li" data-go="' + a.go + '" data-kid="' + a.kid + '">' + av(a.kid) + '<span class="tx"><span class="t">' + a.t + '</span><span class="s">' + a.s + '</span></span><span class="when">' + a.when + '</span>' + CHEV + '</button>').join('') + '</div>' : '';
  const now = '<div class="sec"><h2>Aktuell</h2></div><div class="list">' +
    '<button class="li" data-go="auswertung" data-kid="ben"><span class="ic green">' + ic('doc') + '</span><span class="tx"><span class="t">Auswertung von Bens Block ist da</span><span class="s">Englisch · Simple past · 5 von 5 Übungen</span></span>' + CHEV + '</button>' +
    '<div class="li"><span class="spin" role="img" aria-label="läuft"></span><span class="tx"><span class="t">Übungsblock für Mia wird erstellt</span><span class="s">Englisch · Unit 3 · meist innerhalb von ein bis zwei Stunden. Mia kann so lange im Lernbereich üben.</span></span></div></div>';
  const kids = '<div class="sec"><h2>Deine Kinder</h2><button class="more" data-go="kinder">Alle</button></div><div class="kids">' + Object.keys(KIDS).map(kidCard).join('') + '</div>';
  const week = '<div class="sec"><h2>Diese Woche</h2></div>' + weekCard();
  const next = '<div class="sec"><h2>Als Nächstes</h2></div><div class="list">' +
    '<div class="mile"><span class="cal"><small>Mo</small><b>14</b></span><span class="tx"><b>Mathe-Klassenarbeit · Mia</b><span class="muted small" style="display:block">Brüche und Prozentrechnung · 2 von 5 Übungen</span></span></div>' +
    '<div class="mile"><span class="cal"><small>Fr</small><b>18</b></span><span class="tx"><b>Deutsch-Klassenarbeit · Ben</b><span class="muted small" style="display:block">aus Bens Wunsch · noch nicht freigegeben</span></span></div></div>';
  const abo = '<div class="sec"><h2>Abo & Übungsblöcke</h2></div><button class="card" data-go="abo" style="display:flex;align-items:center;gap:14px;width:100%;text-align:left;color:inherit">' +
    '<span class="ic">' + ic('credits') + '</span><span style="flex:1"><b style="display:block">3 Übungsblöcke verfügbar</b><span class="muted small">Abo „Mit Übungsblöcken“ · 2 Kinder · nächste Zahlung 20. Dez.</span></span>' + CHEV + '</button>';
  const head = '<p class="date">' + TODAY + '</p><h1 class="h1">Heute</h1>';
  if (S.dev === 'desktop') return head + '<div class="cols"><div>' + att + kids + week + '</div><div>' + now + next + abo + '</div></div>';
  if (S.dev === 'tablet') return head + att + '<div class="grid2" style="align-items:start;gap:18px"><div>' + now + '</div><div>' + next + '</div></div>' + kids + week + abo;
  return head + att + now + kids + week + next + abo;
}

/* ======================= CHILD ======================= */
function stamps(g) {
  const out = [];
  for (let i = 0; i < g.total; i++) {
    const n = i + 1, done = i < g.done, now = i === g.done;
    let inner = String(n), cls = done ? 'done' : now ? 'now' : 'open';
    if (done) inner = S.look === 'heft' ? (i % 2 ? FILL.heart : FILL.star) : S.look === 'fussball' ? FILL.ball : ic('check');
    out.push('<span class="stamp ' + cls + '" aria-label="' + w('unit') + ' ' + n + (done ? ' geschafft' : now ? ' ist dran' : ' offen') + '">' + inner + '<small>' + (now ? 'jetzt' : (S.look === 'arcade' ? 'M' : 'Ü') + n) + '</small></span>');
  }
  return '<div class="stamps">' + out.join('') + '<span class="stamp flag" aria-label="Klassenarbeit am ' + KIDS.mia.goal.datum + '">' + FILL.flag + '<small>' + KIDS.mia.goal.tag + ' ' + KIDS.mia.goal.nr + '.</small></span></div>';
}
function kHeute() {
  const K = KIDS.mia, g = K.goal, n = g.done + 1;
  const top = S.look === 'arcade'
    ? '<div class="ktop"><div class="lvl"><span class="badge">6</span><span class="bar"><small><span>XP</span><span>60 / 300</span></small><i><b></b></i></span></div><span class="chip flame">' + FILL.flame + '2</span></div>'
    : '<div class="ktop"><span class="chip flame">' + FILL.flame + '2 Tage</span><span class="chip star">' + FILL.star + '1560</span></div>';
  const banner = S.look === 'fussball' ? '<div class="banner" aria-hidden="true">{{FUSSBALL_BILD}}</div>' : '';
  const greet = '<h1 class="h1" style="margin-bottom:2px">' + w('gruss').replace('{n}', K.name) + '</h1><p class="cheer">' + w('termin').replace('{t}', g.tage) + '</p>';
  const ready = '<button class="card ready" data-go="design" style="width:100%;text-align:left;color:inherit;margin-top:16px"><span class="ic">' + ic('design') + '</span><span class="tx"><span class="t">Deine vier Skizzen sind fertig</span><span class="s">Probier sie aus und such dir eine aus</span></span>' + CHEV + '</button>';
  const next = '<section class="card next" style="margin-top:14px" aria-label="Als Nächstes"><p class="eyebrow">' + w('next') + ' · ' + g.fach + '</p>' +
    '<h2 class="ttl"><span class="pen">' + w('unit') + ' ' + n + (S.look === 'arcade' ? '/' + g.total : '') + '</span>' + g.uebungen[g.done] + '</h2>' +
    '<p class="muted small" style="margin:2px 0 0">' + g.titel + ' · ' + (S.look === 'arcade' ? 'Boss' : 'Klassenarbeit') + ' am ' + g.datum + '</p>' + stamps(g) +
    '<button class="btn primary wide" data-go="uebung" style="margin-top:12px">' + w('los') + ' · ca. 20 Min.</button></section>';
  const entries = '<div class="grid2" style="margin-top:14px">' +
    '<button class="entry" data-go="lernen"><span class="ic">' + ic('learn') + '</span><b>Lernbereich</b><span>Erklärungen und Tests für Klasse 7 – zum Beispiel Prozentrechnung</span></button>' +
    (S.nav === 'A' ? '<button class="entry" data-go="hilfe"><span class="ic amber">' + ic('spark') + '</span><b>Lerntrainer fragen</b><span>Hausaufgaben verstehen, für eine Arbeit lernen, aus Fehlern lernen</span></button>'
                   : '<button class="entry" data-go="wunsch"><span class="ic amber">' + ic('wish') + '</span><b>Block wünschen</b><span>Bald eine Arbeit? Wünsch dir Übungen zu deinen Themen</span></button>') + '</div>';
  const coming = '<div class="card" style="margin-top:14px;display:flex;gap:12px;align-items:flex-start"><span class="spin" role="img" aria-label="wird vorbereitet"></span><div><b>Neuer Block kommt bald</b><div class="muted small">Englisch · Unit 3 – Papa hat zugestimmt, deine Übungen werden vorbereitet. Du musst nicht warten.</div></div></div>';
  const week = '<div class="card" style="margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>' + w('week') + '</b><span class="muted small">an 2 von 7 Tagen</span></div>' +
    '<div class="week">' + DAYS.map((d, i) => '<span>' + d + '<i class="' + (K.week[i] ? 'y' : i === 2 ? 't' : '') + '">' + (K.week[i] ? ic('check') : '') + '</i></span>').join('') + '</div>' +
    '<hr class="hr"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>' + w('rew') + '</b><span class="muted small">' + (S.look === 'arcade' ? 'noch 240 XP bis Level 7' : '2 neue diese Woche') + '</span></div>' +
    '<div class="rew">' + [1, 1, 1, 1, 1, 1, 0, 0].map(x => '<span class="stk ' + (x ? 'got' : '') + '">' + (S.look === 'fussball' ? FILL.ball : FILL.star) + '</span>').join('') + '</div></div>';
  if (S.dev === 'phone') return top + banner + greet + ready + next + entries + coming + week;
  return '<div class="kgrid"><div>' + banner + top + greet + next + entries + '</div><div>' + ready.replace('margin-top:16px', 'margin-top:0') + coming + week + '</div></div>';
}

/* ======================= placeholders for screens built in the next step ======================= */
const TITLES = { parent: { heute: 'Heute', kinder: 'Kinder', kind: 'Kind', ziel: 'Ziel', bloecke: 'Übungsblöcke', neu: 'Neuer Übungsblock', freigabe: 'Wunsch freigeben', auswertung: 'Auswertung', fortschritt: 'Fortschritt', abo: 'Abo & Übungsblöcke', design: 'Mein Design', konto: 'Konto' },
                 kid: { heute: 'Heute', lernen: 'Lernen', hilfe: 'Lerntrainer fragen', material: 'Hausaufgabe zeigen', chat: 'Hausaufgaben-Hilfe', wunsch: 'Block wünschen', ziel: 'Dein Block', fortschritt: 'Fortschritt', profil: 'Profil', design: 'Mein Design', uebung: 'Übung' } };
const placeholder = () => '<h1 class="h1" style="margin-top:8px">' + TITLES[S.role][S.scr[S.role]] + '</h1><div class="card placeholder"><p style="margin:0 0 6px;font-weight:600;color:var(--ink)">Dieser Bildschirm folgt im nächsten Schritt.</p><p style="margin:0">Der Prototyp zeigt zuerst Heute und die Navigation, damit du die Richtung entscheiden kannst.</p></div>';
const SCREENS = { parent: { heute: pHeute }, kid: { heute: kHeute } };

/* ======================= shell ======================= */
function shell(body) {
  const r = S.role, items = NAV[r][S.nav], cur = tabOf();
  const tabs = items.map(([id, l, i, sh]) => '<button class="tab" data-tab="' + id + '"' + (cur === id ? ' aria-current="page"' : '') + (sh && S.narrow ? ' aria-label="' + l + '"' : '') + '>' + ic(i) + '<span>' + (sh && S.narrow ? sh : l) + '</span></button>').join('');
  const navs = items.map(([id, l, i]) => '<button class="nav" data-tab="' + id + '"' + (cur === id ? ' aria-current="page"' : '') + '>' + ic(i) + '<span>' + l + '</span></button>').join('');
  let side = '<nav class="side" aria-label="Hauptmenü"><div class="brand">' + (S.dev === 'tablet' ? '<img class="logo" style="height:28px" alt="Lerntrainer" src="{{SYMBOL}}">' : logo()) + '</div>' + navs;
  if (r === 'parent') side += '<p class="lbl">Kinder</p>' + Object.keys(KIDS).map(k => '<button class="nav only-desk" data-go="kind" data-kid="' + k + '">' + av(k, 'sm') + '<span>' + KIDS[k].name + '</span></button>').join('') +
    '<div class="push only-desk">' + (S.nav === 'A' ? '<button class="shortcut" data-go="abo">' + ic('credits') + '<span><b>Abo & Blöcke</b><small>3 Übungsblöcke verfügbar</small></span></button>' : '') + '</div>';
  side += '</nav>';
  const bell = r === 'parent' ? '<button class="icbtn" data-go="heute" aria-label="Offene Entscheidungen: ' + ACTIONS.length + '">' + ic('bell') + '<span class="dot">' + ACTIONS.length + '</span></button>' : '';
  const top = '<header class="topbar">' + (r === 'kid' && S.look === 'arcade' ? '<b style="font:700 15px var(--f-pix);color:var(--lime);letter-spacing:.08em">LERNTRAINER</b>' : logo()) + '<span class="sp"></span>' + bell + '</header>';
  const fab = r === 'kid' && S.nav === 'B' && ['heute', 'lernen', 'fortschritt'].includes(S.scr.kid) ? '<button class="fab" data-go="hilfe">' + kiav() + 'Lerntrainer fragen</button>' : '';
  return '<div class="shell">' + side + '<div class="main screen-bg">' + top + '<main class="page">' + body + '</main></div></div>' + '<nav class="tabbar" aria-label="Hauptmenü">' + tabs + '</nav>' + fab;
}

/* ======================= render ======================= */
const DEV = { phone: [390, 844], narrow: [320, 640], tablet: [768, 1024], desktop: [1440, 900] };
function render() {
  const r = S.role, s = S.scr[r], fn = (SCREENS[r] || {})[s] || placeholder;
  const dk = S.dev === 'phone' && S.narrow ? 'narrow' : S.dev, [fw, fh] = DEV[dk];
  const look = r === 'kid' ? S.look : '';
  const app = '<div class="app dev-' + S.dev + (S.narrow ? ' w320' : '') + '" data-role="' + r + '" data-look="' + look + '" data-scheme="' + S.scheme + '" data-nav="' + S.nav + '" lang="de">' + shell(fn()) + (S.toast ? '<div class="toast" role="status">' + esc(S.toast) + '</div>' : '') + '</div>';
  const frame = document.getElementById('frame'), scr = document.getElementById('screen');
  frame.className = 'frame ' + (S.dev === 'desktop' ? 'desktop' : S.dev === 'tablet' ? 'tablet' : 'phone');
  scr.style.width = fw + 'px'; scr.style.height = fh + 'px';
  const keep = scr.querySelector('.main') ? scr.querySelector('.main').scrollTop : 0;
  scr.innerHTML = app;
  if (S.keepScroll) { const m = scr.querySelector('.main'); if (m) m.scrollTop = keep; } S.keepScroll = false;
  fit(); syncDemo(); save();
}
function fit() {
  const st = document.getElementById('stage'), sc = document.getElementById('scaler'), fr = document.getElementById('frame');
  const fw = fr.offsetWidth, fh = fr.offsetHeight, avail = st.clientWidth - 32, availH = st.clientHeight - 50;
  let k = S.zoom === 'fit' ? Math.min(1, avail / fw, S.dev === 'desktop' || S.dev === 'tablet' ? Math.max(availH / fh, .45) : 1) : 1;
  if (S.zoom === 'fit' && S.dev !== 'desktop' && S.dev !== 'tablet') k = Math.min(1, avail / fw);
  sc.style.transform = 'scale(' + k + ')'; sc.style.width = fw + 'px'; sc.style.height = fh * k + 'px';
}
const ro = new ResizeObserver(fit); ro.observe(document.getElementById('stage'));

/* ---------- demo controls ---------- */
const SCR_LIST = () => Object.entries(TITLES[S.role]).filter(([k]) => S.role === 'parent' ? k !== 'ziel' : k !== 'uebung');
function syncDemo() {
  document.querySelectorAll('[data-set]').forEach(b => { const [k, v] = b.dataset.set.split(':'); b.setAttribute('aria-pressed', String(k === 'dev' ? (v === 'narrow' ? S.dev === 'phone' && S.narrow : S.dev === v && !(v === 'phone' && S.narrow)) : String(S[k]) === v)); });
  document.getElementById('lookgrp').hidden = S.role !== 'kid'; document.getElementById('schemegrp').hidden = S.role !== 'parent';
  const sel = document.getElementById('jump'); sel.innerHTML = SCR_LIST().map(([k, t]) => '<option value="' + k + '"' + (S.scr[S.role] === k ? ' selected' : '') + '>' + t + (SCREENS[S.role][k] ? '' : ' (folgt)') + '</option>').join('');
  document.getElementById('note').hidden = !S.note;
}
document.querySelector('.demo').addEventListener('click', e => {
  const b = e.target.closest('[data-set]'); if (!b) return; const [k, v] = b.dataset.set.split(':');
  if (k === 'dev') { S.narrow = v === 'narrow'; S.dev = v === 'narrow' ? 'phone' : v; } else S[k] = v;
  S.toast = null; render();
});
document.getElementById('jump').addEventListener('change', e => { S.scr[S.role] = e.target.value; S.toast = null; render(); });
document.getElementById('note').addEventListener('click', e => { if (e.target.closest('button')) { S.note = false; syncDemo(); save(); } });
let tT;
document.getElementById('screen').addEventListener('click', e => {
  const t = e.target.closest('[data-tab],[data-go],[data-toast]'); if (!t) return;
  if (t.dataset.kid) S.kid = t.dataset.kid;
  if (t.dataset.toast) { S.toast = t.dataset.toast; S.keepScroll = true; render(); clearTimeout(tT); tT = setTimeout(() => { S.toast = null; S.keepScroll = true; render(); }, 2600); return; }
  const to = t.dataset.tab || t.dataset.go;
  if (to === 'uebung') { S.toast = 'Öffnet die bestehende Übung (Lern-Engine bleibt unverändert).'; S.keepScroll = true; render(); clearTimeout(tT); tT = setTimeout(() => { S.toast = null; S.keepScroll = true; render(); }, 2600); return; }
  if (S.role === 'parent' && S.nav === 'B' && to === 'bloecke') S.scr.parent = 'kinder'; else S.scr[S.role] = to;
  S.toast = null; render();
});
render();
}
