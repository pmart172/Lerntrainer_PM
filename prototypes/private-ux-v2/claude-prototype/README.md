# Claude prototype — Private UX V2 (gate 1)

Clickable prototype of the logged-in parent and student app for the owner's direction decision (spec "Private Application UX V2" §37, audits 09/13/15). Open `index.html` in a browser; fonts load from cdn.jsdelivr.net (without network the system font is used). The same file is published as a private claude.ai artifact for Pablo.

**No production code was changed.** Simulated data only ("Beispielfamilie": Mia, class 7; Ben, class 5). Clicks move between screens; nothing is saved, bought or sent.

## How to use
Dark bar at the top (not part of the app): role (Eltern/Kind), device (320, phone 390, tablet 768, desktop 1440), look for children (Heft, Arcade, Mein Design: Fußball) or mode for parents (light/dark), navigation variant A/B, screen list, and **Vergleich Neu/Vorher**. "Vorher" shows the baseline screenshot of the current app (`../../../baseline/`) for the same screen where one exists.

## Screens
| Parent | Child (class 3+) |
|---|---|
| Heute (action centre, current information, children, week, next dates, Abo shortcut) | Heute (next exercise first, design/block status, Lernbereich and help entries, week and rewards) |
| Kinder | Lernen (resume, blocks, subjects → Lernseiten) |
| Child detail: Übersicht · Lernen und Ziele · Auswertungen · Einstellungen | Lerntrainer fragen (four purposes) |
| Übungsblöcke (filters by child and status) | Hausaufgabe zeigen (photo, masking review, confirmation) |
| Neuer Übungsblock, 5 steps incl. material preparation and review | Hausaufgaben-Hilfe chat (desktop: sheet beside the chat) |
| Wunsch freigeben (approval with cost and confirmation sheet) | Block wünschen, 5 steps, then status timeline |
| Auswertung (layered; measured vs. AI assessment labelled) | Dein Block (exercise roadmap; Arcade uses missions) |
| Fortschritt (family / per child; activity, completion and results separate) | Fortschritt |
| Abo & Übungsblöcke | Profil (looks, Mein Design, reminders, help) |
| Mein Design für Ben (approval; block option disabled when the balance is too low) | Mein Design: four sketches |
| Ziel (block lifecycle P08) | |
| Willkommen (onboarding checklist P14) | |
| Konto (grouped, destructive actions separate) | |

## Navigation variants (owner decision pending)
- Parent A: Heute | Kinder | Übungsblöcke | Fortschritt | Konto, plus "Abo & Blöcke" shortcut (sidebar, Heute, Konto). Parent B: Heute | Kinder | Abo & Blöcke | Konto.
- Child A: Heute | Lernen | KI-Hilfe | Fortschritt | Profil. Child B: four tabs plus a floating "Lerntrainer fragen" button.
- Child C (owner idea, 9 Dec): Heute | Lernen | centre button | Fortschritt | Profil. The centre button opens and closes the Lerntrainer chat window (phone: window above the tab bar; tablet: panel over the content; desktop: docked panel beside the content). It holds the purpose hub (Hausaufgaben verstehen, Thema verstehen, Klassenarbeit, Fehler) and the running homework chat, which stays while the window is closed until the child ends it. It opens only existing AI surfaces — no general-purpose chat (§24).
- Both independent reviewers recommend A over B; C is not reviewed yet. Remaining screens were built in A/C; all variants are switchable.

