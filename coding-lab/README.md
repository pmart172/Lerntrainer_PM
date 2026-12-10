# Lerntrainer Coding Lab – „Block Challenge“

Ein neues, kostenloses Zusatzfach im Lerntrainer: Kinder ab Klasse 7 lernen echtes JavaScript und programmieren Schritt für Schritt ihr eigenes Spiel mit fallenden Blöcken. Produkt-Repo: pmart172/learntrainer, Branch **`coding-lab`** (nicht live, deployt nirgends). Entwickler-Kurzfassung dort: `docs/coding-lab.md`.

| Datei | Inhalt |
|---|---|
| [01-konzept-curriculum.md](01-konzept-curriculum.md) | Produktkonzept, Pablos Entscheidungen, Lernmethode, 10 Lektionen, Personalisierung, IP, Datenschutz |
| [02-architektur-sicherheit.md](02-architektur-sicherheit.md) | Architektur, Editor, Sandbox (Worker statt iframe), Sicherheitstests, Restrisiken, Fortschritt, KI-Server-Plan, Export-Skizze |
| [03-roadmap-kosten.md](03-roadmap-kosten.md) | Inkremente 0–8 mit Aufwand, Termin-Einschätzung, Gutschein-Ablösung (Inkrement 7), KI-Kosten je Kind und Kampagne |
| [04-entscheidungen.md](04-entscheidungen.md) | Entschiedenes und offene Fragen an Pablo |
| [05-bewertung.md](05-bewertung.md) | Bewertung B nach Spec Abschnitt 20 unverändert (simuliert, kein Test mit Kindern), danach Behobenes, Gegenlesung A |
| [prototyp/](prototyp/) | 72 Fotos + Kontaktbogen `bogen.jpg` (Stand d85af5f: Lektion 1 + 2, Start und gelöst, Handy/Tablet/Desktop, hell/dunkel, Fehler, KI) |

## Fortschritts-Tracker
| Inkrement | Status | Nachweis |
|---|---|---|
| 0 Machbarkeit und Architektur | ✅ erledigt 10.12.2026 | 02-architektur-sicherheit.md, 03-roadmap-kosten.md |
| 1 Interaktiver Prototyp (Lektion 1 + 2) | ✅ gebaut 10.12.2026 · ⏳ **Prüfung durch Pablo** | learntrainer `coding-lab`: 7b9ccac, 095fdf7, f0c57cf, d85af5f, 8249bee (Korrekturen nach Gutachten A und B, siehe 05); prototyp/; Tests grün |
| 2 Fertiges Referenzspiel | offen | – |
| 3 Sichere Umgebung fertig (inkl. Safari, **eigene Sandbox-Adresse**) | offen, Grundtests und die drei Angriffe aus B grün | `test/e2e-coding-sicherheit.cjs` |
| 4 Lektionen 3–10 | offen (Gerüst steht) | `src/coding/kurse/block-challenge.js` |
| 5 KI-Tutor (Server) | offen (Panel + Schnittstelle stehen, simuliert) | 02 § 6 |
| 6 Fortschritt (Sync) und Export | offen (Fortschritt auf dem Gerät steht) | 02 § 5, § 7 |
| 7 Weihnachts-Landingpage + Gutschein ablösen | offen, geplant | 03 „Inkrement 7 im Detail“ |
| 8 Unabhängige QS + Test mit Kindern | offen | 05 (nur simuliert) |

**Tests im Produkt-Repo (nach `npm run build`), Stand d85af5f, 10.12.2026:**
- `node test/e2e-coding.cjs`: grün. Lektion 1 + 2 komplett, drei Fehlerarten, Handy, KI-Panel, Sperre unter Klasse 7, Karte in der Schüler-App.
- `node test/e2e-coding-sicherheit.cjs`: grün.
  - Endlosschleifen (auch async, Zeitgeber, console-Flut) nach 1,9–2,1 s gestoppt; die Seite antwortete dabei in ≤ 88 ms.
  - 23 Zugriffe blockiert, 0 Anfragen nach außen.
  - Speicherfresser abgelehnt (mit Code-Zeile) oder gestoppt.
  - 22 bösartige Nachrichten verworfen, HTML nur als Text.
  - Die **drei Angriffe aus Bewertung B** sind jetzt feste Tests und grün: Flut über die Laufzeit, werfender Zeitgeber, Neuladen nach Endlosschleife bzw. Absturz.
- `npm run test:credits` und `node test/e2e-ux.cjs` (bestehende Tests, die das Lab berührt): grün.
- `node test/_axe-coding.cjs` (axe-core, WCAG 2.1 A/AA): 18 Zustände, 0 Verstöße.

## Fortsetzungspunkt (Ende der Sitzung 10.12.2026)
**Hier geht es weiter:**
1. **Warten auf Pablo.** Er sieht sich den Prototyp an: `prototyp/bogen.jpg` oder lokal im Produkt-Repo mit `git checkout coding-lab && npm ci && npm run build && npx vite preview`, dann `/coding/` öffnen. Ohne Gerätetoken läuft die Vorschau als Besucher. Er entscheidet E1–E11 in `04-entscheidungen.md`, vor allem:
   - **E1** Besucher
   - **E4** Umfang zum Ferienbeginn
   - **E7** Adresse der Sandbox
2. Danach **Inkrement 2** (so empfiehlt es auch Bewertung B):
   - Referenzspiel vollständig schreiben: `src/coding/kurse/block-challenge.js` bekommt das Spielmodell für Takt, Steine und Feld. Die Laufzeit ist in `sandbox-runtime.js` schon angelegt (`ablauf`: setze/rufe/lies).
   - Einstieg „Das baust du“ mit dem laufenden Spiel.
   - Belohnungen des Lerntrainers anbinden (Punkte/Sticker bzw. Level).
   - Dann Lektion 3 als erste Funktions-Lektion mit den Knöpfen ◀ ▶.
3. **Inkrement 3** enthält jetzt fest:
   - eigene Adresse für die Sandbox (Launch-Bedingung)
   - CSP als HTTP-Header
   - Sicherheitstest auch in WebKit und Firefox
   - echter Test auf iPhone/iPad
4. Weiter offen aus dem Prototyp:
   - die Zeit je Lektion mit Kindern messen
   - persönliche Angaben im Code (z. B. `spielname`) auf dem Server bereinigen (Inkrement 5, E10)
   - der Rest aus 05-bewertung.md, Abschnitt „Bleibt offen“
