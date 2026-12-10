# Coding Lab – Technische Architektur und Sicherheitsbewertung

Stand 10.12.2026 · Produkt-Repo pmart172/learntrainer, Branch `coding-lab` (deployt nirgends) · Entwickler-Kurzfassung: `docs/coding-lab.md`

## 1. Wo das Lab lebt
- Eigene Vite-Seite **`/coding/`**: `coding/index.html` + `src/coding/*.js`. Sie steht als Eintrag in `vite.config.js` und `scripts/sftp-upload.sh`. Sie lädt **kein** supabase-js und keine anderen App-Teile.
- Die Schüler-App (`src/kid.js`) zeigt ab Klasse 7 die Karte „Coding Lab“ unter „Lernen → Meine Fächer und Lernseiten“. Die Karte erscheint nicht in der Elternansicht. Die Klasse kommt aus `lt-kl`, gesetzt aus `kid_lern_status`, also aus dem neuesten Schuljahr.
- Zugang auf `/coding/`: Gerätetoken (`lt-device`) und Klasse ≥ 7 → Kind. Klasse < 7 → Hinweis „ab Klasse 7“. Ohne Token gilt der Besucher-Modus. Er ist im Prototyp **an**, damit Pablo ihn ansehen kann, und lässt sich mit einer Konstante umstellen (`BESUCHER` in `src/coding/main.js`). Die Entscheidung ist offen.
- **Wiederverwendbare Bausteine** (für Snake, Breakout …): Editor, Sandbox, Nachrichtenprüfung, Fehlertexte, Visualisierungen, Fortschritt, KI-Panel. Kursinhalt steht nur in `src/coding/kurse/block-challenge.js`: Lektionen als Daten, Spielmodell (Werte → Bild), Variablen-Tafel, Beobachtung, Prüfungen.

## 2. Editor
CodeMirror 6, nur die nötigen Pakete: `@codemirror/state`, `view`, `commands`, `language`, `lang-javascript` (davon nur `javascriptLanguage`) und `@lezer/highlight`. Basic-Setup, Autovervollständigen und Lint sind nicht dabei.
Enthalten sind: Hervorhebung, Zeilennummern, Einrücken, Rückgängig/Wiederholen, Klammer-Partner, Zeilenumbruch (Handy) und Strg+Enter für Ausführen. Dazu kommen Teile, die es nur hier gibt:
- Herkunft je Zeile: Ein Zeilenvergleich mit dem Startcode markiert grau „vom Lerntrainer“ und blau „von dir“.
- gelbe Aufgaben-Zonen unter `// ✎`
- rot markierte Fehlerzeile und kurzes Aufleuchten aus der Variablen-Tafel
- Farbfelder neben Farbwerten: Antippen öffnet den Farbwähler, und dieser ändert den Code.

Handy: eine Symbolleiste mit ⇥ ( ) { } [ ] ; = < > + − " ' . , : # ↶ ↷. Sie fügt die Zeichen an der Schreibmarke ein, und die Tastatur bleibt offen.

**Bündelgröße** der Seite: 507 KB JS, 177 KB gzip. Davon sind CodeMirror und der Lezer-JS-Parser etwa 390 KB (ca. 125 KB gzip). Unser eigener Code ist etwa 100 KB, zur Hälfte deutsche Texte. Das CSS hat 25 KB (6 KB gzip). Die Größe betrifft nur `/coding/`; die App wird nicht größer.

## 3. Sandbox (Spec 14) – Entscheidung: dedizierter Worker
**Gewählt:** Der Code des Kindes läuft in einem **Blob-Worker** (eigener Thread). Davor läuft eine feste Laufzeit (`sandbox-runtime.js`). Gezeichnet wird im Hauptthread nur aus geprüften Werten (`render.js`).

**Warum nicht ein sandboxed iframe** (`sandbox="allow-scripts"`, ohne allow-same-origin)? Ein solches iframe trennt Daten gut, läuft aber in Safari, und oft auch in Chrome bei derselben Site, **im selben Thread** wie die App. `while(true){}` friert dann die ganze Seite ein. Ein Timeout im selben Thread kann eine Schleife nicht beenden. `worker.terminate()` beendet dagegen sofort, egal was der Worker tut.

