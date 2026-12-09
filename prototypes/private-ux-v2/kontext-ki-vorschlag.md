# Proposal: page-aware Lerntrainer chat ("KI zur Seite")

**Status:** chosen by the owner as the design of the centre button (10 Dec 2026). It is a new capability and not built yet; production work needs the decisions in section 12.
**Prototype:** child role, centre button. The panel says "Prototyp · neue Funktion", and its answers are examples. Some answers carry buttons that only open screens, such as "Übung 3 starten", "Lernseite …" or "Hausaufgabe zeigen". Anything that sends or changes something, such as a wish, still needs the child's own tap on that screen.

## 1. What it is

Today the Lerntrainer answers questions in four places:
- on Lernseiten (`frag` art `seite`);
- inside an exercise (art `uebung`, with the exercise as context);
- in the homework help (art `hausaufgabe`, with photos);
- on the public website (art `website`).

The proposal adds a fifth place: the chat window behind the centre button knows the app page the child is looking at, such as Heute, Lernen, Dein Block, Fortschritt, Profil or Mein Design, and can answer questions about it. Examples:
- "Warum war Brüche addieren schwerer?"
- "Wie lerne ich bis zur Arbeit?"
- "Erklär mir meine Auswertung"

## 2. Context that would be sent

The context is built on the device, the same way `kiKontext` does it for exercises (`src/trainer.js`). It contains only what the page already shows, as plain text, at most **2,000 characters**. Everything comes from data the student app already receives in `kid_state` and `kid_lern_status`.

| Page | Context (plain text) | Never sent |
|---|---|---|
| Heute | Subject, goal title and date; next exercise title, its number and the block size; days until the exam; whether a block is being prepared | First name, streak, points |
| Lernen | Class, Land/plan, subject list; the open goals and their status; Lernbereich access (yes/no) | Prices, credits, parents' data |
| Dein Block | Exercise titles and order; for exercises already done, the % correct and counts (for example "18 von 23"); the areas from the evaluation (label, got/max) | Solutions or items of **open** exercises; the child's own answers and texts |
| Fortschritt | The last 3 exercises with % and counts; the kid text of the evaluation (`analysis.kid`) | Parent-only analysis (`summary`), notes |
| Profil / Mein Design | Which settings exist; design state (sketches ready, final being drawn) | The child's hobby text, photos |

The child's first name is replaced by `{name}`, as for exercises (`ohneName`). The server would also check that no name is left (`ki_kind`).

## 3. Instructions per page

The new prompt `systemApp(seite)` in `_shared/frag.js` would reuse the existing **LEHREN** rules and the safety line. On top of that, each page gets a short instruction:

- **Heute:** plan and motivation. It may suggest the next exercise or a Lernseite. It never promises grades.
- **Dein Block:** it explains the topics of the block. Practice tasks use other numbers or words, in the `[[aufgabe]]` format that is checked in the chat. If the question is about a specific open exercise, it points to "In Übung N fragen", where the AI sees the task. It never gives a solution to an open exercise; the context doesn't contain them anyway.
- **Fortschritt:**
  - It explains the evaluation in simple words.
  - A percentage always refers to one exercise.
  - It never makes claims like "du kannst X" (no mastery language, review item 6).
  - It keeps the measured results and its own reading apart.
- **Lernen:** it helps the child find their way, such as which Lernseite fits or where a subject is. It can recommend Lernseiten from the plan.
- **Profil / Mein Design:** app help only.
- **Every page:** it stays on learning and the Lerntrainer. Anything else gets a short, friendly no.

**Homework typed as text** (spec §24 needs a separate approval for this). Recommendation: the AI explains the concept with its own example and suggests the photo homework help. It does not work through a typed homework task step by step.

## 4. Privacy and data minimisation

- **What is sent:** only page-visible facts. No free texts of the child, no photos, no parent data, no prices or credits. The data is pseudonymised (`{name}`), not "anonym".
- **What is stored:** nothing, as with the other arts. Logs hold counts and cost only (`ki_usage`). The conversation lives only in the open panel on the device.
- **Legal texts to update:**
  - `public/recht/ki.html` (a new place where it answers);
  - Datenschutz `#ki` (which page data is sent);
  - Verzeichnis 14;
  - `docs/recht-offen.md` (whether this needs a new consent version, or whether the `LEGAL.neu` note suffices).

## 5. Age and subscription gates

These are the same rules as the existing AI, with no new logic:

- Classes 3 and up only. Classes 1–2 have no AI; the answers would be text they can't read yet.
- It needs a plan with KI (`ki` / `bloecke`), a running start month or `kid_frei`. This is checked by `ki_quota` with a new area in `ki_schalter`, `app`, which can be switched separately on the Zahlen page.
- It is off on the free probe pages.
- **Parent view (`?ansicht`):** recommended off at first. The parent's JWT would work, but that is not the use case.
- A child who isn't eligible sees no button and no teaser (UWG Anhang Nr. 28, Apple 3.1.3). This already holds in the prototype for "Abo ohne KI" and "Klasse 2".

