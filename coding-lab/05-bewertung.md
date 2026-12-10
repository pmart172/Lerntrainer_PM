# Coding Lab – Bewertung des Prototyps (Inkrement 1)

> **Simulierte Bewertung durch ein KI-Modell, kein Test mit Kindern.** Zwei frische, unabhängige Unteragenten am 10.12.2026: A hat die Lektionstexte gegengelesen, B hat nach Spec Abschnitt 20 bewertet. Die Noten von B stehen hier **unverändert**. Was danach behoben wurde, steht getrennt darunter. Eine neue Bewertung nach den Korrekturen gibt es noch nicht.

## Bewertung B (unverändert)
Geprüft wurde nur in Chromium; Firefox und WebKit waren nicht installiert.

| Dimension | Ziel | Note |
|---|---|---|
| Educational correctness | 10 | 7,5 |
| Beginner accessibility | 9,5 | 8,0 |
| Quality of explanations | 9,5 | 8,0 |
| Interactive visual quality | 9,5 | 7,5 |
| Motivation and enjoyment | 9,5 | 6,5 |
| Programming environment | 9,5 | 7,5 |
| AI tutoring quality | 9,5 | 6,5 |
| Finished game quality | 9,5 | 2,0 |
| Device usability | 9 | 7,5 |
| Security and privacy | Gate | **nicht bestanden** |

**Educational correctness 7,5:** Die Abfolge ist umgesetzt, geprüft wird am Verhalten.
- Falsch: Lektion 1 sagt, die Felder würden bei 6 Spalten „etwas größer gezeichnet“. Gemessen bleibt die Größe gleich (31/29/45/27 px bei 1440/1180×820/820×1180/390).
- Lektion 2: `spalten = 50` mit `x: spalten - 1` ergibt „Geschafft!“ samt Profi-Bonus, obwohl das Spiel 10 Spalten und „außerhalb“ zeigt.
- Dazu Semikolon, Hex-Ziffern, „3 : 1“ und der Profi-Regex (`let spalten = 5 + 5`).

**Beginner accessibility 8,0:** Gut sind die gelben Zonen, der Farbwähler, deutsche Farbnamen und „Raten ist erlaubt“.
- Am Handy sind „Letzte funktionierende“ und „Zurücksetzen“ fast gleiche Pfeil-Symbole ohne Beschriftung.
- Die Legende „vom Lerntrainer / von dir“ fehlt am Handy.
- Viel Text vor dem ersten Tippen; die Leiste mit 10 Schritt-Knöpfen wirkt wie ein Formular.

**Quality of explanations 8,0:** Kurz und konkret. Die Fehlermeldungen sind ein Höhepunkt: drei Arten, Zeile, Tippfehler-Vorschlag, Original aufklappbar. Abzug für die Feldgrößen-Erklärung und das Semikolon.

**Interactive visual quality 7,5:** Stark sind Achsen, Hilfslinien, Blase, Variablen-Tafel, „alt → neu“ und die synchronen Mini-Demos.
- Die Demos sind schlicht, ohne Vorhersagen-Prüfen-Moment.
- Das Spielfeld in Lektion 2 ist leer bis auf einen Stein.
- Bei 1440 px ist die Schritt-Leiste abgeschnitten (329 > 309 px).
- Das KI-Panel verdeckt am Desktop das Spiel.
- Nach einem Schreibfehler zeigt das Spielfeld den alten Stand, ohne Kennzeichnung.

**Motivation 6,5:** Gute Ansätze sind Stern, Profi-Bonus, Spielname und Farben.
- Nichts bewegt sich.
- Kein Ausblick „Das baust du“.
- Die vorhandenen Belohnungen des Lerntrainers (Punkte, Sticker, Arcade-Level) werden nicht genutzt.
- 20–30 Minuten für Lektion 1 sind vermutlich zu hoch.