**Schutzschichten**
1. **Worker:** kein DOM, kein `localStorage`/`sessionStorage`, keine Cookies, kein `parent`/`top`. Token und Supabase-Daten liegen nur im Hauptthread und werden nie an den Worker geschickt.
2. **Sperren vor dem Kindercode, fail closed:** Entfernt werden `fetch`, XHR, WebSocket/-Stream, EventSource, WebTransport, `importScripts`, IndexedDB, Caches, BroadcastChannel, `navigator` (Locks, Storage/OPFS), Worker/SharedWorker, WebAssembly, `postMessage` (für das Kind), `close` und weitere. Sie werden in der ganzen Prototyp-Kette gelöscht und als undefinierte, nicht änderbare Eigenschaften neu gesetzt. Ist danach noch etwas da, läuft **nichts** („sperre“). Warum BroadcastChannel und Locks: supabase-js nutzt beide für die Anmeldung über Tabs hinweg. Ohne Sperre könnte fremder Code andere Tabs stören.
3. **Strenge CSP** als Meta-Tag. Der Blob-Worker erbt sie, das ist gemessen: `default-src 'none'; script-src 'self'; connect-src 'self' <Supabase>; worker-src blob:` … Damit sind `import('https://…')`, `eval`/`Function` und fremde Verbindungen blockiert. Sie gilt nur im Build, der Dev-Server bleibt ohne.
4. **Wachhund:** Ping alle 200 ms. Ohne Antwort nach 1,5 s folgt `terminate()`; das gilt vor und nach „bereit“, also auch für Zeitgeber und async-Schleifen. Danach erscheint eine verständliche Meldung, und beim nächsten Lauf startet ein neuer Worker. Dreimal hintereinander mit „Live“ → Live schaltet sich ab (Schutz gegen wiederholte Last).
5. **Größengrenzen:** Listen, `Array.from`, Typed Arrays und `ArrayBuffer` sind auf 1 Mio. Einträge begrenzt, ebenso jede Array-Methode auf zu langen Listen. Grund (gemessen): Ein einziger Befehl wie `new Array(2**31).fill(0)` lässt in Chromium den **ganzen Tab** abstürzen. Der Wachhund kann einen einzelnen nativen Befehl nicht unterbrechen. Höchstens 20 Zeitgeber, mindestens 16 ms, das Kind kann nur eigene löschen. `console.log` ist auf 60 Zeilen × 300 Zeichen begrenzt.
6. **Jede Nachricht wird geprüft** (`werte.js`). Es gibt feste Typen, Tiefe ≤ 3, Listen ≤ 40, Objekte ≤ 16 Schlüssel, Texte ≤ 200 Zeichen, kein `__proto__`/`constructor`, Namen als Bezeichner. Alles andere wird verworfen. Farben kommen nur als geprüfter Hex-Wert weiter. Texte setzt die App nur mit `textContent`, nie als HTML.
7. **Verdrängte Läufe** melden „abgebrochen“. So hängt „Prüfen“ nicht, wenn „Live“ dazwischenkommt (im Test gefunden und behoben).

**Prüfungen gegen Schummeln:** Die Herausforderungen werden aus den geprüften Werten im Hauptthread bewertet. Das Kind kann keine Nachricht fälschen, weil `postMessage` gesperrt ist. Fortschritt gibt es ohnehin nur auf dem Gerät, ohne Credits und ohne Server.

## 4. Sicherheitstests (automatisch, Playwright gegen den Build, Chromium)
`node test/e2e-coding-sicherheit.cjs`, alles grün am 10.12.2026:

