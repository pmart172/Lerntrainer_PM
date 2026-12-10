# Coding Lab – Entscheidungen

## Entschieden (Pablo, 10.12.2026)
- Das Coding Lab ist ein **zusätzliches Fach** im Lerntrainer und hat eine eigene Karte unter „Meine Fächer“.
- Zielgruppe **ab Klasse 7**. Die Klasse kommt aus dem neuesten Schuljahr.
- **Kostenlos** für Kinder ab Klasse 7 mit Konto, ohne Abo und ohne Blöcke. Die KI-Hilfe bekommt eine Tagesgrenze und den eigenen Schalter `coding`.
- Das Coding Lab **ersetzt ab dem Launch den 10-€-Amazon-Gutschein** als Angebot für neue Familien. Bestehende Plätze werden weiter bedient. Bis zum Launch bleibt alles, wie es ist.
- Erst Inkrement 0 + 1 mit **zwei Lektionen**, dann prüft Pablo.

## Entschieden (Pablo, 10.12.2026, 17:14: „Go ahead with coding lab as priority“)
Pablo hat die offenen Fragen nicht einzeln beantwortet, sondern freigegeben. Damit gelten die Empfehlungen aus der Tabelle unten. Jede davon lässt sich später ändern.
- **E1:** Lektion 1–2 laufen auch ohne Konto (Fortschritt nur auf dem Gerät, KI 10 Fragen am Tag mit Schlüssel FREI). Abschaltbar über `BESUCHER`. *Genauer gefasst um 18:15, siehe unten.*
- **E2:** Der Name bleibt. Vor dem Launch wird die Marke geprüft.
- **E3:** Die Karte steht unter „Lernen“. Zum Launch kommt ein einmaliger Hinweis auf „Heute“.
- **E4:** Zum Ferienbeginn starten Lektion 1–5 mit KI und Landingpage. Lektion 6–10 und der Export folgen in den Ferien.
- **E5:** Der Fortschritt bleibt zunächst nur auf dem Gerät.
- ~~**E6:** KI-Grenzen: 40 Fragen am Tag je Kind, 3 000 am Tag gesamt, 150 je Kind und Kurs.~~ *Ersetzt um 18:10, siehe unten.*
- **E10, E11:** Hinweis im Editor und Bereinigung auf dem Server; der Server prüft die Klasse.
- **Offen bleiben:**
  - **E7 Domain:** Pablo kauft sie. Sie ist Launch-Bedingung.
  - **E8 Rechtliches:** kommt in Inkrement 7.
  - **E9 Kindertest:** findet vor dem Launch statt.
- **Plan:**
  - **Parallel:** Inkrement 2+3 (Spiel und Sandbox) und Inkrement 5 (KI).
  - **Danach:** Lektion 3–5 und die Landingpage (7).
  - **Zum Schluss:** Qualitätssicherung (8).
  - **Freigabe:** Pablo prüft vor dem Launch.

## Entschieden (Pablo, 10.12.2026, 18:13): Testbetrieb vor dem Einschalten
„The coding lab can go live only without link and non searchable for me to test – only when we remove the Amazon voucher we can switch it on“
- **Testbetrieb:** `/coding/` ist live, aber versteckt: noindex, `robots.txt`, nicht in Sitemap und `llms.txt`, kein Link, keine Karte in der Schüler-App. Pablo öffnet die Seite direkt auf einem verbundenen Gerät. Die Sandbox darf hier noch ohne eigene Domain laufen.
- **Einschalten:** gleichzeitig mit der Ablösung des Amazon-Gutscheins. Dann kommen Karte, Links, Indexierung, Landingpage und Lektion 1–2 im freien Bereich dazu. Voraussetzung ist die eigene Sandbox-Domain.

## Entschieden (Pablo, 10.12.2026, 18:10 und 18:15): Das Coding Lab ist ein Fach wie die anderen – E6 und E1 neu
**E6 neu (18:10):** „limit per child the questions of a free month – nothing to change there – the coding lab is just another subject that is free“
- **Die Lektionen kosten nichts.** Die KI folgt den normalen Regeln der Schüler-App, wie bei den Übungen und der Hausaufgaben-Hilfe:
  - dieselbe Tagesbremse
  - im Modus „abo“ dieselben 300 Fragen je Kind und Monat (`ki_monat`); Fragen im Coding Lab zählen in dieses gemeinsame Kontingent
  - derselbe Schalter-Ablauf aus | alle | abo über den eigenen Schalter `coding`, der startet wie `uebungen`
  - Steht `coding` auf „abo“, bekommen Familien ohne KI-Stufe oder Startmonat im Coding Lab keine KI.
- **Weg:** 40 Fragen je Kind und Tag, 150 je Kind und Kurs, 3 000 am Tag gesamt.
- **Bleibt:** Der Server prüft bei jeder Frage, ob die Klasse mindestens 7 ist (E11).

