/* ======================= round 2: shared helpers ======================= */
const BACKI = '<svg viewBox="0 0 11 18" aria-hidden="true"><path d="M9 1.5L1.5 9 9 16.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LBL = p => p === 'kind' ? KIDS[S.kid].name : p === 'heute' && S.role === 'kid' ? 'Start' : (TITLES[S.role][p] || 'Zurück');
const back = (to, label) => { const h = S.hist[S.role] || [], p = h.length ? h[h.length - 1] : null; return '<button class="back" data-back="' + to + '">' + BACKI + (p ? LBL(p) : label) + '</button>'; };
const sub = (k, d) => S.sub[k] === undefined ? d : S.sub[k];
const segc = (k, opts, d, lbl) => '<div class="segc" role="group" aria-label="' + (lbl || '') + '">' + opts.map(([v, l]) => '<button data-sub="' + k + ':' + v + '" aria-pressed="' + (sub(k, d) === v) + '">' + l + '</button>').join('') + '</div>';
const fchips = (k, opts, d) => '<div class="chips" role="group">' + opts.map(([v, l]) => '<button class="fchip" data-sub="' + k + ':' + v + '" aria-pressed="' + (sub(k, d) === v) + '">' + l + '</button>').join('') + '</div>';
const opt = (k, v, t, s, d, icon) => '<button class="opt" data-sub="' + k + ':' + v + '" aria-pressed="' + (sub(k, d) === v) + '">' + (icon ? '<span class="ic">' + ic(icon) + '</span>' : '<span class="radio"></span>') + '<span class="tx"><b>' + t + '</b>' + (s ? '<small>' + s + '</small>' : '') + '</span></button>';
const check = (k, text) => '<button class="check" data-sub="' + k + ':' + !sub(k, false) + '" aria-pressed="' + !!sub(k, false) + '"><span class="bx">' + (sub(k, false) ? ic('check') : '') + '</span><span>' + text + '</span></button>';
const fld = (label, ctl, hint) => '<label class="fld"><span>' + label + '</span>' + ctl + (hint ? '<small>' + hint + '</small>' : '') + '</label>';
const inp = (v, ph) => '<input class="inp" value="' + esc(v || '') + '" placeholder="' + esc(ph || '') + '">';
const area = (v, ph) => '<textarea class="inp" placeholder="' + esc(ph || '') + '">' + esc(v || '') + '</textarea>';
const sec = (t, more) => '<div class="sec"><h2>' + t + '</h2>' + (more || '') + '</div>';
const kv = rows => '<div class="list">' + rows.map(([a, b]) => '<div class="kvrow"><span>' + a + '</span><b>' + b + '</b></div>').join('') + '</div>';
const info = t => '<p class="info">' + ic('lock') + '<span>' + t + '</span></p>';
const steps = (n, t) => '<div class="steps" aria-label="Schritt ' + n + ' von ' + t + '">' + Array.from({ length: t }, (_, i) => '<i class="' + (i < n ? 'd' : '') + '"></i>').join('') + '</div>';
const row = (go, icon, t, s, right, cls) => '<button class="li"' + (go ? ' data-go="' + go + '"' : '') + '>' + (icon || '') + '<span class="tx"><span class="t' + (cls ? ' ' + cls : '') + '">' + t + '</span>' + (s ? '<span class="s">' + s + '</span>' : '') + '</span>' + (right || '') + (go ? CHEV : '') + '</button>';
const icb = (k, cls) => '<span class="ic ' + (cls || '') + '">' + ic(k) + '</span>';
const toastBtn = (cls, label, msg) => '<button class="btn ' + cls + '" data-toast="' + esc(msg) + '">' + label + '</button>';
const mainBtn = (label, attr) => '<button class="btn primary" ' + attr + '>' + label + '</button>';
const SUBJ = { Mathe: ['#2347b5', 'M'], Deutsch: ['#c8372d', 'D'], Englisch: ['#1d6b42', 'E'], Französisch: ['#7a3fb5', 'F'], Biologie: ['#3d8b37', 'Bi'], Physik: ['#0e7490', 'Ph'], Geschichte: ['#8a5200', 'G'], Erdkunde: ['#0f766e', 'Ek'], Chemie: ['#b45309', 'Ch'], Politik: ['#475569', 'Po'], Musik: ['#be185d', 'Mu'], Kunst: ['#9333ea', 'Ku'] };
const sic = f => '<span class="ic" style="background:' + (SUBJ[f] || ['#6e6e73'])[0] + ';color:#fff;font-weight:700;font-size:13px">' + (SUBJ[f] || ['', f[0]])[1] + '</span>';
const approved = () => !!S.sub.approved;
const DOC = (opts = {}) => '<div class="docp" aria-label="Vorschau einer Seite">' +
  '<p style="font:11px Arial">Name: <span class="handw">' + (opts.masked ? '' : 'Ben Beispiel') + '</span> &nbsp; Klasse: 5b</p>' +
  (opts.masked ? '<span class="mask auto" style="left:48px;top:13px;width:86px;height:15px"></span><span class="mask" style="left:150px;top:13px;width:30px;height:15px"></span>' : '') +
  '<h4>' + (opts.title || 'Klassenarbeit – Themen') + '</h4>' + (opts.lines || ['1. Wörtliche Rede: Satzzeichen setzen', '2. Kommas bei Aufzählungen', '3. das oder dass?']).map((l, i) => '<p>' + l + '</p><div class="ln" style="width:' + (92 - i * 4) + '%"></div><div class="ln" style="width:' + (78 - i * 8) + '%"></div>').join('') +
  (opts.thumb ? '' : opts.manual ? '<span class="mask" style="left:16px;bottom:22px;width:96px;height:16px"></span><span style="position:absolute;left:118px;bottom:24px;font:600 9px Arial;color:#2347b5">selbst geschwärzt</span>' : '<p class="handw" style="position:absolute;left:16px;bottom:18px">Frau Müller</p>') + '</div>';

/* ======================= PARENT ======================= */
function pKinder() {
  const ks = kidsP();
  if (!ks.length) return '<h1 class="h1" style="margin-top:8px">Kinder</h1><div class="card placeholder"><b style="color:var(--ink)">Noch kein Kind angelegt</b><p style="margin:6px 0 12px">Lege dein Kind mit Klasse und Bundesland an. Danach verbindest du sein Gerät.</p><button class="btn primary" data-toast="Öffnet „Kind hinzufügen“.">' + ic('plus') + 'Kind anlegen</button></div>';
  const card = k => { const K = KIDS[k], g = K.goal;
    return '<div class="card" style="padding:0;overflow:hidden"><button class="li" data-go="kind" data-kid="' + k + '" style="padding:16px">' + av(k, 'lg') + '<span class="tx"><span class="t" style="font-size:19px">' + K.name + '</span><span class="s">Klasse ' + K.klasse + ' · ' + (K.klasse < 5 ? 'Grundschule' : 'Gymnasium') + ' · Hessen' + (K.klasse < 5 ? '' : ' (G9)') + '</span></span>' + CHEV + '</button>' +
      (g ? '<div class="kvrow"><span>Aktuelles Ziel</span><b>' + g.fach + ' · ' + g.titel + '</b></div><div class="kvrow"><span>Zuletzt geübt</span><b>' + (K.heute ? 'heute' : 'gestern') + ' · ' + lastTxt(g) + '</b></div>'
        : '<div class="kvrow"><span>Lernbereich</span><b>heute 14 Min.</b></div>') +
      '<div class="kvrow"><span>Gerät</span><b>' + (k === 'mia' ? 'iPad verbunden' : 'Handy verbunden') + '</b></div></div>'; };
  return '<h1 class="h1" style="margin-top:8px">Kinder</h1><div class="kids">' + ks.map(card).join('') + '</div>' +
    '<div class="bar-bottom">' + toastBtn('primary', ic('plus') + 'Kind hinzufügen', 'Öffnet „Kind hinzufügen“: Name, Klasse, Lehrplan. Ein Gerät verbindest du danach im Profil des Kindes.') + '</div>';
}

function pKind() {
  if (!kidsP().includes(S.kid)) S.kid = kidsP()[0];
  const k = S.kid, K = KIDS[k], g = K.goal, t = sub('kt', 'uebersicht');
  if (!K) return back('kinder', 'Kinder') + '<div class="card placeholder">Noch kein Kind angelegt.</div>';
  if (!g) return back('kinder', 'Kinder') + '<div style="display:flex;align-items:center;gap:14px;margin:6px 0 14px">' + av(k, 'lg') + '<div><h1 class="h1" style="margin:0">' + K.name + '</h1><div class="muted">Klasse ' + K.klasse + ' · Grundschule · Hessen</div></div></div>' +
    '<div class="card"><p class="eyebrow">Lernbereich</p><b style="font-size:18px">Mathe · Die Uhr: halb und Viertel</b><p class="muted small" style="margin:4px 0 0">heute 14 Min. · in der Welt „Piraten-Insel“ · mit Vorlesen</p><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' + toastBtn('tinted', 'Lernbereich wie Lena', 'Öffnet den Lernbereich so, wie Lena ihn sieht (nur lesen).') + '</div></div>' +
    sec('Letzte Tests') + '<div class="list"><div class="kvrow"><span>Mathe · Die Uhr: halb und Viertel</span><b class="nw">5 von 6 richtig</b></div><div class="kvrow"><span>Deutsch · Anlaute</span><b class="nw">6 von 6 richtig</b></div></div>' +
    '<p class="info">' + ic('learn') + '<span>Übungsblöcke und „Frag den Lerntrainer“ gibt es ab Klasse 3. Bis dahin übt Lena im Lernbereich mit Vorlesen.</span></p>' +
    sec('Gerät') + '<div class="list">' + row('', icb('settings'), 'Tablet', 'verbunden · Erinnerung um 18 Uhr') + '</div>';
  let h = back('kinder', 'Kinder') + '<div style="display:flex;align-items:center;gap:14px;margin:6px 0 10px">' + av(k, 'lg') + '<div style="flex:1"><h1 class="h1" style="margin:0">' + K.name + '</h1><div class="muted">Klasse ' + K.klasse + ' · Gymnasium · Hessen (G9)</div></div>' +
    (S.dev !== 'phone' ? '<div class="chips" style="margin:0">' + kidsP().map(x => '<button class="fchip" data-sub="kidsw:' + x + '" data-pre="kt:' + t + '" aria-pressed="' + (x === k) + '">' + KIDS[x].name + '</button>').join('') + '</div>' : '') + '</div>' +
    (S.dev === 'phone' ? '<div class="chips" style="margin:0 0 10px">' + kidsP().map(x => '<button class="fchip" data-sub="kidsw:' + x + '" aria-pressed="' + (x === k) + '">' + KIDS[x].name + '</button>').join('') + '</div>' : '');
  h += segc('kt', [['uebersicht', 'Übersicht'], ['ziele', S.dev === 'phone' ? 'Ziele' : 'Lernen und Ziele'], ['auswertungen', 'Auswertungen'], ['einstellungen', 'Einstellungen']], 'uebersicht', 'Bereiche');
  if (t === 'uebersicht') {
    const nextCard = k === 'mia'
      ? '<div class="card"><p class="eyebrow">Als Nächstes</p><b style="font-size:18px">Übung 3 · Prozentsatz berechnen</b><p class="muted small" style="margin:4px 0 0">Mathe · Klassenarbeit am Mo, 14. Dez. · 2 von 5 Übungen geschafft</p>' + segs(g.done, g.total, true) + '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn tinted" data-go="ziel">Block ansehen</button><button class="btn tinted" data-go="neu" data-kid="mia">' + ic('plus') + 'Neuer Übungsblock</button></div></div>'
      : '<div class="card"><p class="eyebrow">Als Nächstes</p><b style="font-size:18px">Block geschafft – die Auswertung ist da</b><p class="muted small" style="margin:4px 0 12px">Englisch · Simple past · 5 von 5 Übungen</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-go="auswertung">Auswertung ansehen</button>' + (R().auswertung ? '' : '<button class="btn tinted" data-go="neu" data-kid="ben" data-pre="nz:mehr">Nächster Block</button><button class="btn tinted" data-sub="sheet:zielzu">Ziel abschließen</button>') + '</div></div>';
    const goals = '<div class="list">' + row('ziel', sic(g.fach), g.fach + ' · ' + g.titel, (g.datum ? 'Klassenarbeit am ' + g.datum + ' · ' : '') + g.done + ' von ' + g.total + ' Übungen') + '</div>' + procHtml(k);
    const last = '<div class="list">' + g.res.slice(-3).reverse().map((r, i) => '<button class="li" data-toast="Öffnet alle Antworten dieser Übung (nur lesen)." style="min-height:48px"><span class="tx"><span class="t" style="font-weight:500">Übung ' + (g.res.length - i) + ' · ' + g.uebungen[g.res.length - 1 - i] + '</span><span class="s">' + g.cnt[g.res.length - 1 - i][0] + ' von ' + g.cnt[g.res.length - 1 - i][1] + ' Antworten richtig</span></span><b class="nw" style="color:var(--green)">' + r + ' %</b>' + CHEV + '</button>').join('') + '</div>' +
      '<p class="info">' + ic('doc') + '<span><button class="btn plain" style="min-height:0;padding:0;font-size:14px" data-toast="Öffnet die Übung mit den meisten Fehlern, mit allen Antworten.">Fehler ansehen</button> · zeigt die Übung mit den meisten Fehlern</span></p>';
    const dev = '<div class="list">' + row('', icb('settings'), k === 'mia' ? 'iPad' : 'Handy', 'verbunden · Benachrichtigungen an · Erinnerung um 18 Uhr') + '</div>';
    const left = sec('Aktuelle Ziele') + goals + sec('Letzte Übungen') + last, right = sec('Nächster Schritt') + nextCard + sec('Gerät') + dev;
    h += wide() ? '<div class="cols"><div>' + left + '</div><div>' + right + '</div></div>' : nextCard + left + sec('Gerät') + dev;
  } else if (t === 'ziele') {
    h += sec('Aktiv') + '<div class="list">' + row('ziel', sic(g.fach), g.fach + ' · ' + g.titel, g.datum ? 'Klassenarbeit am ' + g.datum : 'Thema üben') + '</div>' +
      sec('Abgeschlossen') + '<div class="list">' + row('', sic('Deutsch'), 'Deutsch · Kommas und das/dass', 'Klassenarbeit zurückbekommen · 2 Blöcke · abgeschlossen im November') + '</div>' +
      '<div class="bar-bottom"><button class="btn primary" data-go="neu" data-kid="' + k + '">' + ic('plus') + 'Neuer Übungsblock für ' + K.name + '</button></div>';
  } else if (t === 'auswertungen') {
    h += (k === 'ben' ? '<div class="list">' + row('auswertung', icb('doc', 'green'), 'Englisch · Simple past · Block 1', 'Auswertung von gestern · 5 von 5 Übungen') + '</div>'
      : '<div class="card"><b>Noch keine Auswertung in diesem Block</b><p class="muted small" style="margin:4px 0 0">Die Auswertung kommt von selbst, wenn Mia alle 5 Übungen gemacht hat. Frühere Auswertungen findest du bei den abgeschlossenen Zielen.</p></div>');
  } else {
    h += '<div class="list set">' + row('', icb('profile'), 'Name und Klasse', '', '<span class="val">' + K.name + ', ' + K.klasse + '</span>') + row('', icb('cal'), 'Schuljahr', '2026/27 · neues Schuljahr anlegen') + row('', icb('learn'), 'Lehrplan', '', '<span class="val">Hessen G9</span>') + row('', icb('chat'), 'Hinweise für den Lerntrainer', 'wie die Lehrkräfte bewerten und runden') + '</div>' +
      sec('Gerät') + '<div class="list set">' + row('', icb('settings'), k === 'mia' ? 'iPad' : 'Handy', 'verbunden am 1. Dez. · Trennen') + '<div class="li"><span class="tx"><span class="t">Erinnerung um 18 Uhr</span><span class="s">nur, wenn heute noch nicht geübt</span></span><span class="tog" role="switch" aria-checked="true"></span></div>' + row('', icb('plus'), 'Weiteres Gerät verbinden', 'Link zum Verbinden schicken') + '</div>' +
      sec('Wer hat Zugriff') + '<div class="list set">' + row('', av(k, 'sm'), 'eltern@example.com', 'Inhaber/in') + row('', icb('plus'), 'Elternteil einladen', '') + '</div>' +
      sec('Ansicht') + '<div class="list set">' + row('', icb('profile'), 'So sieht ' + K.name + ' die App', 'mit allen Antworten, nur lesen') + row('', icb('learn'), 'Lernbereich wie ' + K.name, 'freigeschaltet bis 9. Januar') + '</div>' +
      '<div class="list set" style="margin-top:26px">' + row('', '', K.name + ' löschen …', 'mit allen Zielen, Ergebnissen und Fotos', '', 'danger') + '</div>';
  }
  return h;
}

