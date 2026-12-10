# UX V2 – Umsetzung in der App (Branch `ux-v2` in pmart172/learntrainer)

Pablo, 09.12.2026: „just go ahead and implement everything“ – nach dem Review Runde 4 (9,3 / 9,1 / 9,2).
Ein Commit je Schritt. **Nichts geht live, bis Pablo „merge“ sagt** – nur `main` wird ausgeliefert.

| Schritt | Inhalt | Commit | Stand |
|---|---|---|---|
| I1 | Navigation: Eltern-Tabs + Seitenleiste ab 1100 px, Seiten Übungsblöcke / Fortschritt / Konto; Schüler-App-Leiste mit „Fragen“ in der Mitte, Seiten Lernen / Fortschritt / Profil | c83cd90 | fertig |
| I2 | Heute: Eltern (Entscheidungen → Kinder → Als Nächstes → Woche → Abo), Kind (Bild in der Lernkarte) | 31e007f | fertig |
| I3 | Lernen: Wünsche in der Hilfe statt zweiter Karte | 137611c | fertig |
| I4–I6 | Hausaufgabe fragt zuerst „Wobei?“; Wunsch mit Ziel zuerst; Neuer Block mit Kind-Wahl, Fach-Auswahl, Zusammenfassung | f78cb9e, 4b7872b, 27cec1a | fertig |
| I7 | Fortschritt gemessen statt „sicher“ | 121a2d8 | fertig |
| I8 | Leiste in jedem Look (Heft, Arcade, Welten, eigenes Design) | af46ec3 | fertig |
| I9 | Konto mit Kopf und Inhaltsverzeichnis, leere Zustände | fd80848 | fertig |
| I10 | Barrierefreiheit (axe 0 Verstöße), Tippflächen, ganzer Regressionslauf | 06190da | fertig |
| I11 | Lerntrainer in der Mitte sieht die offene Seite (Einwilligungsfassung beim Livegang setzen) | e63acca | fertig |

Vorher-Bilder: `baseline/shots` (I0). Nachher-Bilder: `node baseline/capture-v2.cjs <app> <ordner>`.
Blätter: `python3 ux-v2/sheet.py <vorher> <nachher> <ausgabe.jpg> <titel> <ids…>`.
Bei Ganzseiten-Bildern steht die feste Leiste unten mitten im Bild – das ist die Bildschirmkante beim Aufnehmen, nicht ein Fehler.
