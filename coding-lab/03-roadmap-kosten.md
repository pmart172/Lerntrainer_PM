# Coding Lab – Roadmap, Aufwand und KI-Kosten

Stand 10.12.2026. Die Schätzungen beruhen auf dem echten Repo und dem Prototyp. Inkrement 0 + 1 hat **eine Agenten-Sitzung** gedauert (etwa 4–5 Stunden mit Tests und Fotos). Dazu kam etwa eine halbe Sitzung für zwei Gutachten und die Korrekturen. Eine „Sitzung“ unten meint 4–5 Stunden Arbeit. Prüfzeit von Pablo ist nicht eingerechnet.

## Inkremente (Spec 19)
| Inkrement | Inhalt | Status | Aufwand |
|---|---|---|---|
| **0 Machbarkeit und Architektur** | Repo geprüft, Editor gewählt, Sandbox entschieden und gemessen, Plan für KI, Fortschritt, Kosten und Risiken | **erledigt** | – |
| **1 Interaktiver Prototyp** | `/coding/` mit Lektion 1 + 2, Editor, Ausführen, Live-Spiel, Fehler in drei Arten, Handy/Tablet/Desktop, KI simuliert, Karte in der Schüler-App, Grund-Sicherheitstests; danach korrigiert nach Gutachten A und B (Sandbox gehärtet, drei Angriffe als Tests, Texte, Freigabe der Hilfestufen) | **erledigt – wartet auf Pablos Prüfung** | – |
| **2 Fertiges Referenzspiel** | Ganzes Spiel als Musterlösung in Kinder-Schreibweise (`spiel.js`: Code je Lektion, `zusammensetzen`, 19 Spieltests + 12 kaputte Fassungen), Einstieg „Das baust du“ mit laufendem Spiel, Lektion 2 mit „Fallen lassen“ und gestuften Hinweisen, Belohnung XP/Level/„Mission“ (immer Arcade, Pablo 10.12.2026), Steuerkreuz mit festen Plätzen (Pablo 19:01), Lektionsplan `06-lektionsplan.md` | **erledigt** (Branch `cl-spiel`, Lektion 3 im Testbetrieb live) | – |
| **3 Sichere Umgebung fertig** | Ablauf-API (setze/rufe/taste/knopf/uhr/lies, Spur, Anlass mit Listener-Namen und echten ms), nachgebildetes `document`, Speicher-Budget, Sandbox-Seite für eine eigene Site (iframe `sandbox="allow-scripts"`, Herkunftsprüfung beidseitig), CSP-Header + `.htaccess` (mit echtem Apache getestet), Stufenschalter Testbetrieb/eingeschaltet, Browser-Workflow `coding-browser.yml`: Chromium, Firefox und WebKit grün (bf7fa14) | **gebaut** – offen: **Sandbox-Domain kaufen und in IONOS verbinden (Pablo)**, Repository-Variable `VITE_CODING_SANDBOX`, Gerätetest iPhone/iPad/Android (Schritte in `docs/coding-lab.md`) | Domain-Kauf + 1 h Gerätetest |
| 4 Lektionen 3–10 | 8 Lektionen: Texte, Visualisierungen (Funktionsaufruf-Spur, Takt/Millisekunden, Bedingung wahr/falsch, Matrix ↔ Stein, Reihen-Animation), Herausforderungen mit Verhaltensprüfungen, Gegenlesen durch unabhängige Prüfer | offen | 3–4 Sitzungen |
| 5 KI-Tutor | `frag` art `code`, `systemCode` mit 5 Hilfestufen (Freigabe von Stufe 4/5 auch serverseitig). Grenzen und Schalter wie die anderen Fächer (E6/E1 neu, 18:10/18:15): Kinder über `ki_quota` art `code` mit Tagesbremse, 300 im Monat im Modus abo und Schalter `coding`; Besucher in Lektion 1–2 wie die Probeseiten. Bereinigung persönlicher Angaben (E10), Klasse serverseitig (E11), Rechtstexte ohne neue Fassung, Tests (RLS, Funktionen, E2E). Pädagogik-Probe: eigene Probe und unabhängige Wiederholung (20 Fälle, 0 Fehler), Prompt angepasst (`07-ki-probe.md`); echter API-Lauf steht noch aus | **gebaut** auf Branch `cl-ki` (cacdae9), nicht live: Schema, Deploy von `frag` und `PROTOTYP = false` zum Launch | – |
| 6 Fortschritt und Export | optionale Synchronisierung übers Konto, Datei „Spiel herunterladen“ (eine HTML-Datei), eigener Export-Sicherheitstest | offen | 1 Sitzung |
| 7 Weihnachts-Landingpage + Gutschein-Ablösung | siehe unten | offen | 1,5 Sitzungen |
| 8 Unabhängige Qualitätssicherung | simulierte Prüfer je Lektion, axe (WCAG), Geräte, Tastatur/Touch, KI-Qualität; **getrennt davon** ein Test mit echten Kindern | offen | 1 Sitzung + Kindertest |