**Programming environment 7,5:** CodeMirror 6 mit allem Nötigen: Live, Zurücksetzen, letzter Stand, Symbolleiste, Herkunft am Rand, rote Fehlerzeile.
- Die Fehlerbox verdeckt am Desktop die Fehlerzeile (Zeile 23).
- Die Seite friert bei sich häufenden Laufzeitfehlern ein.

**AI tutoring 6,5:** Gut sind die fünf Stufen, der knappe Kontext, der ersetzte Vorname und Diff-Vorschau mit „Übernehmen“, rückgängig machbar.
- 5 × „Noch ein Tipp“ führt ohne eigenen Versuch zur Komplettlösung, und die lässt sich übernehmen. Damit lässt sich die Herausforderung umgehen.
- Freie Fragen bekommen immer denselben Text.
- Die Tipps sind fest auf „10 Spalten“, nicht auf den Code des Kindes.
- Die Vorschlags-Chips belegen die halbe Höhe des Panels.

**Finished game 2,0:** Es gibt noch kein Spiel (so geplant). Bausteine und Gerüst sind gut.

**Device usability 7,5:** Lernen/Code/Spiel, Tablet hoch und quer, Dunkelmodus, Tipp-Flächen, Tastatur bleibt offen, Vergrößern.
- Leiste bei 1440 abgeschnitten, Titel am Handy abgeschnitten.
- Icon-Knöpfe, KI-Panel verdeckt.
- iPad-Tastatur und WebKit nie getestet.

**Security – nicht bestanden.** Die Datentrennung hält in Chromium (kein Netz, Speicher, DOM, eval oder import(); null Anfragen an den Testserver). Aber:
1. Der Wachhund wertet jede gültige Nachricht als Lebenszeichen, und `__LT_` ist im Kindercode erreichbar. `let n = 0; while (true) { __LT_.fehler(new Error('x' + n++)); }` hat den Tab abstürzen lassen, beim zweiten Mal war die Seite über 13 s nicht bedienbar.
2. Fehler aus Zeitgebern gehen ungebremst an die App, und jeder baut die Anzeige neu auf. `setInterval(() => { throw new Error('x'); }, 16)` machte die Seite über 3 s unbedienbar. Das ist ein realistischer Kinderfehler in Lektion 5.
3. Der Code wird vor dem Lauf gespeichert und startet beim Laden von selbst. Die Seite friert deshalb bei jedem Öffnen wieder ein. Raus kommt man nur über „Websitedaten löschen“, und das löscht auch `lt-device`.

Vor dem Launch:
- Lebenszeichen nur über `pong` mit der erwarteten Nummer. `__LT_` unerreichbar oder höchstens einmal nutzbar.
- Fehler und Nachrichten im Worker drosseln, die Anzeige höchstens alle ~250 ms erneuern.
- Sicherer Start: Auto-Run nur, wenn der letzte Lauf sauber war, sonst sicherer Modus.
- Eigene Adresse für die Sandbox (eigene Domain, sandboxed iframe mit Worker darin).
- WebKit und Firefox in den Sicherheitstest.
- CSP auch als HTTP-Header mit `frame-ancestors 'none'`. Mit der echten KI muss `connect-src` Supabase erlauben, und das erbt dann auch der Worker.
- Datenschutz: andere persönliche Angaben, z. B. im spielname, auf dem Server bereinigen, Regel festlegen.
- Besuchermodus (`BESUCHER.an`) und die Altersgrenze nur über `lt-kl` sind zu entscheiden; die KI braucht für Besucher eigene Limits.
- Den Export gesondert prüfen.

Für die interne Vorschau mit Pablo ist das vertretbar: Es betrifft nur das eigene Gerät, und es fließen keine Daten ab.

