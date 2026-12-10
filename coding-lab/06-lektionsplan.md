# Coding Lab – Lektionsplan „Block Challenge“ (Lektion 1–10)

Stand 10.12.2026 · Inkrement 2 · Grundlage: Spec Abschnitt 4, 5, 10, 13 und Empfehlung aus Gutachten B (05-bewertung.md). Dieser Plan legt fest, was das Kind je Lektion schreibt, was der Lerntrainer fertig liefert, welches Konzept dazukommt und wie geprüft wird. Wer Lektion 3–10 schreibt (Inkrement 4), hält sich an diesen Plan; Abweichungen kommen hierher zurück.

Die Musterlösung, also das fertige Spiel in Kinder-Schreibweise, liegt im Produkt-Repo als Daten in `src/coding/kurse/block-challenge-spiel.js` (Inkrement 2): je Lektion der neue Code (`neu`), die ersetzten Lerntrainer-Funktionen (`ersetzt`) und die Lösung der ✎-Zonen. Ein Test setzt Lektion 1 bis 10 nacheinander zusammen und prüft nach jeder Lektion das Verhalten.

## 1. Das fertige Spiel

Ein Spiel mit fallenden Blöcken, ganz in JavaScript, das das Kind Stück für Stück selbst baut.
- Ein Stein fällt im Takt von `tempo` Millisekunden.
- ← → bewegen, ↑ dreht, ↓ lässt ihn einen Schritt schneller fallen, die Leertaste lässt ihn ganz fallen.
- Am Rand und auf liegenden Blöcken bleibt er stehen. Eine Drehung klappt nur, wenn Platz ist; an der Wand probiert das Spiel ein Feld daneben.
- Volle Reihen verschwinden, der Rest rutscht nach. Punkte nach der eigenen Regel, alle paar Reihen ein neues Level, das schneller ist.
- Passt ein neuer Stein nicht mehr hinein: Game Over. Enter oder der Knopf ↻ startet neu.
- Touch: Knöpfe unter dem Spielfeld mit den Kennungen `links`, `rechts`, `drehen`, `runter`, `ganzrunter`, `neustart`. Ein Knopf erscheint erst, wenn der Code ihn benutzt.

**Eigene Identität (Spec 16):** Kein Wort „Tetris“, keine Original-Farben je Form, keine Musik, keine Logos. Der Lerntrainer liefert nur 5 Formen; das Kind erfindet weitere (3–5 Blöcke). Das Spielfeld hat die Größe, die das Kind wählt (Start 10 × 16).

### Wer schreibt was
| Name | Lektion | Wer | Zweck |
|---|---|---|---|
| `spielname`, `spalten`, `zeilen`, `hintergrund`, `rasterFarbe`, `blockFarbe` | 1 | **Kind** (Werte) | Aussehen und Größe |
| `stein` = `{ x, y, farbe }` | 2 | **Kind** (Werte) | der Spielstein; ab Lektion 7 mit `form` |
| `bewege(dx, dy)` | 3 | Lerntrainer, ersetzt in 6, 7, 9 | die einzige Stelle, die den Stein verschiebt |
| `nachRechts()` | 3 | Lerntrainer | Vorlage |
| `nachLinks()` | 3 | **Kind** | Gegenrichtung |
| Tasten-Code `keydown`, Knöpfe `rechts`/`links` | 4 | Lerntrainer-Gerüst + **Kind** | Steuerung |
| `tempo` | 5 | **Kind** (Wert) | Millisekunden je Schritt |
| `fallen()`, `uhr = setInterval(fallen, tempo)` | 5 | Lerntrainer; `fallen` ersetzt in 6, 8, 9 | Spielschleife |
| Taste ↓ → `fallen()` | 5 | **Kind** | schneller fallen |
| `leereReihe()`, `neuesSpielfeld()`, `spielfeld` | 6 | Lerntrainer | Spielfeld als Liste von Reihen, 0 = leer |
| `passt(x, y)` | 6 | Lerntrainer-Gerüst + **Kind** (Bedingungen) | Kollision eines Felds |
| `festsetzen()`, `neuerStein()` | 6 | Lerntrainer; ersetzt in 7 (und `neuerStein` in 9) | Stein bleibt liegen, neuer Stein |
| `formen`, `farben` | 7 | Lerntrainer-Start + **Kind** (eigene Form) | Formen als 2D-Arrays |
| `steinPasst()`, `gedreht()`, `drehen()` | 7 | Lerntrainer; `drehen` ersetzt in 9 | ganzer Stein, Drehung mit Wandprüfung |
| Taste ↑ → `drehen()` | 7 | **Kind** | Drehen per Taste |
| `reiheVoll(y)` | 8 | Lerntrainer-Gerüst + **Kind** (Bedingung) | volle Reihe erkennen |
| `reihenAbraeumen()`, `ganzRunter()` | 8 | Lerntrainer | abräumen, ganz runter |
| Leertaste → `ganzRunter()` | 8 | **Kind** (Profi) | ganz fallen lassen |
| `punkte`, `reihenGesamt`, `level`, `vorbei`, `startTempo` | 9 | Lerntrainer | Spielzustand |
| `punkteFuer(reihen)`, `reihenProLevel`, `schneller` | 9 | **Kind** (eigene Regel) | Punkte und Schwierigkeit |
| `zaehlen()`, `spielVorbei()`, `neustart()`, Enter/↻ | 9 | Lerntrainer | Level, Game Over, Neustart |
| `meinTest()` und alle Werte | 10 | **Kind** | eigene Regel mit Test, Personalisierung |

## 2. Regeln für alle Lektionen