**Summe:** etwa 10–11 Sitzungen. Einschließlich Prüfrunden mit Pablo sind das realistisch 2–3 Wochen.

**Ehrliche Einschätzung zum Termin:** Die Weihnachtsferien beginnen in Hessen um den 22./23.12. Alle 10 Lektionen, KI, Export, Landingpage und eine saubere Sicherheitsprüfung bis dahin sind sehr knapp. Unser Vorschlag zur Entscheidung durch Pablo: Zum Ferienbeginn starten die **Lektionen 1–5 + KI + Landingpage**. Die Lektionen 6–10 und der Export folgen während der Ferien jeweils als Paket. Dann haben die Kinder nach der Ferienmitte ein spielbares fertiges Spiel. Voraussetzung bleibt: kein Launch ohne Sicherheitstest, Safari eingeschlossen.

## Inkrement 7 im Detail: Landingpage und Ablösung des Gutscheins
Pablo, 10.12.2026: Das Coding Lab **ersetzt ab dem Launch den 10-€-Amazon-Gutschein** als Angebot für neue Familien.
1. **Gutschein abschalten** (ein Schritt, am Launch-Tag). Er wird erst dann gebaut, nicht jetzt.
   - `GUTSCHEIN_AN = false` in `src/parent.js` und `AKTIV = false` in `supabase/functions/gutschein/index.ts`: keine neue Anmeldung mehr, POST antwortet 409 `pausiert` bzw. `beendet`.
   - Startseite: der Haken `[data-gs]` und die Zeile `.s-gs-zeile` kommen weg, die Box `gsnote` in „Konto erstellen“ ebenso.
   - `public/recht/testfamilien.html`: Status „beendet am …“. Wer schon einen Platz hat, wird weiter bedient (Gutschein nach dem ersten Block und der Bewertung). Zahlen-Seite und Versand bleiben, bis alle offenen Plätze erledigt sind.
   - Texte: Datenschutz `#testfamilien` („beendet, laufende Plätze werden abgewickelt“), `public/llms.txt`.
   - Tests: `e2e-gutschein.cjs` auf „beendet“ umstellen, `test:credits`, `test:rls`.
2. **Startseiten-Haken** an seiner Stelle: „Coding Lab – programmiere dein eigenes Spiel, kostenlos ab Klasse 7“. Er führt zur Landingpage.
3. **Landingpage** `/weihnachten/` (oder `/coding-lab/`): Leitsatz „Diese Weihnachten spielst du nicht nur Spiele. Du programmierst dein eigenes.“ Als Hauptdemo dient das echte Studio, Lektion 1 eingebettet. In der Vorschau läuft sie nur, wenn Pablo Besucher zulässt; sonst zeigt die Seite einen Film oder Bilder. Dazu der Kursweg mit 10 Meilensteinen, „Für Eltern: kostenlos ab Klasse 7, sicher, ohne Namen an die KI“, die Konto-Anmeldung ohne Umweg und FAQ mit JSON-LD (wörtlich gleich).
   - Einbindung: Menüpunkt und Abschnitt auf der Startseite, `sitemap.xml`, `llms.txt`, Besucherzähler (`site_hit` Seite `coding`), `test:credits` prüft die Texte.
   - Die normalen Wege für Anmeldung und Lernen bleiben unverändert.