**Top 3:**
1. Sandbox härten und den Sicherheitstest ehrlich machen. Die Angriffe (Nachrichtenflut, werfender Zeitgeber, Neuladen) gehören fest in `test/e2e-coding-sicherheit.cjs`.
2. Richtigkeit: Feldgröße, Prüfung in Lektion 2, Semikolon, Hex. Hilfestufen 4 und 5 erst nach eigenem Versuch oder fehlgeschlagener Prüfung freigeben, bei der Komplettlösung kein „Übernehmen“.
3. Inkrement 2 zuerst: Referenzspiel, Einstieg „Das baust du“, Lektion 2 nicht leer, Belohnungen des Lerntrainers anbinden.

## Danach behoben (10.12.2026, Produkt-Repo `coding-lab`, Commit d85af5f)
| Befund aus B | Behebung | Nachweis |
|---|---|---|
| Sicherheit 1: Lebenszeichen und `__LT_` | Lebenszeichen ist nur noch ein `pong` auf den eigenen Ping. Eine Laufzeit-Schnittstelle gibt es im Kindercode nicht mehr: Die Laufzeit holt die Werte nach dem Lauf über `const __lt_api`, und die liegt während des Laufs im TDZ. Zusätzlich beendet eine Bremse den Worker bei mehr als 300 Nachrichten pro Sekunde. | Test 7a: `__LT_`-Flut → ReferenceError nach 0,5 s, Seite antwortete in 30 ms. Proben `__LT_`, `self.__LT_`, `__lt_api` blockiert. |
| Sicherheit 2: werfender Zeitgeber | Der Worker meldet höchstens 1 Fehler je 300 ms und 10 je Lauf. Nach 30 Fehlern hält er alle Zeitgeber an und erklärt das. Die App baut die Anzeige höchstens alle 250 ms neu. | Test 7b: `setInterval(throw, 16)` → Seite antwortete in ≤ 31 ms, angehalten und erklärt |
| Sicherheit 3: Neuladen friert ein | Vor jedem Lauf wird ein Merker gespeichert. Lief der Code nicht zu Ende (Endlosschleife oder Tab-Absturz), startet er beim nächsten Öffnen nicht von selbst („Sicherer Start“, Spielfeld „Noch nicht ausgeführt“). | Test 7c: nach Endlosschleife und nach simuliertem Absturz läuft nur der Startcode, Seite antwortete in 37 ms |
| Feldgröße „größer gezeichnet“ | Satz entfernt („Die einzelnen Felder bleiben gleich groß.“) | Text Lektion 1, Schritt 4 |
| `spalten = 50` besteht | Die Prüfung in Lektion 2 prüft zuerst die Größe (4–30) und nimmt das Ziel aus dem gezeichneten Spielfeld. Der Profi-Test läuft nur bei gültiger Größe. | 35 / 1×1 / 3,5 → nicht bestanden |
| Profi-Regex | Der ganze Startwert wird ersetzt (auch `5 + 5`). Lässt sich die Größe nicht ändern: „konnte ich nicht ausführen“, kein Vorwurf. | Code `pruefen()` |
| Semikolon, Hex, 3 : 1 | Texte nach Gutachten A korrigiert | Lektion 1, Schritt 2, Kriterium Kontrast |
| Icon-Knöpfe am Handy | Unter dem Symbol stehen „Letzte gute“ und „Startcode“; ab 630 px Code-Breite die volle Beschriftung | Fotos `*-390-code-*` |
| Legende am Handy | sichtbar (klein) | Fotos |
| Schritt-Leiste bei 1440 abgeschnitten | Spalten `minmax(0,1fr)`, kürzere Namen (Starten, Schauen, Aufgabe, Feedback) | Fotos `*-1440-*` |
| KI-Panel verdeckt das Spiel | Ab 900 px angedockt: Die Spalten rücken zur Seite, nichts wird verdeckt. Die Vorschläge stehen in einer scrollbaren Zeile. | Foto `L2-ki-1440-*` |
| Fehlerbox verdeckt die Fehlerzeile | Die Fehlerzeile wird beim Anzeigen in die Mitte des Editors geholt | Code `editor.js fehler()` |
| Altes Spielfeld ohne Kennzeichnung | abgedunkelt mit „Dein Code läuft gerade nicht – das Spiel zeigt den letzten Stand“ | Foto `L2-schreibfehler-*` |
| Lektion 2 leer | liegende Blöcke unten (die letzten beiden Spalten bleiben frei: dort ist das Ziel) | Fotos `L2-*` |
| 5 × Tipp → Lösung übernehmbar | Stufe 4 erst nach 1 nicht bestandenen eigenen Prüfung, Stufe 5 nach 2. Eine ganze Lösung (Stufe 5) lässt sich nie übernehmen, nur abschreiben. | Code `tutor.js freigabe` |
| Tipps fest auf 10 Spalten | Die Simulation setzt die Werte aus dem Code des Kindes ein; freie Fragen bekommen einen ehrlichen Hinweis auf die Simulation | – |
| Titel am Handy abgeschnitten | zweizeilig | Fotos |

