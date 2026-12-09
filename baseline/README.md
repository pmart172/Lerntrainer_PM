# I0 — Baseline of the current app (9 Dec 2026)

Evidence for audits 08 and 13, gate 0 of `audits/15-ux-v2-approved-direction.md`. No production changes were made in this step.

## Source and method
- App source: `pmart172/learntrainer`, branch `main`, commit **e890af2** (9 Dec 2026). `npm run build` succeeded.
- Synthetic data only: one parent account (`eltern@example.com`) with two children, "Lena" (class 7, Deutsch block finished, evaluation present, design wish open) and "Tom" (class 9, Mathe block 2 of 5 done, exam in 5 days, open block wish for Englisch). Mock Supabase from the app repo (`test/mock-supabase.js`). No real accounts, no payment, no AI calls.
- Capture script: `capture.cjs` (run: `node baseline/capture.cjs <learntrainer checkout> <out>`). Full-page screenshots, converted to JPEG for size. `index.json` lists every file with screen ID, width and scheme or look.
- Widths: 320, 390, 768 and 1440 CSS px. Parent app in light mode at all four widths, plus dark at 390 and 1440. Student app at all four widths in **Heft**, **Arcade** and the existing **Fußball** sample design (Mein Design → "Beispiel zum Ausprobieren", applied app-wide).
- Note: on full-page phone captures the fixed bottom tab bar of the parent app appears in the middle of the image. This is an artefact of full-page capture, not a layout defect.

## Screens captured (`shots/`)
| ID (audit 08) | Screen | Captures |
|---|---|---|
| P02 | Heute | 6 (4 widths light, 2 dark) |
| P03 | Kinder / child page | 6 |
| P04 | Ziel (goal page) | 6 |
| P05 | Neuer Übungsblock (short form vAsk, incl. S01 material picker) | 6 |
| P09 | Child block wish (deep link `/?anfrage=`) | 6 — **see observation O7** |
| P13 | Mein Design (parent) | 6 |
| P14 | Abo & Blöcke | 6 |
| P19 | Einstellungen | 6 |
| P20 | Feedback | 6 |
| K02 | Student start page | 12 (4 widths × Heft/Arcade/Fußball) |
| K03 | Goal hub (Heute tab) | 12 |
| K07 | Block wish form | 12 |
| K10 | Homework help intake | 12 |
| K14 | Mein Design (student) | 8 (Heft, Arcade) |

Further states come from the existing tests' own screenshot output (`test-shots/`):
- `eltern` (shots-eltern): P02–P04, P14, P19, P20, phone/desktop, light/dark.
- `hausaufgabe`: K10 form, photo, K11 conversation, wish hand-off, parent Heute line and child page.
- `frag-uebung`: K12 contextual tutor, phone and PC.
- `design` / `design-eltern`: K14/K15 sketches, trial, final; P13 flow, paying with blocks.
- `looks`: Heft and Arcade start, exercise and reward. `welten`: class 1–2 worlds. `grundschule`: class 2/3 gates in both apps.

**Not captured yet:** P01 (login/consent/onboarding), P06–P08, P10–P12, P15–P18, P22 detail cards, K01 pairing, K04–K06, K08/K09 as separate states, S02–S09 camera/crop/mask dialogs at all widths. These are needed before the matching increments (I3/I4/I9) and are planned there.

## Test results on e890af2 (`tests.tsv`, logs not committed)
| Test | Result |
|---|---|
| e2e-kamera, anfordern, wunsch, fotos, ux, lernen | PASS |
| e2e-hausaufgabe, frag-uebung, grundschule, looks, design, design-eltern | PASS |
| shots-eltern | PASS |
| e2e-welten | Assertions **PASS** ("Welten e2e ok"), but the process did not exit and was stopped after 300 s. Harness issue, Low. |
| npm test:ocr, crop, credits, rls, report, auftraege, push, trainer, thema | PASS |
| npm test:functions (Deno) | **NOT RUN** (Deno is not installed in this environment) |
| e2e.cjs (needs a transfer.json) | **NOT RUN** |
| Physical camera / Safari | **NOT RUN** (fake camera only) |

## Findings requested by audit 13
- **F09, sketch count: 4.** The count is the same in every place that states it: `SKIZZE_STILE` (hell, dunkel, bunt, klar), `CONFIG.thema.entwuerfe = 4`, the student texts in `meindesign.js`, the checkout and webhook purchase mails, the Datenschutz and Verzeichnis texts. The "three" in older notes is historical. No discrepancy remains in source.
- **F03, camera hand-off: still present in source.** In `src/camera.js`, `close()` removes the dialog first and then assigns `inp.files = dt.files`. On failure it only writes `console.error` and returns, so the photos are lost without any message. Reproduction is **NOT RUN**: it needs Safari or a physical device. Planned for I4 before any change.
- **F05, homework stale callbacks: still unguarded in source.** `src/hausaufgabe.js` keeps one global session `H`, and no session-identity check after awaited answers was found. Reproduction is **NOT RUN**. Planned for I4.
- **F10, partial submit in vAsk: not reproduced.** **NOT RUN**. Planned for I6.
- **Entitlement matrix.** Derived from source (`gsK`, `nurKlein`, `kiOn`, `ki_quota` switches) and not runtime-verified cell by cell. No discrepancy found.

| Capability | Class 1–2 | Class 3–4 | Class 5+ |
|---|---|---|---|
| Lernbereich (with access) | yes, worlds + read-aloud | yes | yes |
| Frag den Lerntrainer on Lernseiten | no | KI plans | KI plans |
| AI in Übungen | — (no blocks) | KI plans | KI plans |
| Hausaufgaben-Hilfe | no | KI plans | KI plans |
| Übungsblöcke / child block wish | no | yes | yes |
| Plans ki/bloecke bookable | not if every child is class 1–2 | yes | yes |
| Look | worlds (or "ohne Welt": Heft/Arcade) | Heft/Arcade/Mein Design | Heft/Arcade/Mein Design |

## Baseline observations (from screenshots; no scores, per audit 13)
- **O1, parent desktop.** At 1440 px everything sits in one column about 560 px wide. Most of the screen is empty, there is no master-detail layout, and the tabs are a capsule in the header.
- **O2, parent Heute.** An open design wish is the first and largest card, with sample pictures and a commercial button. It pushes "Diese Woche" and "Was ansteht" (the block wish, the finished block) down. On a 390 px phone the actionable block wish is below the fold.
- **O3, parent navigation.** Heute | Kinder | Abo & Blöcke | Feedback | Einstellungen. There is no "Übungsblöcke" or "Fortschritt" section; block operations live inside each goal.
- **O4, student start page.** One long scroll with no persistent navigation: cheer, week, next exam, Lernbereich, goals, wish, training numbers, referral, notifications, appearance (and on desktop two columns). The homework-help entry depends on AI status and was not visible on the start page with the mock. It is reachable via `#hausaufgabe`.
- **O5, goal hub.** It has its own local tabs (Heute / Alle Übungen / Fortschritt / Ziele) with a "← Start" button. That is a second navigation model inside the student app.
- **O6, themes.** Arcade (dark) and the Fußball sample re-skin every captured screen, including homework help and the wish form. Controls stay in the same places. Good basis for "personalise without moving controls".
- **O7, P09 deep link.** `/?anfrage=rq1` showed Heute instead of the wish in the mock. Opening the wish via "Ansehen" in Heute works (covered by e2e-wunsch). **NOT VERIFIED** whether this is a mock limitation or a real deep-link issue; to check in I2.
