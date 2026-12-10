# Coding Lab – Produktkonzept und Curriculum

Stand 10.12.2026 · Inkrement 0 + 1 · Quelle: Spec von Pablo („Lerntrainer Coding Lab – Christmas Special 2026“), Vorgaben vom 10.12.2026

## Produkt in einem Satz
Kinder ab Klasse 7 lernen im Lerntrainer echtes JavaScript und programmieren Schritt für Schritt ihr eigenes Spiel mit fallenden Blöcken. Am Ende spielen sie es und können es herunterladen. Leitsatz: „Ich habe mein eigenes Spiel programmiert!“

## Entscheidungen von Pablo (gelten vor der Spec)
| Thema | Entscheidung | Datum |
|---|---|---|
| Einordnung | **Zusätzliches Fach** im Lerntrainer, nicht nur eine Aktion. Es bekommt eine eigene Karte unter „Meine Fächer“. | 10.12. |
| Zielgruppe | **ab Klasse 7** (die Spec nannte 5–9). Die Klasse kommt aus dem neuesten Schuljahr, wie bei den anderen Klassen-Grenzen. | 10.12. |
| Preis | **kostenlos** für alle Kinder ab Klasse 7 mit Konto, ohne Abo und ohne Blöcke. Die KI-Hilfe bekommt trotzdem eine Tagesgrenze und einen eigenen Schalter (`ki_schalter` bereich `coding`). | 10.12. |
| Neukunden-Angebot | Das Coding Lab **ersetzt ab dem Launch den 10-€-Amazon-Gutschein**. Bis dahin bleibt der Gutschein unverändert; wer schon einen Platz hat, behält ihn. Der Startseiten-Haken des Gutscheins wird dann zu „Coding Lab – kostenlos ab Klasse 7“. | 10.12. |
| Umfang jetzt | Inkrement 0 + 1: Machbarkeit und ein Prototyp mit **zwei** Lektionen. Danach anhalten, Pablo prüft. | 10.12. |
| Besucher ohne Konto | **offen** (siehe 04-entscheidungen.md) | – |

## Wie es in den Lerntrainer passt
- **Eigener Bereich mit Fach-Optik.** Das Lab erscheint als Fach-Karte „Coding Lab · Programmieren“ unter „Lernen → Meine Fächer und Lernseiten“, sichtbar ab Klasse 7. Es läuft aber nicht in der Fächer-Logik. Gründe:
  - `SUBJ()` steuert Wünsche, Übungsblöcke und die Hausaufgaben-Hilfe. Ein Fach „Programmieren“ dort würde Blöcke anbieten, die der Block-Generator nicht schreiben kann.
  - Die Lernseiten-Engine liefert Seiten vom Server pro Plan und Paket. Das Lab braucht dagegen Editor und Sandbox, und sein Inhalt ist Code.
  - Fortschritt und Belohnungen der Lernseiten hängen am Lehrplan. Das Coding Lab hat einen eigenen Kursweg mit 10 Lektionen.
- **Fortschritt:** Er bleibt auf dem Gerät. Die Karte zeigt „N von 10 Lektionen geschafft“. Die Fortschritts-Seite der App und die Elternansicht bekommen erst in Inkrement 6 etwas, wenn der Fortschritt mit dem Konto synchronisiert wird.
- **Belohnung:** Es gibt keine eigene Spielwährung. Pro Lektion schaltet ein Meilenstein etwas im eigenen Spiel frei (Spec 11). Punkte, XP und Sticker der App bleiben unberührt.

## Lernmethode (je Lektion zehn Schritte, Spec 4)
Konzept → Beispiel → Visualisierung → Vorhersage → Code ändern → Ausführen → Beobachten → Herausforderung → Rückmeldung → Weiter.
- **Vorhersage:** Das Kind muss sich entscheiden, Raten ist erlaubt. Auch eine falsche Antwort bekommt eine freundliche Erklärung. Danach probiert es die Sache selbst aus.
- **Beobachten:** Das Lab nennt die Änderung in Worten, z. B. „spalten: 10 → 6 · Das Spielfeld ist jetzt 6 Felder breit – schmaler.“ Dazu kommt ein Vergleich mit der Vorhersage.
- **Herausforderung:** Geprüft wird am Verhalten, deterministisch. Verschiedene richtige Lösungen zählen. Die Rückmeldung beantwortet vier Fragen: Was klappt schon? Was klappt noch nicht? Wo könnte der Fehler liegen (mit Zeile)? Was kannst du als Nächstes probieren?
- **Vom Ändern zum Selberschreiben:** In Lektion 1–2 sind gelbe Zonen markiert („hier bist du dran“). Ab Lektion 3 schreibt das Kind eigene Funktionen.
- **Eigener Code bleibt:** Lektion N beginnt mit dem geprüften Code des Kindes aus Lektion N−1 und den neuen Zeilen des Lerntrainers. Jede Zeile ist markiert: grau „vom Lerntrainer“ oder blau „von dir“.

