# I1 – Navigation (Commit c83cd90 auf `ux-v2`)

## Was sich ändert
- **Eltern:** Tabs Heute · Kinder · Übungsblöcke · Fortschritt · Konto. Ab 1100 px eine Seitenleiste links, unten „Abo & Blöcke · N Übungsblöcke verfügbar“ (klein, nicht prominent – Review Punkt 3).
- **Übungsblöcke** (neu): alle Wünsche und Blöcke aller Kinder, Filter je Kind und „Wartet auf dich / Aktiv / Abgeschlossen“, „+ Neuer Übungsblock“.
- **Fortschritt** (neu): Lerntage, Lernzeit, geschaffte Übungen (letzte 4 Wochen), Lernzeit je Woche, letzte Übungen mit „c von t Antworten richtig“ (gemessen), Auswertungen als „vom Lerntrainer (KI)“ markiert. Keine Kachel „Blöcke ausgewertet“ mehr – sie zählte nur Auswertungs-Aufträge und zeigte 0 neben einer vorhandenen Auswertung.
- **Konto:** Einstellungen + Abo & Übungsblöcke + Feedback an einem Ort.
- **Schüler-App:** Leiste unten Heute · Lernen · Fragen · Fortschritt · Profil. „Fragen“ öffnet die vorhandene Hilfe; jede Zeile sagt, was danach passiert („sofort“ oder „Papa gibt frei“ – auch am Handy, unter dem Text). Nur wenn die Hausaufgaben-Hilfe bereit ist, nie in Klasse 1–2, nie in der Elternansicht. Ohne KI: vier Tabs ohne Mitte.
- Zählung: `kind_bereiche()` + app_lernen/app_fortschritt/app_profil, `app_seiten()` + bloecke/fortschritt/design (Schema neu einspielen beim Livegang).

## Tests (nach `npm run build`)
| Test | Ergebnis |
|---|---|
| test:rls | 52 Prüfungen bestanden |
| e2e-ux, -hausaufgabe, -anfordern, -wunsch, -design, -design-eltern, -push, -ios, -grundschule, -feedback, -empfehlung, -looks, -frag-uebung, -google, -kamera, -fotos, -lernen, -zahlen | bestanden |
| e2e-welten | „Welten e2e ok“, beendet sich danach nicht (schon auf main so) |
| e2e-frag, e2e-gutschein | scheitern auf main genauso (Startseiten-v1-Selektoren, steht in CLAUDE.md) |
| e2e.cjs | braucht eine Übernahme-Datei; mit erfundener Datei scheitert es auf main **und** ux-v2 an derselben Stelle (Zielkarte der Schüler-Startseite) – älterer Test, nicht durch I1 |

## Bilder
`eltern-390.jpg`, `eltern-1440.jpg`, `kind-390.jpg`, `kind-looks.jpg` – links vorher (Baseline 09.12.), rechts nachher.
