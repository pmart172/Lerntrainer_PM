# I7–I11 (Commits 121a2d8, af46ec3, fd80848, 06190da, e63acca auf `ux-v2`)

## I7 Fortschritt gemessen
„So sicher bist du“ → „Richtig je Bereich“ mit „c von t“ unter jeder Prozentzahl. „Richtig je Block“ vergleicht keine verschiedenen Themen mehr („Seit dem ersten Block N Prozentpunkte besser“ ist weg). Eltern: „heute geübt“ / „zuletzt geübt“ nennen „c von t richtig“ statt gemittelter Prozente. Lernseiten unverändert.

## I8 Leiste in jedem Look
Gleiche Wege, eigener Stil: Heft (schwarze Kante, harter Schatten), Arcade (Lime, leuchtende Mitte), Piraten-Insel und Einhorn-Zauberland (Klasse 1–2, ohne „Fragen“ wie bisher ohne KI), eigenes Design (Titel-Farbe, Karten neon/block). Bild: `leiste-looks.jpg` (oben vorher, unten nachher: Arcade, Piraten, Einhorn, Heft).

## I9 Konto und leere Zustände
Konto: oben E-Mail, Abo-Stand, Abmelden; Abo & Übungsblöcke, Feedback; „Einstellungen“ als Liste, die zum Abschnitt springt. Abo und Feedback auch ohne angelegtes Kind. Übungsblöcke mit nur Klasse-1–2-Kindern: der Hinweis „ab Klasse 3“. Listen auf der grauen Seite mit weißen Karten (waren hell unsichtbar). Bild: `konto.jpg`.

## I10 Barrierefreiheit und Regression
- axe-core (WCAG 2.1 A/AA) über 30 Zustände (Eltern 5 Seiten, Schüler-App 4 Seiten + Hilfe offen, Heft und Arcade, hell und dunkel): **0 Verstöße** nach zwei Kontrast-Korrekturen.
- Tippflächen ≥ 44 px auf Touch; Escape schließt die Hilfe, Fokus zurück zur Mitte (getestet).
- Ganzer Lauf: test:rls, credits, ltai, auftraege, zaehler, report, vorlagen, crop, api, push, cleanup, trainer, thema, ocr, functions (Deno) – alle bestanden. Alle `e2e-*.cjs` bestanden außer e2e-frag, -gutschein, -startseite-tun, -warteliste: **scheitern auf main genauso** (alte Startseiten-Selektoren, in CLAUDE.md vermerkt); e2e-welten bestanden, beendet sich danach nicht (wie auf main).

## I11 Lerntrainer in der Mitte (eigener Commit)
- „Fragen“ öffnet den Lerntrainer, der den Text der offenen Seite sieht (Heute, Lernen, Fortschritt, Profil), Vorname ersetzt, nichts gespeichert. Start-Chips je Seite, nach der Antwort „Noch ein Beispiel“ / „Gib mir eine Übung dazu“, Wege in der App als Knöpfe (Hausaufgabe mit Foto, Thema, Block wünschen, Aus Fehlern lernen). Ist der Bereich aus, öffnet die Mitte wie in I3 die Hilfe.
- Prompt: erklären statt lösen, Zahlen ehrlich, getippte Hausaufgabe → Erklärung mit eigenem Beispiel + Weg zur Foto-Hilfe, keine Preise, kann nichts ändern.
- Nur Gerät des Kindes, ab Klasse 3, nie in der Elternansicht; Schalter „app“ (startet wie die Übungen), zählt in dieselbe Grenze.
- Texte: ki.html, Datenschutz #ki, Verzeichnis 14. **Vor dem Livegang** die Einwilligungsfassung setzen (siehe `docs/recht-offen.md` im App-Repo).
- Bild: `lerntrainer-app.jpg`.
