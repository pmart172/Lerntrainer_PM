# UX V2 – Umsetzung in der App (Branch `ux-v2` in pmart172/learntrainer)

Pablo, 09.12.2026: „just go ahead and implement everything“ – nach dem Review Runde 4 (9,3 / 9,1 / 9,2).
Ein Commit je Schritt. **Nichts geht live, bis Pablo „merge“ sagt** – nur `main` wird ausgeliefert.

| Schritt | Inhalt | Commit | Stand |
|---|---|---|---|
| I1 | Navigation: Eltern-Tabs + Seitenleiste ab 1100 px, Seiten Übungsblöcke / Fortschritt / Konto; Schüler-App-Leiste mit „Fragen“ in der Mitte, Seiten Lernen / Fortschritt / Profil | c83cd90 | fertig |
| I2 | Heute: Eltern (Entscheidungen → Kinder → Als Nächstes → Woche → Abo), Kind (Bild in der Lernkarte) | 31e007f | fertig |
| I3 | Lernen: Wünsche in der Hilfe statt zweiter Karte | 137611c | fertig |
| I4–I6 | Hausaufgabe fragt zuerst „Wobei?“; Wunsch mit Ziel zuerst; Neuer Block mit Kind-Wahl, Fach-Auswahl, Zusammenfassung | f78cb9e, 4b7872b, 27cec1a | fertig |
| I7 | Fortschritt ohne „sicher“-Sprache | – | in Arbeit |
| I8 | Looks, eigenes Design und Welten in der neuen Leiste | – | offen |
| I9 | Konto, leere Zustände, Einstieg | – | offen |
| I10 | Ganzer Regressionslauf | – | offen |
| I11 | Lerntrainer mit Seitenkontext (eigener Commit, braucht neue Einwilligungsfassung vor dem Livegang) | – | offen |

Vorher-Bilder: `baseline/shots` (I0). Nachher-Bilder: `node baseline/capture-v2.cjs <app> <ordner>`.
Blätter: `python3 ux-v2/sheet.py <vorher> <nachher> <ausgabe.jpg> <titel> <ids…>`.
Bei Ganzseiten-Bildern steht die feste Leiste unten mitten im Bild – das ist die Bildschirmkante beim Aufnehmen, nicht ein Fehler.