## Design decisions
- Production tokens and fonts read from the running app (e890af2): parent `eltern.css` light/dark, Heft (Lexend + Caveat), Arcade (Rubik + Silkscreen), Fußball sample (Saira Condensed + Lexend, stripes, banner picture). Logo, symbol and Lerntrainer KI avatars from `public/`. Tab icons from `parent.js`/`look.js`; new nav icons drawn in the same 24 px / 2 px line style.
- Looks change colour, type, wording (Übung/Mission/Spiel, Punkte/XP/Tore) and decoration, never the position of controls.
- Phone: bottom tab bar, sequential flows with a sticky action bar. Tablet: icon rail, two columns where useful. Desktop: sidebar with children and Abo shortcut, two-column composition, forms limited to 720 px, documents beside controls.
- Open decisions stay until resolved (approving Ben's wish removes it from Heute and the bell, and adds the "wird erstellt" line). The bell count equals open decisions, not unread items. Processing is shown separately with a spinner, never a percentage.
- AI output is labelled "Einschätzung des Lerntrainers (KI)" and kept apart from measured results; percentages across blocks carry a non-comparability note; no sibling ranking, no mastery score.
- Children never see prices; parents see the exact block cost and balance before every confirmation.

## New vs. existing functionality (spec §2)
All screens re-arrange existing capabilities. Items that need a check or small new work before coding:
- **Übungsblöcke overview across children** and **family Fortschritt**: new views of existing data (goals, jobs, results, kid_requests); no new backend expected.
- **Bell / action overview**: derived from existing state only; no read receipts or history (persistent history stays out of scope).
- **Parent light/dark choice in Konto**: does not exist today (the parent app follows the system setting; no setting in `parent.js`). New, marked "neu – braucht Freigabe" in the prototype; drop it if not approved.
- **Centre chat window (variant C)**: new navigation pattern for existing AI surfaces; the homework chat staying open while the window is closed needs the same ephemeral rules (deleted when ended or when the app is closed).
- **Declining a design wish** (parent): does not exist today; marked in the prototype.
- **Warning before leaving an active homework chat** ("Fertig" asks first): small new UX following finding F06.
- **Desktop document preview beside the homework chat**: shows the already prepared photos from the device; nothing is stored.
- Not covered: class 1–2 navigation and worlds, onboarding (P14), loading/error/empty states for every screen, exercise engine and Lernseiten (unchanged by design).

## Status
Round 1 (shell, Heute, variants), round 2 (all §37 screens plus P08 and P14) and the fixes from two independent simulated reviews are done — see `REVIEW.md`. Not a user test, not an approved design.
Source: `src/` (`style.css`, `app.js`, `screens.js`, `page.html`, `build.py` reads logo, avatars, sample pictures and baseline screenshots from the app and PM repos).

## Round 3 (owner feedback, 9 Dec, evening)
- The four help choices (Hausaufgaben verstehen, Thema verstehen, Klassenarbeit, Aus Fehlern lernen) moved from the KI-Hilfe screen to **Lernen** ("Wobei brauchst du Hilfe?"). Heute links there ("Hilfe beim Lernen").
- **KI-Hilfe is no longer a screen.** In every child variant it opens and closes one chat window: a normal tab in A, the round centre button in C, the floating button in B. The window has a text field and knows the page the child is on ("Ich sehe: …"). It greets with what it sees and offers questions about that page (Heute, Lernen, Dein Block, Fortschritt, Profil, Mein Design). Free text gets a placeholder answer in the prototype.
- Homework help: the page shows the masked worksheet, and the chat window talks about it. On desktop they sit side by side. The chat stays until „Fertig“.
- A and C now behave the same. Only the button differs.
- **New, needs owner approval:** a page-aware chat on Heute, Lernen, the goal page, Fortschritt, Profil and Mein Design. Today the AI only answers on Lernseiten, in Übungen and in the homework help. Building it means:
  - a new `frag` mode with device-built page context (goal, results, evaluation text; no name);
  - prompt rules;
  - the legal texts (ki.html, Datenschutz `#ki`, Verzeichnis 14);
  - counting against the 300 questions a month.
  This is the general-purpose chat that spec §24 says needs separate approval. It also allows text-only homework questions.

## Round 4 (independent review, 9 Dec, night)

The review rated the prototype 9.0 (parents), 8.8 (children) and 8.9 overall, against a target of 9.5. It asked for refinements before any production coding; all ten points are in this round. Before-and-after screenshots for every significant change are in `round4/index.html`; it is also published as the artifact "Lerntrainer UX V2 – Runde 4, vorher und nachher".

1. **Navigation.**
   - Parents: variant A only.
   - Children: variant C (centre button) is the default; A and B can still be switched on for comparison.
   - Class 1–2 and plans without KI have no AI entry at all, and class 1–2 has no block wish.
2. **Page-aware AI.** It is out of the UX redesign: the centre button opens only the help that exists today. The page-aware chat is still in the prototype behind the demo switch "KI zur Seite: Vorschlag zeigen", striped and labelled as a proposal. The separate proposal is in `../kontext-ki-vorschlag.md`; it covers context, instructions, privacy, gates, quota, cost, safeguards, lifecycle and devices.
3. **Parent Heute.**
   - Order: decisions → children → dates → week → subscription.
   - Running and failed requests appear inside each child's card.
   - The bell counts open decisions and goes down as they are resolved (approve or decline, next block or close goal, unlock or decline the design, retry).
4. **Child Heute.**
   - The greeting and points share one line, and only notices that need a tap sit above the learning step.
   - The button comes right after the title, with the progress stamps below it, and the football picture is inside the learning card.
   - The structure is the same in every look.
   - The design notice comes from the request state, not from the look.
5. **Lernen.** Continue → subjects and Lernseiten → blocks → a compact help list. The large help cards are gone.
6. **Fortschritt.**
   - "So sicher bist du" and the overall "% richtig" are gone.
   - Every percentage now belongs to one exercise and comes with counts ("18 von 23 Antworten richtig").
   - Measured results are labelled "gemessen", and the AI's reading sits in a separate section marked "KI" (child Fortschritt, Dein Block, parent Fortschritt and Auswertung).
7. **Forms.**
   - "Neuer Übungsblock" (parents) and "Block wünschen" (child) are each one adaptive form; anything already known is skipped.
   - Values stay when you go back and return, and the summary and confirmation show what was actually typed.
   - Materials are optional for blocks and required for homework help.
8. **Missing states.** The demo bar has a **Zustand** switch:
   - Parents: normal, nothing to decide, no child yet, too few blocks, block could not be created (with retry), upload fails, camera not allowed, plan Lernbereich, only a class-2 child.
   - Child: normal, no block, wish waiting, block done with evaluation, class 2 (Piraten-Insel, read-aloud, big buttons, no AI, no blocks), plan without KI, camera not allowed, sending fails.
   - Devices: "Tablet quer" added.
9. **Technical quality.**
   - State changes are consistent across screens: balance, bell, child cards, the block list and dates follow every decision.
   - Every click that only simulates something shows a toast marked "Simuliert".
   - `tools/flows.cjs` runs 8 end-to-end journeys with assertions; all pass.
   - `tools/shot3.cjs` checks for page errors and horizontal overflow at 320 px, 390 px, tablet, tablet landscape and desktop; none found.
10. **Approval.** Brand assets, colour tokens, fonts and the look mechanics are unchanged.

Still open:
- the owner's approval of the refined direction, and a decision on the page-aware AI proposal;
- real task tests with parents and children;
- dark mode for Heft;
- the class-2 Einhorn world (only the Piraten-Insel is drawn).

## Round 5 (owner, 10 Dec)

- The help menu that was in the centre panel ("Wobei brauchst du Hilfe?") now sits in **Lernen**, right after "Weiterlernen". It is four compact tiles: one row of four on tablet and desktop, two by two on phone. Heute's second entry "Hilfe beim Lernen" jumps there.
- The **centre button** opens the context-aware Lerntrainer:
  - It shows "Ich sehe: <Seite>".
  - Its suggested questions follow the page and the Zustand, for example no block, wish waiting, or block done.
  - Answers can carry buttons that open screens (exercise, Lernseite, homework help, wish form, evaluation). They never send or buy anything.
  - The demo switch "KI zur Seite" is gone; this is now the design.
  - It is still a new capability, so it is marked "Prototyp · neue Funktion"; plan in `../kontext-ki-vorschlag.md`.
- `tools/flows.cjs` has a new journey for the centre button and the help menu; all journeys pass. No overflow at 320 px, phone, tablet or desktop.