## Curriculum „Block Challenge – Programmiere dein eigenes Spiel“
| # | Titel | Meilenstein | Konzepte | Herausforderung (Prüfung am Verhalten) | Stand |
|---|---|---|---|---|---|
| 1 | Dein erstes Spielfeld | Mein erstes Spielfeld | Programmieren, JavaScript, Variablen, Zahlen/Strings, Hex-Farben | Eigener Name; eigene Farben für hintergrund und blockFarbe; Kontrast ≥ 3 : 1; Größe 6–20 × 8–24 als Zahlen | **fertig (Prototyp)** |
| 2 | Dein erster Spielstein | Mein erster Spielstein | Koordinaten, x/y ab 0, Objekte, Raster | Stein ins Feld rechts unten (x = spalten − 1, y = zeilen − 1). Profi-Bonus: Die Sandbox führt den Code ein zweites Mal mit anderer Feldgröße aus; nur eine Rechnung mit spalten/zeilen besteht. | **fertig (Prototyp)** |
| 3 | Bring deinen Spielstein in Bewegung | Mein Stein bewegt sich | Funktionen, Parameter | nachLinks() senkt stein.x genau um 1, y bleibt; jede Schreibweise zählt (x−1, −=, −−, bewege(−1)) | Gerüst |
| 4 | Übernimm die Steuerung | Meine eigene Steuerung | Ereignisse, Tastatur, Handler | ArrowLeft → x−1; eine selbst gewählte Taste löst eine Aktion aus; Touch-Knöpfe rufen dieselben Funktionen | Gerüst |
| 5 | Lass die Blöcke fallen | Meine erste Spielregel | Intervalle, Spielschleife, Millisekunden | nach N Takten y+N; halbes Tempo = doppelte Geschwindigkeit (in Takten gemessen) | Gerüst |
| 6 | Stopp! Da ist ein Hindernis | Mein Spielfeld hat Grenzen | Bedingungen, Wahrheitswerte, Vergleiche, && / \|\| | passt(x, y) für eine Tabelle von Testfeldern; Stein bleibt am Boden liegen | Gerüst |
| 7 | Erfinde neue Spielsteine | Meine eigenen Steine | Arrays, 2D-Arrays, Drehen | eigene Form (3–5 Blöcke, zusammenhängend); viermal drehen = Ausgangsform | Gerüst |
| 8 | Räume die Reihen ab | Volle Reihen verschwinden | Schleifen, Array-Operationen | reiheVoll() für volle, fast volle und leere Reihen; Feld nach dem Abräumen = Erwartung | Gerüst |
| 9 | Punkte, Level und Game Over | Mein Punktesystem | Rechnen, Zustand, kombinierte Bedingungen | eigene Punkteregel wirkt; Game Over, wenn ein neuer Stein nicht passt; neustart() setzt zurück | Gerüst |
| 10 | Dein Spiel. Deine Regeln. | Mein fertiges Spiel | alles zusammen, Testen, Fehlersuche | eigene Regel einbauen und mit einem Test belegen; Export läuft ohne Konto | Gerüst |

Zeitbedarf: Pro Lektion sind 20–30 Minuten das Ziel. Das ist noch nicht gemessen und braucht einen Test mit Kindern (Inkrement 8).

## Personalisierung (Spec 12)
Personalisierung läuft immer über Code und nie über einen Themen-Schalter: Name, Farben (Hex-Code, Farbnamen, Farbfeld im Editor, das den Code ändert), Größe, später Tempo, Punkte und eigene Steine. Vorlagen wie Weihnachten, Weltall oder Ozean kommen in Lektion 10 als Farb- und Namensvorschläge, die das Kind selbst einträgt.

## Geistiges Eigentum (Spec 16)
Der Name ist „Block Challenge“, nirgends steht „Tetris“. Es gibt keine Original-Farben pro Form, keine Musik und keine Logos. Die Steine sind eigene Kacheln mit heller Kante und Schatten. Die Formen bekommen in Lektion 7 eigene Namen. Vor dem Launch ist eine Prüfung durch Pablo bzw. einen Anwalt nötig (04-entscheidungen.md).

## Datenschutz und Altersgerechtheit (Spec 15)
Das Lab fragt weder Namen, Fotos, Kontakte noch Schulen ab. Es gibt keine Interaktion zwischen Kindern und kein Teilen. Code und Fortschritt bleiben auf dem Gerät. An die KI geht nur der minimale Kontext (02-architektur-sicherheit.md). Den Vornamen ersetzt das Gerät durch `{name}`, auch im Genitiv („Lenas“).
