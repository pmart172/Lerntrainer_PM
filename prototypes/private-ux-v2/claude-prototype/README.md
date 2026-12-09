# Claude prototype — Private UX V2 (gate 1)

Clickable prototype of the logged-in parent and student app. Open `index.html` in a browser (fonts load from cdn.jsdelivr.net; without network the system font is used). Also published as a private claude.ai artifact for Pablo.

- **Simulated data only** ("Beispielfamilie": Mia, class 7; Ben, class 5). Clicks move between screens; nothing is saved, bought or sent.
- **Real production assets:** colour tokens and fonts were read from the running app (commit e890af2) for the parent app (light/dark), Heft, Arcade and the existing Fußball sample design; logo and Lerntrainer KI avatars from `public/`; tab icons from `parent.js`/`look.js`. New nav icons are drawn in the same 24 px / 2 px line style.
- **Devices:** 320 and 390 phone (bottom tab bar), 768 tablet (icon rail), 1440 desktop (sidebar, two-column composition).
- **Navigation variants (audit 09), for the owner's decision:**
  - Parent A: Heute | Kinder | Übungsblöcke | Fortschritt | Konto, with an "Abo & Blöcke" shortcut in the sidebar and on Heute.
  - Parent B: Heute | Kinder | Abo & Blöcke | Konto. Block operations live in Heute and in each child; progress in the child detail.
  - Child A (class 3+): Heute | Lernen | KI-Hilfe | Fortschritt | Profil.
  - Child B: Heute | Lernen | Fortschritt | Profil plus a floating "Lerntrainer fragen" button with the KI avatar.
- **Status:** round 1 = Heute (parent and child) and the navigation shell. The remaining §37 screens follow in round 2.
- Source: `src/` (`style.css`, `app.js`, `page.html`, `build.py` reads logo, avatars and the Fußball picture from the app repo).

Not yet done: independent review, task tests, class 1–2 navigation, comparison screens against the baseline. Do not treat this as accepted design.