### Code von Lektion zu Lektion
- Lektion N beginnt mit dem **geprüften Code des Kindes aus Lektion N−1**. Der neue Code des Lerntrainers (`neu`) kommt unten dazu.
- **Code des Kindes wird nie überschrieben.** Dazu zählen ✎-Zonen und jede Zeile, die das Kind geändert hat (Herkunft „von dir“).
- **Lerntrainer-Funktionen darf eine spätere Lektion ersetzen** (`ersetzt: ['bewege', …]`). Ersetzt wird die ganze Funktion an ihrer alten Stelle, aber nur, wenn alle ihre Zeilen noch „vom Lerntrainer“ sind. Hat das Kind sie geändert, bleibt seine Fassung als Kommentar stehen („Deine Fassung aus Lektion …“), die neue kommt darunter, und die Lektion zeigt einen Hinweis. Nichts geht verloren.
- Erklärungen zu neuen Lerntrainer-Funktionen stehen als Kommentar **in** der Funktion, damit sie beim Ersetzen mitwandern.
- ✎-Zonen: Eine Kommentarzeile mit ✎ bis zur nächsten Leerzeile ist gelb („hier bist du dran“). In leeren Funktionen steht `// dein Code`, damit die Zone bis zur schließenden Klammer reicht.
- **Kein Begriff und kein Code-Konzept erscheint, bevor es erklärt wurde** (Pablo 10.12.2026). Gilt für Schritte, Kriterien, Rückmeldungen, Fehlermeldungen (fehler.js je Lektion), Hilfe-Texte, Spur und Startcode-Kommentare. Liste mit Lektion je Begriff: `src/coding/kurse/block-challenge/begriffe.js`, Tabelle in `docs/coding-lab.md`, geprüft von `test/coding-lektionen.test.mjs`. Früher darf ein Begriff nur stehen, wenn das Kind ihn selbst in seinen Code geschrieben hat.
- „Code geändert“ (Schritt 5) zählt erst, wenn sich in einer ✎-Zone **dieser** Lektion etwas ändert; Kommentare zählen nicht (10.12.2026).

### Vom Ändern zum Selberschreiben
| Lektion | Was das Kind tut |
|---|---|
| 1–2 | Werte ändern (Zahlen, Texte, Objekt) |
| 3 | eine Funktion nach Vorlage schreiben (eine Zeile) |
| 4 | Ereignis-Code nach Muster ergänzen, eigene Taste wählen |
| 5 | eigenen Ereignis-Code ganz schreiben, Tempo begründen |
| 6 | Bedingungen selbst formulieren, Reihenfolge beachten |
| 7 | Daten entwerfen (eigene Form als 2D-Array) und eine Taste verbinden |
| 8 | Bedingung in einer Schleife schreiben |
| 9 | eine eigene Regel-Funktion mit Rückgabewert |
| 10 | eigene Regel einbauen und mit einem eigenen Test belegen |

### Was die Sandbox nachbildet (Inkrement 3)
Der Code des Kindes läuft in einem Worker ohne DOM. Nachgebildet wird nur, was das Spiel braucht. Im exportierten Spiel (Inkrement 6) ist es echtes DOM mit denselben Namen.
- `document.addEventListener("keydown" | "keyup", f)` mit `ereignis.key`, `ereignis.code`, `ereignis.repeat`, `ereignis.preventDefault()`; ebenso `removeEventListener`.
- `document.getElementById(id)` für die Knopf-Kennungen oben (sonst `null`); `.addEventListener("click", f)`. `pointerdown`, `touchstart` und `mousedown` gelten wie `click`.
- `setInterval`, `setTimeout`, `clearInterval`, `clearTimeout`: höchstens 20 gleichzeitig, nicht schneller als alle 16 ms.
- `Math.random()`; `console.log`.
- Nichts anderes: kein `window`, kein echtes `document`, kein Netz und kein Speicher. Ein anderer Ereignis-Name wie `"keypress"` gibt eine verständliche Fehlermeldung.

### Was das Spielfeld zeigt
Gelesen wird nur über die Namen, nie über den Code-Text. Jeder Wert geht durch `werte.js`.
| Name | Wirkung |
|---|---|
| `spielname`, `spalten`, `zeilen`, `hintergrund`, `rasterFarbe`, `blockFarbe` | Titel, Größe (4–30), Farben |
| `stein.x`, `stein.y`, `stein.farbe`, `stein.form` | Stein; ohne `form` ein einzelner Block |
| `spielfeld[y][x]` | 0 = leer, Farbe als Text = Block (sonst `blockFarbe`) |
| `punkte`, `level` | Anzeige über dem Spielfeld |
| `vorbei` | `true` → „Game Over“-Schild mit Hinweis auf Enter/↻ |

- Bis Lektion 2 zeichnet der Lerntrainer zur Deko ein paar liegende Blöcke. Ab Lektion 3 ist das Feld leer bis auf den Stein, ab Lektion 6 zeigt es `spielfeld`.
- Achsen mit Koordinaten gibt es in Lektion 2–6.
- Das Spiel läuft bei jedem Lauf neu. Es pausiert, wenn die Spiel-Ansicht verdeckt ist (Handy, Tablet hochkant) oder die Seite im Hintergrund liegt.
- **Touch-Knöpfe als Steuerkreuz** (Pablo 10.12.2026, Testbetrieb): oben ↻ `neustart` (abgesetzt), Mitte ◀ `links` · ⟳ `drehen` · ▶ `rechts`, unten ▼ `runter` und daneben ⤓ `ganzrunter`. Feste Plätze – ein Knopf, den der Code noch nicht hat, lässt seinen Platz frei. Mind. 56 px. Das Feld ist so hoch, dass Feld und Kreuz ohne Scrollen passen; auf dem Tablet quer steht das Kreuz neben dem Feld. Gleich im Einstieg und in den Lektionen.
- Jedes Bild trägt einen **Anlass** für die Kette unter dem Spiel: `takt` (mit `ms` = echte Pause des Zeitgebers und `anzahl` = Takte seit dem letzten Bild), `taste` / `knopf` (mit `funktionen` = Namen der aufgerufenen Listener, z. B. `nachRechts`), `rufe`, `weiter`. Ein Takt verdrängt im selben Bild keinen Tastendruck.

### Prüfungen (Spec 10)
- Geprüft wird **nur am Verhalten**. Dafür startet ein eigener Lauf im Prüfmodus der Sandbox.
  - Die Uhr ist **virtuell**: Zeitgeber laufen nur, wenn die Prüfung die Uhr vorstellt.
  - Der Zufall ist fest (Startwert der Prüfung). Damit ist jede Prüfung deterministisch und dauert Millisekunden.
- Schritte einer Prüfung: `setze` (Wert setzen), `rufe` (Funktion aufrufen, mit `gib: true` auch die Rückgabe), `taste` (keydown), `knopf` (click), `uhr` (virtuelle Zeit in ms vorstellen), `lies` (alle Werte).
- Jede Schreibweise, die sich richtig verhält, zählt. Prüfungen setzen den Zustand selbst (z. B. `stein`, `spielfeld`) und hängen nicht von Zufall oder Zeit ab.
- Rückmeldung in vier Fragen wie in Lektion 1–2. Laufzeitfehler in einer geprüften Funktion zeigen die Code-Zeile.
- Jede Herausforderung hat **Pflicht-Kriterien** und höchstens einen **Profi-Bonus** (freiwillig).

