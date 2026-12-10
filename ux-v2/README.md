# UX V2 – Umsetzung in der App (Branch `ux-v2` in pmart172/learntrainer)

Pablo, 09.12.2026: „just go ahead and implement everything“ – nach dem Review Runde 4 (9,3 / 9,1 / 9,2).
Ein Commit je Schritt. **Nichts geht live, bis Pablo „merge“ sagt** – nur `main` wird ausgeliefert.

| Schritt | Inhalt | Commit | Stand |
|---|---|---|---|
| I1 | Navigation: Eltern-Tabs + Seitenleiste ab 1100 px, Seiten Übungsblöcke / Fortschritt / Konto; Schüler-App-Leiste mit „Fragen“ in der Mitte, Seiten Lernen / Fortschritt / Profil | c83cd90 | live |
| I2 | Heute: Eltern (Entscheidungen → Kinder → Als Nächstes → Woche → Abo), Kind (Bild in der Lernkarte) | 31e007f | live |
| I3 | Lernen: Wünsche in der Hilfe statt zweiter Karte | 137611c | live |
| I4–I6 | Hausaufgabe fragt zuerst „Wobei?“; Wunsch mit Ziel zuerst; Neuer Block mit Kind-Wahl, Fach-Auswahl, Zusammenfassung | f78cb9e, 4b7872b, 27cec1a | live |
| I7 | Fortschritt gemessen statt „sicher“ | 121a2d8 | live |
| I8 | Leiste in jedem Look (Heft, Arcade, Welten, eigenes Design) | af46ec3 | live |
| I9 | Konto mit Kopf und Inhaltsverzeichnis, leere Zustände | fd80848 | live |
| I10 | Barrierefreiheit (axe 0 Verstöße), Tippflächen, ganzer Regressionslauf | 06190da | live |
| I11 | Lerntrainer in der Mitte sieht die offene Seite (Einwilligungsfassung 10.12.2026 gesetzt) | e63acca | live |
| I12 | Beispiel-Designs Fußball „Flutlicht“ und Pferde „Koppel“ neu gemalt (zwei unabhängige Prüfer, beide ohne Fehler); Lerntrainer KI in Farben und Form des eigenen Designs (Gesicht, Fenster, Blasen, Übungen, Knöpfe – Schüler-App, Hausaufgaben, Lernbereich) | 5af8fc3, e034028 | live |

Vorher-Bilder: `baseline/shots` (I0). Nachher-Bilder: `node baseline/capture-v2.cjs <app> <ordner>`.
Blätter: `python3 ux-v2/sheet.py <vorher> <nachher> <ausgabe.jpg> <titel> <ids…>`.
Bei Ganzseiten-Bildern steht die feste Leiste unten mitten im Bild – das ist die Bildschirmkante beim Aufnehmen, nicht ein Fehler.
