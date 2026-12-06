# Increment 3 — Child UX/UI target
Proposal, not approved implementation. Preserve Heft, Arcade, worlds, Mein Design and all entitlements. Navigation shell independent of theme. Learning pages and exercise UI unchanged.
## IA
Heute | Lernen | Fortschritt | Profil. Mobile bottom bar with icon + text, desktop persistent top navigation (no duplicate bar); no shell inside active exercise, homework interaction or custom-design wizard. Goal-specific tabs remain scoped to that goal. Use consistent back destination and restore scroll, focus and selected tab; deep links #g-, #r-, #design, #hausaufgabe and parent preview remain supported. Proposed new hashes #heute #lernen #fortschritt #profil, avoid existing links; unknown routes return home safely.
## Wireframes (German, illustrative synthetic data)
Heute:
  Hallo, Lena!                         [Profil]
  [Compact design status, only if relevant]
  HEUTE DRAN
  Deutsch · Das oder dass
  15 Min · Übung 2 von 3
  [======----] 1 von 3 geschafft
  [ Jetzt üben / Weitermachen ]
  Nächste Klassenarbeit · Mathe · in 4 Tagen >
  Diese Woche   Mo Di Mi Do Fr Sa So
  [Hausaufgaben-Hilfe >] only if eligible
  [Alle Lernangebote >]
Lernen:
  Deine Übungen                         [Block wünschen]
  [Deutsch | 1/3 | Weiter >] [Mathe | kommt bald]
  [Lernbereich >] existing route /lernen/
  [Hausaufgaben-Hilfe >] eligible only
  [Wunschstatus] existing requests
Fortschritt:
  Das hast du geschafft
  [Übungen] [Lernzeit] [Sticker/XP, theme-dependent]
  Diese Woche: completed days, current week identified
  Verlauf: weekly minutes, comparable goal results only
  Rückmeldungen / Abzeichen
Profil:
  Dein Aussehen [Heft] [Arcade] [Mein Design] [worlds if eligible]
  Töne / Benachrichtigungen (existing conditions)
  Datenschutz / Hilfe / friend feature as currently permitted
## Rules
Primary action: resume unfinished task first, otherwise existing recommended eligible practice; if exam card represents same action consolidate. Preserve exact routing and due logic. If no task, present a positive state and eligible next action; if locked do not promise access. If all complete, celebrate without urging extra purchases. First-run theme option compact, skip with default and revisit; no loss of status for custom design requests. Preserve approved/pending sketch selection and parent consent flow.
Age differentiation: grades 1–2 large simple labels, optional worlds, no new homework access; grades 3–6 approachable progress; older students can select less playful Heft or Arcade as desired. No forced age/gender stereotype. Theme visual tokens vary but navigation locations and semantic meanings do not. Keep system font/typography established for each look; no new font dependency.
Mobile: 16px outer margin, 12–16px gap, 44px minimum interactive targets, bottom safe area; desktop 2 columns for Heute at suitable widths, reading max ~720px for single-purpose content. Use existing theme tokens rather than literal colors. One primary CTA per screen, secondary links subdued. Ensure 320px no horizontal overflow, long labels wrap. Keyboard focus order matches reading order.
Progress: keep existing points calculations and device-local behavior; no claim of cross-device reward sync. Compare scores only within same goal and comparable assessment type; otherwise use descriptive individual results without trend inference. Show counts and denominators; no streak punishment, no public ranking, no pressure. Time bars start at zero and show partial week. Text/table alternatives for charts. No change to result persistence or grading.