function blockCards() {
  const r = R(), ps = PS(), ks = kidsP();
  const items = !ks.includes('mia') ? [] : [
    !r.freigabe && { kid: 'ben', f: 'Deutsch', t: 'Klassenarbeit · wörtliche Rede und Kommas', d: 'Fr, 18. Dez.', st: ['amber', 'Gewünscht · wartet auf dich'], go: 'freigabe', act: 'Ansehen', grp: 'wartet' },
    !r.auswertung && { kid: 'ben', f: 'Englisch', t: 'Simple past', st: ['green', 'Geschafft · Auswertung da'], prog: [5, 5], go: 'auswertung', act: 'Auswertung ansehen', note: 'Nächster Block oder Ziel abschließen?', grp: 'wartet' },
    ps === 'fehler' && r.fehler !== 'retry' && { kid: 'mia', f: 'Englisch', t: 'Unit 3 · Vokabeln und Grammatik', st: ['red', 'Hat nicht geklappt · zurückgebucht'], note: 'Der Lerntrainer konnte diesen Block auch im zweiten Versuch nicht erstellen. Du kannst ihn gleich noch einmal anfordern.', retry: true, grp: 'wartet' },
    r.freigabe === 'ok' && { kid: 'ben', f: 'Deutsch', t: 'Klassenarbeit · wörtliche Rede und Kommas', d: 'Fr, 18. Dez.', st: ['blue', 'Wird erstellt'], spin: true, note: 'freigegeben · meist innerhalb von ein bis zwei Stunden', grp: 'aktiv' },
    r.auswertung === 'weiter' && { kid: 'ben', f: 'Englisch', t: 'Simple past · Block 2', st: ['blue', 'Wird erstellt'], spin: true, note: 'baut auf der Auswertung von Block 1 auf', grp: 'aktiv' },
    ps !== 'lern' && (ps !== 'fehler' || r.fehler === 'retry') && { kid: 'mia', f: 'Englisch', t: 'Unit 3 · Vokabeln und Grammatik', st: ['blue', r.fehler === 'retry' ? 'Neu angefordert' : 'Angefordert'], spin: true, note: 'meist innerhalb von ein bis zwei Stunden fertig', cancel: true, grp: 'aktiv' },
    ...(S.sub.reqs || []).map(q => ({ kid: q.kid, f: q.f, t: q.t, d: q.d, st: ['blue', 'Angefordert'], spin: true, note: 'gerade eben · meist innerhalb von ein bis zwei Stunden fertig', cancel: true, grp: 'aktiv' })),
    { kid: 'mia', f: 'Mathe', t: 'Brüche und Prozentrechnung', d: 'Mo, 14. Dez.', st: ['blue', 'In Arbeit · Übung 3 ist dran'], prog: [2, 5], go: 'ziel', act: 'Ansehen', grp: 'aktiv' },
    r.freigabe === 'nein' && { kid: 'ben', f: 'Deutsch', t: 'Klassenarbeit · wörtliche Rede und Kommas', st: ['', 'Wunsch abgelehnt'], grp: 'fertig' },
    r.auswertung === 'zu' && { kid: 'ben', f: 'Englisch', t: 'Simple past', st: ['', 'Ziel abgeschlossen'], grp: 'fertig' },
    { kid: 'mia', f: 'Deutsch', t: 'Kommas und das/dass', d: 'November', st: ['', 'Abgeschlossen'], grp: 'fertig' }
  ].filter(Boolean);
  const kf = sub('bk', 'alle'), sf = sub('bs', items.some(b => b.grp === 'wartet') ? 'wartet' : 'aktiv');
  return { all: items, list: items.filter(b => (kf === 'alle' || b.kid === kf) && b.grp === sf), sf };
}

function pBloecke() {
  const ks = kidsP(), head = '<div style="display:flex;align-items:center;gap:12px;margin-top:8px"><h1 class="h1" style="margin:0;flex:1">Übungsblöcke</h1>' + (S.dev !== 'phone' && ks.includes('mia') ? '<button class="btn primary" data-go="neu">' + ic('plus') + 'Neuer Übungsblock</button>' : '') + '</div>';
  if (!ks.length) return head + '<div class="card placeholder" style="margin-top:14px"><b style="color:var(--ink)">Lege zuerst ein Kind an</b><p style="margin:6px 0 0">Dann kannst du Übungsblöcke anfordern – ab Klasse 3.</p></div>';
  if (!ks.includes('mia')) return head + '<div class="card placeholder" style="margin-top:14px"><b style="color:var(--ink)">Übungsblöcke gibt es ab Klasse 3</b><p style="margin:6px 0 0">In Klasse 1 und 2 reicht der Lernbereich mit Vorlesen. Lena übt dort in ihrer Welt, der Piraten-Insel.</p></div>';
  const { all, list, sf } = blockCards(), kf = sub('bk', 'alle');
  const card = b => '<div class="bcard' + (b.retry ? ' err' : '') + '"><div class="hd">' + av(b.kid, 'sm') + '<span class="tx"><b>' + KIDS[b.kid].name + ' · ' + b.f + '</b><span class="muted small" style="display:block">' + b.t + (b.d ? ' · ' + b.d : '') + '</span></span></div>' +
    '<div style="margin-top:10px;display:flex;align-items:center;gap:8px">' + (b.spin ? '<span class="spin" style="width:18px;height:18px;margin:0" aria-hidden="true"></span>' : '') + '<span class="pill ' + b.st[0] + '">' + b.st[1] + '</span></div>' +
    (b.prog ? segs(b.prog[0], b.prog[1]) : '') + (b.note ? '<p class="muted small" style="margin:8px 0 0">' + b.note + '</p>' : '') +
    (b.go || b.cancel || b.retry ? '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' + (b.go ? '<button class="btn ' + (b.grp === 'wartet' ? 'primary' : 'tinted') + '" data-go="' + b.go + '" data-kid="' + b.kid + '">' + b.act + '</button>' : '') +
      (b.retry ? '<button class="btn primary" data-sub="sheet:retry">' + ic('retry') + 'Noch einmal anfordern · 1 Übungsblock</button>' : '') +
      (b.cancel ? toastBtn('plain', 'Anfrage zurückziehen', 'Fragt einmal nach. Geht nur in den ersten 30 Minuten und solange der Lerntrainer noch nicht angefangen hat – der Block wird zurückgebucht.') : '') + '</div>' : '') + '</div>';
  const n = g => all.filter(b => b.grp === g && (kf === 'alle' || b.kid === kf)).length;
  return head + '<p class="muted" style="margin:6px 0 14px">Wünsche deiner Kinder, angeforderte und laufende Blöcke.</p>' +
    fchips('bk', [['alle', 'Alle Kinder']].concat(ks.map(k => [k, KIDS[k].name])), 'alle') +
    segc('bs', [['wartet', 'Wartet auf dich (' + n('wartet') + ')'], ['aktiv', 'Aktiv (' + n('aktiv') + ')'], ['fertig', 'Abgeschlossen']], sf, 'Status') +
    (list.length ? '<div class="bgrid">' + list.map(card).join('') + '</div>' : '<div class="card placeholder"><b style="color:var(--ink)">Hier ist gerade nichts.</b><p style="margin:6px 0 0">Wünsche deiner Kinder und neue Blöcke erscheinen hier.</p></div>') +
    (S.dev === 'phone' ? '<div class="bar-bottom"><button class="btn primary wide" data-go="neu">' + ic('plus') + 'Neuer Übungsblock</button></div>' : '') +
    '<p class="info">' + ic('credits') + '<span>' + blk(balance()) + ' verfügbar · <button class="btn plain" style="min-height:0;padding:0;font-size:14px" data-go="abo">Abo & Blöcke</button></span></p>';
}

/* material: optional for blocks, required for homework; camera refused and upload failure are shown where they happen */
function matPrep(who) {
  const m = sub('mat', 'quelle'), K = who === 'kind', camNo = S.sc[S.role] === 'kamera' && !S.sub.camNative;
  if (m === 'quelle') return '<div class="stack">' + opt('mat', camNo ? 'kamnein' : 'foto', 'Foto machen', 'Seite für Seite mit der Kamera – die App schneidet das Blatt zu', '', 'camera') +
    opt('mat', 'foto', K ? 'Foto auswählen oder PDF' : 'Fotos oder PDF hochladen', K ? 'aus deinen Fotos oder Dateien, höchstens ' + (S.scr.kid === 'material' ? 3 : 6) + ' Seiten' : 'aus der Mediathek oder als Datei, höchstens 20 Seiten', '', 'doc') + '</div>';
  if (m === 'kamnein') return '<div class="card warnc"><b>' + ic('camera') + ' Die App darf die Kamera nicht benutzen.</b><p class="muted small" style="margin:6px 0 10px">Du kannst die normale Kamera des Geräts nehmen – oder Fotos auswählen. Erlauben kannst du die Kamera in den Einstellungen des Browsers.</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-sub="camNative:true" data-pre="mat:foto">Normale Kamera</button><button class="btn tinted" data-sub="mat:foto">Fotos auswählen</button>' + toastBtn('plain', 'So erlaubst du die Kamera', 'iPhone: Einstellungen → Safari → Kamera → Erlauben. Android: Chrome → Website-Einstellungen → Kamera.') + '</div></div>';
  const ok = sub('matok', false);
  return '<div class="split"><div>' + DOC({ masked: true, manual: sub('manual', false) }) + '</div><div>' +
    '<p class="local">' + ic('lock') + (K ? 'Noch nur auf deinem Gerät – gesendet wird erst am Ende.' : 'Noch nur auf diesem Gerät – hochgeladen wird erst beim Anfordern.') + '</p>' +
    '<div class="pages"><button class="pg" aria-pressed="true" aria-label="Seite 1, geschwärzt"><span class="b">geschwärzt</span></button><button class="pg" aria-label="Seite 2, bereit"><span class="b">bereit</span></button></div>' +
    '<div class="chips" style="margin:0 0 10px">' + ['Kamera', 'Fotos', 'Datei'].map(x => '<button class="fchip" data-toast="Fügt eine Seite hinzu (' + x + '). Sie wird auf dem Gerät zugeschnitten und geschwärzt.">+ ' + x + '</button>').join('') + '<button class="fchip" data-sub="mat:quelle" data-pre="matok:false">Alle Seiten entfernen</button></div>' +
    (who === 'eltern' ? '<label class="fld"><span>Was ist das?</span><select class="inp"><option>Klassenarbeit (bewertet)</option><option>Themenliste</option><option>Arbeitsblatt</option><option>Buchseiten</option><option>Sonstiges</option></select></label>' : '') +
    '<div class="card" style="margin:10px 0"><b>Automatisch geschwärzt – bitte prüfen</b><p class="muted small" style="margin:4px 0 8px">' + (K ? 'Dein gedruckter Name und die Klasse sind schwarz. Schau nach weiteren Namen – auch Lehrkraft, Schule oder Unterschrift. Handschrift findet die App oft nicht.' : 'Gefunden: gedruckter Name und Klasse. Prüf jede Seite auf weitere Namen – auch Lehrkraft, Schule, Unterschrift. Handschrift erkennt die App oft nicht.') + '</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn tinted" data-sub="manual:true">' + ic('fix') + 'Selbst schwärzen</button>' + toastBtn('tinted', 'Zuschneiden', 'Zeigt die vier Ecken des Blatts zum Verschieben (mit Lupe).') + '</div></div>' +
    check('matok', K ? 'Ich habe nachgeschaut: kein Name mehr zu sehen.' : 'Ich habe alle Seiten geprüft: Es sind keine Namen mehr zu sehen.') +
    (!ok ? '<p class="muted small" style="margin:8px 2px 0">' + (K ? 'Erst nachschauen und den Haken setzen – dann geht es weiter.' : 'Ohne diesen Haken wird nichts hochgeladen.') + '</p>' : '') + '</div></div>';
}