4. **Rechtstexte**: Datenschutz (Coding Lab: Code nur auf dem Gerät; KI-Kontext; Export), AGB (kostenloses Zusatzfach, KI-Grenzen), Verzeichnis, `LEGAL.neu` → Zustimmungs-Gate. Offene Punkte für den Anwalt in `docs/recht-offen.md`.

## KI-Kosten (Spec 17)
**Annahmen:** Modell Sonnet 5.5 laut Repo: 2 $ je Mio. Eingabe-Token, 10 $ je Mio. Ausgabe-Token, Cache-Lesen 0,1 ×. Umrechnung 0,87 € je $ (`PREISE.eurPerUsd`).

| Je Frage | Token | Kosten |
|---|---|---|
| System-Prompt `systemCode` | ~2 000 Eingabe (zur Hälfte aus dem Cache) | 0,0022 $ |
| Kontext (Lektion, Aufgabe, Fehler, Code ≤ 4 000 Zeichen) | ~1 500 Eingabe | 0,0030 $ |
| Verlauf (≤ 8 Beiträge, im Mittel 3) | ~450 Eingabe | 0,0009 $ |
| Antwort einschließlich Nachdenken (Effort low/medium) | ~500 Ausgabe (gedeckelt bei 1 200) | 0,0050 $ |
| **Summe** | | **≈ 0,011 $ ≈ 1,0 ct** (vorsichtig: bis 1,7 ct ohne Cache und mit längeren Antworten) |

Das passt zur bisherigen Schätzung im Repo („KI etwa 2 ct je Frage“, `docs/abo-konzept.md`). Gemessen wird später über `ki_usage.art = code`.

**Fragen je Lektion** (Annahme, nicht gemessen): wenig 3, typisch 8, viel 20.

| Kind (ganzer Kurs, 10 Lektionen) | Fragen | Kosten je Kind |
|---|---|---|
| wenig | 30 | ≈ 0,30 € |
| **typisch** | **80** | **≈ 0,80–1,40 €** |
| viel (fragt bei jedem Schritt) | 200 | ≈ 2,00–3,40 € |
| ~~Obergrenze mit Deckel 150 Fragen je Kind und Kurs~~ – kein eigener Deckel mehr (E6 neu, 18:10); im Modus abo gelten die 300 Fragen je Kind und Monat über alle KI-Bereiche | – | – |

**Für die Kampagne** (kostenlos, Schätzung mit Abbruch: im Mittel 4 von 10 Lektionen, 8 Fragen je Lektion, 1,2 ct je Frage):
| Kinder, die starten | Fragen | KI-Kosten |
|---|---|---|
| 100 | 3 200 | ≈ 38 € |
| 1 000 | 32 000 | ≈ 380 € |
| 5 000 | 160 000 | ≈ 1 900 € |

Sonst entstehen keine laufenden Kosten: Die Sandbox läuft im Browser, und Fortschritt gibt es nur auf dem Gerät. Hosting bleibt IONOS.

**Steuerung** (seit E6/E1 neu, 10.12.2026, 18:10 und 18:15, wie die anderen KI-Bereiche):
- Schalter `ki_schalter` bereich `coding` (aus | alle | abo, startet wie `uebungen`).
- Kinder: dieselbe Tagesbremse wie die Übungen; im Modus abo höchstens 300 Fragen je Kind und Monat, gemeinsam mit Übungen und Hausaufgaben-Hilfe (≈ 3,60 € bei 1,2 ct je Frage).
- Besucher in Lektion 1–2: wie die Probeseiten (10 je Gerät und Tag, Bremse je IP, Gesamtdeckel `gesamt_seite`, Schalter `frei`).
- Die früheren Vorschläge (40 am Tag, 3 000 am Tag gesamt, 150 je Kurs) gelten nicht mehr.
- Ausgabe-Deckel von 1 200 Token je Antwort.
- Ein eigener Anthropic-Workspace mit Monatslimit ist möglich, z. B. für Besucher über `ANTHROPIC_API_KEY_FREI`, wie heute.