| Test | Ergebnis |
|---|---|
| `while(true){}` | nach 1,7–1,9 s gestoppt, Seite antwortete währenddessen in 8–18 ms |
| `for(;;)` | nach 1,8–1,9 s gestoppt, Antwort 10–14 ms |
| async-Schleife (`while(true) await null`, hängt **nach** „bereit“) | nach 1,8–2,4 s gestoppt und gemeldet, Antwort 12–49 ms (vor dem Fix: still beendet, ohne Meldung) |
| Zeitgeber-Kette + Schleife | nach 1,7–1,9 s gestoppt |
| Neustart danach | neuer Worker, Code läuft wieder |
| 3 Endlosschleifen mit Live | Live schaltet sich ab |
| 20 Zugriffe: fetch, XHR, WebSocket, EventSource, importScripts, IndexedDB, Caches, BroadcastChannel, Locks, OPFS, localStorage, sessionStorage, document, parent, top, Worker, postMessage, eval, Function, WebAssembly | alle blockiert |
| `import('http://…')` | blockiert; der Angriffs-Server bekam **0** Anfragen |
| `new Array(2**31).fill(0)`, `length = 2**31; fill`, `Array.from({length: 2**30})`, `new Float64Array(2**30)`, Text verdoppeln | abgelehnt mit Zeile 17 und Erklärung, Tab lebt |
| Schleife füllt Speicher (100 000er-Listen) | vom Wachhund gestoppt, Tab lebt |
| 25 Zeitgeber | abgelehnt (höchstens 20) |
| 22 bösartige Nachrichten (falsche Typen, zu groß, `__proto__`, zu tief, HTML-Typ …) | alle verworfen, gültige angenommen |
| `<img onerror>`/`<script>` im Spielnamen und in `console.log` | nur als Text angezeigt, nichts ausgeführt |

**Noch nicht getestet / Restrisiken:**
- **Safari/WebKit** konnte im Container nicht laufen (keine WebKit-Abhängigkeiten). Ein Test auf iPhone und iPad ist Pflicht vor dem Launch.
- **Speicher:** Eine Schleife, die sehr schnell sehr große Blöcke anlegt, kann in den 1,5 s bis zum Stopp mehrere hundert MB belegen. In Chromium haben wir keinen Absturz gesehen, eine Garantie ist das nicht. Härtung in Inkrement 3: Der Sandbox-Worker läuft in einem iframe auf einer **eigenen Site**, z. B. `sandbox-lerntrainer.app`. Chrome legt es mit Site Isolation in einen eigenen Prozess; ein Absturz träfe dann nur das Spiel, nicht die App.
- Die CSP steht im Meta-Tag. Für die Produktion sollte sie zusätzlich als HTTP-Header kommen (`.htaccess`), dann auch mit `frame-ancestors`.
- Der **Export** (Inkrement 6) muss eigens geprüft werden: Die exportierte Datei läuft ohne Sandbox im Browser des Kindes. Sie darf deshalb nur den Code des Kindes und unsere Laufzeit enthalten, keine Tokens und keine Daten.
- **Kein Launch ohne Sicherheitstest** (Spec 14). Die volle Testreihe kommt in Inkrement 3, eine externe Prüfung empfehlen wir.

## 5. Fortschritt und Speicherung
Gespeichert wird in `localStorage` unter `lt-coding:v1`: je Lektion Code, letzte funktionierende Version, Herkunft der Zeilen, Schritt, erledigte Schritte, Vorhersage, Versuche, fertig, Profi und Live. Der Code ist auf ≤ 20 000 Zeichen begrenzt. Es gibt kein Backend und keine Kinderdaten auf dem Server.
- Nachteil: Ein neues Gerät startet bei null. Eine Synchronisierung über das Konto ist in Inkrement 6 optional: ein RPC mit Gerätetoken, Code ≤ 20 KB je Lektion, löschbar, mit Datenschutz-Text.
- Die Karte in der Schüler-App liest nur, wie viele Lektionen fertig sind.

## 6. KI-Tutor – Plan für die Server-Seite (Inkrement 5)
**Heute (Prototyp):** Panel wie in den Übungen. Ab 900 px sitzt der Knopf im Kopf, darunter als „Fragen“ in der Ansichtsleiste. Die Chips sind „Gib mir einen Tipp“ bzw. „Noch ein Tipp“, „Was bedeutet diese Fehlermeldung?“ (nur bei einem Fehler) und die Fragen der Lektion. Vorgeschlagener Code wird **nie** von selbst übernommen. „Vorschlag ansehen“ zeigt, was ersetzt oder eingefügt würde (Zeilen, alt/neu). Erst „Übernehmen“ ändert den Code, rückgängig mit ↶. Lückenbeispiele (`#______`) lassen sich nicht übernehmen. Ohne Server antwortet eine **Simulation**; sie ist als „Vorschau: simuliert“ gekennzeichnet.

