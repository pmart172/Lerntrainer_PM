# Lerntrainer Coding Lab – „Block Challenge“

Ein neues, kostenloses Zusatzfach im Lerntrainer: Kinder ab Klasse 7 lernen echtes JavaScript und programmieren Schritt für Schritt ihr eigenes Spiel mit fallenden Blöcken. Produkt-Repo: pmart172/learntrainer, Branch **`coding-lab`** (nicht live, deployt nirgends). Entwickler-Kurzfassung dort: `docs/coding-lab.md`.

| Datei | Inhalt |
|---|---|
| [01-konzept-curriculum.md](01-konzept-curriculum.md) | Produktkonzept, Pablos Entscheidungen, Lernmethode, 10 Lektionen, Personalisierung, IP, Datenschutz |
| [02-architektur-sicherheit.md](02-architektur-sicherheit.md) | Architektur, Editor, Sandbox (Worker statt iframe), Sicherheitstests, Restrisiken, Fortschritt, KI-Server-Plan, Export-Skizze |
| [03-roadmap-kosten.md](03-roadmap-kosten.md) | Inkremente 0–8 mit Aufwand, Termin-Einschätzung, Gutschein-Ablösung (Inkrement 7), KI-Kosten je Kind und Kampagne |
| [04-entscheidungen.md](04-entscheidungen.md) | Entschiedenes und offene Fragen an Pablo |
| [05-bewertung.md](05-bewertung.md) | simulierte Bewertung nach Spec Abschnitt 20 (kein Test mit Kindern) |
| [prototyp/](prototyp/) | 72 Fotos + Kontaktbogen `bogen.jpg` (Lektion 1 + 2, Start und gelöst, Handy/Tablet/Desktop, hell/dunkel, Fehler, KI) |

## Fortschritts-Tracker
| Inkrement | Status | Nachweis |
|---|---|---|
| 0 Machbarkeit und Architektur | ✅ erledigt 10.12.2026 | 02-architektur-sicherheit.md, 03-roadmap-kosten.md |
| 1 Interaktiver Prototyp (Lektion 1 + 2) | ✅ gebaut 10.12.2026 · ⏳ **Prüfung durch Pablo** | learntrainer `coding-lab` (Commits siehe unten), prototyp/, Tests grün |
| 2 Fertiges Referenzspiel | offen | – |
| 3 Sichere Umgebung fertig (inkl. Safari) | offen, Grundtests grün | `test/e2e-coding-sicherheit.cjs` |
| 4 Lektionen 3–10 | offen (Gerüst steht) | `src/coding/kurse/block-challenge.js` |
| 5 KI-Tutor (Server) | offen (Panel + Schnittstelle stehen, simuliert) | 02 § 6 |
| 6 Fortschritt (Sync) und Export | offen (Fortschritt auf dem Gerät steht) | 02 § 5, § 7 |
| 7 Weihnachts-Landingpage + Gutschein ablösen | offen, geplant | 03 „Inkrement 7 im Detail“ |
| 8 Unabhängige QS + Test mit Kindern | offen | 05 (nur simuliert) |

**Tests im Produkt-Repo (nach `npm run build`), Stand 10.12.2026:**
- `node test/e2e-coding.cjs`: grün. Lektion 1 + 2 komplett, drei Fehlerarten, Handy, KI-Panel, Sperre unter Klasse 7, Karte in der Schüler-App
- `node test/e2e-coding-sicherheit.cjs`: grün. Endlosschleifen nach 1,7–2,4 s gestoppt, die Seite antwortete dabei in ≤ 49 ms. 20 Zugriffe blockiert, 0 Anfragen nach außen, Speicherfresser abgelehnt bzw. gestoppt, 22 bösartige Nachrichten verworfen, HTML nur als Text.
- `npm run test:credits` und `node test/e2e-ux.cjs`: siehe Commit-Nachricht des Inkrements.

## Fortsetzungspunkt (Ende der Sitzung 10.12.2026)
**Hier geht es weiter:**
1. **Warten auf Pablo:** Prototyp ansehen (`prototyp/bogen.jpg` oder lokal: im Produkt-Repo `git checkout coding-lab && npm ci && npm run build && npx vite preview`, dann `/coding/` öffnen; ohne Gerätetoken läuft die Vorschau als Besucher). Er entscheidet E1–E9 in `04-entscheidungen.md`, vor allem **E1 Besucher** und **E4 Umfang zum Ferienbeginn**.
2. Danach **Inkrement 2**: Referenzspiel vollständig schreiben (`src/coding/kurse/block-challenge.js` → Spielmodell für Takt, Steine, Feld; Laufzeit-Ablauf für Tasten und Takt in `sandbox-runtime.js` ist angelegt: `ablauf`, `setze`, `rufe`, `lies`). Dann Lektion 3 als erste Funktions-Lektion mit Knöpfen ◀ ▶, die über `ablauf` die Funktionen des Kindes rufen.
3. Offene Kleinigkeiten aus dem Prototyp: echter Test auf iPhone/iPad (Safari), die Zeitmessung „20–30 Minuten“ mit einem Kind, und die Punkte aus der Gegenlesung, die noch offen sind (05-bewertung.md, Abschnitt „Gegenlesung“).