/* review item 7: one adaptive form – known child, subject and goal are skipped, values persist, the summary shows what was entered */
const needOk = n => {
  const s = S.sub, matReady = s.mat === 'foto' && s.matok, matOpen = (s.nm || s.wm) && s.mat && s.mat !== 'quelle' && !s.matok;
  const txt = (...k) => k.map(x => (s[x] || '').trim()).join('').length;
  if (n === 'neu') return !!s.nk && KIDS[s.nk].klasse >= 3 && (s.nz === 'mehr' || !!s.nf) && !matOpen;
  if (n === 'ntopic') return s.nz === 'mehr' || txt('nt') >= 15 || matReady;
  if (n === 'wunsch') return !!s.wz && (s.wz === 'mehr' || !!s.wf) && (txt('wt', 'wn') >= 10 || matReady) && !matOpen;
  if (n === 'wtopic') return txt('wt', 'wn') >= 10 || matReady;
  return true;
};
const finp = (f, ph) => '<input class="inp" data-f="' + f + '" value="' + esc(S.sub[f] || '') + '" placeholder="' + esc(ph || '') + '">';
const farea = (f, ph) => '<textarea class="inp" data-f="' + f + '" placeholder="' + esc(ph || '') + '">' + esc(S.sub[f] || '') + '</textarea>';
const sumv = (f, empty) => '<b data-sum="' + f + '" data-empty="' + esc(empty) + '">' + esc((S.sub[f] || '').trim() || empty) + '</b>';
const NZ = { vor: 'Arbeit steht an', nach: 'Arbeit zurückbekommen', thema: 'Thema üben' };
function pNeu() {
  const ks = kidsP(), s = S.sub, kid = s.nk && ks.includes(s.nk) ? s.nk : (ks.length === 1 ? ks[0] : null), K = kid && KIDS[kid], z = sub('nz', 'vor'), mehr = z === 'mehr' && K && K.goal;
  let h = back('bloecke', 'Übungsblöcke') + '<h1 class="h1" style="margin-top:4px">Neuer Übungsblock</h1>';
  if (!ks.length) return h + '<div class="card placeholder">Lege zuerst ein Kind an.</div>';
  const q = (t, body) => '<div class="fq"><p class="fql">' + t + '</p>' + body + '</div>';
  h += q('Für wen?', kid && (s.nkFix || ks.length === 1) ? '<div class="fixed">' + av(kid, 'sm') + '<b>' + K.name + '</b><span class="muted small">Klasse ' + K.klasse + '</span>' + (ks.length > 1 ? '<button class="btn plain sm" data-sub="nkFix:false">ändern</button>' : '') + '</div>'
    : '<div class="chips">' + ks.map(k => '<button class="fchip" data-sub="nk:' + k + '" aria-pressed="' + (kid === k) + '">' + KIDS[k].name + ' · Klasse ' + KIDS[k].klasse + '</button>').join('') + '</div>');
  if (!K) return h + '<p class="muted">Wähl zuerst das Kind.</p>';
  if (K.klasse < 3) return h + '<div class="card"><b>Übungsblöcke ab Klasse 3</b><p class="muted small" style="margin:4px 0 0">In Klasse 1 und 2 reicht der Lernbereich mit Vorlesen.</p></div>';
  const g = K.goal, opts = [['vor', NZ.vor], ['nach', NZ.nach], ['thema', NZ.thema]].concat(g ? [['mehr', 'Mehr zu ' + g.fach + ' · ' + g.titel]] : []);
  h += q('Wofür?', '<div class="chips">' + opts.map(([v, l]) => '<button class="fchip" data-sub="nz:' + v + '" aria-pressed="' + (z === v) + '">' + l + '</button>').join('') + '</div>');
  if (mehr) h += '<div class="card fixedc"><b>' + g.fach + ' · ' + g.titel + ' · nächster Block</b><p class="muted small" style="margin:4px 0 0">' + (g.done === g.total ? 'Baut auf der Auswertung von Block 1 auf.' : 'Ersetzt die ' + (g.total - g.done) + ' offenen Übungen in ' + K.name + 's App.') + ' Fach, Thema und Unterlagen sind schon da.</p></div>' +
    fld('Wünsche für den nächsten Block (freiwillig)', farea('nt', 'z. B. mehr unregelmäßige Verben'));
  else {
    h += q('Fach', fchips('nf', [['Mathe', 'Mathe'], ['Deutsch', 'Deutsch'], ['Englisch', 'Englisch'], ['Französisch', 'Französisch'], ['andere', 'Anderes Fach']], ''));
    if (z !== 'thema') h += fld(z === 'nach' ? 'Wann war die Arbeit?' : 'Wann ist die Arbeit?', finp('nd', z === 'nach' ? 'z. B. 1.12.' : 'z. B. Fr, 18.12.'));
    h += fld(z === 'nach' ? 'Was kam dran, was ging schief?' : z === 'thema' ? 'Was soll geübt werden?' : 'Welche Themen kommen dran? Was fällt schwer?', farea('nt', 'Stichworte reichen'), 'Die Themen eintippen reicht schon – Fotos machen den Block genauer.') +
      '<p class="hint" data-need="ntopic"' + (needOk('ntopic') ? ' hidden' : '') + '>Noch keine Themen und keine Unterlagen – ein paar Stichworte machen den Block viel genauer.</p>';
  }
  h += s.nm ? '<div class="fq"><p class="fql">Unterlagen <span class="muted">(freiwillig)</span></p>' + matPrep('eltern') + '</div>'
    : '<button class="addrow" data-sub="nm:true">' + ic('plus') + '<span><b>Unterlagen hinzufügen</b><span class="muted small">freiwillig · Themenliste oder korrigierte Arbeit, wird vorher geschwärzt</span></span></button>';
  const mat = s.mat === 'foto' && s.matok ? '2 Seiten, geschwärzt und geprüft' : 'keine';
  const sum = kv([['Für', K.name + ', Klasse ' + K.klasse], ['Wofür', mehr ? 'Nächster Block zum Ziel' : NZ[z]], ['Fach', mehr ? g.fach : (s.nf === 'andere' ? 'Anderes Fach' : s.nf || '– noch wählen')]]
    .concat(mehr || z === 'thema' ? [] : [['Termin', sumv('nd', '–')]]).concat([['Themen', sumv('nt', mehr ? 'wie bisher' : 'noch keine')], ['Unterlagen', mat], ['Umfang', '5 Übungen, Auswertung inklusive']]));
  const bal = balance(), ok = needOk('neu');
  h += sec('Zusammenfassung') + sum;
  if (s.upErr) h += '<div class="card errc"><b>' + ic('warn') + ' Seite 2 konnte nicht hochgeladen werden.</b><p class="small" style="margin:6px 0 10px">Es wurde nichts angefordert und nichts abgebucht. Deine Eingaben und Fotos sind noch da.</p><button class="btn primary" data-sub="sheet:anfordern">' + ic('retry') + 'Noch einmal versuchen</button></div>';
  else if (bal < 1) h += '<div class="card warnc"><b>Dir fehlen Übungsblöcke</b><p class="muted small" style="margin:4px 0 10px">Guthaben: 0 – das reicht nicht. Du kannst alles speichern und nach dem Kauf oder mit dem Abo anfordern.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-call="buy4">4 Blöcke kaufen · 10 €</button><button class="btn tinted" data-go="abo">Abo ansehen</button></div></div>' +
    '<div class="bar-bottom"><button class="btn tinted" style="flex:1" data-call="saveNeu" data-enable="neu"' + (ok ? '' : ' disabled') + '>Speichern, ohne anzufordern</button></div>';
  else h += '<div class="bar-bottom"><button class="btn primary" style="flex:1" data-sub="sheet:anfordern" data-enable="neu"' + (ok ? '' : ' disabled') + '>Anfordern · 1 Übungsblock</button></div>' +
    '<p class="muted small" style="margin:6px 2px">Guthaben: ' + blk(bal) + ' · danach ' + (bal - 1) + '. Meist fertig in ein bis zwei Stunden.</p>';
  h += '<p class="small" style="margin:14px 2px 0"><button class="btn plain" style="min-height:0;padding:0;font-size:14px" data-toast="Öffnet das ausführliche Formular: andere Zielarten (z. B. mündliche Mitarbeit), Zielnote – ohne gleich anzufordern.">Ausführlich anlegen</button> <span class="muted">– andere Zielarten, Zielnote</span></p>';
  return S.dev === 'phone' ? h : '<div class="narrowform">' + h + '</div>';
}

function pFreigabe() {
  const r = R(), head = back('heute', 'Heute') + '<h1 class="h1" style="margin-top:6px">Bens Wunsch</h1>';
  if (r.freigabe === 'ok') return head + '<div class="card"><span class="pill blue">Freigegeben</span><p style="margin:10px 0 0">Der Block für Deutsch wird erstellt – meist innerhalb von ein bis zwei Stunden. Ben sieht in seiner App „Deine Eltern haben zugestimmt“.</p><div style="margin-top:12px"><button class="btn tinted" data-tab="bloecke" data-pre="bs:aktiv">Zu den Übungsblöcken</button></div></div>';
  if (r.freigabe === 'nein') return head + '<div class="card"><span class="pill">Abgelehnt</span><p style="margin:10px 0 0">Ben sieht in seiner App, dass der Wunsch abgelehnt ist. Seine Fotos wurden gelöscht, es wurde nichts abgebucht.</p></div>';
  const bal = balance();
  const left = '<div class="card"><div style="display:flex;gap:12px;align-items:center">' + av('ben') + '<div><b>Ben wünscht sich einen Übungsblock</b><div class="muted small">vor 2 Std. · Klasse 5</div></div></div><hr class="hr">' +
    '<p class="eyebrow">Bens Nachricht</p><p style="margin:0 0 10px;font-size:17px">„Wörtliche Rede und Kommas bei Aufzählungen. Das mit das/dass check ich nicht.“</p>' +
    '<p class="eyebrow">Fotos von Ben (2 Seiten, von Ben geschwärzt und bestätigt)</p><div class="grid2">' + DOC({ masked: true, thumb: true }) + DOC({ masked: true, thumb: true, title: 'Arbeitsblatt Kommas' }) + '</div></div>';
  const cost = bal >= 1 ? '<div class="card"><div class="kv"><span class="big">1</span><span>Übungsblock · Auswertung inklusive</span></div><p class="muted small" style="margin:6px 0 0">Dein Guthaben: ' + blk(bal) + ' · danach ' + (bal - 1) + '. Bezahlt wird von deinem Konto.</p></div>'
    : '<div class="card warnc"><b>Dir fehlen Übungsblöcke</b><p class="muted small" style="margin:4px 0 10px">Guthaben: 0. ' + (PS() === 'lern' ? 'Im Abo „Lernbereich“ sind keine Blöcke enthalten – du kannst einmalig Blöcke kaufen oder das Abo ändern.' : 'Die nächsten 2 Blöcke kommen mit dem Abo am 20. Dez.') + ' Bens Wunsch bleibt so lange stehen.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-call="buy4">4 Blöcke kaufen · 10 €</button><button class="btn tinted" data-go="abo">Abo ansehen</button></div></div>';
  const right = sec('Was entsteht') + '<div class="list"><div class="kvrow"><span>Fach</span><b>Deutsch</b></div><div class="kvrow"><span>Anlass</span><b>Klassenarbeit</b></div></div>' +
    '<div style="margin-top:12px">' + fld('Titel (kannst du ändern)', finp('ft', 'Kommas und wörtliche Rede')) + fld('Datum der Arbeit', finp('fd', 'Fr, 18.12.2026')) + '</div>' +
    sec('Kosten') + cost +
    '<p class="info">' + ic('learn') + '<span>Bis du entscheidest, kann Ben im Lernbereich üben – zum Beispiel „das oder dass“ in Deutsch Klasse 5.</span></p>' +
    '<div class="bar-bottom"><button class="btn tinted" data-sub="sheet:ablehnen">Ablehnen</button><button class="btn primary" style="flex:1" ' + (bal >= 1 ? 'data-sub="sheet:freigeben"' : 'disabled') + '>Freigeben · 1 Übungsblock</button></div>' +
    (bal < 1 ? '<p class="muted small" style="margin:6px 2px">Freigeben geht, sobald ein Block da ist.</p>' : '');
  return head + (S.dev === 'phone' ? left + right : '<div class="split" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)"><div>' + left + '</div><div style="margin-top:-26px">' + right + '</div></div>');
}

/* review item 6: measured results first and labelled as such; the AI's reading below, separately */
function pAuswertung() {
  const g = KIDS.ben.goal, r = R();
  const meas = '<div class="card"><p class="eyebrow">Gemessen <span class="tag ms">aus Bens Antworten</span></p>' +
    '<div class="grid2" style="margin:8px 0 6px"><div><span class="big">5 von 5</span><div class="muted small">Übungen geschafft</div></div><div><span class="big">72</span><span class="muted"> Min.</span><div class="muted small">Lernzeit im Block</div></div></div></div>' +
    sec('Je Übung', '<span class="tag ms" style="margin-left:auto">gemessen</span>') + '<div class="list">' + g.uebungen.map((u, i) => '<div class="kvrow"><span>Übung ' + (i + 1) + ' · ' + u + '<small class="muted" style="display:block">' + g.cnt[i][0] + ' von ' + g.cnt[i][1] + ' Antworten richtig</small></span><b class="nw">' + g.res[i] + ' %</b></div>').join('') + '</div>' +
    '<p class="info">' + ic('doc') + '<span>Prozent = richtige Antworten in genau dieser Übung. Die Übungen sind unterschiedlich schwer und lassen sich nicht direkt vergleichen. <button class="btn plain" style="min-height:0;padding:0;font-size:14px" data-toast="Öffnet alle Antworten so, wie Ben sie gesehen hat (nur lesen).">Alle Antworten ansehen</button></span></p>';
  const ai = sec('Einschätzung des Lerntrainers', '<span class="tag ai" style="margin-left:auto">KI</span>') + '<div class="card aic">' +
    '<p style="margin:0 0 4px"><b>Gut lief:</b> regelmäßige Verben und Fragen mit „did“.</p><p style="margin:0 0 4px"><b>Noch unsicher:</b> unregelmäßige Verben wie went, saw, took.</p><p style="margin:0"><b>Empfehlung:</b> ein weiterer Block mit Schwerpunkt unregelmäßige Verben.</p>' +
    '<p class="eyebrow" style="margin-top:14px">Punkte je Bereich (von der KI vergeben)</p><div class="list" style="box-shadow:none">' + [['Regelmäßige Verben', 9], ['Unregelmäßige Verben', 6], ['Fragen mit did', 8], ['Verneinung', 8]].map(([l, v]) => '<div class="kvrow"><span>' + l + '</span><b class="nw">' + v + ' / 10</b></div>').join('') + '</div>' +
    '<p class="muted small" style="margin:10px 0 0">Die KI liest Bens Antworten und Texte. Das ist eine Einschätzung, keine geprüfte Diagnose, und kann Fehler enthalten.</p></div>';
  const next = sec('Wie geht es weiter?') + (r.auswertung ? '<div class="card"><span class="pill ' + (r.auswertung === 'weiter' ? 'blue' : '') + '">' + (r.auswertung === 'weiter' ? 'Nächster Block wird erstellt' : 'Ziel abgeschlossen') + '</span><p class="muted small" style="margin:8px 0 0">' + (r.auswertung === 'weiter' ? 'Er baut auf dieser Auswertung auf – meist fertig in ein bis zwei Stunden.' : 'Die Ergebnisse bleiben, die Fotos der Unterlagen wurden gelöscht.') + '</p></div>'
    : '<div class="card"><p style="margin:0 0 12px">Ein neuer Block baut auf dieser Auswertung auf. Oder du schließt das Ziel ab – die Ergebnisse bleiben.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-go="neu" data-kid="ben" data-pre="nz:mehr">Nächster Block · 1 Übungsblock</button><button class="btn tinted" data-sub="sheet:zielzu">Ziel abschließen</button></div></div>') +
    '<p class="foot">Die Übungen und Auswertungen werden mit KI (Claude von Anthropic) erstellt und automatisch geprüft. Sie können trotzdem Fehler enthalten.</p>';
  const head = back('kind', 'Ben') + '<h1 class="h1" style="margin-top:6px">Auswertung</h1><p class="muted" style="margin:-10px 0 16px">Ben · Englisch · Simple past · Block 1</p>';
  return head + (wide() ? '<div class="cols"><div>' + meas + '</div><div>' + ai + next + '</div></div>' : meas + ai + next);
}