### Look und Belohnung (Spec 11, ohne eigene Währung)
Das Coding Lab ist **immer im Arcade-Look** der Schüler-App (Pablo 10.12.2026: „It should always use arcade mode“), egal welchen Look das Kind sonst hat. Der Look des Geräts (`lt-look`) bleibt unverändert. Belohnung nur auf dem Gerät (`src/look-punkte.js`); am Server, bei Credits und in der Auswertung ändert sich nichts.
- **XP mit Level-Leiste** (300 XP je Level), jede geschaffte Lektion ist eine geschaffte **Mission**. Keine Sticker.
- **XP:** 20 je geschaffter Lektion (wie eine Übung), 10 je Pflicht-Kriterium und 10 für den Profi-Bonus. Jedes zählt einmal.
- Wo: Missions-Karte am Ende der Lektion („Mission geschafft“) und im Kursweg.

### Einstieg „Das baust du“
- Beim ersten Öffnen und jederzeit aus dem Kursweg läuft die Musterlösung als spielbares Spiel. Sie läuft in derselben Sandbox wie der Code des Kindes und hat Tasten und Touch-Knöpfe.
- Daneben stehen die 10 Meilensteine.
- Text: „So kann dein Spiel am Ende aussehen – du programmierst es selbst, Zeile für Zeile.“

## 3. Die Lektionen

Je Lektion: Konzept · Kind schreibt · Lerntrainer liefert · Herausforderung mit Verhaltensprüfung · Visualisierung · Meilenstein. Code in Kinder-Schreibweise: `let`, deutsche Namen, Semikolon, zwei Leerzeichen Einrückung. Zeitziel je Lektion 20–30 Minuten, mit Kindern zu messen (Inkrement 8).

### Lektion 1 – Dein erstes Spielfeld (fertig, Prototyp)
- **Neu:** Programmieren, JavaScript, Variablen, Zahlen und Strings, Hex-Farben.
- **Kind schreibt:** Werte in den Zonen (Name, Größe, Farben).
- **Lerntrainer liefert:** den ganzen Startcode (`L1_CODE`).
- **Herausforderung:** eigenes Farbschema. Pflicht:
  - eigener Name (1–30 Zeichen, nicht „Block Challenge“)
  - eigene Farben für `hintergrund` und `blockFarbe`
  - Kontrast ≥ 3 : 1
  - Größe 6–20 × 8–24 als Zahlen
- **Visualisierung:** Regler ↔ Code-Zeile ↔ Mini-Spielfeld; Variablen-Tafel.
- **Meilenstein:** Mein erstes Spielfeld.

### Lektion 2 – Dein erster Spielstein (fertig, Prototyp; neu: Bewegung)
- **Neu:** Koordinaten, x/y ab 0, Objekte, Raster.
- **Kind schreibt:** `x` und `y` im Objekt `stein`.
- **Lerntrainer liefert:** `let stein = { x: 4, y: 2, farbe: blockFarbe };`
- **Herausforderung:** Stein ins Feld rechts unten. Pflicht: Größe gültig, `stein` Objekt mit Zahlen, x = letzte Spalte, y = letzte Zeile. Profi: Die Sandbox führt den Code mit anderer Größe noch einmal aus; nur `spalten - 1` / `zeilen - 1` besteht.
- **Visualisierung:**
  - Koordinaten am Rand, antippbare Felder, Mini-Raster.
  - **Neu (Inkrement 2):** „▼ Fallen lassen“ im Spiel. Der Lerntrainer lässt den Stein Feld für Feld fallen, und y zählt sichtbar hoch (`stein.y = stein.y + 1`), bis er unten auf einem Block oder am Boden liegt. Danach steht er wieder dort, wo der Code des Kindes ihn hinsetzt.
  - Ändert das Kind x oder y (Live), gleitet der Stein Feld für Feld an die neue Stelle.
  - Beides ist eine Vorschau auf Lektion 5 und ausdrücklich „vom Lerntrainer“.
- **Hinweise gestuft (10.12.2026):** Liegt der Stein außerhalb, meldet die Live-Meldung vor dem ersten Prüfen nur „außerhalb des Spielfelds“, ohne Bereich. Nach dem ersten nicht bestandenen Prüfen erklärt die Rückmeldung das Prinzip (Zählen ab 0, die letzte Spalte ist eins kleiner als `spalten`) ohne Zahl. Den Bereich mit Zahlen gibt es erst nach dem zweiten nicht bestandenen Prüfen.
- **Meilenstein:** Mein erster Spielstein.

### Lektion 3 – Bring deinen Spielstein in Bewegung
- **Neu:** Funktionen, Aufruf, Parameter, Werte ändern (`stein.x = stein.x + dx`).
- **Lerntrainer liefert (`neu`):**
```js
// Lektion 3 – Bring deinen Spielstein in Bewegung
// Der Stein startet oben in der Mitte: spalten / 2. Bei 9 Spalten ergibt das
// 4.5 (Kommazahlen schreibt JavaScript mit Punkt) – Math.floor rundet ab, auf 4.
stein.x = Math.floor(spalten / 2);
stein.y = 0;

// Eine Funktion ist ein Befehl mit Namen. Diese hier schiebt den Stein.
function bewege(dx, dy) {
  // dx und dy sind Parameter: Ihre Werte kommen beim Aufruf dazu.
  // bewege(1, 0) heißt: 1 Feld nach rechts, 0 Felder nach unten.
  stein.x = stein.x + dx;
  stein.y = stein.y + dy;
}

// Ein Feld nach rechts.
function nachRechts() {
  bewege(1, 0);
}

// ✎ Schreib nachLinks(): ein Feld nach links.
function nachLinks() {
  // dein Code
}
```
- **Kind schreibt:** den Rumpf von `nachLinks()`, z. B. `bewege(-1, 0);`. Profi: eine eigene Funktion mit Parameter, `nachLinksUm(n)`, die den Stein n Felder nach links schiebt.
- **Herausforderung:** „Bring den Stein auch nach links.“ Prüfung im Prüfmodus:
  - Pflicht `funktion`: `nachLinks` ist eine Funktion.
  - Pflicht `links`: Der Lerntrainer setzt den ganzen `stein` = {x: 5, y: 3, farbe: "#ffffff"} und ruft dreimal `nachLinks()` → x = 4, 3, 2; y bleibt 3, die Farbe bleibt. Das zählt für jede Schreibweise: `bewege(-1, 0)`, `stein.x = stein.x - 1`, `stein.x -= 1`, `stein.x--`. (Mit y = 0 bestanden auch `stein.y = 0;` oder ein neues Objekt ohne Farbe – Prüfer 10.12.2026.)
  - Pflicht `rechts`: von x 5, y 3 → `nachRechts()` → x 6, y 3 (nichts kaputt gemacht; der Stein wird dafür frisch gesetzt).
  - Profi `parameter`: `nachLinksUm(3)` bei x 7, y 3 → x 4 und `nachLinksUm(1)` bei x 2 → x 1 (eine feste 3 besteht nicht); y bleibt 3. Jeder Aufruf wird einzeln bewertet, das Ziel immer vollständig genannt.