## 6. Quota

- The chat counts toward the **existing** limits: 300 questions per child and month in mode `abo` (`ki_limits().monat`), and the silent daily brake of 200.
- It gets its own usage area, `ki_usage.art = 'app'`, so the Zahlen page shows how much it is used next to Lernseiten, Übungen and Hausaufgaben.

## 7. Expected AI cost

These are estimates, not measurements. Model: Sonnet 5.5 at $2 input and $10 output per million tokens (`PREISE` in `_shared/frag.js`), effort `low`, or `medium` with a practice task. €1 = $1/0.87.

| Part | Tokens per question |
|---|---|
| System prompt (rules + page instruction) | ~1,200 |
| Page context | ~400–700 |
| History (up to 8 turns) | 0–1,200 |
| Answer incl. adaptive thinking | ~300–800 |

| | Per question | 30 / month | 100 / month | 300 / month (cap) |
|---|---|---|---|---|
| Without caching | 0.5–1.2 ct | €0.15–0.40 | €0.55–1.25 | €1.60–3.70 |
| System prompt + context cached | 0.3–0.9 ct | €0.10–0.25 | €0.30–0.85 | €0.90–2.50 |

How these figures are worked out:
- Input is 1,600–3,100 tokens at $2 per million, which comes to $0.003–0.006.
- Output is 300–800 tokens at $10 per million, which comes to $0.003–0.008.
- Cached reads are billed at about a tenth of the input price, and the first message of a conversation pays for writing the cache.

- The worst case (300 questions a month, all with long histories) uses up a large part of the KI plan's margin (5.99 € plus 2 € per further child), because the cap is shared with Lernseiten, Übungen and Hausaufgaben.
- **Before launch:** pilot it with the own family and take the real average from `ki_usage` (art `app`). Then decide whether the 300 cap stays shared.

## 8. Educational safeguards

- It explains instead of solving, asks back, and says right or wrong only after the child has answered (the LEHREN rules).
- Open exercises: the context has no items or solutions. A question about a specific task is sent to the in-exercise help, where the task is visible.
- No mastery wording and no grade predictions. A percentage always refers to one exercise.
- Practice tasks use different numbers and words and are checked in the chat.
- The safety line (Nummer gegen Kummer 116 111, 112) is the same as for the other arts.

## 9. Conversation lifecycle

- There is one conversation per page context, the way `frag-uebung` keeps one per exercise item.
- It is kept on the device while the panel is open and the page stays the same.
- Leaving the page or closing the app ends it. Nothing is stored on the device or the server.
- At most 8 turns are sent (`MAX_VERLAUF`). A question is at most 50 words, the same counter as today.
- The homework chat stays separate (photos, "Fertig" deletes it). While it runs, the panel shows "Deine Hausaufgabe läuft" at the top.
- Parents see usage counts per area, as for the homework help. They never see texts.

## 10. Mobile and desktop

- **Phone:** the window sits above the tab bar. **Tablet:** a 380 px overlay. **Desktop:** docked at 420 px. On desktop the window stays open and follows the page; on phone and tablet, changing pages closes it.
- At the top, "Ich sehe: <Seite> – …" shows the child what the AI receives.
- Answers can offer buttons that open screens: an exercise, a Lernseite, the homework help, the wish form or the evaluation. They never send, buy or change anything themselves. On phone and tablet, opening a screen closes the window.
- There are three suggested questions per page as chips, a text field (Enter sends) and the camera button, which starts the homework help.
- Accessibility: `role=dialog`, closes with Escape, answers stream into an `aria-live` region, touch targets are ≥ 44 px.
- The window was checked at 320 and 390 px in the prototype.

## 11. What implementation would touch

- **Device:** a new `src/ki-seite.js` with one context builder per page from `kid_state`, and the panel in `src/frag-uebung.js` reused with a page header.
- **Server:**
  - `frag` art `app` with `systemApp(seite)` and the same quota and refund path;
  - `ki_schalter` area `app`, `ki_quota` and `ki_usage` art `app`;
  - the Zahlen page row.
- **Legal:** ki.html, Datenschutz `#ki`, Verzeichnis 14, `docs/recht-offen.md`.
- **Tests:** `npm run test:functions` (the new art, the name check, the switch), `test:rls` (quota/usage art), and an e2e test of the panel with `__FRAG_MOCK__`.

## 12. Decisions for the owner

1. ~~Build it at all?~~ Yes, as the centre button (owner, 10 Dec). Still open: when, relative to the UX redesign.
2. Which pages for a pilot? Recommendation: **Dein Block** and **Fortschritt** first. They have the highest value and the context is clear.
3. Should it share the 300-question cap with the other AI uses, or have its own?
4. The rule for typed homework (section 3).
5. Parent view: off (recommended) or on?