function pFortschritt() {
  const ks = kidsP();
  if (!ks.length) return '<h1 class="h1" style="margin-top:8px">Fortschritt</h1><div class="card placeholder">Hier siehst du, wann und wie lange deine Kinder üben – sobald ein Kind angelegt ist.</div>';
  if (!ks.includes('mia')) return '<h1 class="h1" style="margin-top:8px">Fortschritt</h1>' + sec('Lena · Lernbereich') +
    '<div class="metrics"><div class="metric"><small>Lerntage</small><b>3</b><span>diese Woche</span></div><div class="metric"><small>Lernzeit</small><b>36 Min.</b><span>im Lernbereich</span></div></div>' +
    sec('Letzte Tests im Lernbereich') + '<div class="list">' + [['Mathe · Die Uhr: halb und Viertel', '5 von 6 Fragen richtig', 'heute'], ['Deutsch · Anlaute', '6 von 6 Fragen richtig', 'Mo']].map(([t, s, d]) => '<div class="kvrow"><span>' + t + '<small class="muted" style="display:block">' + d + '</small></span><b class="nw">' + s + '</b></div>').join('') + '</div>' +
    '<p class="info">' + ic('doc') + '<span>Die Ergebnisse gelten nur für diesen einen Test.</span></p>';
  const f = sub('fk', 'familie'), who = f === 'familie' ? ks : [f];
  const W4 = { mia: [30, 62, 48, 42], ben: [45, 30, 50, 35] }, LBL = ['KW 47', 'KW 48', 'KW 49', 'KW 50'];
  const ST = { mia: { tage: 9, ueb: 7, bl: 0 }, ben: { tage: 8, ueb: 5, bl: 1 } };
  const sum = i => who.reduce((a, k) => a + W4[k][i], 0), max = 120;
  const m = (t, v, s) => '<div class="metric"><small>' + t + '</small><b>' + v + '</b><span>' + s + '</span></div>';
  const tiles = k => { const mins = W4[k].reduce((a, b) => a + b, 0); return '<div class="metrics">' + m('Lerntage', ST[k].tage, 'Tage mit mindestens einer Übung') + m('Lernzeit', Math.floor(mins / 60) + ' Std. ' + mins % 60 + ' Min.', 'in den Übungen') + m('Übungen geschafft', ST[k].ueb, 'aus allen Blöcken') + m('Blöcke abgeschlossen', ST[k].bl, 'mit Auswertung') + '</div>'; };
  const chart = '<div class="card"><div style="display:grid;grid-template-columns:34px 1fr;gap:6px"><div style="display:flex;flex-direction:column;justify-content:space-between;height:120px;font-size:11px;color:var(--ink-soft);text-align:right;margin-top:18px"><span>120</span><span>60</span><span>0</span></div>' +
    '<div class="chart" style="grid-template-columns:repeat(4,1fr);height:auto;margin:0" role="img" aria-label="Lernzeit in Minuten je Kalenderwoche: ' + LBL.map((l, i) => l + ' ' + sum(i) + ' Minuten').join(', ') + '">' + LBL.map((l, i) => '<div style="height:auto"><b>' + sum(i) + '</b><span style="display:flex;align-items:flex-end;height:120px;width:100%;justify-content:center;border-bottom:1px solid var(--line)"><i style="height:' + Math.round(sum(i) / max * 120) + 'px"></i></span>' + l + '</div>').join('') + '</div></div>' +
    '<p class="muted small" style="margin:8px 0 0">Minuten in den Übungen je Kalenderwoche' + (who.length === 2 ? ', beide Kinder zusammen' : '') + '. Zeigt Aktivität, nicht Können.</p></div>';
  const fam = '<div class="list">' + who.map(k => '<button class="li" data-sub="fk:' + k + '">' + av(k, 'sm') + '<span class="tx"><span class="t">' + KIDS[k].name + '</span><span class="s">' + ST[k].tage + ' Lerntage · ' + ST[k].ueb + ' Übungen geschafft · ' + ST[k].bl + ' Block abgeschlossen</span></span>' + CHEV + '</button>').join('') + '</div>';
  const last = who.map(k => { const g = KIDS[k].goal; return g.res.map((p, i) => [k, g, i]).slice(-2).reverse(); }).flat();
  return '<h1 class="h1" style="margin-top:8px">Fortschritt</h1>' + segc('fk', [['familie', 'Beide']].concat(ks.map(k => [k, KIDS[k].name])), 'familie', 'Kind') +
    sec('Letzte 4 Wochen') + (who.length === 2 ? fam : tiles(f)) +
    sec('Lernzeit je Woche') + chart +
    sec('Letzte Übungen', '<span class="tag ms" style="margin-left:auto">gemessen</span>') + '<div class="list">' + last.map(([k, g, i]) => '<div class="kvrow"><span>' + KIDS[k].name + ' · ' + g.fach + ' · Übung ' + (i + 1) + ' · ' + g.uebungen[i] + '<small class="muted" style="display:block">' + g.cnt[i][0] + ' von ' + g.cnt[i][1] + ' Antworten richtig</small></span><b class="nw">' + g.res[i] + ' %</b></div>').join('') + '</div>' +
    '<p class="info">' + ic('doc') + '<span>Prozent = richtige Antworten in genau dieser Übung. Übungen mit anderen Themen und Aufgaben lassen sich nicht vergleichen. Keine Rangliste zwischen Geschwistern.</span></p>' +
    sec('Auswertungen', '<span class="tag ai" style="margin-left:auto">KI</span>') + '<div class="list">' + (who.includes('ben') ? row('auswertung', icb('doc', 'green'), 'Ben · Englisch · Simple past', 'Block 1 · gestern') : '') + (who.includes('mia') ? row('', icb('doc'), 'Mia · Mathe · Brüche', 'kommt nach Übung 5') : '') + '</div>';
}

function pAbo() {
  const ps = PS(), bal = balance(), ks = kidsP(), lern = ps === 'lern' || ps === 'klein';
  const cur = ps === 'leer' ? ['Startmonat', 'Lernbereich, Frag den Lerntrainer und 2 Übungsblöcke – noch 24 Tage, ohne Zahlungsdaten', '0 €', 'endet von selbst – danach kannst du ein Abo wählen']
    : lern ? ['Lernbereich', 'Lernseiten mit Tests' + (ps === 'klein' ? ' und Vorlesen · für Lena' : ' · für Mia und Ben'), ps === 'klein' ? '1,99 €' : '2,99 €', (ps === 'klein' ? '1 Kind' : '1,99 € + 1 € für das zweite Kind') + ' · nächste Zahlung am 20. Dez. · monatlich kündbar']
    : ['Mit Übungsblöcken', 'Lernbereich, Frag den Lerntrainer und 2 Übungsblöcke im Monat · für Mia und Ben', '11,99 €', '9,99 € + 2 € für das zweite Kind · nächste Zahlung am 20. Dez. · monatlich kündbar'];
  const plans = [['lern', 'Lernbereich', ks.length > 1 ? '2,99 €' : '1,99 €', 'Lernseiten mit Tests'], ['ki', 'Mit KI', ks.length > 1 ? '7,99 €' : '5,99 €', 'dazu Frag den Lerntrainer und Hausaufgaben-Hilfe'], ['bloecke', 'Mit Übungsblöcken', ks.length > 1 ? '11,99 €' : '9,99 €', 'dazu 2 Übungsblöcke im Monat']];
  const mine = lern ? 'lern' : ps === 'leer' ? '' : 'bloecke';
  return back('heute', 'Heute') + '<h1 class="h1" style="margin-top:6px">Abo & Übungsblöcke</h1>' + (wide() ? '<div class="cols"><div>' : '') +
    '<div class="card"><p class="eyebrow">' + (ps === 'leer' ? 'Gerade' : 'Dein Abo') + '</p><b style="font-size:20px">' + cur[0] + '</b><p class="muted small" style="margin:4px 0 10px">' + cur[1] + '</p>' +
    '<div class="kv"><span class="big">' + cur[2] + '</span><span class="muted">im Monat</span></div><p class="muted small" style="margin:6px 0 0">' + cur[3] + '</p>' +
    '<p style="margin:10px 0 0"><a class="small" href="https://de.trustpilot.com/evaluate/lerntrainer.app" style="color:var(--blue);font-weight:600;text-decoration:none">Bewerte uns auf Trustpilot ↗</a></p></div>' +
    (ps === 'klein' ? '' : sec('Übungsblöcke') + '<div class="card"><div class="kv"><span class="big ' + (bal ? 'green' : '') + '">' + bal + '</span><span>verfügbar</span></div><p class="muted small" style="margin:6px 0 0">' + (lern ? 'Im Abo „Lernbereich“ sind keine Blöcke enthalten. Einmalig kaufen geht trotzdem.' : ps === 'wenig' ? 'Alle verbraucht. 2 neue kommen am 20. Dez. mit dem Abo.' : '2 kommen jeden Monat mit dem Abo dazu und sammeln sich an.') + ' Ein Block = 5 Übungen mit Auswertung.</p></div>' +
      sec('Mehr Blöcke, einmalig') + '<div class="list">' + [['4 Blöcke', '10 €'], ['10 Blöcke', '25 €'], ['20 Blöcke', '50 €']].map(([x, y]) => '<button class="li" data-toast="Zeigt vor dem Kauf: Preis, Widerrufshinweis und Zustimmung – dann weiter zu Stripe.">' + icb('credits') + '<span class="tx"><span class="t">' + x + '</span><span class="s">2,50 € je Block</span></span><b>' + y + '</b>' + CHEV + '</button>').join('') + '</div>') +
    (wide() ? '</div><div>' : '') +
    sec(ps === 'leer' ? 'Abo wählen' : 'Abo ändern') + '<div class="list">' + plans.map(([k, x, y, z]) => { const off = ps === 'klein' && k !== 'lern';
      return '<button class="li' + (off ? ' off' : '') + '"' + (off ? ' disabled' : ' data-toast="Zeigt die Änderung mit Datum und Preis zur Bestätigung (ab der nächsten Zahlung)."') + '><span class="tx"><span class="t">' + x + (k === mine ? ' · dein Abo' : '') + '</span><span class="s">' + (off ? (k === 'ki' ? 'Die KI gibt es ab Klasse 3' : 'Übungsblöcke gibt es ab Klasse 3') : z) + '</span></span><b class="nw">' + y + '</b>' + (off ? '' : CHEV) + '</button>'; }).join('') + '</div>' +
    (ps === 'klein' ? '<p class="info">' + ic('learn') + '<span>In Klasse 1 und 2 gibt es noch keine Übungsblöcke und keine KI – dort reicht der Lernbereich mit Vorlesen. Ab Klasse 3 kannst du jederzeit wechseln.</span></p>' : '') +
    sec('Verwalten') + '<div class="list set">' + row('', icb('credits'), 'Zahlungsmittel und Rechnungen', 'bei Stripe') + row('', icb('doc'), 'Verlauf', 'Käufe, Abos, verbrauchte Blöcke') + '</div>' +
    (ps === 'leer' ? '' : '<div class="list set" style="margin-top:14px">' + row('', '', 'Abo kündigen …', 'monatlich kündbar – du siehst vorher, bis wann alles läuft', '', 'danger') + row('', '', 'Vertrag widerrufen …', 'innerhalb von 14 Tagen nach dem Kauf') + '</div>') +
    (wide() ? '</div></div>' : '');
}

function sketch(i) {
  const P = [[], [['#1f6b3a', '#0d2316'], ['#237a42', '#123020']], [['#1f6b3a', '#c2185b'], ['#237a42', '#d81b60']], [['#1f6b3a', '#efe6d2'], ['#237a42', '#e6dcc4'], ['#ffffff', '#1f6b3a']]][i];
  let s = '{{FUSSBALL_BILD}}'; P.forEach(([a, b]) => { s = s.split(a).join(b); }); return s;
}
function pDesign() {
  const r = R(), how = sub('dz', balance() >= 4 ? 'bloecke' : 'geld'), ok = sub('dok', false), head = back('heute', 'Heute') + '<h1 class="h1" style="margin-top:6px">Mein Design für Ben</h1>';
  if (r.design) return head + '<div class="card"><span class="pill ' + (r.design === 'ok' ? 'blue' : '') + '">' + (r.design === 'ok' ? 'Freigeschaltet' : 'Abgelehnt') + '</span><p style="margin:10px 0 0">' + (r.design === 'ok' ? 'Ben sieht oben in seiner App „Dein Design ist freigeschaltet“ und beschreibt sein Hobby. Die vier Skizzen sind in ein bis zwei Minuten da.' : 'Ben sieht in seiner App, dass es das Design gerade nicht gibt. Es wurde nichts bezahlt.') + '</p></div>';
  const tl = '<ol class="tl">' + [['done', 'Ben wünscht sich ein Design', 'gestern, in seiner App'], ['now', 'Du entscheidest', 'freischalten oder ablehnen'], ['wait', 'Ben beschreibt sein Hobby', 'oder nimmt ein Foto – das Foto bleibt auf seinem Gerät'], ['wait', 'Vier Skizzen in ein bis zwei Minuten', 'Ben probiert sie in der ganzen App aus'], ['wait', 'Ben wählt eine', 'die wird groß fertig gemalt – meist 10 bis 20 Minuten']]
    .map(([c, t, s], i) => '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">' + t + '</span><br><span class="s">' + s + '</span></span><span></span></li>').join('') + '</ol>';
  const left = '<div class="card"><div style="display:flex;gap:12px;align-items:center">' + av('ben') + '<div><b>Ben wünscht sich ein eigenes Design</b><div class="muted small">Farben, Schrift, Symbole und ein großes Bild – in der ganzen App</div></div></div></div>' +
    sec('Beispiele') + '<div class="grid2"><div class="skc"><span style="padding:0">{{FUSSBALL_BILD}}</span><span>Beispiel: Fußball</span></div><div class="skc"><span style="padding:0">{{PFERDE_BILD}}</span><span>Beispiel: Pferde</span></div></div>' + sec('So läuft es') + '<div class="card">' + tl + '</div>';
  const enough = balance() >= 4;
  const right = sec('Freischalten') + (enough ? opt('dz', 'bloecke', 'Mit 4 Übungsblöcken', 'Du hast ' + balance() + ' – danach ' + (balance() - 4), how) : '<button class="opt" disabled aria-disabled="true" style="opacity:.55"><span class="radio"></span><span class="tx"><b>Mit 4 Übungsblöcken</b><small>Du hast ' + balance() + ' – das reicht noch nicht</small></span></button>') + opt('dz', 'geld', 'Einmal 10 € bezahlen', 'über Stripe', how) +
    '<div style="margin-top:12px">' + check('dok', 'Ich bin einverstanden, dass „Mein Design“ sofort freigeschaltet wird. Damit endet mein Widerrufsrecht (AGB Nr. 5b).') + '</div>' +
    '<div class="bar-bottom"><button class="btn tinted" data-sub="sheet:designnein">Ablehnen</button><button class="btn primary" style="flex:1" ' + (ok ? 'data-res="design:ok"' + (how === 'bloecke' ? ' data-spend="4" data-done="Freigeschaltet mit 4 Übungsblöcken. Ben sieht es oben in seiner App."' : ' data-done="Weiter zu Stripe (10 €) – hier simuliert als bezahlt. Ben sieht es oben in seiner App."') : 'disabled') + '>' + (how === 'bloecke' ? 'Freischalten · 4 Übungsblöcke' : 'Weiter zu Stripe · 10 €') + '</button></div>' +
    '<p class="muted small" style="margin:6px 2px"><span class="tag">„Ablehnen“ ist neu – braucht Freigabe</span> Heute bleibt der Wunsch stehen, bis freigeschaltet wird.</p>' +
    '<p class="info">' + ic('lock') + '<span>Ben sieht keinen Preis. Das Design gibt es für jedes Kind nur einmal.</span></p>';
  return head + (S.dev === 'phone' ? left + right : '<div class="split"><div>' + left + '</div><div style="margin-top:-26px">' + right + '</div></div>');
}

function pKonto() {
  const g = (t, rows) => sec(t) + '<div class="list set">' + rows.join('') + '</div>';
  const cols = [
    g('Mein Konto', [row('', icb('account'), 'eltern@example.com', 'Passwort und Anmeldung')]),
    g('Familie', kidsP().map(k => row('kind', av(k, 'sm'), KIDS[k].name, 'Klasse ' + KIDS[k].klasse).replace('data-go="kind"', 'data-go="kind" data-kid="' + k + '"')).concat([row('', icb('plus'), 'Kind hinzufügen', ''), row('', icb('plus'), 'Elternteil einladen', 'bekommt ein eigenes Konto mit Zugriff')])),
    g('Abo & Übungsblöcke', [row('abo', icb('credits'), PS() === 'lern' || PS() === 'klein' ? 'Lernbereich' : PS() === 'leer' ? 'Startmonat' : 'Mit Übungsblöcken', blk(balance()) + ' verfügbar'), row('', icb('kids'), 'Weiterempfehlen', 'Link teilen – Bedingungen ansehen')]),
    g('Benachrichtigungen und Berichte', [row('', icb('bell'), 'E-Mail-Bericht', '', '<span class="val">täglich</span>'), row('', icb('bell'), 'Benachrichtigungen auf diesem Gerät', '', '<span class="tog off" role="switch" aria-checked="false"></span>')]),
    g('Geräte', kidsP().length ? kidsP().map(k => row('', icb('settings'), KIDS[k].name + (k === 'mia' ? 's iPad' : k === 'ben' ? 's Handy' : 's Tablet'), 'verbunden')) : [row('', icb('settings'), 'Noch kein Gerät', 'erst ein Kind anlegen')]),
    sec('Darstellung', '<span class="tag" style="margin-left:auto">neu – braucht Freigabe</span>') + segc('ds', [['auto', 'Automatisch'], ['hell', 'Hell'], ['dunkel', 'Dunkel']], 'auto', 'Darstellung'),
    g('Datenschutz', [row('', icb('lock'), 'Meine Daten exportieren', 'ZIP mit allen Daten und Fotos'), row('', icb('doc'), 'Datenschutz und Verarbeitungsverzeichnis', '')]),
    g('Hilfe & Feedback', [row('', icb('feedback'), 'Feedback schreiben', 'mit Sternen und Text'), row('', icb('chat'), 'Kontakt', 'Formular · support@myusefulapps.net')]),
    g('Rechtliches', [row('', '', 'AGB und Widerrufsbelehrung', ''), row('', '', 'Vertrag widerrufen', ''), row('', '', 'Verträge hier kündigen', 'auch ohne Anmeldung möglich'), row('', '', 'Impressum', '')])
  ];
  const danger = '<div class="list set" style="margin-top:26px">' + row('', icb('out'), 'Abmelden', '') + '</div><div class="list set" style="margin-top:14px">' + row('', '', 'Konto löschen …', 'mit allen Kindern, Zielen und Fotos – laufende Käufe werden vorher widerrufen', '', 'danger') + '</div>';
  return '<h1 class="h1" style="margin-top:8px">Konto</h1>' + (S.dev === 'desktop' ? '<div class="cols"><div>' + cols.slice(0, 5).join('') + '</div><div>' + cols.slice(5).join('') + danger + '</div></div>' : cols.join('') + danger);
}