- **Visualisierung:** Funktionsaufruf-Spur. Im Spiel gibt es Knöpfe `nachLinks()` und `nachRechts()`, die die Funktion im laufenden Spiel aufrufen. Darunter erscheint jede Zeile: `nachLinks() → bewege(-1, 0) → stein.x: 5 → 4`. Ohne Rand verlässt der Stein das Feld; dann ist er als Geist mit rotem Rahmen am Rand zu sehen. Das leitet zu Lektion 6 über.
- **Meilenstein:** Mein Stein bewegt sich.

### Lektion 4 – Übernimm die Steuerung
- **Neu:** Ereignisse, Tastatur, Event-Handler. Dazu kurz `if (… === …)` als „wenn diese Taste, dann …“; ganz erklärt in Lektion 6.
  `||` und eine Bedingung, die immer wahr ist, nennen die Meldungen nur, wenn `||` im Code des Kindes steht (Begriffe erst in Lektion 6).
- **Lerntrainer liefert (`neu`):**
```js
// Lektion 4 – Übernimm die Steuerung
// Drückt jemand eine Taste, meldet der Browser ein Ereignis: "keydown".
// addEventListener heißt: Wenn dieses Ereignis kommt, rufe diese Funktion auf.
// In ereignis.key steht, welche Taste es war – zum Beispiel "ArrowRight".
document.addEventListener("keydown", function (ereignis) {
  if (ereignis.key === "ArrowRight") {
    nachRechts();
  }
  // ✎ Pfeil nach links ("ArrowLeft") soll nachLinks() aufrufen.
  //   Und such dir eine zweite Taste aus, zum Beispiel "a".
});

// Knöpfe unter dem Spielfeld – zum Tippen auf Handy und Tablet.
// Antippen meldet das Ereignis "click".
document.getElementById("rechts").addEventListener("click", nachRechts);
// ✎ Der Knopf "links" soll nachLinks aufrufen – wie bei rechts: ohne ().
```
- **Kind schreibt:** im Tasten-Code `if (ereignis.key === "ArrowLeft") { nachLinks(); }` und eine selbst gewählte Taste; außerdem `document.getElementById("links").addEventListener("click", nachLinks);`.
- **Herausforderung:** „Steuere deinen Stein mit Tasten und Knöpfen.“
  - Pflicht `pfeilLinks`: Taste ArrowLeft → x − 1.
  - Pflicht `pfeilRechts`: ArrowRight → x + 1.
  - Pflicht `eigeneTaste`: Eine weitere Taste (nicht ArrowLeft/ArrowRight) bewegt den Stein nach links oder rechts. Die Prüfung probiert Buchstaben, Ziffern und die Leertaste und nennt in der Rückmeldung die gefundene Taste.
  - Pflicht `knopfLinks`: Knopf `links` → x − 1; der Knopf erscheint dann unter dem Spiel.
  - Profi `tasteRechts`: auch für rechts eine eigene Taste, z. B. "d". Die Prüfung sucht wie bei `eigeneTaste` und nennt die Taste.
- **Visualisierung:** Ereignis-Kette im Spiel. Beim Druck auf eine Taste leuchtet nacheinander auf: `Taste ←` → `ereignis.key: "ArrowLeft"` → `if … === "ArrowLeft"` (wahr) → `nachLinks()` → neues Bild. Eine Taste ohne passendes `if` zeigt „kein if passt – nichts passiert“. Hinweis am Spiel: „Klick aufs Spielfeld, dann steuerst du mit den Tasten.“
- **Meilenstein:** Meine eigene Steuerung.

### Lektion 5 – Lass die Blöcke fallen
- **Neu:** Zeitintervalle, Wiederholung, Spielschleife, Millisekunden.
- **Lerntrainer liefert (`neu`):**
```js
// Lektion 5 – Lass die Blöcke fallen
// ✎ Tempo: Millisekunden zwischen zwei Schritten (1000 ms = 1 Sekunde).
let tempo = 800;

// Ein Schritt nach unten.
function fallen() {
  // Fällt der Stein unten heraus, beginnt er wieder oben.
  // >= heißt: größer oder gleich. (In Lektion 6 bringst du ihm bei, liegen zu bleiben.)
  bewege(0, 1);
  if (stein.y >= zeilen) {
    stein.y = 0;
  }
}

// Die Spielschleife: setInterval ruft fallen() immer wieder auf,
// alle tempo Millisekunden. In uhr steht die Nummer dieser Spielschleife.
let uhr = setInterval(fallen, tempo);

// Knopf "runter": ein Schritt schneller.
document.getElementById("runter").addEventListener("click", fallen);

// ✎ Pfeil nach unten ("ArrowDown") soll fallen() aufrufen.
```
- **Kind schreibt:** den Wert von `tempo` und Tasten-Code für ArrowDown → `fallen()`. Das darf ein neuer `addEventListener` sein oder ein weiteres `if` im Code aus Lektion 4.
- **Herausforderung:** „Mach dein Spiel doppelt so schnell – und erklär, warum.“
  - Pflicht `doppelt`: Mit virtueller Uhr fällt der Stein in 4 000 ms 10 Felder (mit 800 ms wären es 5). Gezählt werden die Schritte, nicht der Wert von `tempo`; auch `800 / 2` zählt.
  - Pflicht `runter`: Taste ArrowDown → y + 1 sofort, ohne dass Zeit vergeht.
  - Pflicht `erklaeren`: Auswahlfrage in der Herausforderung: „Warum fällt der Stein mit einer kleineren Zahl für tempo schneller?“ (Entscheidung 10.12.2026: die Frage nennt die Lösungszahl nicht). Richtig ist sinngemäß: „Eine kleinere Zahl ist eine kürzere Pause – fallen() kommt öfter dran.“ Die Takt-Demo startet mit 1000 ms, die Vorhersage fragt nach 1600 ms (→ 2 Takte in 4 s).
  - Profi `grenze`: Die Sandbox lässt Zeitgeber nicht schneller als alle 16 ms laufen. Frage: „Was passiert bei tempo = 5?“
