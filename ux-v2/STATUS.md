# UX V2 – Stand und was vor „merge“ passiert

Alle Schritte I1–I11 sind auf dem Branch `ux-v2` (pmart172/learntrainer), je ein Commit, gepusht. Nichts ist live – nur `main` wird ausgeliefert.

## Beim Livegang (nach Pablos „merge“)
1. `ux-v2` nach `main` mergen (Deploy IONOS und Supabase-Funktionen laufen dann von selbst).
2. `supabase/schema.sql` im SQL-Editor einspielen (neue Seiten im Zähler, Schalter „app“, ki_quota art app).
3. Funktion `frag` wird mit dem Push nach main ausgeliefert (Workflow supabase-functions).
4. Einwilligung: `LEGAL.datenschutz` (+ `LEGAL.neu`) in `supabase/functions/_shared/legal.js` auf das Datum des Livegangs – erst dann sehen Eltern das Zustimmungs-Fenster zum Lerntrainer in der Mitte.
5. Optional: Schalter „Lerntrainer in der App“ auf der Zahlen-Seite zuerst auf „abo“ oder „aus“, wenn er langsam starten soll.

## Unverändert
Preise, Server-Schnittstellen der Käufe und Blöcke, Altersgrenzen (KI und Übungsblöcke ab Klasse 3), Datenschutz-Schutz (Schwärzen, Platzhalter für den Vornamen, nichts gespeichert), Lernseiten.

## Bilder
`gesamt/` – vorher (Baseline 09.12.) → nachher (alle Schritte), Eltern und Schüler-App, Handy und Rechner. Einzelne Schritte in `I1/`, `I2/`, `I3/`, `I4-I6/`, `I7-I11/`.
