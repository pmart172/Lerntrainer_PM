# I2 – Heute (Commit 31e007f auf `ux-v2`)

## Eltern
- Reihenfolge: **Braucht deine Entscheidung** (Zahl daneben, genau ein blauer Knopf) → **Deine Kinder** (je Kind: Klasse, „heute geübt“ / „heute noch nicht“, aktuelles Ziel mit Balken und „d von n Übungen“, laufender Block oder laufende Auswertung, Hausaufgaben-Hilfe heute) → **Als Nächstes** (Klassenarbeiten der nächsten 21 Tage mit Kalenderblatt) → **Diese Woche** → **Abo & Übungsblöcke** (eine Zeile ganz unten; ab 1100 px nur in der Seitenleiste).
- Ab 1100 px zwei Spalten: links Entscheidungen und Kinder, rechts Termine, Woche, Tipp.
- **Design-Wunsch**: bleibt ganz oben (Pablo 04.12.), jetzt als erste Entscheidung, kurz und **ohne Preis** – Beispiele, Preis und Häkchen auf der Design-Seite (Review Punkt 3: lernen vor kaufen).
- Laufende Blöcke, „endet bald“, „N Tage nicht geübt“ und „Viel Erfolg“ stehen in der Karte des Kindes, nicht mehr in der Entscheidungs-Liste.

## Schüler-App
- Eigenes Design: kurze Begrüßung wie in jedem Look; das große Bild steht **oben in der Karte mit dem nächsten Lernschritt** (Übung, Klassenarbeit oder Lernbereich) statt als eigenes Banner (Review Punkt 4). Eigenes Foto weiter nur auf dem Gerät.

## Tests
e2e-ux, -design-eltern (neu: Wunsch nur einmal, erster Eintrag, ohne €), -design (Bild in `.lc-bild`), -hausaufgabe, -ios (Wunsch ohne €), -empfehlung, -push, -wunsch, -looks, -zahlen, shots-eltern (Schulschluss-Regel jetzt in der Kinder-Karte geprüft): bestanden. e2e-welten: „Welten e2e ok“ (hängt danach wie auf main).

## Bilder
`eltern-heute.jpg` (390 hell/dunkel), `eltern-heute-1440.jpg` (1440 und 768), `kind-heute.jpg` (Fußball-Design, Arcade, Rechner).

## Nachtrag 10.12.2026 – eigene Designs zurück wie vorher
Pablo: „The previous themes stay in the same level of quality, right? – The ones Daniel and Luis have“. Das Bild in der Lernkarte war schwächer (Begrüßung in Heft-Gelb, Bild erst unter dem ersten Bildschirm, Poster ohne Titelkarte). Zurückgenommen: eigene Designs zeigen auf der Startseite wieder das Banner bzw. Poster wie vor UX V2 (Commit auf `ux-v2` nach 4260987). Vergleich vorher/nachher ist pixelgleich bis auf die neue Leiste unten.
