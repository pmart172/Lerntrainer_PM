# Coding Lab – Entscheidungen

## Entschieden (Pablo, 10.12.2026)
- Das Coding Lab ist ein **zusätzliches Fach** im Lerntrainer und hat eine eigene Karte unter „Meine Fächer“.
- Zielgruppe **ab Klasse 7**. Die Klasse kommt aus dem neuesten Schuljahr.
- **Kostenlos** für Kinder ab Klasse 7 mit Konto, ohne Abo und ohne Blöcke. Die KI-Hilfe bekommt eine Tagesgrenze und den eigenen Schalter `coding`.
- Das Coding Lab **ersetzt ab dem Launch den 10-€-Amazon-Gutschein** als Angebot für neue Familien. Bestehende Plätze werden weiter bedient. Bis zum Launch bleibt alles, wie es ist.
- Erst Inkrement 0 + 1 mit **zwei Lektionen**, dann prüft Pablo.

## Offen – braucht Pablo
| # | Frage | Optionen | Empfehlung |
|---|---|---|---|
| E1 | **Besucher ohne Konto?** Dürfen die ersten Lektionen auch ohne Konto laufen, etwa auf der Landingpage? | a) nein, nur mit Konto · b) Lektion 1–2 ohne Konto, Fortschritt nur auf dem Gerät, KI 10 Fragen am Tag (Schlüssel FREI) · c) ganz ohne Konto | **b**: Die echte Demo verkauft am besten. Die Architektur ist dafür offen (`BESUCHER` in `src/coding/main.js`), im Prototyp ist es an. |
| E2 | **Name** | „Coding Lab“ (Bereich) + „Block Challenge – Programmiere dein eigenes Spiel“ (Kurs) · ein anderer Name | so lassen. Vor der Veröffentlichung Marken prüfen (DPMA/EUIPO), weil „Block Challenge“ ein generischer Begriff sein kann. |
| E3 | **Wo erscheint die Karte?** | nur „Lernen → Meine Fächer“ (heute) · zusätzlich „Heute“ als Hinweis in der Weihnachtszeit · auch in der Elternansicht | „Lernen“ + ein einmaliger Hinweis auf „Heute“ zum Launch. In der Elternansicht erst mit Synchronisierung (Inkrement 6). |
| E4 | **Umfang zum Ferienbeginn** | alle 10 Lektionen · 1–5 + KI + Landingpage, 6–10 und Export in den Ferien | Paket-Start (realistisch, siehe Roadmap) |
| E5 | **Fortschritt über Geräte** | nur auf dem Gerät (heute) · Synchronisierung übers Konto | erst nur auf dem Gerät; Synchronisierung in Inkrement 6, wenn Kinder zwischen PC und Tablet wechseln |
| E6 | **KI-Grenzen** | Tagesgrenze je Kind, Gesamtdeckel, Kursdeckel | 40/Tag je Kind, 3 000/Tag gesamt, 150 je Kind und Kurs (≤ 2,55 € je Kind) |
| E7 | **Adresse der Sandbox** – eine eigene Adresse ist seit Bewertung B **Launch-Bedingung**. Offen ist nur, welche. | eigene Domain (z. B. `sandbox-lerntrainer.app`, ~15 €/Jahr) · Subdomain `sandbox.lerntrainer.app` (gleiche Site → in Chrome nicht sicher ein eigener Prozess) | eigene Domain; Bau in Inkrement 3 |
| E8 | **Rechtliches** | Datenschutz und AGB ergänzen; Gutschein-Bedingungen „beendet“; Marke | Anwaltsfragen in `docs/recht-offen.md` sammeln (Inkrement 7) |
| E9 | **Test mit Kindern** | eigene Familie und weitere Familien | vor dem Launch mindestens Lektion 1–2 mit zwei Kindern (Klasse 7–9), Zeit messen |
| E10 | **Persönliche Angaben im Code** (z. B. Nachname oder Schule im `spielname`), bevor Code an die KI geht | nur den Vornamen ersetzen (heute) · zusätzlich serverseitig bereinigen (Namensliste des Kontos, Schulmuster) · Hinweis im Editor „Keine echten Namen“ | Hinweis im Editor + serverseitige Bereinigung in Inkrement 5 |
| E11 | **Altersgrenze** – heute nur über die Klasse auf dem Gerät (`lt-kl`) | so lassen · zusätzlich der Server bei der KI (Klasse aus dem neuesten Schuljahr, `ki_kind`) | Server prüft die Klasse bei jeder KI-Frage (Inkrement 5); der Kurs selbst darf auch jüngeren offen stehen, wenn Eltern ihn freischalten |