- **Visualisierung:** Takt-Uhr. Zwei Zeitleisten nebeneinander (800 ms und das Tempo des Kindes), jeder Takt ein Punkt und darunter der Stein, der fällt. Im Spiel zählt ein Takt-Zähler `fallen() #12` mit. Regler 100–1500 ms in der Mini-Demo.
- **Meilenstein:** Meine erste Spielregel.

### Lektion 6 – Stopp! Da ist ein Hindernis
- **Neu:** Bedingungen, Wahrheitswerte (`true`/`false`), Vergleiche (`<`, `>=`, `!==`), logische Operatoren (`||`, `&&`, `!`), Rückgabewert.
- **Lerntrainer liefert (`neu`):**
```js
// Lektion 6 – Stopp! Da ist ein Hindernis
// Eine leere Reihe: eine Liste mit einer 0 für jede Spalte.
// (Wie die Schleife mit for funktioniert, lernst du in Lektion 8.)
function leereReihe() {
  let reihe = [];
  for (let x = 0; x < spalten; x++) {
    reihe.push(0);
  }
  return reihe;
}
// Das Spielfeld: eine Liste von Reihen. 0 heißt leer, eine Farbe heißt: Hier liegt ein Block.
function neuesSpielfeld() {
  let feld = [];
  for (let y = 0; y < zeilen; y++) {
    feld.push(leereReihe());
  }
  return feld;
}
let spielfeld = neuesSpielfeld();

// Passt ein Block an die Stelle x, y? Die Antwort ist true oder false.
function passt(x, y) {
  // Links aus dem Spielfeld? Dann passt es nicht.
  if (x < 0) {
    return false;
  }
  // ✎ Rechts aus dem Spielfeld? Unten aus dem Spielfeld?
  //   Liegt dort schon ein Block (spielfeld[y][x] ist nicht 0)?
  //   Schreib für jeden Fall eine Bedingung mit return false;

  // Sonst ist das Feld frei.
  return true;
}

// Der Stein bleibt liegen: Seine Farbe kommt ins Spielfeld.
function festsetzen() {
  spielfeld[stein.y][stein.x] = stein.farbe;
}

// Ein neuer Stein oben in der Mitte.
function neuerStein() {
  stein.x = Math.floor(spalten / 2);
  stein.y = 0;
}
```
- **Lerntrainer ersetzt** (`ersetzt: ['bewege', 'fallen']`):
```js
function bewege(dx, dy) {
  // Nur wenn das neue Feld passt, geht der Stein dorthin.
  // Die Antwort sagt, ob es geklappt hat: true oder false.
  if (passt(stein.x + dx, stein.y + dy)) {
    stein.x = stein.x + dx;
    stein.y = stein.y + dy;
    return true;
  }
  return false;
}
function fallen() {
  // Geht es nicht weiter nach unten (! heißt „nicht“),
  // bleibt der Stein liegen, und oben kommt ein neuer.
  if (!bewege(0, 1)) {
    festsetzen();
    neuerStein();
  }
}
```
- **Kind schreibt:** die fehlenden Bedingungen in `passt`, z. B.
  - `if (x >= spalten || y >= zeilen) { return false; }`
  - `if (spielfeld[y][x] !== 0) { return false; }`
  
  Die **Reihenfolge** zählt: Erst die Ränder prüfen, dann `spielfeld[y][x]`. Sonst gibt es außerhalb einen Laufzeitfehler; die Rückmeldung erklärt das.
- **Herausforderung:** „Vervollständige die Kollision.“
  - Pflicht `rand`: `passt` gibt `false` für (−1, 0), (spalten, 0), (0, zeilen), (spalten, zeilen).
  - Pflicht `frei`: `true` für (0, 0) und (spalten − 1, zeilen − 1) auf leerem Feld.
  - Pflicht `belegt`: Mit `spielfeld[3][2]` = Farbe → `passt(2, 3)` ist `false`, `passt(3, 3)` ist `true`.
  - Pflicht `boden`: Mit virtueller Uhr landet der Stein in der untersten Reihe (`spielfeld[zeilen-1][x]` belegt), und ein neuer Stein steht oben.
  - Pflicht `stapeln`: Auf einem liegenden Block landet der Stein direkt darüber.
  - Pflicht `waende`: 30 × ArrowLeft → x = 0; 30 × ArrowRight → x = spalten − 1.
  - Profi `obenRand`: Auch `passt(x, -1)` ist `false` (über dem Spielfeld). Das braucht eine Bedingung mit `y < 0` – am besten zusammen mit `x < 0` über `||`.
- **Visualisierung:** Nächste Position. Ein Geist zeigt, wohin der Stein beim nächsten Schritt will.
  - grün „passt“ oder rot „blockiert“ mit Grund (Rand rechts / Boden / Block)
  - dazu die Bedingung mit eingesetzten Zahlen und ihrem Wert, z. B. `x >= spalten` → `10 >= 10` → `true` → `return false`
  - Antippen eines Felds fragt `passt(x, y)` im laufenden Spiel.
- **Meilenstein:** Mein Spielfeld hat Grenzen.