/* ======================= CHILD ======================= */
/* review item 5: continue → subjects → blocks → compact help (the centre button is the main way to help) */
function kLernen() {
  const sc = KS(), run = runs();
  const resume = run ? '<button class="card ready" data-go="uebung" style="width:100%;text-align:left;color:inherit"><span class="ic" style="background:var(--blue);color:var(--on-blue)">' + ic('today') + '</span><span class="tx"><span class="t">' + w('unit') + ' 3 · Prozentsatz berechnen</span><span class="s">Mathe · weiter, wo du aufgehört hast</span></span>' + CHEV + '</button>'
    : '<button class="card ready" data-toast="Öffnet die Lernseite (Lernbereich bleibt unverändert)." style="width:100%;text-align:left;color:inherit"><span class="ic" style="background:var(--blue);color:var(--on-blue)">' + ic('learn') + '</span><span class="tx"><span class="t">Prozentrechnung · Lernseite 2</span><span class="s">Mathe · weiter, wo du aufgehört hast</span></span>' + CHEV + '</button>';
  const F = ['Mathe', 'Deutsch', 'Englisch', 'Französisch', 'Biologie', 'Physik', 'Geschichte', 'Erdkunde', 'Politik', 'Musik', 'Kunst'];
  const subj = '<div class="subj">' + F.map(f => '<button class="sbj" style="--sc:' + SUBJ[f][0] + '" data-toast="Öffnet die Lernseiten ' + f + ' Klasse 7 (Lernbereich bleibt unverändert).">' + '<span class="ic">' + SUBJ[f][1] + '</span><b>' + f + '</b></button>').join('') + '</div>';
  const rows = [];
  if (run) rows.push(row('ziel', sic('Mathe'), 'Mathe · Brüche und Prozentrechnung', '2 von 5 geschafft · Klassenarbeit Mo, 14. Dez.'), row('', sic('Englisch'), 'Englisch · Unit 3', 'Papa hat zugestimmt · deine Übungen werden vorbereitet', '<span class="spin" aria-label="läuft"></span>'));
  if (sc === 'fertig') rows.push(row('ziel', sic('Mathe'), 'Mathe · Brüche und Prozentrechnung', 'alle 5 geschafft · Auswertung ist da'));
  if (sc === 'wartet') rows.push(row('wunsch', sic('Deutsch'), 'Deutsch · Kommas und das/dass', 'Dein Wunsch wartet auf Papa').replace('data-go="wunsch"', 'data-go="wunsch" data-pre="wsent:true"'));
  const blocks = rows.length ? '<div class="list">' + rows.join('') + '</div>' : '<div class="card muted small">Gerade hast du keinen Übungsblock. Wünsch dir einen – zum Beispiel vor der nächsten Arbeit.</div>';
  const tile = (attr, icon, cls, t, x, b) => '<button class="htile" ' + attr + '><span class="ic ' + cls + '">' + ic(icon) + '</span><b>' + t + '</b><small>' + x + '</small>' + b + '</button>';
  const now = '<span class="badge-now go">sofort</span>', wait = '<span class="badge-now wait">Papa gibt frei</span>';
  const help = '<div id="hilfe" style="scroll-margin-top:10px">' + sec('Wobei brauchst du Hilfe?') + '</div><div class="htiles">' +
    (aiOK() ? tile('data-go="material"', 'camera', 'amber', 'Hausaufgaben verstehen', 'Foto der Aufgabe', now) : '') +
    tile('data-scroll="lernbereich"', 'learn', '', 'Thema verstehen', 'Lernseiten mit Test', now) +
    tile('data-go="wunsch" data-pre="wz:arbeit"', 'cal', '', 'Für eine Arbeit lernen', '5 Übungen zu deinen Themen', wait) +
    tile('data-go="wunsch" data-pre="wz:fehler"', 'fix', 'green', 'Aus Fehlern lernen', 'nach einer Arbeit', wait) + '</div>';
  const body = sec('Weiterlernen') + resume + help +
    '<div id="lernbereich" style="scroll-margin-top:10px">' + sec('Fächer und Lernseiten', '<span class="muted small" style="margin-left:auto">Klasse 7 · Hessen</span>') + '</div><p class="muted small" style="margin:-4px 2px 10px"><span style="color:var(--green);font-weight:700">●</span> freigeschaltet bis 9. Januar · 3 Tests gemacht</p>' + subj +
    sec('Deine Übungsblöcke', '<button class="more" data-go="wunsch">Block wünschen</button>') + blocks +
    (aiOK() ? '<p class="info">' + ic('spark') + '<span>Fragen kannst du immer über den Lerntrainer in der Mitte – er sieht, was auf deiner Seite steht.</span></p>' : '');
  return '<h1 class="h1" style="margin-top:8px">Lernen</h1>' + (wide() ? '<div style="max-width:900px">' + body + '</div>' : body);
}

function kMaterial() {
  const fs = [['Mathe', 'Mathe'], ['Deutsch', 'Deutsch'], ['Englisch', 'Englisch'], ['Französisch', 'Französisch'], ['Biologie', 'Biologie'], ['Physik', 'Physik'], ['Geschichte', 'Geschichte'], ['andere', 'Anderes Fach']];
  const m = sub('mat', 'quelle'), ready = m === 'foto' && sub('matok', false);
  const h = back('lernen', 'Lernen') + '<h1 class="h1" style="margin-top:4px">Zeig deine Hausaufgabe</h1>' +
    '<p style="font-weight:600;margin:0 0 6px">Fach</p>' + fchips('hf', fs, 'Mathe') +
    '<p style="font-weight:600;margin:4px 0 6px">Wobei brauchst du Hilfe?</p>' + fchips('hn', [['weiter', 'Ich komme nicht weiter'], ['aufgabe', 'Ich verstehe die Aufgabe nicht'], ['loesung', 'Stimmt meine Lösung?']], 'weiter') +
    '<p style="font-weight:600;margin:4px 0 6px">Foto der Aufgabe <span class="muted" style="font-weight:400">(nötig)</span></p>' +
    (m === 'quelle' || m === 'kamnein' ? matPrep('kind')
      : '<div class="split"><div>' + DOC({ masked: true, manual: sub('manual', false), title: 'Arbeitsblatt S. 42 – Prozentrechnung', lines: ['1. Berechne 25 % von 80 €.', '2. Ein Pulli kostet 40 €, jetzt 30 €. Um wie viel Prozent ist er billiger?', '3b) Wie viel Prozent sind 18 € von 60 €?'] }) + '</div><div>' +
        '<p class="local">' + ic('lock') + 'Noch nur auf deinem Gerät.</p>' +
        '<div class="chips" style="margin:0 0 10px"><button class="fchip" data-toast="Öffnet die Kamera für die nächste Seite (höchstens 3).">+ Seite</button><button class="fchip" data-sub="mat:quelle" data-pre="matok:false">Neu aufnehmen</button></div>' +
        '<div class="card" style="margin-bottom:10px"><b>Dein gedruckter Name ist schwarz</b><p class="muted small" style="margin:4px 0 0">Schau nach weiteren Namen – auch Lehrkraft, Schule oder Unterschrift. Handschrift findet die App oft nicht. Dann tipp auf „Selbst schwärzen“.</p><button class="btn tinted" style="margin-top:8px" data-sub="manual:true">' + ic('fix') + 'Selbst schwärzen</button></div>' +
        check('matok', 'Ich habe nachgeschaut: kein Name mehr zu sehen.') +
        fld('Möchtest du noch etwas dazu schreiben?', farea('hx', 'z. B. Nummer 3b verstehe ich nicht')) + '</div></div>') +
    '<div class="bar-bottom"><button class="btn primary wide" ' + (ready ? 'data-go="chat"' : 'disabled') + '>Los geht’s</button></div>' +
    (!ready ? '<p class="muted small" style="margin:6px 2px 0">' + (m === 'foto' ? 'Erst nachschauen und den Haken setzen – dann geht es los.' : 'Ohne Foto geht die Hausaufgaben-Hilfe nicht – der Lerntrainer muss die Aufgabe sehen.') + '</p>' : '') +
    '<p class="muted small" style="margin:10px 2px">Die Fotos gehen ohne deinen Namen an die KI und werden nicht gespeichert. Papa und Mama sehen nur, dass du die Hilfe genutzt hast und in welchem Fach.</p>';
  return wide() ? '<div style="max-width:980px">' + h + '</div>' : h;
}

function chatMsgs() {
  return '<div class="chat">' +
    '<div class="msg me">Ich komme bei 3b nicht weiter.</div>' +
    '<div class="kirow">' + kiav() + '<div class="msg ki">In 3b sollst du den <b>Prozentsatz</b> finden: Wie viel Prozent sind 18 € von 60 €?<br><br>Tipp: Der Prozentsatz ist <span class="math">Anteil ÷ Ganzes</span>. Was ist hier der Anteil und was das Ganze?</div></div>' +
    '<div class="msg me">18 ist der Anteil und 60 das Ganze</div>' +
    '<div class="kirow">' + kiav() + '<div class="msg ki">Genau! Rechne jetzt <span class="math">18 ÷ 60</span>. Was bekommst du – und wie machst du daraus Prozent?</div></div></div>' +
    '<div class="chips" style="margin-top:14px">' + ['Gib mir einen Tipp', 'Ich verstehe es noch nicht', 'Nächste Aufgabe'].map(c => '<button class="fchip" data-toast="Schickt „' + c + '“ an den Lerntrainer.">' + c + '</button>').join('') + '<button class="fchip" data-go="wunsch" data-pre="wz:thema">Block dazu wünschen</button></div>' +
    '<div class="compose"><button class="sendb" style="background:var(--fill);color:var(--ink)" aria-label="Foto von deiner Lösung" data-toast="Foto von deiner Lösung: wird auf dem Gerät geschwärzt, du bestätigst es, dann schaut der Lerntrainer nach.">' + ic('camera') + '</button><textarea class="inp" rows="1" placeholder="Deine Antwort …" aria-label="Nachricht"></textarea><button class="sendb" aria-label="Senden" data-toast="Senden – höchstens 50 Wörter pro Nachricht.">' + ic('send') + '</button></div>' +
    '<p class="ephem">Der Lerntrainer kann sich irren. Wenn du die Hilfe beendest, wird das Gespräch gelöscht.</p>';
}
function kChat() {
  const head = '<div style="display:flex;align-items:center;gap:10px;margin:4px 0 12px"><button class="back" data-sub="sheet:chatende" style="margin:0" aria-label="Hilfe beenden">' + BACKI + '</button><div style="flex:1"><b style="font-size:19px">Deine Hausaufgabe</b><div class="muted small">Mathe · Arbeitsblatt S. 42</div></div><button class="btn tinted" data-sub="sheet:chatende">Fertig</button></div>';
  const doc = DOC({ masked: true, title: 'Arbeitsblatt S. 42 – Prozentrechnung', lines: ['1. Berechne 25 % von 80 €.', '2. Ein Pulli kostet 40 €, jetzt 30 €. Um wie viel Prozent ist er billiger?', '3b) Wie viel Prozent sind 18 € von 60 €?'] });
  const ask = S.sub.ai ? '' : '<button class="btn primary wide" data-ai="open" style="margin:0 0 4px">' + kiav() + 'Lerntrainer fragen</button>';
  const more = '<div class="chips" style="margin:10px 0 0"><button class="fchip" data-toast="Öffnet die Kamera: Foto von deiner Lösung – wird auf dem Gerät geschwärzt, dann schaut der Lerntrainer nach.">' + ic('camera') + ' Foto von deiner Lösung</button><button class="fchip" data-toast="Öffnet die Kamera für die nächste Seite (höchstens 3).">+ Seite</button><button class="fchip" data-go="wunsch" data-pre="wz:thema">Block dazu wünschen</button></div>';
  const note = '<p class="info">' + ic('lock') + '<span>Der Lerntrainer sieht diese Seite – ohne deinen Namen. Wenn du auf „Fertig“ tippst, werden Fotos und Gespräch gelöscht.</span></p>';
  const body = head + '<div style="max-width:640px">' + ask + more + '<div style="margin-top:14px">' + doc + '</div>' + note + '</div>';
  return body;
}

/* review item 7: one adaptive form; known goal skips subject and date; a failed send keeps everything */
function kWunsch() {
  const s = S.sub, sc = KS();
  if (s.wsent || (sc === 'wartet' && !s.wdraft)) {
    return back('heute', 'Start') + '<h1 class="h1" style="margin-top:6px">Dein Wunsch ist unterwegs</h1><div class="card"><ol class="tl">' +
      [['done', 'Dein Wunsch wurde gesendet', s.wt ? (s.wf || 'Mathe') + ' · ' + esc(s.wt) : 'Deutsch · Kommas und das/dass'], ['now', 'Papa schaut sich deinen Wunsch an', 'Du bekommst Bescheid'], ['wait', 'Deine Übungen werden vorbereitet', ''], ['wait', 'Deine Übungen sind fertig', 'Du findest sie unter Heute']]
        .map(([c, t, x], i) => '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">' + t + '</span><br><span class="s">' + x + '</span></span><span></span></li>').join('') + '</ol></div>' +
      '<p class="info">' + ic('learn') + '<span>Du musst nicht warten: Im Lernbereich findest du Erklärungen und Tests zu deinem Thema.</span></p><button class="btn tinted" data-tab="lernen" data-scroll="lernbereich">Zum Lernbereich</button>';
  }
  const z = sub('wz', 'arbeit'), g = mGoal(), canMore = sc === 'fertig', mehr = z === 'mehr' && canMore;
  const q = (t, body) => '<div class="fq"><p class="fql">' + t + '</p>' + body + '</div>';
  let h = back('lernen', 'Lernen') + '<h1 class="h1" style="margin-top:4px">Block wünschen</h1>';
  h += q('Wofür?', '<div class="chips">' + [['arbeit', 'Für eine Klassenarbeit'], ['fehler', 'Aus Fehlern lernen'], ['thema', 'Ein Thema üben']].concat(canMore ? [['mehr', 'Mehr zu Mathe · Brüche']] : []).map(([v, l]) => '<button class="fchip" data-sub="wz:' + v + '" aria-pressed="' + (z === v) + '">' + l + '</button>').join('') + '</div>');
  if (mehr) h += '<div class="card fixedc"><b>Mathe · Brüche und Prozentrechnung · nächster Block</b><p class="muted small" style="margin:4px 0 0">Baut auf deiner Auswertung auf. Fach und Thema sind schon da.</p></div>';
  else {
    h += q('Fach', fchips('wf', [['Mathe', 'Mathe'], ['Deutsch', 'Deutsch'], ['Englisch', 'Englisch'], ['Französisch', 'Französisch'], ['andere', 'Anderes Fach']], ''));
    if (z !== 'thema') h += fld(z === 'fehler' ? 'Wann war die Arbeit?' : 'Wann ist die Arbeit?', finp('wd', z === 'fehler' ? 'z. B. 1.12.' : 'z. B. Fr, 18.12.'));
    h += fld('Worum geht es?', finp('wt', 'z. B. Kommas und wörtliche Rede'));
  }
  h += fld(mehr ? 'Was soll noch dran kommen? (freiwillig)' : 'Was fällt dir schwer?', farea('wn', mehr ? 'z. B. noch mehr Prozentrechnung' : 'z. B. das mit das/dass check ich nicht')) +
    '<p class="hint" data-need="wtopic"' + (needOk('wtopic') || mehr ? ' hidden' : '') + '>Schreib ein paar Wörter dazu – oder mach ein Foto von deiner Themenliste.</p>';
  h += s.wm ? '<div class="fq"><p class="fql">Fotos <span class="muted">(freiwillig, höchstens 6)</span></p>' + matPrep('kind') + '</div>'
    : '<button class="addrow" data-sub="wm:true">' + ic('camera') + '<span><b>Foto dazu</b><span class="muted small">freiwillig · zum Beispiel deine Themenliste</span></span></button>';
  const mat = s.mat === 'foto' && s.matok ? '2 Fotos, Name geschwärzt' : 'keine';
  h += sec('Das sieht Papa') + kv([['Wofür', mehr ? 'Mehr zu Mathe · Brüche' : { arbeit: 'Für eine Klassenarbeit', fehler: 'Aus Fehlern lernen', thema: 'Ein Thema üben' }[z]]]
    .concat(mehr ? [] : [['Fach', s.wf === 'andere' ? 'Anderes Fach' : s.wf || '– noch wählen']]).concat(mehr || z === 'thema' ? [] : [['Wann', sumv('wd', '–')]])
    .concat(mehr ? [] : [['Thema', sumv('wt', '–')]]).concat([['Deine Nachricht', sumv('wn', '–')], ['Fotos', mat]]));
  if (s.upErr) h += '<div class="card errc"><b>' + ic('warn') + ' Senden hat nicht geklappt.</b><p class="small" style="margin:6px 0 10px">Dein Wunsch ist noch da – nichts ist verloren. Versuch es gleich noch einmal.</p><button class="btn primary" data-call="submitWunsch">' + ic('retry') + 'Noch einmal senden</button></div>';
  else h += '<p class="info">' + ic('kids') + '<span>Papa muss deinen Wunsch erst freigeben. Danach bereitet der Lerntrainer deine Übungen vor.</span></p>' +
    '<div class="bar-bottom"><button class="btn primary wide" data-call="submitWunsch" data-enable="wunsch"' + (needOk('wunsch') || mehr ? '' : ' disabled') + '>Wunsch senden</button></div>';
  return S.dev === 'phone' ? h : '<div class="narrowform">' + h + '</div>';
}