**E1 neu (18:15):** „Like any other subject – no special rule – just the first two days are available in the free area“
- Besucher ohne Konto bekommen Lektion 1 und 2 als freien Bereich, wie die kostenlosen Probeseiten der anderen Fächer. Alles danach gibt es nur mit Konto (Fehler 403 `konto` ab Lektion 3).
- Die KI folgt für Besucher genau der Regel der Probeseiten, ohne Sonderregel:
  - Schalter `frei`
  - 10 Fragen je Gerät und Berliner Tag, gemeinsam mit den Probeseiten (art `seite`), dazu die IP-Bremse `seite_ip`
  - Gesamtdeckel `gesamt_seite`
  - Schlüssel `ANTHROPIC_API_KEY_FREI`
- Den Verbrauch zählen wir nur zur Übersicht als eigene art `code_frei`. Auf der Zahlen-Seite steht er zusammen mit `code` in der Zeile „Coding Lab“.
- **Umgesetzt:** Branch `cl-ki`, Commit cacdae9.

## Offen – braucht Pablo
| # | Frage | Optionen | Empfehlung |
|---|---|---|---|
| E1 | **Besucher ohne Konto?** Dürfen die ersten Lektionen auch ohne Konto laufen, etwa auf der Landingpage? | a) nein, nur mit Konto · b) Lektion 1–2 ohne Konto, Fortschritt nur auf dem Gerät, KI 10 Fragen am Tag (Schlüssel FREI) · c) ganz ohne Konto | **b**: Die echte Demo verkauft am besten. Die Architektur ist dafür offen (`BESUCHER` in `src/coding/main.js`), im Prototyp ist es an. |
| E2 | **Name** | „Coding Lab“ (Bereich) + „Block Challenge – Programmiere dein eigenes Spiel“ (Kurs) · ein anderer Name | so lassen. Vor der Veröffentlichung Marken prüfen (DPMA/EUIPO), weil „Block Challenge“ ein generischer Begriff sein kann. |
| E3 | **Wo erscheint die Karte?** | nur „Lernen → Meine Fächer“ (heute) · zusätzlich „Heute“ als Hinweis in der Weihnachtszeit · auch in der Elternansicht | „Lernen“ + ein einmaliger Hinweis auf „Heute“ zum Launch. In der Elternansicht erst mit Synchronisierung (Inkrement 6). |
| E4 | **Umfang zum Ferienbeginn** | alle 10 Lektionen · 1–5 + KI + Landingpage, 6–10 und Export in den Ferien | Paket-Start (realistisch, siehe Roadmap) |
| E5 | **Fortschritt über Geräte** | nur auf dem Gerät (heute) · Synchronisierung übers Konto | erst nur auf dem Gerät; Synchronisierung in Inkrement 6, wenn Kinder zwischen PC und Tablet wechseln |
| E6 | **KI-Grenzen** | Tagesgrenze je Kind, Gesamtdeckel, Kursdeckel | ~~40/Tag je Kind, 3 000/Tag gesamt, 150 je Kind und Kurs (≤ 2,55 € je Kind)~~ – **entschieden 18:10:** Regeln wie die anderen KI-Bereiche (siehe oben) |
| E7 | **Adresse der Sandbox** – eine eigene Adresse ist seit Bewertung B **Launch-Bedingung**. Offen ist nur, welche. | eigene Domain (z. B. `sandbox-lerntrainer.app`, ~15 €/Jahr) · Subdomain `sandbox.lerntrainer.app` (gleiche Site → in Chrome nicht sicher ein eigener Prozess) | eigene Domain; Bau in Inkrement 3 |
| E8 | **Rechtliches** | Datenschutz und AGB ergänzen; Gutschein-Bedingungen „beendet“; Marke | Anwaltsfragen in `docs/recht-offen.md` sammeln (Inkrement 7) |
| E9 | **Test mit Kindern** | eigene Familie und weitere Familien | vor dem Launch mindestens Lektion 1–2 mit zwei Kindern (Klasse 7–9), Zeit messen |
| E10 | **Persönliche Angaben im Code** (z. B. Nachname oder Schule im `spielname`), bevor Code an die KI geht | nur den Vornamen ersetzen (heute) · zusätzlich serverseitig bereinigen (Namensliste des Kontos, Schulmuster) · Hinweis im Editor „Keine echten Namen“ | Hinweis im Editor + serverseitige Bereinigung in Inkrement 5 |
| E11 | **Altersgrenze** – heute nur über die Klasse auf dem Gerät (`lt-kl`) | so lassen · zusätzlich der Server bei der KI (Klasse aus dem neuesten Schuljahr, `ki_kind`) | Server prüft die Klasse bei jeder KI-Frage (Inkrement 5); der Kurs selbst darf auch jüngeren offen stehen, wenn Eltern ihn freischalten |