**Anfrage** an die Edge Function `frag` (`src/frag.js`, gleiches Stream-Format):
```
{ art: 'code', token, kurs: 'block-challenge', lektion: 'l2', klasse, hilfestufe: 1–5, absicht: 'tipp'|'fehler'|'konzept'|'frei',
  verlauf: [{rolle, text}] (≤ 8), kontext: "<Text>" }
```
`kontext` (≤ 6 000 Zeichen; gemessen: 1 290 Zeichen in Lektion 1) enthält: Kurs, Lektion und Ziel, Konzepte, den aktuellen Schritt, den Text der Herausforderung, den letzten Prüfstand (was erfüllt ist und was nicht), die letzte Meldung (Art, Zeile, Original, Erklärung) und den **relevanten Code ≤ 4 000 Zeichen** mit Zeilennummern. Bei längerem Code nimmt der Kontext ein Fenster um die Fehlerzeile bzw. die Aufgaben-Zone.
**Nicht** dabei sind: Namen (das Gerät ersetzt den Vornamen durch `{name}`, der Server noch einmal per `ki_kind(token)`), Token im Text, Elterndaten und anderer Code als der des Kindes.

**Server (Inkrement 5):**
- `frag` bekommt die art `code` und einen eigenen System-Prompt `systemCode` mit den **5 Hilfestufen**: 1 Konzept erklären → 2 kleiner Hinweis → 3 die Zeile oder Stelle nennen → 4 Teilbeispiel mit Lücke → 5 vollständige Lösung erklären, nur nach genug angeleiteter Hilfe (Stufe vom Gerät plus Zahl der Versuche). Code-Vorschläge nur in ```js-Blöcken, mit Begründung. Den ganzen Kurs schreibt die KI nie. Alter 12–15, Schutzsatz wie bei den anderen Arten.
- Neuer Schalter `ki_schalter` bereich `coding` (Zahlen-Seite) und eine Quote `ki_quota` art `code`: Vorschlag 40 Fragen je Kind und Tag, ein Gesamtdeckel pro Tag, kostenlos, also **ohne** Abo-Prüfung (Entscheidung von Pablo).
- Verbrauch über `ki_usage.art = code`. Modell Sonnet 5.5, Effort `low`, bei Fehlern `medium`; `max_tokens` 1 200.
- Besucher, falls Pablo sie zulässt: Schlüssel `ANTHROPIC_API_KEY_FREI` mit eigener Grenze (z. B. 10 je Gerät und Tag, wie auf den Probeseiten).

## 7. Export (Spec 13) – Skizze, Umsetzung in Inkrement 6
Der Knopf „Spiel herunterladen“ erzeugt eine **einzelne HTML-Datei**. Sie enthält: die feste Spiel-Laufzeit (Zeichnen, Tasten, Touch; dieselbe API wie in der Sandbox, aber für eine normale Seite), den Code des Kindes und den Spielnamen als Titel. Externe Dateien, Tokens, Konto- und Lerntrainer-Daten sind nicht dabei.
- Die Datei läuft offline in jedem Browser. Im Kopf steht der Hinweis „Mit dem Lerntrainer Coding Lab programmiert“.
- Getrennte Prüfung: Ein Test öffnet die Datei ohne Netz (`file://`) und prüft Spiel, Tasten und Touch. Ein zweiter Test sucht in der Datei nach Token- und Namensmustern; erwartet werden keine Treffer.
- Öffentliches Teilen gibt es nicht (Spec 13/15), das wäre ein eigenes Projekt mit Moderation.

## 8. Fehlertexte (Spec 10)
Es gibt drei Arten, sichtbar unterschieden durch Farbe und Etikett:
- **Schreibfehler:** Der Code läuft gar nicht los.
- **Laufzeit:** Der Code stolpert in einer Zeile.
- **Spiel:** Der Code läuft, aber ein Wert passt nicht.

Dazu kommen „Gestoppt“ (Endlosschleife) und „Sandbox nicht bereit“. Jede Meldung zeigt die Zeile (antippbar), eine Erklärung, einen Tipp und klein die Originalmeldung. Erkannt werden die Meldungen von Chrome, Firefox und Safari. Eine eigene Prüfung von Klammern und Anführungszeichen nennt die Zeile, in der eine Klammer geöffnet und nie geschlossen wurde. Bei Tippfehlern schlägt das Lab den ähnlichsten Namen vor („Meintest du „blockFarbe“?“). Bei `let`-Variablen, die vor ihrer Zeile benutzt werden (TDZ), erklärt es, dass der Computer von oben nach unten liest.
