# UX V2 – Stand

**Live seit 10.12.2026, ca. 07:15** (Pablo: „go live“). `ux-v2` per Fast-Forward nach `main` (e034028); Supabase-Funktionen ausgeliefert, `schema.sql` mit „Schema einspielen“ eingespielt (Lauf 48485745086), IONOS ausgeliefert; Prüfung `zaehler-pruefen` (Lauf 48486082807): Schalter `app=abo`, Schüler-App live mit KI. Einwilligung: `LEGAL.datenschutz` 2026-12-10 mit `LEGAL.neu` zum Lerntrainer in der Mitte – Eltern sehen beim nächsten Öffnen das Zustimmungs-Fenster.

Nach I11 kam I12 dazu (Beispiel-Designs und der Lerntrainer im Design des Kindes, siehe `I12-design-ki/`).

## Beim Livegang (erledigt 10.12.2026)
1. `ux-v2` nach `main` mergen (Deploy IONOS und Supabase-Funktionen laufen dann von selbst).
2. `supabase/schema.sql` im SQL-Editor einspielen (neue Seiten im Zähler, Schalter „app“, ki_quota art app).
3. Funktion `frag` wird mit dem Push nach main ausgeliefert (Workflow supabase-functions).
4. Einwilligung: `LEGAL.datenschutz` (+ `LEGAL.neu`) in `supabase/functions/_shared/legal.js` auf das Datum des Livegangs – erst dann sehen Eltern das Zustimmungs-Fenster zum Lerntrainer in der Mitte.
5. Optional: Schalter „Lerntrainer in der App“ auf der Zahlen-Seite zuerst auf „abo“ oder „aus“, wenn er langsam starten soll.

## Unverändert
Preise, Server-Schnittstellen der Käufe und Blöcke, Altersgrenzen (KI und Übungsblöcke ab Klasse 3), Datenschutz-Schutz (Schwärzen, Platzhalter für den Vornamen, nichts gespeichert), Lernseiten.

## Bilder
`gesamt/` – vorher (Baseline 09.12.) → nachher (alle Schritte), Eltern und Schüler-App, Handy und Rechner. Einzelne Schritte in `I1/`, `I2/`, `I3/`, `I4-I6/`, `I7-I11/`.
