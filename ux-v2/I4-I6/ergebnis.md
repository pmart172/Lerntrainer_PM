# I4–I6 – Formulare (Commits f78cb9e, 4b7872b, 27cec1a auf `ux-v2`)

## I4 Hausaufgaben-Hilfe
Zuerst „Wobei brauchst du Hilfe?“, dann Fach (mit „Anderes Fach“ als Eingabe), dann Foto (Spezifikation K04). Zuschneiden, Schwärzen, Häkchen, Grenzen und das Gespräch mit den passenden Chips bleiben, wie sie sind.

## I5 Wunsch der Kinder
- „Was steht an?“ zuerst: *Eine Klassenarbeit steht an* (mit Datum) · *Arbeit zurück – aus Fehlern lernen* · *Ein Thema üben*. „Arbeit zurück“ wird als Thema mit Startsatz geschickt – der Server kennt nur vorbereiten | thema, keine Schema-Änderung.
- Gewählt = umrandet, nicht blau → genau ein blauer Knopf („An Mama schicken“).
- Vor dem Schicken: „Mama bekommt deinen Wunsch mit Fach und Thema, deine Notiz und die 2 Fotos und entscheidet, ob es den Block gibt.“ Kein Preis.
- Zustand (Review Punkt 7): anderes Ziel → Wunsch-Chip des vorigen Ziels fällt weg; kein Datum außer bei Klassenarbeit.

## I6 Neuer Übungsblock (Eltern)
- Aus „Übungsblöcke“: „Für wen?“; ein anderes Kind setzt das gewählte Ziel zurück (gehört zum vorigen Kind), alles Eingetippte bleibt (Review Punkte 5–7).
- Anlass vor Fach; Fächer des Kindes als Auswahl, **„Anderes Fach“ fragt nach dem Fach** (Feld bekommt den Fokus).
- Zusammenfassung vor dem Knopf: Kind · Anlass · Fach · Thema · 5 Übungen · Unterlagen; Preis, Guthaben und Anfordern unverändert (request-job prüft den Preis, bei Änderung neue Bestätigung).
- „Zurück“ führt zu „Übungsblöcke“, wenn man von dort kam.

## Tests
Neu: `test/e2e-uxv2.cjs` (Heute-Reihenfolge, ein blauer Knopf, Kind-Wahl setzt Ziel zurück, Eingetipptes bleibt, Anderes Fach, Zusammenfassung, Wunsch-Ziel zuerst, was Mama bekommt ohne Preis, Hausaufgabe fragt zuerst) – bestanden. Dazu e2e-anfordern, -ux, -kamera, -ios, -grundschule, -wunsch, -hausaufgabe bestanden.

Bild: `formulare.jpg` (links Baseline, rechts neu – die Testdaten sind nicht dieselben).