function kZiel() {
  const g = mGoal(), A = S.look === 'arcade', all = g.done === g.total;
  const tl = '<ol class="tl">' + g.uebungen.map((u, i) => { const c = i < g.done ? 'done' : i === g.done ? 'now' : 'wait';
    return '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">' + w('unit') + ' ' + (i + 1) + ' · ' + u + '</span><br><span class="s">' + (c === 'done' ? 'geschafft · <button class="btn plain" style="min-height:0;padding:0;font-size:inherit" data-toast="Zeigt deine Antworten dieser Übung (nur ansehen).">Antworten ansehen</button>' : c === 'now' ? 'jetzt dran · ca. 20 Min.' : i === 3 ? 'wie eine echte Arbeit' : i === 4 ? 'letzte Probe vor der Arbeit' : 'noch offen') + '</span></span><span class="r">' + (c === 'done' ? g.res[i] + ' %' : '') + '</span></li>'; }).join('') +
    '<li class="wait"><span class="dot">' + FILL.flag.replace('<svg', '<svg width="16" height="16"') + '</span><span><span class="t">' + w('boss') + '</span><br><span class="s">Mo, 14. Dez. · noch 5 Tage</span></span><span></span></li></ol>';
  const last = '<div class="card"><b>Deine letzten ' + (A ? 'Missionen' : S.look === 'fussball' ? 'Spiele' : 'Übungen') + '</b>' + g.res.map((p, i) => [p, i]).slice(-3).reverse().map(([p, i]) => '<div class="lrow"><span>' + w('unit') + ' ' + (i + 1) + ' · ' + g.uebungen[i] + '<small>' + g.cnt[i][0] + ' von ' + g.cnt[i][1] + ' Antworten richtig</small></span><b>' + p + ' %</b></div>').join('') +
    '<p class="muted small" style="margin:8px 0 0">Prozent = richtige Antworten in dieser einen Übung.</p></div>';
  const fb = all ? '<div class="card" style="margin-top:12px"><p style="margin:0 0 6px"><span class="tag ai">vom Lerntrainer (KI)</span></p><b>Deine Auswertung</b><p style="margin:6px 0 0">Stark gemacht! Brüche kürzen klappt schon richtig gut. Beim Addieren denk daran, die Brüche zuerst gleichnamig zu machen. Bei Prozentrechnung hilft dir: Anteil geteilt durch Ganzes.</p></div>' : '';
  const side = (all ? '' : '<div class="card"><b>' + w('block') + '</b><p class="muted small" style="margin:4px 0 0">Block 1 · 5 ' + (A ? 'Missionen' : S.look === 'fussball' ? 'Spiele' : 'Übungen') + '. Wenn du alle geschafft hast, bekommst du deine Auswertung.</p></div>') +
    fb + '<div style="margin-top:12px">' + last + '</div>' +
    (all ? '<div class="card" style="margin-top:12px"><b>Wie geht es weiter?</b><p class="muted small" style="margin:4px 0 10px">Wünsch dir einen neuen Block dazu – er baut auf deiner Auswertung auf.</p><button class="btn tinted" data-go="wunsch" data-pre="wz:mehr">Neuen Block dazu wünschen</button></div>'
      : aiOK() ? '<div class="card" style="margin-top:12px"><b>Etwas unklar?</b><p class="muted small" style="margin:4px 0 8px">Frag den Lerntrainer direkt in der Übung – dann sieht er die Aufgabe. Oder lies auf den Lernseiten nach.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn tinted" data-go="uebung">In ' + w('unit') + ' 3 fragen</button><button class="btn tinted" data-toast="Öffnet die Lernseite „Prozentrechnung“ Klasse 7.">Lernseiten</button></div></div>' : '');
  return back('lernen', 'Lernen') + '<p class="eyebrow" style="margin-top:6px">Mathe · Klasse 7</p><h1 class="h1">Brüche und Prozentrechnung</h1>' +
    '<div class="' + (S.dev === 'phone' ? '' : 'kgrid') + '"><div><div class="card">' + tl + (all ? '' : '<button class="btn primary wide" data-go="uebung" style="margin-top:8px">' + w('los') + ' · ' + w('unit') + ' 3</button>') + '</div></div>' +
    '<div style="margin-top:' + (S.dev === 'phone' ? '14px' : '0') + '">' + side + '</div></div>';
}

/* review item 6: no mastery wording, no overall percentage across subjects; each percentage belongs to one exercise; the AI text is separate */
function kFortschritt() {
  const A = S.look === 'arcade';
  const m = (t, v, s) => '<div class="metric"><small>' + t + '</small><b>' + v + '</b><span>' + s + '</span></div>';
  const L = [['Mathe', 2, 'Brüche addieren', 18, 23, 78, 'gestern'], ['Mathe', 1, 'Brüche kürzen und erweitern', 23, 25, 92, 'Mo'], ['Deutsch', 5, 'Generalprobe', 17, 18, 94, '27. Nov.']];
  return '<h1 class="h1" style="margin-top:8px">' + (A ? 'Deine Stats' : 'Dein Fortschritt') + '</h1>' +
    '<div class="metrics">' + m('Serie', '2 Tage', 'hintereinander geübt') + m(w('pts'), A ? '360 XP' : '1560', A ? 'Level 6' : 'gesammelt') + m(A ? 'Missionen' : S.look === 'fussball' ? 'Spiele' : 'Übungen', '7', 'geschafft') + m('Aufgaben gelöst', '200', 'in allen Übungen') + m('Lernzeit', '3 Std.', 'in 4 Wochen') + '</div>' +
    sec('Deine letzten Übungen') + '<div class="list">' + L.map(([f, n, t, a, b, p, d]) => '<div class="kvrow"><span>' + f + ' · ' + w('unit') + ' ' + n + ' · ' + t + '<small class="muted" style="display:block">' + d + ' · ' + a + ' von ' + b + ' Antworten richtig</small></span><b class="nw">' + p + ' %</b></div>').join('') + '</div>' +
    '<p class="info">' + ic('doc') + '<span>Die Prozente zeigen, wie viele Antworten in genau dieser Übung richtig waren. Übungen sind unterschiedlich schwer.</span></p>' +
    sec(w('week')) + '<div class="card"><div class="week">' + DAYS.map((d, i) => '<span>' + d + '<i class="' + (KIDS.mia.week[i] ? 'y' : i === 2 ? 't' : '') + '">' + (KIDS.mia.week[i] ? ic('check') : '') + '</i></span>').join('') + '</div></div>' +
    sec('Was der Lerntrainer sagt', '<span class="tag ai" style="margin-left:auto">KI</span>') + '<div class="card aic"><p style="margin:0">Deutsch, Block 2: Super gemacht! Kommas bei Aufzählungen sitzen. Bei „das“ oder „dass“ hilft dir die Ersatzprobe: Kannst du „dieses“ oder „welches“ sagen? Dann „das“.</p><p class="muted small" style="margin:8px 0 0">Eine Einschätzung der KI – sie kann sich irren.</p></div>' +
    sec('Deine Ziele') + '<div class="list">' + row(runs() || KS() === 'fertig' ? 'ziel' : '', sic('Mathe'), 'Mathe · Brüche und Prozentrechnung', KS() === 'fertig' ? 'alle 5 geschafft' : runs() ? '2 von 5 geschafft' : 'abgeschlossen') + row('', sic('Deutsch'), 'Deutsch · Kommas und das/dass', 'abgeschlossen · 2 Blöcke') + '</div>' +
    sec(w('rew')) + rewards();
}

function kProfil() {
  const L = [['heft', 'Heft mit Stickern'], ['arcade', 'Arcade'], ['fussball', 'Beispiel: Fußball']];
  const design = ['normal', 'kamera', 'upload', 'nurlern'].includes(KS()) ? row('design', icb('design'), 'Deine vier Skizzen sind fertig', 'Probier sie aus und such dir eine aus') : row('', icb('design'), 'Ein eigenes Design wünschen', 'Papa oder Mama schalten es frei');
  return '<div style="display:flex;align-items:center;gap:14px;margin:8px 0 18px">' + av('mia', 'lg') + '<div><h1 class="h1" style="margin:0">Mia</h1><div class="muted">Klasse 7</div></div></div>' +
    sec('Aussehen') + '<div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">' + L.map(([k, l]) => '<button class="skc" data-set-look="' + k + '" aria-pressed="' + (S.look === k) + '">' + (k === 'fussball' ? sketch(0) : '<span style="height:64px;padding:12px 10px;display:flex;flex-direction:column;justify-content:flex-end;background:' + (k === 'heft' ? 'repeating-linear-gradient(#fbf7ee 0 15px,#e7dfcf 15px 16px)' : '#11111b') + '"><i style="display:block;height:12px;border-radius:6px;background:' + (k === 'heft' ? '#2347b5' : '#b8ff3c') + '"></i></span>') + '<span>' + l + '</span></button>').join('') + '</div>' +
    sec('Mein Design') + '<div class="list">' + design + '</div>' +
    sec(w('rew')) + rewards() +
    sec('Benachrichtigungen') + '<div class="list set"><div class="li"><span class="tx"><span class="t">Benachrichtigungen</span><span class="s">wenn neue Übungen da sind und um 18 Uhr</span></span><span class="tog" role="switch" aria-checked="true"></span></div>' + row('', icb('plus'), 'App auf den Startbildschirm', 'So geht’s auf iPhone, iPad und Android') + '</div>' +
    sec('Hilfe') + '<div class="list set">' + row('', icb('feedback'), 'Wie gefällt dir der Lerntrainer?', 'Sterne und ein paar Worte') + row('', icb('lock'), 'Was passiert mit meinen Daten?', '') + '</div>';
}

function kDesign() {
  const pick = sub('sk', -1), N = ['Rasen', 'Flutlicht', 'Fankurve', 'Retro'];
  return back('profil', 'Profil') + '<h1 class="h1" style="margin-top:6px">Deine vier Skizzen</h1><p class="muted" style="margin:-8px 0 14px">Tipp eine Skizze an und probier sie in der ganzen App aus. Danach malt der Lerntrainer deine Skizze groß und mit allen Details fertig – Farben, Spiel und Wörter bleiben so.</p>' +
    '<div class="sk">' + N.map((n, i) => '<button class="skc" data-sub="sk:' + i + '" aria-pressed="' + (pick === i) + '">' + sketch(i) + '<span>' + n + '</span></button>').join('') + '</div>' +
    '<p class="muted small" style="margin:8px 2px">Simulierte Skizzen für den Prototyp. Aussuchen geht nur einmal.</p>' +
    '<div class="bar-bottom"><button class="btn primary" style="flex:1" ' + (pick < 0 ? 'disabled' : 'data-toast="Zeigt „' + N[pick] + '“ in der ganzen App, mit Leiste oben: Skizze ' + (pick + 1) + ' von 4 · Diese nehmen · Nächste probieren."') + '>' + (pick < 0 ? 'Skizze antippen' : '„' + N[pick] + '“ ausprobieren') + '</button><button class="btn tinted" ' + (pick < 0 ? 'disabled' : 'data-sub="sheet:skizze"') + '>Diese nehmen …</button></div>';
}