### Lektion 7 – Erfinde neue Spielsteine
- **Neu:** Arrays, zweidimensionale Arrays, verschachtelte Strukturen, Drehung.
- **Lerntrainer liefert (`neu`):**
```js
// Lektion 7 – Erfinde neue Spielsteine
// Jede Form ist eine kleine Tabelle: eine Liste von Reihen. 1 = Block, 0 = leer.
// ✎ Erfinde mindestens eine eigene Form: 3 bis 5 Blöcke, die sich berühren.
let formen = [
  [[1, 1],
   [1, 1]],
  [[1, 1, 1, 1]],
  [[0, 1, 0],
   [1, 1, 1]],
  [[1, 0],
   [1, 0],
   [1, 1]],
  [[0, 1, 1],
   [1, 1, 0]]
];

// ✎ Eine Farbe je Form – in derselben Reihenfolge wie die Formen.
let farben = ["#f4a259", "#90be6d", "#4cc9f0", "#f9c74f", "#f28482"];

// Passt der ganze Stein mit dieser Form an die Stelle x, y?
function steinPasst(x, y, form) {
  // Für jeden Block der Form fragt steinPasst deine Funktion passt().
  for (let z = 0; z < form.length; z++) {
    for (let s = 0; s < form[z].length; s++) {
      if (form[z][s] === 1 && !passt(x + s, y + z)) {
        return false;
      }
    }
  }
  return true;
}

// Eine Vierteldrehung im Uhrzeigersinn.
function gedreht(form) {
  // Aus jeder Spalte (von unten nach oben gelesen) wird eine Reihe.
  let neu = [];
  for (let s = 0; s < form[0].length; s++) {
    let reihe = [];
    for (let z = form.length - 1; z >= 0; z--) {
      reihe.push(form[z][s]);
    }
    neu.push(reihe);
  }
  return neu;
}

// Drehen – aber nur, wenn der gedrehte Stein passt.
function drehen() {
  // An einer Wand probiert das Spiel auch ein Feld links und rechts daneben.
  let neu = gedreht(stein.form);
  if (steinPasst(stein.x, stein.y, neu)) {
    stein.form = neu;
  } else if (steinPasst(stein.x - 1, stein.y, neu)) {
    stein.x = stein.x - 1;
    stein.form = neu;
  } else if (steinPasst(stein.x + 1, stein.y, neu)) {
    stein.x = stein.x + 1;
    stein.form = neu;
  }
}

// Knopf "drehen" unter dem Spielfeld.
document.getElementById("drehen").addEventListener("click", drehen);

// ✎ Pfeil nach oben ("ArrowUp") soll drehen() aufrufen.

// Los geht's mit einem Stein aus deinen Formen.
neuerStein();
```
- **Lerntrainer ersetzt** (`ersetzt: ['bewege', 'festsetzen', 'neuerStein']`):
  - `bewege`: wie in Lektion 6, aber mit `steinPasst(stein.x + dx, stein.y + dy, stein.form)`.
  - `festsetzen`: Jeder Block der Form kommt ins Spielfeld (zwei Schleifen wie in `steinPasst`).
  - `neuerStein`:
    ```js
    function neuerStein() {
      // Eine zufällige Form: Math.random() gibt eine Zahl von 0 bis unter 1.
      // Fehlt die Farbe zur Form, nimmt das Spiel blockFarbe (|| heißt „oder“).
      let nr = Math.floor(Math.random() * formen.length);
      stein = {
        x: Math.floor((spalten - formen[nr][0].length) / 2),
        y: 0,
        form: formen[nr],
        farbe: farben[nr] || blockFarbe
      };
    }
    ```
- **Kind schreibt:** mindestens eine eigene Form in `formen` und ihre Farbe in `farben`, außerdem Tasten-Code ArrowUp → `drehen()`.
- **Herausforderung:** „Erfinde deinen eigenen Spielstein.“
  - Pflicht `formen`: `formen` ist eine Liste von Formen; jede Form ist rechteckig und enthält nur 0 und 1.
  - Pflicht `eigeneForm`: mindestens eine Form, die keine Drehung der 5 Startformen ist. Sie hat 3–5 Blöcke, die sich über Kanten berühren.
  - Pflicht `farbe`: Zur eigenen Form gibt es in `farben` eine gültige Farbe (nicht nur `blockFarbe`).
  - Pflicht `pfeilHoch`: Taste ArrowUp mit der eigenen Form in der Mitte → `stein.form` ist die gedrehte Form.
  - Pflicht `vierMal`: viermal ArrowUp → wieder die Ausgangsform.
  - Profi `zweiFormen`: zwei eigene Formen, die nicht durch Drehung auseinander hervorgehen.
  - Außerdem prüft die Lektion, dass das Drehen an der rechten Wand keinen Block aus dem Feld schiebt. Das ist ein Spieltest, kein Kriterium des Kindes.
- **Visualisierung:** Matrix ↔ Stein.
  - Neben dem Stein steht seine Form als Tabelle aus 0/1. Antippen einer Zelle schaltet 0/1, und die Code-Zeile dazu wird mitgebaut.
  - Beim Drehen zeigt eine Animation, wie die erste Spalte (von unten gelesen) zur ersten Reihe wird.
  - Jede 1 in der Tabelle leuchtet zusammen mit ihrem Block im Spiel auf.
- **Meilenstein:** Meine eigenen Steine.

### Lektion 8 – Räume die Reihen ab
- **Neu:** Schleifen (`for`, `while`), Array-Operationen (`push`, `unshift`, `length`), mehrere Bedingungen, Zustand ändern.
- **Lerntrainer liefert (`neu`):**
```js
// Lektion 8 – Räume die Reihen ab
// Eine for-Schleife wiederholt Code: for (let x = 0; x < spalten; x++) zählt x
// von 0 bis spalten - 1 – einmal für jedes Feld der Reihe.
// ✎ Ist die Reihe y voll? Sobald ein Feld leer ist (0), ist sie es nicht.
function reiheVoll(y) {
  for (let x = 0; x < spalten; x++) {
    // dein Code
  }
  return true;
}

// Volle Reihen weg, der Rest rutscht nach unten.
function reihenAbraeumen() {
  // Alle Reihen, die nicht voll sind, bleiben – in derselben Reihenfolge.
  // Oben kommen so viele leere Reihen dazu, wie verschwunden sind.
  // Die Antwort ist die Zahl der abgeräumten Reihen.
  let bleiben = [];
  for (let y = 0; y < zeilen; y++) {
    if (!reiheVoll(y)) {
      bleiben.push(spielfeld[y]);
    }
  }
  let weg = zeilen - bleiben.length;
  while (bleiben.length < zeilen) {
    bleiben.unshift(leereReihe());
  }
  spielfeld = bleiben;
  return weg;
}

// Ganz nach unten.
function ganzRunter() {
  // Solange bewege(0, 1) klappt, geht es weiter. Dann landet der Stein.
  while (bewege(0, 1)) {
    // bewege() macht die Arbeit – hier ist nichts mehr zu tun.
  }
  fallen();
}

// ✎ Profi: Die Leertaste (" ") soll ganzRunter() aufrufen.
```
- **Lerntrainer ersetzt** (`ersetzt: ['fallen']`): wie in Lektion 6, aber nach `festsetzen()` kommt `reihenAbraeumen();`.
- **Kind schreibt:** die Bedingung in `reiheVoll`: `if (spielfeld[y][x] === 0) { return false; }`. Im Startcode gibt `reiheVoll` immer `true` – das Spiel räumt dann jede Reihe ab, und das sieht man sofort. Profi: Leertaste → `ganzRunter()`.
- **Herausforderung:** „Lass volle Reihen verschwinden.“
  - Pflicht `voll`: Eine volle Reihe ergibt `true`.
  - Pflicht `luecke`: Eine Lücke im ersten, mittleren und letzten Feld ergibt jeweils `false`.
  - Pflicht `leer`: Eine leere Reihe ergibt `false`.
  - Pflicht `abraeumen`: Ein Spielfeld mit zwei vollen Reihen (nicht nebeneinander) und Blöcken darüber → nach `reihenAbraeumen()` stimmt das Feld genau mit der Erwartung überein, und die Antwort ist 2.
  - Pflicht `imSpiel`: Ein Balken schließt im Spiel eine Lücke in der untersten Reihe → die Reihe verschwindet.
  - Profi `leertaste`: Leertaste → der Stein liegt sofort ganz unten.
