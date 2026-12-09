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
  const card = k => { const K = KIDS[k], g = K.goal;
    return '<div class="card" style="padding:0;overflow:hidden"><button class="li" data-go="kind" data-kid="' + k + '" style="padding:16px">' + av(k, 'lg') + '<span class="tx"><span class="t" style="font-size:19px">' + K.name + '</span><span class="s">Klasse ' + K.klasse + ' · Gymnasium · Hessen (G9)</span></span>' + CHEV + '</button>' +
      '<div class="kvrow"><span>Aktuelles Ziel</span><b>' + g.fach + ' · ' + g.titel + '</b></div>' +
      '<div class="kvrow"><span>Zuletzt geübt</span><b>' + (K.heute ? 'heute' : 'gestern') + ' · ' + g.last + ' % richtig</b></div>' +
      '<div class="kvrow"><span>Gerät</span><b>' + (k === 'mia' ? 'iPad verbunden' : 'Handy verbunden') + '</b></div></div>'; };
  return '<h1 class="h1" style="margin-top:8px">Kinder</h1><div class="kids">' + Object.keys(KIDS).map(card).join('') + '</div>' +
    '<div class="bar-bottom">' + toastBtn('primary', ic('plus') + 'Kind hinzufügen', 'Öffnet „Kind hinzufügen“: Name, Klasse, Lehrplan. Ein Gerät verbindest du danach im Profil des Kindes.') + '</div>' +
    '<p class="info">' + ic('settings') + '<span>Geräte verbindest du im Profil des Kindes unter „Einstellungen“ – getrennt vom Anlegen.</span></p>';
}
function pKind() {
  const k = S.kid, K = KIDS[k], g = K.goal, t = sub('kt', 'uebersicht');
  let h = back('kinder', 'Kinder') + '<div style="display:flex;align-items:center;gap:14px;margin:6px 0 10px">' + av(k, 'lg') + '<div style="flex:1"><h1 class="h1" style="margin:0">' + K.name + '</h1><div class="muted">Klasse ' + K.klasse + ' · Gymnasium · Hessen (G9)</div></div>' +
    (S.dev !== 'phone' ? '<div class="chips" style="margin:0">' + Object.keys(KIDS).map(x => '<button class="fchip" data-sub="kidsw:' + x + '" data-pre="kt:' + t + '" aria-pressed="' + (x === k) + '">' + KIDS[x].name + '</button>').join('') + '</div>' : '') + '</div>' +
    (S.dev === 'phone' ? '<div class="chips" style="margin:0 0 10px">' + Object.keys(KIDS).map(x => '<button class="fchip" data-sub="kidsw:' + x + '" aria-pressed="' + (x === k) + '">' + KIDS[x].name + '</button>').join('') + '</div>' : '');
  h += segc('kt', [['uebersicht', 'Übersicht'], ['ziele', S.dev === 'phone' ? 'Ziele' : 'Lernen und Ziele'], ['auswertungen', 'Auswertungen'], ['einstellungen', 'Einstellungen']], 'uebersicht', 'Bereiche');
  if (t === 'uebersicht') {
    const nextCard = k === 'mia'
      ? '<div class="card"><p class="eyebrow">Als Nächstes</p><b style="font-size:18px">Übung 3 · Prozentsatz berechnen</b><p class="muted small" style="margin:4px 0 0">Mathe · Klassenarbeit am Mo, 14. Dez. · 2 von 5 Übungen geschafft</p>' + segs(g.done, g.total, true) + '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn tinted" data-go="ziel">Block ansehen</button><button class="btn tinted" data-go="neu" data-kid="mia">' + ic('plus') + 'Neuer Übungsblock</button></div></div>'
      : '<div class="card"><p class="eyebrow">Als Nächstes</p><b style="font-size:18px">Block geschafft – die Auswertung ist da</b><p class="muted small" style="margin:4px 0 12px">Englisch · Simple past · 5 von 5 Übungen</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-go="auswertung">Auswertung ansehen</button><button class="btn tinted" data-go="neu" data-kid="ben">Nächster Block</button>' + toastBtn('tinted', 'Ziel abschließen', 'Fragt einmal nach: Das Ziel wird abgeschlossen, die Ergebnisse bleiben, die Fotos der Unterlagen werden gelöscht.') + '</div></div>';
    const goals = '<div class="list">' + row('ziel', sic(g.fach), g.fach + ' · ' + g.titel, (g.datum ? 'Klassenarbeit am ' + g.datum + ' · ' : '') + g.done + ' von ' + g.total + ' Übungen') + (k === 'mia' ? row('', sic('Englisch'), 'Englisch · Unit 3', 'Übungsblock angefordert', '<span class="spin" aria-label="läuft"></span>') : '') + '</div>';
    const last = '<div class="list">' + g.res.slice(-3).reverse().map((r, i) => '<button class="li" data-toast="Öffnet alle Antworten dieser Übung (nur lesen)." style="min-height:48px"><span class="tx"><span class="t" style="font-weight:500">Übung ' + (g.res.length - i) + ' · ' + g.uebungen[g.res.length - 1 - i] + '</span></span><b class="nw" style="color:var(--green)">' + r + ' %</b>' + CHEV + '</button>').join('') + '</div>' +
      '<p class="info">' + ic('doc') + '<span><button class="btn plain" style="min-height:0;padding:0;font-size:14px" data-toast="Öffnet die Übung mit den meisten Fehlern, mit allen Antworten.">Fehler ansehen</button> · zeigt die Übung mit den meisten Fehlern</span></p>';
    const dev = '<div class="list">' + row('', icb('settings'), k === 'mia' ? 'iPad' : 'Handy', 'verbunden · Benachrichtigungen an · Erinnerung um 18 Uhr') + '</div>';
    const left = sec('Aktuelle Ziele') + goals + sec('Letzte Übungen') + last, right = sec('Nächster Schritt') + nextCard + sec('Gerät') + dev;
    h += S.dev === 'desktop' ? '<div class="cols"><div>' + left + '</div><div>' + right + '</div></div>' : nextCard + left + sec('Gerät') + dev;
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
  const items = [
    !approved() && { kid: 'ben', f: 'Deutsch', t: 'Klassenarbeit · wörtliche Rede und Kommas', d: 'Fr, 18. Dez.', st: ['amber', 'Gewünscht · wartet auf dich'], go: 'freigabe', act: 'Ansehen', grp: 'wartet' },
    { kid: 'ben', f: 'Englisch', t: 'Simple past', d: null, st: ['green', 'Geschafft · Auswertung da'], prog: [5, 5], go: 'auswertung', act: 'Auswertung ansehen', note: 'Nächster Block oder Ziel abschließen?', grp: 'wartet' },
    approved() && { kid: 'ben', f: 'Deutsch', t: 'Klassenarbeit · wörtliche Rede und Kommas', d: 'Fr, 18. Dez.', st: ['blue', 'Wird erstellt'], spin: true, note: 'freigegeben · meist innerhalb von ein bis zwei Stunden', grp: 'aktiv' },
    { kid: 'mia', f: 'Englisch', t: 'Unit 3 · Vokabeln und Grammatik', d: null, st: ['blue', 'Angefordert'], spin: true, note: 'vor 10 Min. · meist innerhalb von ein bis zwei Stunden fertig', cancel: true, grp: 'aktiv' },
    { kid: 'mia', f: 'Mathe', t: 'Brüche und Prozentrechnung', d: 'Mo, 14. Dez.', st: ['blue', 'In Arbeit · Übung 3 ist dran'], prog: [2, 5], go: 'ziel', act: 'Ansehen', grp: 'aktiv' },
    { kid: 'mia', f: 'Deutsch', t: 'Kommas und das/dass', d: 'November', st: ['', 'Abgeschlossen'], grp: 'fertig' }
  ].filter(Boolean);
  const kf = sub('bk', 'alle'), sf = sub('bs', 'wartet');
  return { all: items, list: items.filter(b => (kf === 'alle' || b.kid === kf) && b.grp === sf) };
}

function pBloecke() {
  const { all, list } = blockCards(), kf = sub('bk', 'alle');
  const card = b => '<div class="bcard"><div class="hd">' + av(b.kid, 'sm') + '<span class="tx"><b>' + KIDS[b.kid].name + ' · ' + b.f + '</b><span class="muted small" style="display:block">' + b.t + (b.d ? ' · ' + b.d : '') + '</span></span></div>' +
    '<div style="margin-top:10px;display:flex;align-items:center;gap:8px">' + (b.spin ? '<span class="spin" style="width:18px;height:18px;margin:0" aria-hidden="true"></span>' : '') + '<span class="pill ' + b.st[0] + '">' + b.st[1] + '</span></div>' +
    (b.prog ? segs(b.prog[0], b.prog[1]) : '') + (b.note ? '<p class="muted small" style="margin:8px 0 0">' + b.note + '</p>' : '') +
    (b.go || b.cancel ? '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' + (b.go ? '<button class="btn ' + (b.grp === 'wartet' ? 'primary' : 'tinted') + '" data-go="' + b.go + '" data-kid="' + b.kid + '">' + b.act + '</button>' : '') +
      (b.cancel ? toastBtn('plain', 'Anfrage zurückziehen', 'Fragt einmal nach. Geht nur in den ersten 30 Minuten und solange der Lerntrainer noch nicht angefangen hat – der Block wird zurückgebucht.') : '') + '</div>' : '') + '</div>';
  const n = g => all.filter(b => b.grp === g && (kf === 'alle' || b.kid === kf)).length;
  return '<div style="display:flex;align-items:center;gap:12px;margin-top:8px"><h1 class="h1" style="margin:0;flex:1">Übungsblöcke</h1>' + (S.dev !== 'phone' ? '<button class="btn primary" data-go="neu">' + ic('plus') + 'Neuer Übungsblock</button>' : '') + '</div>' +
    '<p class="muted" style="margin:6px 0 14px">Wünsche deiner Kinder, angeforderte und laufende Blöcke.</p>' +
    fchips('bk', [['alle', 'Alle Kinder'], ['mia', 'Mia'], ['ben', 'Ben']], 'alle') +
    segc('bs', [['wartet', 'Wartet auf dich (' + n('wartet') + ')'], ['aktiv', 'Aktiv (' + n('aktiv') + ')'], ['fertig', 'Abgeschlossen']], 'wartet', 'Status') +
    (list.length ? '<div class="bgrid">' + list.map(card).join('') + '</div>' : '<div class="card placeholder"><b style="color:var(--ink)">Hier ist gerade nichts.</b><p style="margin:6px 0 0">Wünsche deiner Kinder und neue Blöcke erscheinen hier.</p></div>') +
    (S.dev === 'phone' ? '<div class="bar-bottom"><button class="btn primary wide" data-go="neu">' + ic('plus') + 'Neuer Übungsblock</button></div>' : '') +
    '<p class="info">' + ic('credits') + '<span>3 Übungsblöcke verfügbar · <button class="btn plain" style="min-height:0;padding:0;font-size:14px" data-go="abo">Abo & Blöcke</button></span></p>';
}

function matPrep(who) {
  const m = sub('mat', 'quelle'), K = who === 'kind';
  if (m === 'quelle') return '<div class="stack">' + opt('mat', 'foto', 'Foto machen', 'Seite für Seite mit der Kamera – die App schneidet das Blatt zu', '', 'camera') +
    opt('mat', 'foto', K ? 'Foto auswählen oder PDF' : 'Fotos oder PDF hochladen', K ? 'aus deinen Fotos oder Dateien, höchstens 3 Seiten' : 'aus der Mediathek oder als Datei, höchstens 20 Seiten', '', 'doc') +
    (who === 'eltern' ? opt('mat', 'text', 'Ohne Unterlagen weiter', 'Die eingetippten Themen reichen schon – Fotos machen den Block genauer', '', 'fix') : '') + '</div>';
  if (m === 'text') return '<div class="card"><b>Ohne Unterlagen</b><p class="muted small" style="margin:4px 0 0">Der Lerntrainer arbeitet mit den eingetippten Themen. Du kannst später noch Fotos hinzufügen.</p><button class="btn plain" data-sub="mat:quelle" style="padding-left:0">Doch Fotos hinzufügen</button></div>';
  const ok = sub('matok', false);
  return '<div class="split"><div>' + DOC({ masked: true, manual: sub('manual', false) }) + '</div><div>' +
    '<p class="local">' + ic('lock') + (K ? 'Noch nur auf deinem Gerät – gesendet wird erst am Ende.' : 'Noch nur auf diesem Gerät – hochgeladen wird erst beim Anfordern.') + '</p>' +
    '<div class="pages"><button class="pg" aria-pressed="true" aria-label="Seite 1, geschwärzt"><span class="b">geschwärzt</span></button><button class="pg" aria-label="Seite 2, bereit"><span class="b">bereit</span></button></div>' +
    '<div class="chips" style="margin:0 0 10px">' + ['Kamera', 'Fotos', 'Datei'].map(x => '<button class="fchip" data-toast="Fügt eine Seite hinzu (' + x + '). Sie wird auf dem Gerät zugeschnitten und geschwärzt.">+ ' + x + '</button>').join('') + '<button class="fchip" data-toast="Entfernt die gewählte Seite.">Seite entfernen</button></div>' +
    (who === 'eltern' ? '<label class="fld"><span>Was ist das?</span><select class="inp"><option>Klassenarbeit (bewertet)</option><option>Themenliste</option><option>Arbeitsblatt</option><option>Buchseiten</option><option>Sonstiges</option></select></label>' : '') +
    '<div class="card" style="margin:10px 0"><b>Automatisch geschwärzt – bitte prüfen</b><p class="muted small" style="margin:4px 0 8px">' + (K ? 'Dein gedruckter Name und die Klasse sind schwarz. Schau nach weiteren Namen – auch Lehrkraft, Schule oder Unterschrift. Handschrift findet die App oft nicht.' : 'Gefunden: gedruckter Name und Klasse. Prüf jede Seite auf weitere Namen – auch Lehrkraft, Schule, Unterschrift. Handschrift erkennt die App oft nicht.') + '</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn tinted" data-sub="manual:true">' + ic('fix') + 'Selbst schwärzen</button>' + toastBtn('tinted', 'Zuschneiden', 'Zeigt die vier Ecken des Blatts zum Verschieben (mit Lupe).') + '</div></div>' +
    check('matok', K ? 'Ich habe nachgeschaut: kein Name mehr zu sehen.' : 'Ich habe alle Seiten geprüft: Es sind keine Namen mehr zu sehen.') +
    (!ok ? '<p class="muted small" style="margin:8px 2px 0">' + (K ? 'Erst nachschauen und den Haken setzen – dann geht es weiter.' : 'Ohne diesen Haken wird nichts hochgeladen.') + '</p>' : '') + '</div></div>';
}

function pNeu() {
  const n = sub('ns', 1), kid = sub('nk', S.kid || 'mia'), K = KIDS[kid], ziel = sub('nz', 'vor'), T = 5;
  const nav = (prev, next, label, dis) => '<div class="bar-bottom">' + (prev ? '<button class="btn tinted" data-sub="ns:' + prev + '">Zurück</button>' : '') + '<button class="btn primary" style="flex:1" ' + (dis ? 'disabled' : 'data-sub="ns:' + next + '"') + '>' + label + '</button></div>';
  let h = '<div style="display:flex;align-items:center">' + back('bloecke', 'Übungsblöcke').replace('data-back="bloecke"', n > 1 ? 'data-sub="sheet:verwerfen"' : 'data-back="bloecke"') + '</div><p class="stepl">Neuer Übungsblock · Schritt ' + n + ' von ' + T + '</p>' + steps(n, T);
  if (n === 1) h += '<h1 class="h1">Für wen?</h1>' + Object.keys(KIDS).map(k => opt('nk', k, KIDS[k].name, 'Klasse ' + KIDS[k].klasse, kid)).join('') + nav(0, 2, 'Weiter');
  if (n === 2) h += '<h1 class="h1">Wofür soll ' + K.name + ' üben?</h1>' + opt('nz', 'vor', 'Für eine Klassenarbeit lernen', 'mit Datum – die wichtigsten Themen zuerst, mit Probearbeit', ziel, 'cal') + opt('nz', 'nach', 'Aus einer Klassenarbeit lernen', 'die zurückbekommene Arbeit nacharbeiten – genau die Fehler', ziel, 'fix') + opt('nz', 'thema', 'Ein Thema vertiefen', 'ohne Termin, zum Beispiel ein Thema aus dem Unterricht', ziel, 'learn') +
    (kid === 'ben' ? '<button class="opt" style="margin-top:10px" data-pre="nz:mehr" data-sub="ns:3"><span class="ic">' + ic('plus') + '</span><span class="tx"><b>Mehr zu Englisch · Simple past</b><small>nächster Block zum laufenden Ziel – baut auf der Auswertung auf</small></span></button>' : '') + nav(1, 3, 'Weiter');
  if (n === 3) h += '<h1 class="h1">Worum geht es?</h1><p class="muted" style="margin-top:-8px">Die Themen eintippen reicht schon. Fotos im nächsten Schritt machen den Block genauer.</p>' +
    '<p style="font-weight:600;font-size:14px;margin:14px 0 6px">Fach</p>' + fchips('nf', [['Mathe', 'Mathe'], ['Deutsch', 'Deutsch'], ['Englisch', 'Englisch'], ['Französisch', 'Französisch'], ['andere', 'Anderes Fach']], 'Deutsch') +
    fld('Thema', inp('Kommasetzung und wörtliche Rede')) + (ziel !== 'thema' ? fld(ziel === 'nach' ? 'Wann war die Arbeit?' : 'Wann ist die Arbeit?', inp(ziel === 'nach' ? 'Di, 1.12.2026' : 'Fr, 18.12.2026')) : '') +
    fld(ziel === 'nach' ? 'Was kam dran, was ging schief?' : 'Welche Themen kommen dran? Was fällt schwer?', area('Kommas bei Aufzählungen, Satzzeichen bei wörtlicher Rede. Bei das/dass ist sie unsicher.')) +
    '<p class="small" style="margin:0 2px"><button class="btn plain" style="min-height:0;padding:0;font-size:14px" data-toast="Öffnet das ausführliche Formular: andere Zielarten (z. B. mündliche Mitarbeit), Zielnote – ohne gleich anzufordern.">Ausführlich anlegen</button> <span class="muted">– andere Zielarten, Zielnote</span></p>' + nav(2, 4, 'Weiter');
  if (n === 4) h += '<h1 class="h1">Unterlagen</h1><p class="muted" style="margin-top:-8px">Freiwillig. Am besten die Themenliste oder die korrigierte Arbeit.</p>' + matPrep('eltern') +
    nav(3, 5, 'Weiter', sub('mat', 'quelle') === 'foto' && !sub('matok', false));
  if (n === 5) {
    h += '<h1 class="h1">Prüfen und anfordern</h1>' + kv([['Für', K.name + ', Klasse ' + K.klasse], ['Ziel', ziel === 'vor' ? 'Für eine Klassenarbeit lernen' : ziel === 'nach' ? 'Aus einer Klassenarbeit lernen' : ziel === 'mehr' ? 'Mehr zum laufenden Ziel' : 'Ein Thema vertiefen'], ['Thema', 'Deutsch · Kommasetzung und wörtliche Rede'], ['Termin', ziel === 'vor' ? 'Fr, 18. Dez.' : '–'], ['Unterlagen', sub('mat', 'quelle') === 'foto' ? '2 Seiten, geschwärzt und geprüft' : 'keine – nur eingetippte Themen'], ['Umfang', '5 Übungen à 15–30 Min., Auswertung inklusive']]) +
      sec('Kosten') + '<div class="card"><div class="kv"><span class="big">1</span><span>Übungsblock</span></div><p class="muted small" style="margin:6px 0 0">Verfügbar: 3 Übungsblöcke · danach 2. Es wird nichts extra abgebucht.</p></div>' +
      '<p class="info">' + ic('clock') + '<span>Der Lerntrainer erstellt die Übungen meist innerhalb von ein bis zwei Stunden. ' + K.name + ' sieht sie dann in der App und bekommt eine Benachrichtigung.</span></p>' +
      '<div class="bar-bottom"><button class="btn tinted" data-sub="ns:4">Zurück</button><button class="btn primary" style="flex:1" data-sub="sheet:anfordern">Anfordern – 1 Übungsblock</button></div>';
  }
  return S.dev === 'phone' ? h : '<div class="narrowform">' + h + '</div>';
}

function pFreigabe() {
  if (approved()) return back('heute', 'Heute') + '<h1 class="h1" style="margin-top:8px">Bens Wunsch</h1><div class="card"><span class="pill blue">Freigegeben</span><p style="margin:10px 0 0">Der Block für Deutsch wird erstellt – meist innerhalb von ein bis zwei Stunden. Ben sieht in seiner App „Deine Eltern haben zugestimmt“.</p><div style="margin-top:12px"><button class="btn tinted" data-go="bloecke">Zu den Übungsblöcken</button></div></div>';
  const left = '<div class="card"><div style="display:flex;gap:12px;align-items:center">' + av('ben') + '<div><b>Ben wünscht sich einen Übungsblock</b><div class="muted small">vor 2 Std. · Klasse 5</div></div></div><hr class="hr">' +
    '<p class="eyebrow">Bens Nachricht</p><p style="margin:0 0 10px;font-size:17px">„Wörtliche Rede und Kommas bei Aufzählungen. Das mit das/dass check ich nicht.“</p>' +
    '<p class="eyebrow">Fotos von Ben (2 Seiten, von Ben geschwärzt und bestätigt)</p><div class="grid2">' + DOC({ masked: true, thumb: true }) + DOC({ masked: true, thumb: true, title: 'Arbeitsblatt Kommas' }) + '</div></div>';
  const right = sec('Was entsteht') + '<div class="list">' + '<div class="kvrow"><span>Fach</span><b>Deutsch</b></div><div class="kvrow"><span>Anlass</span><b>Klassenarbeit</b></div>' +
    '</div>' + '<div style="margin-top:12px">' + fld('Titel (kannst du ändern)', inp('Kommas und wörtliche Rede')) + fld('Datum der Arbeit', inp('Fr, 18.12.2026')) + '</div>' +
    sec('Kosten') + '<div class="card"><div class="kv"><span class="big">1</span><span>Übungsblock · Auswertung inklusive</span></div><p class="muted small" style="margin:6px 0 0">Dein Guthaben: 3 Übungsblöcke · danach 2. Bezahlt wird von deinem Konto.</p></div>' +
    '<p class="info">' + ic('learn') + '<span>Bis du entscheidest, kann Ben im Lernbereich üben – zum Beispiel „das oder dass“ in Deutsch Klasse 5.</span></p>' +
    '<div class="bar-bottom"><button class="btn tinted" data-sub="sheet:ablehnen">Ablehnen</button><button class="btn primary" style="flex:1" data-sub="sheet:freigeben">Freigeben – 1 Übungsblock</button></div>';
  const head = back('heute', 'Heute') + '<h1 class="h1" style="margin-top:6px">Bens Wunsch</h1>';
  return head + (S.dev === 'phone' ? left + right : '<div class="split" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)"><div>' + left + '</div><div style="margin-top:-26px">' + right + '</div></div>');
}
function pAuswertung() {
  const g = KIDS.ben.goal;
  const lvl1 = '<div class="card"><p class="eyebrow">Auf einen Blick</p>' +
    '<div class="grid2" style="margin:8px 0 12px"><div><span class="big">5/5</span><div class="muted small">Übungen geschafft</div></div><div><span class="big">72</span><span class="muted"> Min.</span><div class="muted small">Lernzeit im Block</div></div></div>' +
    '<p style="margin:0 0 4px"><span class="tag ai">Einschätzung des Lerntrainers (KI)</span></p>' +
    '<p style="margin:8px 0 4px"><b>Gut lief:</b> regelmäßige Verben und Fragen mit „did“ – fast alles richtig.</p><p style="margin:0 0 4px"><b>Noch unsicher:</b> unregelmäßige Verben wie went, saw, took.</p><p style="margin:0"><b>Empfehlung:</b> ein weiterer Block mit Schwerpunkt unregelmäßige Verben.</p>' +
    '<p class="muted small" style="margin:10px 0 0">Die KI wertet Bens Antworten aus. Das ist eine Einschätzung, keine geprüfte Diagnose, und kann Fehler enthalten.</p></div>';
  const lvl2 = sec('Je Übung', '<span class="tag ms" style="margin-left:auto">gemessen</span>') + '<div class="list">' + g.uebungen.map((u, i) => '<div class="kvrow"><span>Übung ' + (i + 1) + ' · ' + u + '</span><b class="nw">' + g.res[i] + ' %</b></div>').join('') + '</div>' +
    '<p class="info">' + ic('doc') + '<span>Die Übungen sind unterschiedlich schwer – die Prozente lassen sich nicht direkt miteinander vergleichen. <button class="btn plain" style="min-height:0;padding:0;font-size:14px" data-toast="Öffnet alle Antworten so, wie Ben sie gesehen hat (nur lesen).">Alle Antworten ansehen</button></span></p>' +
    sec('Wo die Punkte verloren gingen', '<span class="tag ai" style="margin-left:auto">laut Auswertung</span>') + '<div class="list">' + [['Regelmäßige Verben', 9], ['Unregelmäßige Verben', 6], ['Fragen mit did', 8], ['Verneinung', 8]].map(([l, v]) => '<div class="kvrow"><span>' + l + '</span><b class="nw">' + v + ' / 10</b></div>').join('') + '</div>';
  const lvl3 = sec('Wie geht es weiter?') + '<div class="card"><p style="margin:0 0 12px">Ein neuer Block baut auf dieser Auswertung auf. Oder du schließt das Ziel ab – die Ergebnisse bleiben.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-go="neu" data-kid="ben" data-pre="nz:mehr">Nächster Block · 1 Übungsblock</button>' + toastBtn('tinted', 'Ziel abschließen', 'Fragt einmal nach: abgeschlossen, Ergebnisse bleiben, Fotos der Unterlagen werden gelöscht.') + '</div></div>' +
    sec('Frühere Blöcke') + '<div class="card muted small">Das ist der erste Block zu diesem Ziel.</div>' +
    '<p class="foot">Die Übungen und Auswertungen werden mit KI (Claude von Anthropic) erstellt und automatisch geprüft. Sie können trotzdem Fehler enthalten.</p>';
  const head = back('kind', 'Ben') + '<h1 class="h1" style="margin-top:6px">Auswertung</h1><p class="muted" style="margin:-10px 0 16px">Ben · Englisch · Simple past · Block 1</p>';
  return head + (S.dev === 'desktop' ? '<div class="cols"><div>' + lvl1 + lvl2 + '</div><div>' + lvl3 + '</div></div>' : lvl1 + lvl2 + lvl3);
}

function pFortschritt() {
  const f = sub('fk', 'familie'), who = f === 'familie' ? ['mia', 'ben'] : [f];
  const W4 = { mia: [30, 62, 48, 42], ben: [45, 30, 50, 35] }, LBL = ['KW 47', 'KW 48', 'KW 49', 'KW 50'];
  const ST = { mia: { tage: 9, ueb: 7, bl: 0, pct: 85 }, ben: { tage: 8, ueb: 5, bl: 1, pct: 83 } };
  const sum = i => who.reduce((a, k) => a + W4[k][i], 0), max = 120;
  const m = (t, v, s) => '<div class="metric"><small>' + t + '</small><b>' + v + '</b><span>' + s + '</span></div>';
  const tiles = k => { const mins = W4[k].reduce((a, b) => a + b, 0); return '<div class="metrics">' + m('Lerntage', ST[k].tage, 'Tage mit mindestens einer Übung') + m('Lernzeit', Math.floor(mins / 60) + ' Std. ' + mins % 60 + ' Min.', 'in den Übungen') + m('Übungen geschafft', ST[k].ueb, 'aus allen Blöcken') + m('Blöcke abgeschlossen', ST[k].bl, 'mit Auswertung') + '</div>'; };
  const chart = '<div class="card"><div style="display:grid;grid-template-columns:34px 1fr;gap:6px"><div style="display:flex;flex-direction:column;justify-content:space-between;height:120px;font-size:11px;color:var(--ink-soft);text-align:right;margin-top:18px"><span>120</span><span>60</span><span>0</span></div>' +
    '<div class="chart" style="grid-template-columns:repeat(4,1fr);height:auto;margin:0" role="img" aria-label="Lernzeit in Minuten je Kalenderwoche: ' + LBL.map((l, i) => l + ' ' + sum(i) + ' Minuten').join(', ') + '">' + LBL.map((l, i) => '<div style="height:auto"><b>' + sum(i) + '</b><span style="display:flex;align-items:flex-end;height:120px;width:100%;justify-content:center;border-bottom:1px solid var(--line)"><i style="height:' + Math.round(sum(i) / max * 120) + 'px"></i></span>' + l + '</div>').join('') + '</div></div>' +
    '<p class="muted small" style="margin:8px 0 0">Minuten in den Übungen je Kalenderwoche' + (who.length === 2 ? ', beide Kinder zusammen' : '') + '. Zeigt Aktivität, nicht Können.</p></div>';
  const fam = '<div class="list">' + who.map(k => '<button class="li" data-sub="fk:' + k + '">' + av(k, 'sm') + '<span class="tx"><span class="t">' + KIDS[k].name + '</span><span class="s">' + ST[k].tage + ' Lerntage · ' + ST[k].ueb + ' Übungen geschafft · ' + ST[k].bl + ' Block abgeschlossen</span></span>' + CHEV + '</button>').join('') + '</div>';
  return '<h1 class="h1" style="margin-top:8px">Fortschritt</h1>' + segc('fk', [['familie', 'Beide'], ['mia', 'Mia'], ['ben', 'Ben']], 'familie', 'Kind') +
    sec('Letzte 4 Wochen') + (who.length === 2 ? fam : tiles(f)) +
    sec('Lernzeit je Woche') + chart +
    sec('Ergebnisse je Block') + '<div class="list">' + who.map(k => { const g = KIDS[k].goal; return '<div class="kvrow"><span>' + KIDS[k].name + ' · ' + g.fach + ' · ' + g.titel + ' · Block 1 · ' + g.res.length + ' von ' + g.total + ' Übungen</span><b class="nw">' + ST[k].pct + ' %</b></div>'; }).join('') + '</div>' +
    '<p class="info">' + ic('doc') + '<span>Prozent richtig in den geschafften Übungen eines Blocks. Blöcke mit anderen Themen und Aufgaben lassen sich nicht direkt vergleichen. Keine Rangliste zwischen Geschwistern.</span></p>' +
    sec('Auswertungen') + '<div class="list">' + (who.includes('ben') ? row('auswertung', icb('doc', 'green'), 'Ben · Englisch · Simple past', 'Block 1 · gestern') : '') + (who.includes('mia') ? row('', icb('doc'), 'Mia · Mathe · Brüche', 'kommt nach Übung 5') : '') + '</div>';
}

function pAbo() {
  return back('heute', 'Heute') + '<h1 class="h1" style="margin-top:6px">Abo & Übungsblöcke</h1>' +
    (S.dev === 'desktop' ? '<div class="cols"><div>' : '') +
    '<div class="card"><p class="eyebrow">Dein Abo</p><b style="font-size:20px">Mit Übungsblöcken</b><p class="muted small" style="margin:4px 0 10px">Lernbereich, Frag den Lerntrainer und 2 Übungsblöcke im Monat · für Mia und Ben</p>' +
    '<div class="kv"><span class="big">11,99 €</span><span class="muted">im Monat</span></div><p class="muted small" style="margin:6px 0 0">9,99 € + 2 € für das zweite Kind · nächste Zahlung am 20. Dez. · monatlich kündbar</p>' +
    '<p style="margin:10px 0 0"><a class="small" href="https://de.trustpilot.com/evaluate/lerntrainer.app" style="color:var(--blue);font-weight:600;text-decoration:none">Bewerte uns auf Trustpilot ↗</a></p></div>' +
    sec('Übungsblöcke') + '<div class="card"><div class="kv"><span class="big green">3</span><span>verfügbar</span></div><p class="muted small" style="margin:6px 0 0">2 kommen jeden Monat mit dem Abo dazu und sammeln sich an. Ein Block = 5 Übungen mit Auswertung.</p></div>' +
    sec('Mehr Blöcke, einmalig') + '<div class="list">' + [['4 Blöcke', '10 €'], ['10 Blöcke', '25 €'], ['20 Blöcke', '50 €']].map(([a, b]) => '<button class="li" data-toast="Zeigt vor dem Kauf: Preis, Widerrufshinweis und Zustimmung – dann weiter zu Stripe.">' + icb('credits') + '<span class="tx"><span class="t">' + a + '</span><span class="s">2,50 € je Block</span></span><b>' + b + '</b>' + CHEV + '</button>').join('') + '</div>' +
    (S.dev === 'desktop' ? '</div><div>' : '') +
    sec('Abo ändern') + '<div class="list">' + [['Lernbereich', '2,99 €', '1,99 € + 1 € für das zweite Kind'], ['Mit KI', '7,99 €', '5,99 € + 2 € · dazu Frag den Lerntrainer und Hausaufgaben-Hilfe'], ['Mit Übungsblöcken', '11,99 €', 'dein Abo · 9,99 € + 2 € · dazu 2 Blöcke im Monat']].map(([a, b, c]) => '<button class="li" data-toast="Zeigt die Änderung mit Datum und Preis zur Bestätigung (ab der nächsten Zahlung).">' + '<span class="tx"><span class="t">' + a + '</span><span class="s">' + c + '</span></span><b class="nw">' + b + '</b>' + CHEV + '</button>').join('') + '</div>' +
    sec('Verwalten') + '<div class="list set">' + row('', icb('credits'), 'Zahlungsmittel und Rechnungen', 'bei Stripe') + row('', icb('doc'), 'Verlauf', 'Käufe, Abos, verbrauchte Blöcke') + '</div>' +
    '<div class="list set" style="margin-top:14px">' + row('', '', 'Abo kündigen …', 'monatlich kündbar – du siehst vorher, bis wann alles läuft', '', 'danger') + row('', '', 'Vertrag widerrufen …', 'innerhalb von 14 Tagen nach dem Kauf') + '</div>' +
    (S.dev === 'desktop' ? '</div></div>' : '');
}

function sketch(i) {
  const P = [[], [['#1f6b3a', '#0d2316'], ['#237a42', '#123020']], [['#1f6b3a', '#c2185b'], ['#237a42', '#d81b60']], [['#1f6b3a', '#efe6d2'], ['#237a42', '#e6dcc4'], ['#ffffff', '#1f6b3a']]][i];
  let s = '{{FUSSBALL_BILD}}'; P.forEach(([a, b]) => { s = s.split(a).join(b); }); return s;
}
function pDesign() {
  const how = sub('dz', 'geld'), ok = sub('dok', false);
  const tl = '<ol class="tl">' + [['done', 'Ben wünscht sich ein Design', 'gestern, in seiner App'], ['now', 'Du entscheidest', 'freischalten oder ablehnen'], ['wait', 'Ben beschreibt sein Hobby', 'oder nimmt ein Foto – das Foto bleibt auf seinem Gerät'], ['wait', 'Vier Skizzen in ein bis zwei Minuten', 'Ben probiert sie in der ganzen App aus'], ['wait', 'Ben wählt eine', 'die wird groß fertig gemalt – meist 10 bis 20 Minuten']]
    .map(([c, t, s], i) => '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">' + t + '</span><br><span class="s">' + s + '</span></span><span></span></li>').join('') + '</ol>';
  const left = '<div class="card"><div style="display:flex;gap:12px;align-items:center">' + av('ben') + '<div><b>Ben wünscht sich ein eigenes Design</b><div class="muted small">Farben, Schrift, Symbole und ein großes Bild – in der ganzen App</div></div></div></div>' +
    sec('Beispiele') + '<div class="grid2"><div class="skc"><span style="padding:0">' + '{{FUSSBALL_BILD}}' + '</span><span>Beispiel: Fußball</span></div><div class="skc"><span style="padding:0">{{PFERDE_BILD}}</span><span>Beispiel: Pferde</span></div></div>' + sec('So läuft es') + '<div class="card">' + tl + '</div>';
  const right = sec('Freischalten') + '<button class="opt" disabled aria-disabled="true" style="opacity:.55"><span class="radio"></span><span class="tx"><b>Mit 4 Übungsblöcken</b><small>Du hast 3 – das reicht noch nicht</small></span></button>' + opt('dz', 'geld', 'Einmal 10 € bezahlen', 'über Stripe', how) +
    '<div style="margin-top:12px">' + check('dok', 'Ich bin einverstanden, dass „Mein Design“ sofort freigeschaltet wird. Damit endet mein Widerrufsrecht (AGB Nr. 5b).') + '</div>' +
    '<div class="bar-bottom"><button class="btn tinted" data-sub="sheet:designnein">Ablehnen</button><button class="btn primary" style="flex:1" ' + (ok ? 'data-toast="Weiter zu Stripe (10 €). Danach sieht Ben oben in seiner App: Dein Design ist freigeschaltet."' : 'disabled') + '>Weiter zu Stripe · 10 €</button></div>' +
    '<p class="muted small" style="margin:6px 2px"><span class="tag">„Ablehnen“ ist neu – braucht Freigabe</span> Heute bleibt der Wunsch stehen, bis freigeschaltet wird.</p>' +
    '<p class="info">' + ic('lock') + '<span>Ben sieht keinen Preis. Das Design gibt es für jedes Kind nur einmal.</span></p>';
  return back('heute', 'Heute') + '<h1 class="h1" style="margin-top:6px">Mein Design für Ben</h1>' + (S.dev === 'phone' ? left + right : '<div class="split"><div>' + left + '</div><div style="margin-top:-26px">' + right + '</div></div>');
}

function pKonto() {
  const g = (t, rows) => sec(t) + '<div class="list set">' + rows.join('') + '</div>';
  const cols = [
    g('Mein Konto', [row('', icb('account'), 'eltern@example.com', 'Passwort und Anmeldung')]),
    g('Familie', [row('kind', av('mia', 'sm'), 'Mia', 'Klasse 7').replace('data-go="kind"', 'data-go="kind" data-kid="mia"'), row('kind', av('ben', 'sm'), 'Ben', 'Klasse 5').replace('data-go="kind"', 'data-go="kind" data-kid="ben"'), row('', icb('plus'), 'Kind hinzufügen', ''), row('', icb('plus'), 'Elternteil einladen', 'bekommt ein eigenes Konto mit Zugriff')]),
    g('Abo & Übungsblöcke', [row('abo', icb('credits'), 'Mit Übungsblöcken', '3 Übungsblöcke verfügbar'), row('', icb('kids'), 'Weiterempfehlen', 'Link teilen – Bedingungen ansehen')]),
    g('Benachrichtigungen und Berichte', [row('', icb('bell'), 'E-Mail-Bericht', '', '<span class="val">täglich</span>'), row('', icb('bell'), 'Benachrichtigungen auf diesem Gerät', '', '<span class="tog off" role="switch" aria-checked="false"></span>')]),
    g('Geräte', [row('', icb('settings'), 'Mias iPad', 'verbunden'), row('', icb('settings'), 'Bens Handy', 'verbunden')]),
    sec('Darstellung', '<span class="tag" style="margin-left:auto">neu – braucht Freigabe</span>') + segc('ds', [['auto', 'Automatisch'], ['hell', 'Hell'], ['dunkel', 'Dunkel']], 'auto', 'Darstellung'),
    g('Datenschutz', [row('', icb('lock'), 'Meine Daten exportieren', 'ZIP mit allen Daten und Fotos'), row('', icb('doc'), 'Datenschutz und Verarbeitungsverzeichnis', '')]),
    g('Hilfe & Feedback', [row('', icb('feedback'), 'Feedback schreiben', 'mit Sternen und Text'), row('', icb('chat'), 'Kontakt', 'Formular · support@myusefulapps.net')]),
    g('Rechtliches', [row('', '', 'AGB und Widerrufsbelehrung', ''), row('', '', 'Vertrag widerrufen', ''), row('', '', 'Verträge hier kündigen', 'auch ohne Anmeldung möglich'), row('', '', 'Impressum', '')])
  ];
  const danger = '<div class="list set" style="margin-top:26px">' + row('', icb('out'), 'Abmelden', '') + '</div><div class="list set" style="margin-top:14px">' + row('', '', 'Konto löschen …', 'mit allen Kindern, Zielen und Fotos – laufende Käufe werden vorher widerrufen', '', 'danger') + '</div>';
  return '<h1 class="h1" style="margin-top:8px">Konto</h1>' + (S.dev === 'desktop' ? '<div class="cols"><div>' + cols.slice(0, 5).join('') + '</div><div>' + cols.slice(5).join('') + danger + '</div></div>' : cols.join('') + danger);
}

/* ======================= CHILD ======================= */
function kLernen() {
  const resume = '<button class="card ready" data-go="uebung" style="width:100%;text-align:left;color:inherit"><span class="ic" style="background:var(--blue);color:var(--on-blue)">' + ic('today') + '</span><span class="tx"><span class="t">' + w('unit') + ' 3 · Prozentsatz berechnen</span><span class="s">Mathe · weiter, wo du aufgehört hast</span></span>' + CHEV + '</button>';
  const o = (attrs, icon, cls, t, s, badge) => '<button class="opt" ' + attrs + '><span class="ic ' + cls + '">' + ic(icon) + '</span><span class="tx"><b>' + t + '</b><small>' + s + '</small>' + badge + '</span>' + CHEV + '</button>';
  const now = '<span class="badge-now go">sofort</span>', wait = '<span class="badge-now wait">Papa gibt frei · kommt später</span>';
  const help = '<div id="hilfe" style="scroll-margin-top:10px">' + sec('Wobei brauchst du Hilfe?') + '<p class="muted small" style="margin:-4px 2px 10px">Der Lerntrainer erklärt und fragt nach – lösen musst du selbst.</p><div class="helpgrid">' +
    o('data-go="material"', 'camera', 'amber', 'Hausaufgaben verstehen', 'Zeig deine Aufgabe mit einem Foto. Der Lerntrainer erklärt, was gefragt ist.', now) +
    o('data-scroll="lernbereich"', 'learn', '', 'Ein Thema besser verstehen', 'Lernseiten zu deinem Fach – mit Erklärungen, Beispielen und Test.', now) +
    o('data-go="wunsch" data-pre="wz:arbeit"', 'cal', '', 'Für eine Klassenarbeit lernen', 'Wünsch dir 5 Übungen zu deinen Themen.', wait) +
    o('data-go="wunsch" data-pre="wz:fehler"', 'fix', 'green', 'Aus Fehlern lernen', 'Du hast eine Arbeit zurück? Übe genau das, was schiefging.', wait) + '</div></div>';
  const blocks = '<div class="list">' + row('ziel', sic('Mathe'), 'Mathe · Brüche und Prozentrechnung', '2 von 5 geschafft · Klassenarbeit Mo, 14. Dez.') +
    row('', sic('Englisch'), 'Englisch · Unit 3', 'Papa hat zugestimmt · deine Übungen werden vorbereitet', '<span class="spin" aria-label="läuft"></span>') +
    row('', sic('Französisch'), 'Französisch · Vokabeln Unité 3', 'Dein Wunsch wartet auf Papa') + '</div>';
  const F = ['Mathe', 'Deutsch', 'Englisch', 'Französisch', 'Biologie', 'Physik', 'Geschichte', 'Erdkunde', 'Politik', 'Musik', 'Kunst'];
  const subj = '<div class="subj">' + F.map(f => '<button class="sbj" style="--sc:' + SUBJ[f][0] + '" data-toast="Öffnet die Lernseiten ' + f + ' Klasse 7 (Lernbereich bleibt unverändert).">' + '<span class="ic">' + SUBJ[f][1] + '</span><b>' + f + '</b></button>').join('') + '</div>';
  const body = sec('Weiterlernen') + resume + help + sec('Deine Übungsblöcke', '<button class="more" data-go="wunsch">Block wünschen</button>') + blocks +
    '<div id="lernbereich" style="scroll-margin-top:10px">' + sec('Lernbereich', '<span class="muted small" style="margin-left:auto">Klasse 7 · Hessen</span>') + '</div><p class="muted small" style="margin:-4px 2px 10px"><span style="color:var(--green);font-weight:700">●</span> freigeschaltet bis 9. Januar · 3 Tests gemacht</p>' + subj +
    '<p class="info">' + ic('spark') + '<span>Etwas unklar? Frag den Lerntrainer – er sieht, was auf deiner Seite steht.</span></p>';
  return '<h1 class="h1" style="margin-top:8px">Lernen</h1>' + (S.dev === 'desktop' ? '<div style="max-width:900px">' + body + '</div>' : body);
}

function kMaterial() {
  const fs = [['Mathe', 'Mathe'], ['Deutsch', 'Deutsch'], ['Englisch', 'Englisch'], ['Französisch', 'Französisch'], ['Biologie', 'Biologie'], ['Physik', 'Physik'], ['Geschichte', 'Geschichte'], ['andere', 'Anderes Fach']];
  const pick = sub('mat', 'quelle') === 'quelle';
  const h = back('lernen', 'Lernen') + '<h1 class="h1" style="margin-top:4px">Zeig deine Hausaufgabe</h1>' +
    '<p style="font-weight:600;margin:0 0 6px">Fach</p>' + fchips('hf', fs, 'Mathe') +
    '<p style="font-weight:600;margin:4px 0 6px">Wobei brauchst du Hilfe?</p>' + fchips('hn', [['weiter', 'Ich komme nicht weiter'], ['aufgabe', 'Ich verstehe die Aufgabe nicht'], ['loesung', 'Stimmt meine Lösung?']], 'weiter') +
    (pick ? '<div class="stack">' + opt('mat', 'foto', 'Foto machen', 'Seite für Seite, höchstens 3 Seiten', '', 'camera') + opt('mat', 'foto', 'Foto auswählen oder PDF', 'aus deinen Fotos oder Dateien', '', 'doc') + '</div>'
      : '<div class="split"><div>' + DOC({ masked: true, manual: sub('manual', false), title: 'Arbeitsblatt S. 42 – Prozentrechnung', lines: ['1. Berechne 25 % von 80 €.', '2. Ein Pulli kostet 40 €, jetzt 30 €. Um wie viel Prozent ist er billiger?', '3b) Wie viel Prozent sind 18 € von 60 €?'] }) + '</div><div>' +
        '<p class="local">' + ic('lock') + 'Noch nur auf deinem Gerät.</p>' +
        '<div class="pages"><button class="pg" aria-pressed="true" aria-label="Seite 1"><span class="b">Seite 1</span></button></div>' +
        '<div class="chips" style="margin:0 0 10px"><button class="fchip" data-toast="Öffnet die Kamera für die nächste Seite.">+ Seite</button><button class="fchip" data-toast="Nimmt das Foto noch einmal auf.">Neu aufnehmen</button><button class="fchip" data-toast="Entfernt die Seite.">Entfernen</button></div>' +
        '<div class="card" style="margin-bottom:10px"><b>Dein gedruckter Name ist schwarz</b><p class="muted small" style="margin:4px 0 0">Schau nach weiteren Namen – auch Lehrkraft, Schule oder Unterschrift. Handschrift findet die App oft nicht. Dann tipp auf „Selbst schwärzen“.</p><button class="btn tinted" style="margin-top:8px" data-sub="manual:true">' + ic('fix') + 'Selbst schwärzen</button></div>' +
        check('matok', 'Ich habe nachgeschaut: kein Name mehr zu sehen.') + (!sub('matok', false) ? '<p class="muted small" style="margin:6px 2px 0">Erst nachschauen und den Haken setzen – dann geht es los.</p>' : '') +
        fld('Möchtest du noch etwas dazu schreiben?', area('', 'z. B. Nummer 3b verstehe ich nicht')) + '</div></div>') +
    '<div class="bar-bottom"><button class="btn primary wide" ' + (!pick && sub('matok', false) ? 'data-go="chat"' : 'disabled') + '>Los geht’s</button></div>' +
    '<p class="muted small" style="margin:10px 2px">Die Fotos gehen ohne deinen Namen an die KI und werden nicht gespeichert. Papa und Mama sehen nur, dass du die Hilfe genutzt hast und in welchem Fach.</p>';
  return S.dev === 'desktop' ? '<div style="max-width:980px">' + h + '</div>' : h;
}

function chatMsgs() {
  return '<div class="chat">' +
    '<div class="msg me">Ich komme bei 3b nicht weiter.</div>' +
    '<div class="kirow">' + kiav() + '<div class="msg ki">In 3b sollst du den <b>Prozentsatz</b> finden: Wie viel Prozent sind 18 € von 60 €?<br><br>Tipp: Der Prozentsatz ist <span class="math">Anteil ÷ Ganzes</span>. Was ist hier der Anteil und was das Ganze?</div></div>' +
    '<div class="msg me">18 ist der Anteil und 60 das Ganze</div>' +
    '<div class="kirow">' + kiav() + '<div class="msg ki">Genau! Rechne jetzt <span class="math">18 ÷ 60</span>. Was bekommst du – und wie machst du daraus Prozent?</div></div></div>' +
    '<div class="chips" style="margin-top:14px">' + ['Gib mir einen Tipp', 'Ich verstehe es noch nicht', 'Nächste Aufgabe'].map(c => '<button class="fchip" data-toast="Schickt „' + c + '“ an den Lerntrainer.">' + c + '</button>').join('') + '<button class="fchip" data-go="wunsch" data-pre="wz:thema">Block dazu wünschen</button></div>' +
    '<div class="compose"><button class="sendb" style="background:var(--fill);color:var(--ink)" aria-label="Foto von deiner Lösung" data-toast="Foto von deiner Lösung: wird auf dem Gerät geschwärzt, du bestätigst es, dann schaut der Lerntrainer nach.">' + ic('camera') + '</button><textarea class="inp" rows="1" placeholder="Schreib deine Antwort …" aria-label="Nachricht"></textarea><button class="sendb" aria-label="Senden" data-toast="Senden – höchstens 50 Wörter pro Nachricht.">' + ic('send') + '</button></div>' +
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

function kWunsch() {
  const n = sub('ws', 1), sent = sub('wsent', false), T = 5;
  if (sent) return back('heute', 'Start') + '<h1 class="h1" style="margin-top:6px">Dein Wunsch ist unterwegs</h1><div class="card"><ol class="tl">' +
    [['done', 'Dein Wunsch wurde gesendet', 'Deutsch · Klassenarbeit am Fr, 18. Dez.'], ['now', 'Papa schaut sich deinen Wunsch an', 'Du bekommst Bescheid'], ['wait', 'Deine Übungen werden vorbereitet', ''], ['wait', 'Deine Übungen sind fertig', 'Du findest sie unter Heute']]
      .map(([c, t, s], i) => '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">' + t + '</span><br><span class="s">' + s + '</span></span><span></span></li>').join('') + '</ol></div>' +
    '<p class="info">' + ic('learn') + '<span>Du musst nicht warten: Im Lernbereich findest du „Kommasetzung“ und „das oder dass“.</span></p><button class="btn tinted" data-go="lernen">Zum Lernbereich</button>';
  const nav = (p, nx, label) => '<div class="bar-bottom">' + (p ? '<button class="btn tinted" data-sub="ws:' + p + '">Zurück</button>' : '') + '<button class="btn primary" style="flex:1" data-sub="' + (nx === 'send' ? 'wsent:true' : 'ws:' + nx) + '">' + label + '</button></div>';
  let h = back('lernen', 'Lernen').replace(/data-back="[^"]*"/, n > 1 ? 'data-sub="sheet:verwerfen"' : 'data-back="lernen"') + '<p class="stepl">Block wünschen · Schritt ' + n + ' von ' + T + '</p>' + steps(n, T);
  const wz = sub('wz', 'arbeit');
  if (n === 1) h += '<h1 class="h1">Wofür wünschst du dir Übungen?</h1>' + opt('wz', 'arbeit', 'Für eine Klassenarbeit', 'mit Datum', wz, 'cal') + opt('wz', 'fehler', 'Aus Fehlern lernen', 'nach einer zurückbekommenen Arbeit', wz, 'fix') + opt('wz', 'thema', 'Ein Thema üben', 'ohne Termin', wz, 'learn') + opt('wz', 'mehr', 'Mehr zu Mathe · Brüche', 'noch ein Block zu deinem Ziel – wenn dieser geschafft ist', wz, 'plus') + nav(0, 2, 'Weiter');
  if (n === 2) h += '<h1 class="h1">Welches Fach?</h1>' + fchips('wf', [['Mathe', 'Mathe'], ['Deutsch', 'Deutsch'], ['Englisch', 'Englisch'], ['Französisch', 'Französisch'], ['andere', 'Anderes Fach']], 'Deutsch') + (wz !== 'thema' ? fld(wz === 'fehler' ? 'Wann war die Arbeit?' : 'Wann ist die Arbeit?', inp('Fr, 18.12.2026')) : '') + nav(1, 3, 'Weiter');
  if (n === 3) h += '<h1 class="h1">Was brauchst du?</h1>' + fld('Worum geht es?', inp('Kommas und wörtliche Rede')) + fld('Was fällt dir schwer?', area('Das mit das/dass check ich nicht.')) + nav(2, 4, 'Weiter');
  if (n === 4) h += '<h1 class="h1">Fotos dazu?</h1><p class="muted" style="margin-top:-8px">Freiwillig – zum Beispiel deine Themenliste. Höchstens 6 Fotos.</p>' + matPrep('kind') + nav(3, 5, 'Weiter');
  if (n === 5) h += '<h1 class="h1">Das sieht Papa</h1>' + kv([['Wofür', wz === 'fehler' ? 'Aus Fehlern lernen' : wz === 'thema' ? 'Ein Thema üben' : wz === 'mehr' ? 'Mehr zu Mathe · Brüche' : 'Für eine Klassenarbeit'], ['Fach', 'Deutsch'], ['Wann', 'Fr, 18. Dez.'], ['Thema', 'Kommas und wörtliche Rede'], ['Deine Nachricht', '„Das mit das/dass check ich nicht.“'], ['Fotos', sub('mat', 'quelle') === 'foto' ? '2 Seiten, Name geschwärzt' : 'keine']]) +
    '<p class="info">' + ic('kids') + '<span>Papa muss deinen Wunsch erst freigeben. Danach bereitet der Lerntrainer deine Übungen vor.</span></p>' + nav(4, 'send', 'Wunsch senden');
  return S.dev === 'phone' ? h : '<div class="narrowform">' + h + '</div>';
}

function kZiel() {
  const g = KIDS.mia.goal, A = S.look === 'arcade';
  const tl = '<ol class="tl">' + g.uebungen.map((u, i) => { const c = i < g.done ? 'done' : i === g.done ? 'now' : 'wait';
    return '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">' + w('unit') + ' ' + (i + 1) + ' · ' + u + '</span><br><span class="s">' + (c === 'done' ? 'geschafft · ' + ['Mo', 'Di'][i] + ' · <button class="btn plain" style="min-height:0;padding:0;font-size:inherit" data-toast="Zeigt deine Antworten dieser Übung (nur ansehen).">Antworten ansehen</button>' : c === 'now' ? 'jetzt dran · ca. 20 Min.' : i === 3 ? 'wie eine echte Arbeit' : i === 4 ? 'letzte Probe vor der Arbeit' : 'noch offen') + '</span></span><span class="r">' + (c === 'done' ? g.res[i] + ' %' : '') + '</span></li>'; }).join('') +
    '<li class="wait"><span class="dot">' + FILL.flag.replace('<svg', '<svg width="16" height="16"') + '</span><span><span class="t">' + w('boss') + '</span><br><span class="s">Mo, 14. Dez. · noch 5 Tage</span></span><span></span></li></ol>';
  const sure = '<div class="card"><b>So sicher bist du</b><div style="margin-top:10px">' + [['Brüche kürzen', 92], ['Brüche addieren', 78]].map(([l, p]) => '<div style="display:flex;justify-content:space-between;font-size:14px;margin-top:8px"><span>' + l + '</span><b>' + p + ' %</b></div><div style="height:8px;border-radius:4px;background:var(--fill-2);margin-top:4px"><i style="display:block;height:100%;width:' + p + '%;border-radius:4px;background:' + (A ? 'var(--lime)' : 'var(--blue)') + '"></i></div>').join('') + '</div><p class="muted small" style="margin:8px 0 0">aus den geschafften ' + (A ? 'Missionen' : 'Übungen') + '</p></div>';
  const side = '<div class="card"><b>' + w('block') + '</b><p class="muted small" style="margin:4px 0 0">Block 1 · 5 ' + (A ? 'Missionen' : S.look === 'fussball' ? 'Spiele' : 'Übungen') + '. Wenn du alle geschafft hast, bekommst du deine Auswertung.</p></div>' +
    '<div style="margin-top:12px">' + sure + '</div>' +
    '<div class="card" style="margin-top:12px"><b>Etwas unklar?</b><p class="muted small" style="margin:4px 0 8px">Frag den Lerntrainer zu deinem Block – oder direkt in der Übung, dann sieht er die Aufgabe.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn tinted" data-ai="open">Hier fragen</button><button class="btn tinted" data-go="uebung">In ' + w('unit') + ' 3 fragen</button><button class="btn tinted" data-toast="Öffnet die Lernseite „Prozentrechnung“ Klasse 7.">Lernseiten</button></div></div>';
  return back('lernen', 'Lernen') + '<p class="eyebrow" style="margin-top:6px">Mathe · Klasse 7</p><h1 class="h1">Brüche und Prozentrechnung</h1>' +
    '<div class="' + (S.dev === 'phone' ? '' : 'kgrid') + '"><div><div class="card">' + tl + '<button class="btn primary wide" data-go="uebung" style="margin-top:8px">' + w('los') + ' · ' + w('unit') + ' 3</button></div></div>' +
    '<div style="margin-top:' + (S.dev === 'phone' ? '14px' : '0') + '">' + side + '</div></div>';
}

function kFortschritt() {
  const A = S.look === 'arcade';
  const m = (t, v, s) => '<div class="metric"><small>' + t + '</small><b>' + v + '</b><span>' + s + '</span></div>';
  return '<h1 class="h1" style="margin-top:8px">' + (A ? 'Deine Stats' : 'Dein Fortschritt') + '</h1>' +
    '<div class="metrics">' + m('Serie', '2 Tage', 'hintereinander geübt') + m(w('pts'), A ? '360 XP' : '1560', A ? 'Level 6' : 'gesammelt') + m(A ? 'Missionen' : S.look === 'fussball' ? 'Spiele' : 'Übungen', '7', 'geschafft') + m('Aufgaben gelöst', '200', 'in allen Übungen') + m('Richtig', '76 %', 'über alle Übungen') + m('Lernzeit', '3 Std.', 'in 4 Wochen') + '</div>' +
    sec(w('week')) + '<div class="card"><div class="week">' + DAYS.map((d, i) => '<span>' + d + '<i class="' + (KIDS.mia.week[i] ? 'y' : i === 2 ? 't' : '') + '">' + (KIDS.mia.week[i] ? ic('check') : '') + '</i></span>').join('') + '</div></div>' +
    sec('Deine Ziele') + '<div class="list">' + row('ziel', sic('Mathe'), 'Mathe · Brüche und Prozentrechnung', '2 von 5 geschafft') + row('', sic('Deutsch'), 'Deutsch · Kommas und das/dass', 'abgeschlossen · 2 Blöcke') + '</div>' +
    sec('Deine Auswertung') + '<div class="card"><p style="margin:0 0 6px"><span class="tag ai">vom Lerntrainer (KI)</span></p><p style="margin:0">Deutsch, Block 2: Super gemacht! Kommas bei Aufzählungen sitzen. Bei „das“ oder „dass“ hilft dir die Ersatzprobe: Kannst du „dieses“ oder „welches“ sagen? Dann „das“.</p></div>' +
    sec(w('rew')) + rewards();
}

function kProfil() {
  const L = [['heft', 'Heft mit Stickern'], ['arcade', 'Arcade'], ['fussball', 'Mein Design']];
  const design = S.look === 'fussball' ? row('', icb('design'), 'Dein Design „Rasen“ ist an', 'Du kannst jederzeit zu Heft oder Arcade wechseln') : row('design', icb('design'), 'Deine vier Skizzen sind fertig', 'Probier sie aus und such dir eine aus');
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
  const st = [['done', 'Konto erstellt', 'E-Mail bestätigt'], ['done', 'Erstes Kind angelegt', 'Mia, Klasse 7'], ['done', 'Klasse und Lehrplan', 'Hessen, Gymnasium G9'], ['now', 'Gerät verbinden', 'Link an Mias Handy oder Tablet schicken – oder erst einmal selbst ansehen'], ['wait', 'Erster Lernschritt', 'eine kostenlose Lernseite öffnen – ein Übungsblock ist dafür nicht nötig']];
  return '<h1 class="h1" style="margin-top:8px">Willkommen</h1><p class="muted" style="margin:-8px 0 16px">Noch zwei Schritte, dann kann Mia loslegen. Meist dauert das keine fünf Minuten.</p>' +
    '<div class="card"><ol class="tl">' + st.map(([c, t, s], i) => '<li class="' + c + '"><span class="dot">' + (c === 'done' ? ic('check') : i + 1) + '</span><span><span class="t">' + t + '</span><br><span class="s">' + s + '</span></span><span></span></li>').join('') + '</ol></div>' +
    '<div class="bar-bottom"><button class="btn primary" style="flex:1" data-toast="Zeigt den Verbindungslink mit Code – teilen oder kopieren.">Gerät verbinden</button><button class="btn tinted" data-toast="Öffnet die Schüler-App so, wie Mia sie sieht (nur lesen).">Erst ansehen</button></div>' +
    '<p class="info">' + ic('learn') + '<span>Im Startmonat sind Lernbereich, Frag den Lerntrainer und zwei Übungsblöcke ohne Zahlungsdaten dabei.</span></p>';
}
function rewards() {
  if (S.look === 'arcade') return '<div class="card"><div class="lvl"><span class="badge">6</span><span class="bar"><small><span>Level 6</span><span>60 / 300 XP</span></small><i><b></b></i></span></div><p class="muted small" style="margin:10px 0 0">Noch 240 XP bis Level 7 · 10 XP je richtige Antwort, 20 je Mission</p></div>';
  const ico = S.look === 'fussball' ? FILL.ball : FILL.star;
  return '<div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>7 gesammelt</b><span class="muted small">2 diese Woche</span></div><div class="rew">' + Array.from({ length: 7 }, () => '<span class="stk got">' + ico + '</span>').join('') + '</div><p class="muted small" style="margin:8px 0 0">Für jede geschaffte ' + w('unit') + ' gibt es einen neuen.</p></div>';
}
/* What the chat window sees on each page (prototype data). Today the Lerntrainer only answers on Lernseiten,
   in Übungen and in the homework help – everything here except 'chat' is NEW and needs the owner's approval. */
const CTX = {
  heute: () => ({ seite: 'Heute', sieht: w('unit') + ' 3 · Prozentsatz berechnen · Klassenarbeit Mathe am Mo, 14. Dez.',
    hallo: 'Hallo Mia! Ich sehe deinen Plan für heute: ' + w('unit') + ' 3 – Prozentsatz berechnen. Die Mathe-Arbeit ist in 5 Tagen. Was möchtest du wissen?',
    fragen: [['Was ist ein Prozentsatz?', 'Der Prozentsatz sagt, wie viel von 100 etwas ist. Bei „18 € von 60 €“ fragst du: Wie viel Prozent sind die 18 €? Dafür rechnest du <span class="math">Anteil ÷ Ganzes</span>. Was ist hier der Anteil – und was das Ganze?'],
      ['Wie lerne ich bis zur Arbeit?', 'Du hast noch 5 Tage und 3 ' + (S.look === 'arcade' ? 'Missionen' : S.look === 'fussball' ? 'Spiele' : 'Übungen') + ': heute die 3, dann die 4 – die ist wie eine echte Arbeit – und die 5 als letzte Probe. Eine pro Tag reicht. Bei „Brüche addieren“ warst du noch unsicher (78 %) – schau dir dazu im Lernbereich die Lernseite an.'],
      ['Was kommt in ' + w('unit') + ' 3 dran?', 'Du rechnest aus, wie viel Prozent ein Teil vom Ganzen ist – zum Beispiel bei Rabatten. Die Lösungen verrate ich dir nicht. Aber in der ' + w('unit') + ' kannst du mich bei jeder Aufgabe fragen – dann sehe ich genau die Aufgabe.']] }),
  lernen: () => ({ seite: 'Lernen', sieht: 'deine Übungsblöcke und der Lernbereich Klasse 7',
    hallo: 'Hier siehst du deine Übungsblöcke und alle Fächer für Klasse 7. Wobei kann ich dir helfen?',
    fragen: [['Was soll ich heute üben?', 'Am wichtigsten ist Mathe: Die Arbeit ist am Montag und ' + w('unit') + ' 3 wartet auf dich. Danach kannst du im Lernbereich Prozentrechnung wiederholen. Dein Englisch-Block wird gerade vorbereitet.'],
      ['Wo finde ich Prozentrechnung?', 'Im Lernbereich unter Mathe, Klasse 7. Dort gibt es Erklärungen, Beispiele und einen kleinen Test. Auf der Lernseite kannst du mich auch direkt fragen.'],
      ['Was ist mit meinem Französisch-Wunsch?', 'Dein Wunsch wartet noch auf Papa. Wenn er zustimmt, bereitet der Lerntrainer 5 Übungen vor. Bis dahin kannst du Vokabeln im Lernbereich üben.']] }),
  ziel: () => ({ seite: w('block'), sieht: 'Mathe · Brüche und Prozentrechnung · 2 von 5 geschafft',
    hallo: 'Ich sehe deinen Block: 2 von 5 geschafft. Brüche kürzen sitzt schon gut (92 %), bei Brüche addieren hakt es noch (78 %).',
    fragen: [['Warum war Brüche addieren schwerer?', 'In ' + w('unit') + ' 2 hast du ein paar Mal die Nenner einfach addiert. Brüche addierst du erst, wenn sie gleichnamig sind. Weißt du noch, wie du sie gleichnamig machst?'],
      ['Gib mir eine Übung dazu', 'Gern! Probier diese:' + '<span class="aufg"><b>Rechne: <span class="math">1/3 + 1/6</span></b><span class="aopts">' + ['2/9', '1/2', '2/6'].map(x => '<button class="fchip" data-toast="Wird im Chat geprüft – so wie heute bei „Frag den Lerntrainer“.">' + x + '</button>').join('') + '</span><small>Tipp: Mach die Brüche zuerst gleichnamig.</small></span>'],
      ['Was kommt in ' + w('unit') + ' 4?', w('unit') + ' 4 ist eine Probearbeit: Aufgaben wie in der echten Klassenarbeit. So merkst du, was schon sitzt und was du noch üben solltest.']] }),
  fortschritt: () => ({ seite: S.look === 'arcade' ? 'Deine Stats' : 'Dein Fortschritt', sieht: '7 geschafft · 76 % richtig · Auswertung Deutsch, Block 2',
    hallo: 'Ich sehe deinen Fortschritt: 7 geschafft, 76 % richtig. Und deine Auswertung aus Deutsch.',
    fragen: [['Erklär mir meine Auswertung', 'Kurz gesagt: Kommas bei Aufzählungen kannst du. Bei „das“ und „dass“ hilft dir die Ersatzprobe. Willst du sie an einem Satz ausprobieren?'],
      ['Wie geht die Ersatzprobe?', 'Setz für „das“ einmal „dieses“ oder „welches“ ein. Passt es, schreibst du „das“. Passt es nicht, ist es meist „dass“. Probier: „Ich glaube, da_ es heute regnet.“ Was passt?'],
      ['Woran soll ich arbeiten?', 'Am meisten bringt dir gerade Mathe: Brüche addieren (78 %). In Deutsch übst du ab und zu „das“ und „dass“.']] }),
  profil: () => ({ seite: 'Profil', sieht: 'Aussehen, Mein Design und Benachrichtigungen',
    hallo: 'Hier stellst du deine App ein. Frag mich, wenn du etwas nicht findest.',
    fragen: [['Wie ändere ich das Aussehen?', 'Tipp oben unter „Aussehen“ auf Heft, Arcade oder dein Design. Das ändert nur, wie die App aussieht – deine Punkte bleiben.'],
      ['Was passiert mit meinen Daten?', 'Dein Vorname geht nie an die KI, und Fotos werden vorher geschwärzt. Mehr steht unter „Was passiert mit meinen Daten?“.']] }),
  design: () => ({ seite: 'Mein Design', sieht: 'deine vier Skizzen',
    hallo: 'Du kannst jede Skizze in der ganzen App ausprobieren, bevor du eine nimmst.',
    fragen: [['Was passiert, wenn ich eine nehme?', 'Dann malt der Lerntrainer sie groß und mit allen Details fertig – meist 10 bis 20 Minuten. Farben, Spiel und Wörter bleiben so. Aussuchen geht nur einmal.']] })
};
function aiPanel() {
  const pg = S.scr.kid, ha = pg === 'chat', C = (CTX[pg] || (() => ({ seite: TITLES.kid[pg] || 'diese Seite', sieht: TITLES.kid[pg] || 'diese Seite', hallo: 'Frag mich zu dem, was du gerade siehst.', fragen: [] })))();
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const head = '<div class="aih">' + kiav() + '<div style="flex:1"><b>Lerntrainer KI</b><div class="muted small">' + (ha ? 'zu deiner Hausaufgabe · Mathe' : 'zur Seite „' + C.seite + '“') + '</div></div><button class="icbtn" data-ai="close" aria-label="Chat schließen">' + X + '</button></div>';
  if (ha) return '<section class="aip" role="dialog" aria-label="Lerntrainer KI – Hausaufgabe">' + head + '<div class="aib"><p class="ctx">' + ic('doc') + '<span>Ich sehe: <b>Arbeitsblatt S. 42</b> – 3 Aufgaben, Name geschwärzt</span></p>' + chatMsgs() + '<div style="text-align:center;margin-top:10px"><button class="btn plain" data-sub="sheet:chatende">Hilfe beenden</button></div></div></section>';
  const bub = (who, h) => who === 'me' ? '<div class="msg me">' + h + '</div>' : '<div class="kirow">' + kiav() + '<div class="msg ki">' + h + '</div></div>';
  const asked = ((S.sub.conv || {})[pg] || []);
  const conv = asked.map(q => typeof q === 'number' ? bub('me', C.fragen[q][0]) + bub('ki', C.fragen[q][1])
    : bub('me', esc(q)) + '<div class="kirow">' + kiav() + '<div class="msg ki sim">Im Prototyp gibt es hier keine echte Antwort. Der Lerntrainer würde sich auf „' + C.seite + '“ beziehen, erklären und nachfragen – aber keine Aufgabe für dich lösen.</div></div>').join('');
  const left = C.fragen.map((f, i) => asked.includes(i) ? '' : '<button class="fchip" data-ai="q:' + i + '">' + f[0] + '</button>').join('');
  return '<section class="aip" role="dialog" aria-label="Lerntrainer KI – Fragen zu dieser Seite">' + head + '<div class="aib">' +
    (S.sub.haChat ? '<button class="card ready" data-go="chat" style="width:100%;text-align:left;color:inherit;margin-bottom:12px"><span class="ic">' + ic('chat') + '</span><span class="tx"><span class="t">Deine Hausaufgabe läuft</span><span class="s">Mathe · Arbeitsblatt S. 42 – weiter fragen</span></span>' + CHEV + '</button>' : '') +
    '<p class="ctx">' + ic('today') + '<span>Ich sehe: <b>' + C.seite + '</b> – ' + C.sieht + '</span></p>' +
    '<div class="chat">' + bub('ki', C.hallo) + conv + '</div>' +
    (left ? '<div class="chips" style="margin-top:14px">' + left + '</div>' : '') +
    '<div class="compose"><button class="sendb" style="background:var(--fill);color:var(--ink)" aria-label="Hausaufgabe mit Foto zeigen" data-go="material">' + ic('camera') + '</button><textarea class="inp" rows="1" maxlength="400" placeholder="Frag etwas …" aria-label="Deine Frage"></textarea><button class="sendb" aria-label="Senden" data-ai="send">' + ic('send') + '</button></div>' +
    '<p class="ephem">Der Lerntrainer erklärt und fragt nach – lösen musst du selbst. Er kann sich irren. Nichts davon wird gespeichert.</p>' +
    '<p class="pnote"><b>Prototyp · neu</b> Fragen zu „' + C.seite + '“ gibt es heute nicht. Der Lerntrainer antwortet bisher nur auf Lernseiten, in Übungen und bei der Hausaufgaben-Hilfe. Braucht deine Freigabe.</p>' +
    '</div></section>';
}
const SHEETS = {
  verwerfen: () => '<h3>Eingaben verwerfen?</h3><p>Was du bisher eingegeben hast, geht verloren. Fotos wurden noch nicht hochgeladen.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn primary" style="flex:1" data-sub="sheet:">Weiter bearbeiten</button><button class="btn tinted" data-back="heute">Verwerfen</button></div>',
  chatende: () => '<h3>Hilfe beenden?</h3><p>Das Gespräch und die Fotos werden gelöscht. Nichts davon wird gespeichert.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn primary" style="flex:1" data-sub="sheet:">Weiter fragen</button>' + '<button class="btn tinted" data-ai="end">Beenden</button>' + '</div>',
  designnein: () => '<h3>Bens Wunsch ablehnen?</h3><p>Ben sieht in seiner App, dass es das Design gerade nicht gibt. Es wird nichts bezahlt. Er kann es später noch einmal wünschen.</p><p class="muted small">Neu – diese Möglichkeit gibt es heute noch nicht und braucht eine Freigabe.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1" data-sub="sheet:">Ablehnen</button></div>',
  anfordern: () => '<h3>Übungsblock anfordern?</h3><p>Für ' + KIDS[sub('nk', S.kid || 'mia')].name + ': Deutsch · Kommasetzung und wörtliche Rede. Kostet 1 Übungsblock – danach hast du 2.</p><p class="muted small">Die Fotos werden jetzt hochgeladen (geschwärzt). Zurückziehen geht in den ersten 30 Minuten.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1" data-go="bloecke" data-done="Angefordert – der Lerntrainer erstellt die Übungen.">Anfordern</button></div>',
  freigeben: () => '<h3>Bens Wunsch freigeben?</h3><p>Deutsch · Kommas und wörtliche Rede · Klassenarbeit am Fr, 18. Dez. Kostet 1 Übungsblock von deinem Konto – danach hast du 2.</p><p class="muted small">Ben sieht danach „Deine Eltern haben zugestimmt“. Die Übungen kommen meist innerhalb von ein bis zwei Stunden.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1" data-sub="approved:true">Freigeben</button></div>',
  ablehnen: () => '<h3>Wunsch ablehnen?</h3><p>Ben sieht in seiner App, dass der Wunsch abgelehnt ist. Seine Fotos werden gelöscht. Es wird nichts abgebucht.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Abbrechen</button><button class="btn primary" style="flex:1;background:var(--red)" data-sub="sheet:">Ablehnen</button></div>',
  skizze: () => '<h3>Diese Skizze nehmen?</h3><p>Das geht nur einmal. Der Lerntrainer malt sie jetzt groß fertig – meist 10 bis 20 Minuten. Du kannst so lange ganz normal üben.</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn tinted" data-sub="sheet:">Noch nicht</button><button class="btn primary" style="flex:1" data-sub="sheet:" data-done="Deine Skizze wird fertig gemalt.">Ja, diese</button></div>'
};