**Bleibt offen** (nicht behoben, bewusst später):
- Eigene Adresse für die Sandbox (iframe auf eigener Site, eigener Prozess): **Launch-Bedingung**, Inkrement 3.
- WebKit/Safari und Firefox im Sicherheitstest: Launch-Bedingung (Gerätetest durch Pablo, Inkrement 3).
- CSP als HTTP-Header mit `frame-ancestors 'none'`: Inkrement 3.
- Server-seitige Bereinigung persönlicher Angaben im Code (z. B. Namen im `spielname`): Inkrement 5. Heute ersetzt das Gerät nur den Vornamen.
- Motivation: „Das baust du“-Einstieg, Bewegung im Spiel, Anbindung an Punkte, Sticker und Level der App: Inkrement 2/4.
- Zeitbedarf je Lektion: mit Kindern messen (Inkrement 8).
- Besuchermodus und Altersgrenze: Entscheidung von Pablo (E1).

## Gegenlesung A (Lektionstexte) – Stand der Umsetzung
Gesamteindruck von A: „klarer, altersgerechter und fast durchgehend am Verhalten geprüfter Einstieg“. Ton: durchgehend „du“, sachlich, nicht kindisch.

| Punkt | Inhalt | Status |
|---|---|---|
| M1 | Hex ohne Anführungszeichen (`#ff0000`) → eigene Erklärung | ✅ |
| M2 | `{ x = 4 }` → „Doppelpunkt, kein =“ (V8, Safari, Firefox) | ✅ |
| M3 | TDZ ohne Namen (Safari) → eigene Sätze, „let (oder const)“ | ✅ |
| M4 | Lektion 2 prüft gegen das gezeichnete Spielfeld | ✅ |
| S1 | Profi-Test: ganzer Startwert, kein falscher Vorwurf | ✅ |
| S2–S5 | Semikolon, Kommentar, Hex, Objekt/Eigenschaften | ✅ |
| S6, S7 | Kopfzeile Laufzeitfehler, const | ✅ |
| S8, S9 | Aufgabentexte, Tipp „objekt“ | ✅ |
| S10 | `;` im Objekt / fehlende `}` → Klammer-Satz angehängt | ✅ |
| S11 | „Code-Zeile“ statt „Zeile“ | ✅ |
| S12, S13 | Spielfeld/Feld, Farbmeldungen | ✅ |
| Kann | Strings mit `10 + 1`/`"10" + 1`, ⌘ + Enter, Live-Satz, Kontrast erklärt, Ursprung, Tippfehler, Tipp „Unexpected identifier“, `rich()` bei x < 0 und Kommazahl, 30 Zeichen, Regler 6–20, „Felder Abstand“, Safari „readonly“, TDZ mit Selbstbezug, Gerüst L3/L5 | ✅ |
| Kann | „Falls die Felder größer aussehen …“ | ⛔ nicht übernommen: B hat gemessen, dass sie gleich bleiben. Stattdessen „Die einzelnen Felder bleiben gleich groß.“ |