- **Visualisierung:** Reihen-Animation.
  - Die Schleife läuft Feld für Feld durch eine Reihe; `x` und `spielfeld[y][x]` stehen daneben.
  - Ein leeres Feld leuchtet rot („return false – die Reihe ist nicht voll“). Eine volle Reihe leuchtet, verschwindet, und der Rest rutscht nach.
  - Im echten Spiel blitzt eine abgeräumte Reihe kurz auf.
- **Meilenstein:** Volle Reihen verschwinden.

### Lektion 9 – Punkte, Level und Game Over
- **Neu:** Variablen hochzählen, Rechnen, kombinierte Bedingungen (`&&`), Spielzustand, `clearInterval`.
- **Lerntrainer liefert (`neu`):**
```js
// Lektion 9 – Punkte, Level und Game Over
let punkte = 0;
let reihenGesamt = 0;
let level = 1;
let vorbei = false;
let startTempo = tempo;

// ✎ Deine Punkteregel: Wie viele Punkte gibt es, wenn reihen Reihen auf einmal verschwinden?
//   Mehr Reihen auf einmal sollen mehr Punkte bringen. Erfinde deine eigene Regel!
function punkteFuer(reihen) {
  return reihen * 100;
}

// ✎ Alle wie viele Reihen kommt ein neues Level? Um wie viele ms wird es dann schneller?
let reihenProLevel = 5;
let schneller = 80;

// Zählt Punkte, Reihen und Level, nachdem ein Stein gelandet ist.
function zaehlen(reihen) {
  // Reicht die Zahl der Reihen fürs nächste Level, wird das Spiel schneller:
  // Die alte Spielschleife hört auf (clearInterval), eine neue mit kürzerem tempo beginnt.
  punkte = punkte + punkteFuer(reihen);
  reihenGesamt = reihenGesamt + reihen;
  if (reihenGesamt >= level * reihenProLevel) {
    level = level + 1;
    tempo = Math.max(100, tempo - schneller);
    clearInterval(uhr);
    uhr = setInterval(fallen, tempo);
  }
}

// Game Over: Die Spielschleife hört auf.
function spielVorbei() {
  vorbei = true;
  clearInterval(uhr);
}

// Alles auf Anfang.
function neustart() {
  spielfeld = neuesSpielfeld();
  punkte = 0;
  reihenGesamt = 0;
  level = 1;
  vorbei = false;
  tempo = startTempo;
  clearInterval(uhr);
  uhr = setInterval(fallen, tempo);
  neuerStein();
}

// Neustart mit Enter (nur nach Game Over: && heißt „und“) oder dem Knopf ↻.
document.addEventListener("keydown", function (ereignis) {
  if (ereignis.key === "Enter" && vorbei) {
    neustart();
  }
});
document.getElementById("neustart").addEventListener("click", neustart);
```
- **Lerntrainer ersetzt** (`ersetzt: ['bewege', 'fallen', 'neuerStein', 'drehen']`):
  - `bewege` und `drehen` beginnen mit `if (vorbei) { return false; }` bzw. `return;`.
  - `fallen`: zuerst `if (vorbei) { return; }`; nach dem Landen `festsetzen(); zaehlen(reihenAbraeumen()); neuerStein();`.
  - `neuerStein`: am Ende `if (!steinPasst(stein.x, stein.y, stein.form)) { spielVorbei(); }`.
  - Achtung Reihenfolge: `neuerStein()` wird schon oben in Lektion 7 aufgerufen. Dort ist das Feld leer, also wird `spielVorbei()` und damit `vorbei` nicht berührt, bevor `let vorbei` dran ist. Ein Test sichert das ab.
- **Kind schreibt:** eine **eigene** Punkteregel in `punkteFuer` (z. B. `reihen * reihen * 100` oder Bonus bei 4 Reihen), die Zahlen für Level und Tempo. Profi: eine Regel mit kombinierter Bedingung, z. B. doppelte Punkte ab Level 3 bei 4 Reihen.
- **Herausforderung:** „Erfinde deine eigenen Punkteregeln.“
  - Pflicht `null`: `punkteFuer(0)` ist 0.
  - Pflicht `mehr`: `punkteFuer(1)` bis `punkteFuer(4)` sind ganze Zahlen > 0 und werden immer größer.
  - Pflicht `eigen`: Die Regel ist eine eigene; für mindestens ein n von 1 bis 4 gilt `punkteFuer(n) !== n * 100`.
  - Pflicht `punkteImSpiel`: Eine Reihe im Spiel abräumen → `punkte` steigt um `punkteFuer(1)`.
  - Pflicht `level`: Nach `reihenProLevel` Reihen ist `level` 2, und der Stein fällt messbar schneller (virtuelle Uhr).
  - Pflicht `gameOver`: Ist das Feld oben voll, wird nach dem Landen `vorbei` = true. Danach bewegt sich nichts mehr: keine Taste, keine Zeit.
  - Pflicht `neustart`: Enter nach Game Over → `vorbei` false, `punkte` 0, Feld leer, der Stein fällt wieder.
  - Profi `kombiniert`: Eine Bedingung mit `&&` oder `||` ändert die Punkte. Geprüft am Verhalten: Dieselbe Zahl Reihen gibt in Level 1 und Level 3 verschiedene Punkte.
- **Visualisierung:** Punkte-Rechner. Eine Tabelle `reihen → punkteFuer(reihen)` für 0–4, live aus dem Code des Kindes (Ablauf `rufe` mit `gib`). Dazu eine Level-Tempo-Kurve (Level 1–10 → ms) aus `reihenProLevel` und `schneller`. Über dem Spielfeld stehen Punkte und Level, bei Game Over ein Schild „Game Over – Enter oder ↻“.
- **Meilenstein:** Mein Punktesystem.