function pZiel() {
  const k = S.kid, K = KIDS[k], g = K.goal, done = g.done === g.total;
  const tl = '<ol class="tl">' + g.uebungen.map((u, i) => { const c = i < g.done ? 'done' : i === g.done ? 'now' : 'wait';
    return '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">Übung ' + (i + 1) + ' · ' + u + '</span><br><span class="s">' + (c === 'done' ? 'geschafft · ' + ['Mo', 'Di', 'Mi', 'Do', 'Fr'][i] + ' · ' + (12 + i * 2) + ' Min.' : c === 'now' ? 'als Nächstes dran' : i === 3 ? 'Probearbeit – wie eine echte Arbeit' : i === 4 ? 'Generalprobe' : 'offen') + '</span></span>' + (c === 'done' ? '<button class="btn plain nw" style="min-height:0;padding:0" data-toast="Öffnet alle Antworten dieser Übung (nur lesen).">' + g.res[i] + ' %</button>' : '<span></span>') + '</li>'; }).join('') +
    (g.datum ? '<li class="wait"><span class="dot">' + FILL.flag.replace('<svg', '<svg width="16" height="16"') + '</span><span><span class="t">Klassenarbeit</span><br><span class="s">' + g.datum + ' · in ' + g.tage + ' Tagen</span></span><span></span></li>' : '') + '</ol>' +
    '<p class="info">' + ic('clock') + '<span>' + (done ? 'Alle Übungen geschafft – die Auswertung ist da.' : 'Nach der letzten Übung kommt die Auswertung von selbst (im Preis enthalten).') + '</span></p>';
  const mats = '<div class="list">' + row('', icb('doc'), 'Themenliste Klassenarbeit', '2 Seiten · geschwärzt · Digitale Fassung vorhanden') + row('', icb('plus'), 'Unterlagen hinzufügen', 'macht den nächsten Block genauer') + '</div>';
  const acts = '<div class="card"><b>Weiter mit diesem Ziel</b><p class="muted small" style="margin:4px 0 12px">' + (done ? 'Ein neuer Block baut auf der Auswertung auf.' : 'Solange noch Übungen offen sind, ersetzt ein neuer Block die offenen Übungen in ' + K.name + 's App.') + '</p><div style="display:flex;gap:8px;flex-wrap:wrap">' +
    '<button class="btn ' + (done ? 'primary' : 'tinted') + '" data-go="neu" data-kid="' + k + '">' + (done ? 'Nächster Block · 1 Übungsblock' : 'Schon jetzt anfordern') + '</button>' + toastBtn('tinted', 'Bearbeiten', 'Titel, Datum, Ziel ändern.') + '</div></div>' +
    '<div class="list set" style="margin-top:14px">' + row('', icb('chat'), 'Hinweise für den Lerntrainer', 'gelten für alle neuen Blöcke') + '</div>' +
    '<div class="list set" style="margin-top:14px">' + '<button class="li" data-toast="Fragt einmal nach: Ziel abschließen – Ergebnisse bleiben, die Fotos der Unterlagen werden gelöscht, eine Textfassung ohne Namen bleibt."><span class="tx"><span class="t">Ziel abschließen …</span><span class="s">Ergebnisse bleiben, Fotos werden gelöscht</span></span></button>' +
    '<button class="li" data-toast="Fragt einmal nach: löscht das Ziel mit Übungen, Ergebnissen und Unterlagen. Geht nicht, solange ein Block erstellt wird."><span class="tx"><span class="t danger">Ziel löschen …</span><span class="s">mit allen Übungen, Ergebnissen und Unterlagen</span></span></button></div>';
  const head = back('kind', K.name) + '<p class="eyebrow" style="margin-top:6px">' + K.name + ' · ' + g.fach + '</p><h1 class="h1">' + g.titel + '</h1><div style="display:flex;gap:8px;flex-wrap:wrap;margin:-8px 0 14px"><span class="pill blue">' + (done ? 'Block geschafft' : 'Block 1 · ' + g.done + ' von ' + g.total) + '</span>' + (g.datum ? '<span class="pill">Klassenarbeit ' + g.datum + '</span>' : '') + '</div>';
  const main = sec('Block 1') + '<div class="card">' + tl + '</div>' + sec('Unterlagen') + mats;
  return head + (S.dev === 'desktop' ? '<div class="cols"><div>' + main + '</div><div>' + sec('Nächster Schritt') + acts + '</div></div>' : main + sec('Nächster Schritt') + acts);
}
function pStart() {
  const none = !kidsP().length;
  const st = none ? [['done', 'Konto erstellt', 'E-Mail bestätigt · Startmonat läuft'], ['now', 'Erstes Kind anlegen', 'Name, Klasse und Bundesland – dauert eine Minute'], ['wait', 'Gerät verbinden', 'Link an das Handy oder Tablet deines Kindes schicken'], ['wait', 'Erster Lernschritt', 'eine Lernseite öffnen – ein Übungsblock ist dafür nicht nötig']]
    : [['done', 'Konto erstellt', 'E-Mail bestätigt'], ['done', 'Erstes Kind angelegt', 'Mia, Klasse 7'], ['done', 'Klasse und Lehrplan', 'Hessen, Gymnasium G9'], ['now', 'Gerät verbinden', 'Link an Mias Handy oder Tablet schicken – oder erst einmal selbst ansehen'], ['wait', 'Erster Lernschritt', 'eine kostenlose Lernseite öffnen – ein Übungsblock ist dafür nicht nötig']];
  return (none ? '<p class="date">' + TODAY + '</p>' : '') + '<h1 class="h1" style="margin-top:8px">Willkommen</h1><p class="muted" style="margin:-8px 0 16px">' + (none ? 'Lege dein erstes Kind an – dann kann es losgehen.' : 'Noch zwei Schritte, dann kann Mia loslegen. Meist dauert das keine fünf Minuten.') + '</p>' +
    '<div class="card"><ol class="tl">' + st.map(([c, t, s], i) => '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">' + t + '</span><br><span class="s">' + s + '</span></span><span></span></li>').join('') + '</ol></div>' +
    (none ? '<div class="bar-bottom"><button class="btn primary" style="flex:1" data-toast="Öffnet „Kind hinzufügen“: Name, Klasse, Bundesland und Schulform.">' + ic('plus') + 'Kind anlegen</button></div>'
      : '<div class="bar-bottom"><button class="btn primary" style="flex:1" data-toast="Zeigt den Verbindungslink mit Code – teilen oder kopieren.">Gerät verbinden</button><button class="btn tinted" data-toast="Öffnet die Schüler-App so, wie Mia sie sieht (nur lesen).">Erst ansehen</button></div>') +
    '<p class="info">' + ic('learn') + '<span>Im Startmonat sind Lernbereich, Frag den Lerntrainer und zwei Übungsblöcke ohne Zahlungsdaten dabei – KI und Übungsblöcke ab Klasse 3.</span></p>';
}

function rewards() {
  if (S.look === 'arcade') return '<div class="card"><div class="lvl"><span class="badge">6</span><span class="bar"><small><span>Level 6</span><span>60 / 300 XP</span></small><i><b></b></i></span></div><p class="muted small" style="margin:10px 0 0">Noch 240 XP bis Level 7 · 10 XP je richtige Antwort, 20 je Mission</p></div>';
  const ico = S.look === 'fussball' ? FILL.ball : FILL.star;
  return '<div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>7 gesammelt</b><span class="muted small">2 diese Woche</span></div><div class="rew">' + Array.from({ length: 7 }, () => '<span class="stk got">' + ico + '</span>').join('') + '</div><p class="muted small" style="margin:8px 0 0">Für jede geschaffte ' + w('unit') + ' gibt es einen neuen.</p></div>';
}
/* The centre button (owner, 10 Dec): the Lerntrainer knows the page the child is on. Answers may carry buttons that only OPEN screens –
   sending a wish, buying or changing anything stays with the child's own tap on that screen. NEW capability, see kontext-ki-vorschlag.md. */
const ACT = { ueb: () => [w('unit') + ' 3 starten', 'data-go="uebung"'], ls: t => ['Lernseite „' + t + '“', 'data-toast="Öffnet die Lernseite „' + t + '“ (Lernbereich bleibt unverändert)."'],
  ha: () => ['Hausaufgabe zeigen', 'data-go="material"'], wish: (z, l) => [l || 'Block wünschen', 'data-go="wunsch" data-pre="wz:' + (z || 'arbeit') + '"'], go: (l, scr, pre) => [l, 'data-go="' + scr + '"' + (pre ? ' data-pre="' + pre + '"' : '')] };
const CTX = {
  heute: () => { const sc = KS();
    if (sc === 'keinblock' || sc === 'wartet') return { seite: 'Heute', sieht: sc === 'wartet' ? 'dein Wunsch Deutsch · Kommas wartet auf Papa · Lernbereich' : 'gerade kein Übungsblock · Lernbereich Mathe: Prozentrechnung',
      hallo: sc === 'wartet' ? 'Dein Wunsch zu Kommas ist bei Papa. Bis dahin kannst du schon im Lernbereich üben. Soll ich dir zeigen, wo?' : 'Gerade hast du keinen Übungsblock. Du kannst im Lernbereich weitermachen – oder dir einen Block wünschen.',
      fragen: [['Was kann ich jetzt üben?', sc === 'wartet' ? 'Im Lernbereich Deutsch Klasse 7 gibt es „das oder dass“ – genau dein Thema. Dort gibt es Erklärungen und einen kleinen Test.' : 'Du warst zuletzt bei Prozentrechnung, Lernseite 2. Mach dort weiter – danach kommt der kleine Test.', [ACT.ls(sc === 'wartet' ? 'das oder dass' : 'Prozentrechnung')]],
        ['Wann kommen meine Übungen?', sc === 'wartet' ? 'Sobald Papa zustimmt, bereitet der Lerntrainer 5 Übungen vor – meist ein bis zwei Stunden. Du bekommst Bescheid.' : 'Wenn du dir einen Block wünschst und Papa zustimmt, sind deine Übungen meist in ein bis zwei Stunden da.', sc === 'wartet' ? [ACT.go('Wunsch ansehen', 'wunsch', 'wsent:true')] : [ACT.wish('arbeit', 'Block wünschen')]],
        ['Ich habe eine Hausaufgabe', 'Mach ein Foto davon. Dann schauen wir sie zusammen an – ich erkläre, du löst.', [ACT.ha()]]] };
    if (sc === 'fertig') return { seite: 'Heute', sieht: 'Block Mathe geschafft · Auswertung ist da · Klassenarbeit am Mo, 14. Dez.',
      hallo: 'Stark, Mia – alle 5 geschafft! Deine Auswertung ist da. Soll ich sie dir erklären?',
      fragen: [['Erklär mir meine Auswertung', 'Brüche kürzen klappt richtig gut. Beim Addieren machst du die Brüche noch nicht immer gleichnamig. Willst du das kurz üben?', [ACT.go('Auswertung ansehen', 'ziel')]],
        ['Was soll ich bis Montag machen?', 'Wiederhole im Lernbereich „Brüche addieren“ und mach dort den Test. Wenn du magst, wünsch dir noch einen Block dazu.', [ACT.ls('Brüche addieren'), ACT.wish('mehr', 'Neuen Block dazu wünschen')]]] };
    return { seite: 'Heute', sieht: w('unit') + ' 3 · Prozentsatz berechnen · Klassenarbeit Mathe am Mo, 14. Dez.',
      hallo: 'Hallo Mia! Ich sehe deinen Plan für heute: ' + w('unit') + ' 3 – Prozentsatz berechnen. Die Mathe-Arbeit ist in 5 Tagen. Was möchtest du wissen?',
      fragen: [['Wie lerne ich bis zur Arbeit?', 'Du hast noch 5 Tage und 3 ' + (S.look === 'arcade' ? 'Missionen' : S.look === 'fussball' ? 'Spiele' : 'Übungen') + ': heute die 3, dann die 4 – die ist wie eine echte Arbeit – und die 5 als letzte Probe. Eine pro Tag reicht. Bei „Brüche addieren“ warst du noch unsicher (78 %).', [ACT.ueb(), ACT.ls('Brüche addieren')]],
        ['Was ist ein Prozentsatz?', 'Der Prozentsatz sagt, wie viel von 100 etwas ist. Bei „18 € von 60 €“ fragst du: Wie viel Prozent sind die 18 €? Dafür rechnest du <span class="math">Anteil ÷ Ganzes</span>. Was ist hier der Anteil – und was das Ganze?', [ACT.ls('Prozentrechnung')]],
        ['Ich habe eine Hausaufgabe', 'Mach ein Foto davon. Dann schauen wir sie zusammen an – ich erkläre, du löst.', [ACT.ha()]]] };
  },
  lernen: () => ({ seite: 'Lernen', sieht: 'deine Übungsblöcke, die Fächer für Klasse 7 und die Hilfe-Auswahl',
    hallo: 'Hier findest du deine Übungen, alle Fächer und die Hilfe. Wobei kann ich helfen?',
    fragen: [['Was soll ich heute üben?', runs() ? 'Am wichtigsten ist Mathe: Die Arbeit ist am Montag und ' + w('unit') + ' 3 wartet auf dich. Danach kannst du im Lernbereich Prozentrechnung wiederholen.' : 'Mach im Lernbereich bei Prozentrechnung weiter – danach kommt der kleine Test.', runs() ? [ACT.ueb(), ACT.ls('Prozentrechnung')] : [ACT.ls('Prozentrechnung')]],
      ['Bald schreibe ich eine Arbeit', 'Dann wünsch dir einen Block: 5 Übungen genau zu deinen Themen, mit einer Probearbeit. Schreib die Themen auf – oder mach ein Foto von der Themenliste.', [ACT.wish('arbeit', 'Block für die Arbeit wünschen')]],
      ['Ich habe eine Hausaufgabe', 'Mach ein Foto davon. Dann schauen wir sie zusammen an – ich erkläre, du löst.', [ACT.ha()]]] }),
  ziel: () => ({ seite: w('block'), sieht: 'Mathe · Brüche und Prozentrechnung · ' + (KS() === 'fertig' ? 'alle 5 geschafft' : '2 von 5 geschafft'),
    hallo: 'Ich sehe deinen Block. Brüche kürzen klappt schon gut (92 %), bei Brüche addieren hakt es noch (78 %).',
    fragen: [['Warum war Brüche addieren schwerer?', 'In ' + w('unit') + ' 2 hast du ein paar Mal die Nenner einfach addiert. Brüche addierst du erst, wenn sie gleichnamig sind. Weißt du noch, wie du sie gleichnamig machst?', [ACT.ls('Brüche addieren')]],
      ['Gib mir eine Übung dazu', 'Gern! Probier diese:' + '<span class="aufg"><b>Rechne: <span class="math">1/3 + 1/6</span></b><span class="aopts">' + ['2/9', '1/2', '2/6'].map(x => '<button class="fchip" data-toast="Wird im Chat geprüft – so wie heute bei „Frag den Lerntrainer“.">' + x + '</button>').join('') + '</span><small>Tipp: Mach die Brüche zuerst gleichnamig.</small></span>'],
      ['Ich komme bei einer Aufgabe nicht weiter', 'Frag mich am besten direkt in der Übung – dort sehe ich genau die Aufgabe und kann dir einen Tipp geben, ohne die Lösung zu verraten.', [ACT.ueb()]]] }),
  fortschritt: () => ({ seite: S.look === 'arcade' ? 'Deine Stats' : 'Dein Fortschritt', sieht: 'deine letzten 3 Übungen mit Ergebnissen und die Auswertung Deutsch, Block 2',
    hallo: 'Ich sehe deine letzten Übungen und deine Auswertung aus Deutsch. Was möchtest du wissen?',
    fragen: [['Erklär mir meine Auswertung', 'Kurz gesagt: Kommas bei Aufzählungen kannst du. Bei „das“ und „dass“ hilft dir die Ersatzprobe. Willst du sie an einem Satz ausprobieren?', [ACT.ls('das oder dass')]],
      ['Wie geht die Ersatzprobe?', 'Setz für „das“ einmal „dieses“ oder „welches“ ein. Passt es, schreibst du „das“. Passt es nicht, ist es meist „dass“. Probier: „Ich glaube, da_ es heute regnet.“ Was passt?'],
      ['Woran soll ich arbeiten?', 'In deiner letzten Mathe-Übung waren 18 von 23 Antworten richtig – beim Addieren von Brüchen. Das lohnt sich gerade am meisten.', runs() ? [ACT.ueb(), ACT.ls('Brüche addieren')] : [ACT.ls('Brüche addieren')]]] }),
  profil: () => ({ seite: 'Profil', sieht: 'Aussehen, Mein Design und Benachrichtigungen',
    hallo: 'Hier stellst du deine App ein. Frag mich, wenn du etwas nicht findest.',
    fragen: [['Wie ändere ich das Aussehen?', 'Tipp oben unter „Aussehen“ auf Heft, Arcade oder dein Design. Das ändert nur, wie die App aussieht – deine Punkte bleiben.'],
      ['Was passiert mit meinen Daten?', 'Dein Vorname geht nie an die KI, und Fotos werden vorher geschwärzt. Mehr steht unter „Was passiert mit meinen Daten?“.']] }),
  design: () => ({ seite: 'Mein Design', sieht: 'deine vier Skizzen',
    hallo: 'Du kannst jede Skizze in der ganzen App ausprobieren, bevor du eine nimmst.',
    fragen: [['Was passiert, wenn ich eine nehme?', 'Dann malt der Lerntrainer sie groß und mit allen Details fertig – meist 10 bis 20 Minuten. Farben, Spiel und Wörter bleiben so. Aussuchen geht nur einmal.']] }),
  wunsch: () => ({ seite: 'Block wünschen', sieht: 'dein Wunsch-Formular',
    hallo: 'Ich helfe dir beim Wünschen. Schreib einfach auf, was in der Arbeit drankommt – Stichworte reichen.',
    fragen: [['Was soll ich hinschreiben?', 'Schreib die Themen auf, zum Beispiel „Kommas bei Aufzählungen, wörtliche Rede“, und was dir schwerfällt. Ein Foto der Themenliste hilft noch mehr. Abschicken musst du selbst.']] })
};
function aiPanel() {
  const pg = S.scr.kid, ha = pg === 'chat';
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const head = (t, s) => '<div class="aih">' + kiav() + '<div style="flex:1;min-width:0"><b>' + t + '</b><div class="muted small">' + s + '</div></div><button class="icbtn" data-ai="close" aria-label="Chat schließen">' + X + '</button></div>';
  if (ha) return '<section class="aip" role="dialog" aria-label="Lerntrainer KI – Hausaufgabe">' + head('Lerntrainer KI', 'zu deiner Hausaufgabe · Mathe') + '<div class="aib"><p class="ctx">' + ic('doc') + '<span>Ich sehe: <b>Arbeitsblatt S. 42</b> – 3 Aufgaben, Name geschwärzt</span></p>' + chatMsgs() + '<div style="text-align:center;margin-top:10px"><button class="btn plain" data-sub="sheet:chatende">Hilfe beenden</button></div></div></section>';
  return aiKontext(head);
}