### Lektion 10 – Dein Spiel. Deine Regeln.
- **Neu:** alles zusammen, Testen, Fehlersuche (Debugging mit `console.log`), kreatives Problemlösen.
- **Lerntrainer liefert (`neu`):**
```js
// Lektion 10 – Dein Spiel. Deine Regeln.
// ✎ Mach das Spiel zu deinem: Name, Farben, Größe, Tempo, Formen, Punkte.
//   Ideen: Weihnachten, Weltall, Ozean, Fußball, Fantasy – oder deine eigenen.
//   Bau eine eigene Regel ein, zum Beispiel einen Bonus.

// ✎ Dein Test: Gib true zurück, wenn deine Regel stimmt.
function meinTest() {
  return punkteFuer(2) > punkteFuer(1);
}
```
- **Kind schreibt:** Personalisierung an den bekannten Stellen und eine eigene Regel mit einem passenden `meinTest()`.
  - Vorlagen „Weihnachten“, „Weltall“, „Ozean“, „Fußball“, „Fantasy“ gibt es als Farb- und Namensvorschläge im Lektionstext; das Kind trägt sie selbst ein (Spec 12).
- **Herausforderung (Abschluss):** „Dein Spiel. Deine Regeln.“
  - Pflicht `spieltests`: Alle Spieltests (Abschnitt 4) bestehen mit dem Code des Kindes – auch mit eigener Größe, eigenem Tempo und eigenen Formen.
  - Pflicht `meinTest`: `meinTest()` gibt `true` zurück.
  - Pflicht `eigenerTest`: Der Test prüft wirklich etwas. Die Prüfung ändert dafür `punkteFuer` in einer Variante auf `0` und erwartet, dass `meinTest()` dann `false` sagt. Das ist dieselbe Technik wie beim Profi-Test in Lektion 2. Bezieht sich der Test auf etwas anderes, nennt die Rückmeldung das freundlich.
  - Pflicht `persoenlich`: mindestens drei eigene Werte gegenüber dem Start von Lektion 10, z. B. Name, Farben, Größe, Tempo, Formen oder Punkteregel.
  - Profi `zweiterTest`: ein zweiter Test `meinTest2()`.
- **Export (Inkrement 6):** „Spiel herunterladen“ als eine HTML-Datei.
- **Visualisierung:** Test-Liste. Jeder Spieltest mit ✓/✗ und dem Grund; eigene Tests darunter. Fehlersuche: `console.log` in der Ausgabe, Schritt-Modus (Uhr anhalten, „ein Takt“).
- **Meilenstein:** Mein fertiges Spiel.

## 4. Spieltests (Musterlösung und Lektion 10)
Sie laufen im Prüfmodus mit virtueller Uhr und festem Zufall. Jeder Test setzt Stein und Spielfeld selbst und nutzt die Größe und das Tempo aus dem Code des Kindes.

| # | Test | Erwartung |
|---|---|---|
| 1 | `feld` | `spielfeld` hat `zeilen` Reihen mit je `spalten` Feldern, am Anfang alle 0 |
| 2 | `start` | Der erste Stein liegt oben (y = 0), ganz im Feld, und hat eine Form aus `formen` |
| 3 | `links` / `rechts` | ArrowLeft / ArrowRight → x − 1 / x + 1, y bleibt |
| 4 | `wandLinks` / `wandRechts` | Am Rand bleibt der Stein stehen, kein Block verlässt das Feld |
| 5 | `fallen` | Nach `tempo` ms (virtuell) ist y um 1 größer |
| 6 | `schneller` | ArrowDown → y + 1 sofort |
| 7 | `ganzRunter` | Leertaste → der Stein landet ganz unten (nur wenn verbunden) |
| 8 | `landen` | Am Boden wird der Stein Teil des Spielfelds, oben kommt ein neuer |
| 9 | `stapeln` | Auf einem liegenden Block landet der Stein direkt darüber |
| 10 | `drehen` | ArrowUp → die Form ist die gedrehte Form |
| 11 | `drehenWand` | Drehen an der Wand schiebt keinen Block aus dem Feld; ohne Platz bleibt die Form |
| 12 | `reihe` | Eine volle Reihe verschwindet, die Reihen darüber rutschen genau eine Reihe nach unten |
| 13 | `punkte` | Für eine Reihe kommen `punkteFuer(1)` Punkte dazu |
| 14 | `level` | Nach `reihenProLevel` Reihen ist `level` 2 und der Takt kürzer |
| 15 | `gameOver` | Passt ein neuer Stein nicht → `vorbei`; danach ändert sich nichts mehr |
| 16 | `neustart` | Enter oder Knopf `neustart` → alles auf Anfang, das Spiel läuft wieder |
| 17 | `touch` | Knöpfe `links`, `rechts`, `drehen`, `runter` wirken wie die Tasten |

In `spiel.js` sind es 19 Einzeltests: Zeile 3 und 4 sind je zwei (`links`, `rechts`, `wandLinks`, `wandRechts`). `ganzRunter` ist optional – fehlt die Leertaste, zählt er nicht als Fehler. Tasten kommen als `keydown` (mit `typ`); `keyup` läuft nur durch, wenn das Kind darauf hört. Die Musterlösung besteht alle 19, und zwölf absichtlich kaputte Fassungen fallen je bei ihrem Test durch (`test/e2e-coding-spiel.cjs`). Der Test des Plans setzt außerdem Lektion 1–10 nacheinander zusammen und prüft:
- Der **Startcode** jeder Lektion läuft ohne Fehler.
- Die Pflicht-Kriterien schlagen mit dem Startcode fehl, wo das Kind noch etwas schreiben muss.
- Mit der Lösung der Zonen bestehen sie.

## 5. Offen
- Zeit je Lektion: Lektion 6, 7 und 9 sind inhaltlich die dichtesten und brauchen eher 30 als 20 Minuten. Das muss ein Kindertest zeigen (E9). Notfalls wird Lektion 7 geteilt (Formen / Drehen).
- `if` erscheint schon in Lektion 4–5 als Muster, erklärt wird es in Lektion 6. Schleifen stehen schon ab Lektion 6 im Lerntrainer-Code, erklärt in Lektion 8. Beides ist bewusst so und mit „lernst du in Lektion …“ gekennzeichnet.
- Die Drehung ist vereinfacht: Sie dreht um die linke obere Ecke und versucht an der Wand nur ein Feld daneben. Der Balken dreht sich deshalb direkt an der Wand nicht. Das ist gewollt einfach und steht so im Lektionstext.
- Export (Inkrement 6): Dieselben Namen und Knopf-Kennungen laufen dann mit echtem DOM. Der Export-Test spielt die Spieltests im exportierten Spiel nach.