/* the centre button's chat: knows the page (new capability – see kontext-ki-vorschlag.md) */
function aiKontext(head) {
  const pg = S.scr.kid, C = (CTX[pg] || (() => ({ seite: TITLES.kid[pg] || 'diese Seite', sieht: TITLES.kid[pg] || 'diese Seite', hallo: 'Frag mich zu dem, was du gerade siehst.', fragen: [] })))();
  const bub = (who, h) => who === 'me' ? '<div class="msg me">' + h + '</div>' : '<div class="kirow">' + kiav() + '<div class="msg ki">' + h + '</div></div>';
  const acts = a => a && a.length ? '<div class="kiacts">' + a.map(([l, at]) => '<button class="btn tinted sm" ' + at + '>' + l + '</button>').join('') + '</div>' : '';
  const asked = ((S.sub.conv || {})[pg] || []);
  const conv = asked.map(q => typeof q === 'number' ? bub('me', C.fragen[q][0]) + bub('ki', C.fragen[q][1]) + acts(C.fragen[q][2])
    : bub('me', esc(q)) + '<div class="kirow">' + kiav() + '<div class="msg ki sim">Im Prototyp gibt es hier keine echte Antwort. Der Lerntrainer würde sich auf „' + C.seite + '“ beziehen, erklären und nachfragen – aber keine Aufgabe für dich lösen.</div></div>').join('');
  const left = C.fragen.map((f, i) => asked.includes(i) ? '' : '<button class="fchip" data-ai="q:' + i + '">' + f[0] + '</button>').join('');
  return '<section class="aip" role="dialog" aria-label="Lerntrainer KI – zu dieser Seite">' + head('Lerntrainer KI <span class="tag neu">neu</span>', 'weiß, was auf deiner Seite steht') + '<div class="aib">' +
    (S.sub.haChat ? '<button class="card ready" data-go="chat" style="width:100%;text-align:left;color:inherit;margin-bottom:12px"><span class="ic">' + ic('chat') + '</span><span class="tx"><span class="t">Deine Hausaufgabe läuft</span><span class="s">Mathe · Arbeitsblatt S. 42 – weiter fragen</span></span>' + CHEV + '</button>' : '') +
    '<p class="ctx">' + ic('today') + '<span>Ich sehe: <b>' + C.seite + '</b> – ' + C.sieht + '</span></p>' +
    '<div class="chat">' + bub('ki', C.hallo) + conv + '</div>' +
    (left ? '<div class="chips" style="margin-top:14px">' + left + '</div>' : '') +
    '<div class="compose"><button class="sendb" style="background:var(--fill);color:var(--ink)" aria-label="Hausaufgabe mit Foto zeigen" data-go="material">' + ic('camera') + '</button><textarea class="inp" rows="1" maxlength="400" placeholder="Frag etwas …" aria-label="Deine Frage"></textarea><button class="sendb" aria-label="Senden" data-ai="send">' + ic('send') + '</button></div>' +
    '<p class="ephem">Der Lerntrainer erklärt und fragt nach – lösen musst du selbst. Er kann sich irren. Nichts davon wird gespeichert.</p>' +
    '<p class="pnote"><b>Prototyp · neue Funktion</b>Antworten sind Beispiele. Fragen zur Seite gibt es heute noch nicht – nur auf Lernseiten, in Übungen und bei der Hausaufgaben-Hilfe. Plan: kontext-ki-vorschlag.md.</p></div></section>';
}

const ORTE_P = [['Zahlen-Bucht', 'Mathe', '#2f80ed', 'Station 3 von 6'], ['Buchstaben-Höhle', 'Deutsch', '#c8372d', 'Station 5 von 8'], ['Entdecker-Dschungel', 'Sachunterricht', '#3d8b37', 'Station 1 von 5'], ['Lieder-Leuchtturm', 'Musik', '#be185d', 'Station 2 von 4'], ['Farben-Strand', 'Kunst', '#9333ea', 'Station 1 von 4']];
const sayB = t => '<button class="say" data-toast="Liest vor: „' + t + '“ – mit Aufnahme, sonst mit der Stimme des Geräts." aria-label="Vorlesen">' + ic('speaker') + '</button>';
function kKleinHeute() {
  const hi = 'Ahoi, Lena! Heute geht es in die Zahlen-Bucht.';
  return '<div class="wguide"><span class="pico">{{PICO}}</span><div class="wbubble"><p>' + hi + '</p>' + sayB(hi) + '</div></div>' +
    '<section class="card wnext"><p class="eyebrow">Zahlen-Bucht · Station 3</p><div style="display:flex;gap:10px;align-items:flex-start"><h2 class="ttl" style="flex:1">Die Uhr: halb und Viertel</h2>' + sayB('Die Uhr: halb und Viertel') + '</div>' +
    '<button class="btn primary wide big" data-toast="Öffnet die Lernseite mit Vorlesen und Picos Kanonen-Spiel am Ende (Lernbereich bleibt unverändert).">Los geht’s!</button></section>' +
    '<div class="card" style="margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:19px">Deine Goldmünzen</b><b style="font-size:22px">12</b></div><div class="coins">' + Array.from({ length: 12 }, () => '<span>{{MUENZE}}</span>').join('') + '</div></div>' +
    '<div class="card" style="margin-top:14px"><b style="font-size:19px">Diese Woche</b><div class="week big">' + DAYS.map((d, i) => '<span>' + d + '<i class="' + (KIDS.lena.week[i] ? 'y' : i === 2 ? 't' : '') + '">' + (KIDS.lena.week[i] ? ic('check') : '') + '</i></span>').join('') + '</div></div>' +
    '<p class="pnote"><b>Prototyp · Klasse 1–2</b>Vorlesen, große Knöpfe und die Welt aus dem Lernbereich. Kein Lerntrainer-Chat (die Antworten wären Text) und keine Übungsblöcke (ab Klasse 3) – so wie heute.</p>';
}
function kKleinInsel() {
  return '<div style="display:flex;align-items:center;gap:10px;margin:6px 0 14px"><h1 class="h1" style="margin:0;flex:1">Deine Insel</h1>' + sayB('Deine Insel. Tipp auf einen Ort.') + '</div>' +
    '<div class="orte">' + ORTE_P.map(([o, f, c, st]) => '<button class="ort" style="--oc:' + c + '" data-toast="Öffnet die ' + o + ' (' + f + ' Klasse 2) – die Stationen auf der Inselkarte."><span class="oi">' + (SUBJ[f] ? SUBJ[f][1] : f.slice(0, 2)) + '</span><b>' + o + '</b><span>' + f + ' · ' + st + '</span></button>').join('') + '</div>' +
    '<p class="info">' + ic('speaker') + '<span>Jeder Text hat einen Lautsprecher – oder er wird von selbst vorgelesen.</span></p>';
}
function kKleinSchatz() {
  return '<h1 class="h1" style="margin-top:6px">Deine Schätze</h1>' +
    '<div class="card"><div style="display:flex;align-items:center;gap:14px"><span class="bigcoin">{{MUENZE}}</span><div><b style="font-size:30px">12</b><div class="muted">Goldmünzen gesammelt</div></div></div><p class="muted small" style="margin:10px 0 0">Für jede Station gibt es Münzen. Nach jedem Test wartet Picos Kanonen-Spiel – dein Rekord: 9 Punkte.</p></div>' +
    sec('Deine Welt') + '<div class="list set">' + [['Piraten-Insel', 'mit Papagei Pico', true], ['Einhorn-Zauberland', 'mit Einhorn Funkel', false], ['Ohne Welt', 'Heft oder Arcade', false]].map(([t, s, on]) => '<button class="li" data-toast="Wechselt die Welt – in der App und im Lernbereich."><span class="tx"><span class="t">' + t + '</span><span class="s">' + s + '</span></span>' + (on ? '<b style="color:var(--blue)">' + ic('check') + '</b>' : '') + '</button>').join('') + '</div>' +
    sec('Einstellungen') + '<div class="list set"><div class="li"><span class="tx"><span class="t">Vorlesen</span><span class="s">liest Texte von selbst vor</span></span><span class="tog" role="switch" aria-checked="true"></span></div><div class="li"><span class="tx"><span class="t">Töne</span></span><span class="tog" role="switch" aria-checked="true"></span></div></div>';
}
const SHEETS = {
  verwerfen: () => '<h3>Eingaben verwerfen?</h3><p>Was du bisher eingegeben hast, geht verloren. Fotos wurden noch nicht hochgeladen.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn primary" style="flex:1" data-sub="sheet:">Weiter bearbeiten</button><button class="btn tinted" data-back="heute">Verwerfen</button></div>',
  chatende: () => '<h3>Hilfe beenden?</h3><p>Das Gespräch und die Fotos werden gelöscht. Nichts davon wird gespeichert.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn primary" style="flex:1" data-sub="sheet:">Weiter fragen</button>' + '<button class="btn tinted" data-ai="end">Beenden</button>' + '</div>',
  designnein: () => '<h3>Bens Wunsch ablehnen?</h3><p>Ben sieht in seiner App, dass es das Design gerade nicht gibt. Es wird nichts bezahlt. Er kann es später noch einmal wünschen.</p><p class="muted small">Neu – diese Möglichkeit gibt es heute noch nicht und braucht eine Freigabe.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1" data-res="design:nein" data-then="heute" data-done="Abgelehnt. Ben sieht es in seiner App.">Ablehnen</button></div>',
  anfordern: () => { const K = KIDS[S.sub.nk] || KIDS.mia, mehr = S.sub.nz === 'mehr', f = mehr ? K.goal.fach : (S.sub.nf === 'andere' ? 'Anderes Fach' : S.sub.nf), th = (S.sub.nt || '').trim();
    return '<h3>Übungsblock anfordern?</h3><p>Für ' + K.name + ': ' + esc(f) + (mehr ? ' · nächster Block zu „' + K.goal.titel + '“' : th ? ' · ' + esc(th.length > 60 ? th.slice(0, 60) + ' …' : th) : '') + '. Kostet 1 Übungsblock – danach hast du ' + (balance() - 1) + '.</p><p class="muted small">' + (S.sub.mat === 'foto' && S.sub.matok ? 'Die Fotos werden jetzt hochgeladen (geschwärzt). ' : '') + 'Zurückziehen geht in den ersten 30 Minuten.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1" data-call="submitNeu">Anfordern</button></div>'; },
  freigeben: () => '<h3>Bens Wunsch freigeben?</h3><p>Deutsch · ' + esc(S.sub.ft || 'Kommas und wörtliche Rede') + ' · Klassenarbeit am ' + esc(S.sub.fd || 'Fr, 18.12.2026') + '. Kostet 1 Übungsblock von deinem Konto – danach hast du ' + (balance() - 1) + '.</p><p class="muted small">Ben sieht danach „Deine Eltern haben zugestimmt“. Die Übungen kommen meist innerhalb von ein bis zwei Stunden.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1" data-res="freigabe:ok" data-spend="1" data-done="Freigegeben. Der Block wird erstellt – Ben bekommt Bescheid.">Freigeben</button></div>',
  ablehnen: () => '<h3>Wunsch ablehnen?</h3><p>Ben sieht in seiner App, dass der Wunsch abgelehnt ist. Seine Fotos werden gelöscht. Es wird nichts abgebucht.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1;background:var(--red)" data-res="freigabe:nein" data-then="heute" data-done="Abgelehnt. Bens Fotos werden gelöscht.">Ablehnen</button></div>',
  zielzu: () => '<h3>Ziel abschließen?</h3><p>Englisch · Simple past. Die Ergebnisse und die Auswertung bleiben. Die Fotos der Unterlagen werden gelöscht, eine Textfassung ohne Namen bleibt.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1" data-res="auswertung:zu" data-done="Ziel abgeschlossen.">Abschließen</button></div>',
  retry: () => '<h3>Noch einmal anfordern?</h3><p>Mia · Englisch · Unit 3. Kostet 1 Übungsblock – der erste wurde schon zurückgebucht. Danach hast du ' + (balance() - 1) + '.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1" data-res="fehler:retry" data-spend="1" data-done="Neu angefordert. Meist fertig in ein bis zwei Stunden.">Anfordern</button></div>',
  skizze: () => '<h3>Diese Skizze nehmen?</h3><p>Das geht nur einmal. Der Lerntrainer malt sie jetzt groß fertig – meist 10 bis 20 Minuten. Du kannst so lange ganz normal üben.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Noch nicht</button><button class="btn primary" style="flex:1" data-sub="sheet:" data-done="Deine Skizze wird fertig gemalt.">Ja, diese</button></div>'
};
/* actions that change several things at once */
const CALLS = {
  buy4: () => { S.sub.bought = (S.sub.bought || 0) + 4; flash('Kauf von 4 Blöcken für 10 € – in echt mit Preis, Widerrufshinweis und Zustimmung, dann bei Stripe.'); },
  submitNeu: () => { delete S.sub.sheet;
    if (PS() === 'upload' && S.sub.mat === 'foto' && !S.sub.upTried) { S.sub.upErr = true; S.sub.upTried = true; S.keepScroll = true; render(); return; }
    const k = S.sub.nk, K = KIDS[k], mehr = S.sub.nz === 'mehr'; S.sub.spent = (S.sub.spent || 0) + 1;
    if (mehr && k === 'ben') setRes('auswertung', 'weiter');
    else (S.sub.reqs || (S.sub.reqs = [])).push({ kid: k, f: mehr ? K.goal.fach : (S.sub.nf === 'andere' ? 'Anderes Fach' : S.sub.nf), t: mehr ? K.goal.titel + ' · nächster Block' : ((S.sub.nt || '').trim().slice(0, 48) || NZ[S.sub.nz || 'vor']), d: S.sub.nd });
    ['nf', 'nd', 'nt', 'nk', 'nz', 'ndraft', 'nkFix'].forEach(x => delete S.sub[x]); clearMat();
    S.hist.parent = []; S.scr.parent = 'bloecke'; S.sub.bs = 'aktiv'; S.sub.bk = 'alle';
    flash('Angefordert. ' + K.name + ' bekommt eine Benachrichtigung, sobald die Übungen da sind.'); },
  saveNeu: () => { const K = KIDS[S.sub.nk]; ['nf', 'nd', 'nt', 'nz', 'ndraft', 'nkFix'].forEach(x => delete S.sub[x]); clearMat(); S.hist.parent = []; S.kid = S.sub.nk; S.scr.parent = 'kind'; S.sub.kt = 'ziele';
    flash('Gespeichert, ohne anzufordern. Ziel und Unterlagen liegen bei ' + K.name + ' – anfordern geht nach dem Kauf oder mit dem Abo.'); },
  submitWunsch: () => { if (KS() === 'upload' && !S.sub.upTried) { S.sub.upErr = true; S.sub.upTried = true; S.keepScroll = true; render(); return; }
    S.sub.upErr = false; S.sub.wsent = true; render(); const m = document.querySelector('#screen .main'); if (m) m.scrollTop = 0; }
};
