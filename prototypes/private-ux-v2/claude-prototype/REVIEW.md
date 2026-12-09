# Independent review of the UX V2 prototype (9 Dec 2026)

**Simulated expert reviews from static screenshots. They are not user tests with parents or children** (spec §39). There were two separate reviewer agents, one for parents and one for children. Neither saw the design reasoning. Each compared the baseline screenshots (`../../../baseline/`) with prototype screenshots at phone, tablet and desktop width, using the §39 criteria.

## Scores (/10, phone / tablet / desktop) — prototype before the fixes below
| Parent criterion | Before | After |
|---|---|---|
| Finding important information | 5 / 5 / 5 | 8 / 8 / 8.5 |
| Clarity of required decisions | 6 / 6 / 6 | 7.5 / 7 / 8 |
| Managing several children | 5.5 / 5.5 / 5 | 7.5 / 8 / 8.5 |
| Creating and approving blocks | 6 / 5.5 / 5 | 7 / 6.5 / 7.5 |
| Understanding evaluations | 5.5 / 5.5 / 5 | 7.5 / 7.5 / 8 |
| Confidence in the product | 6 / 5.5 / 6 | 7 / 6.5 / 7.5 |

| Child criterion | Before | After |
|---|---|---|
| Ease of beginning learning | 6.5 / 6.5 / 6 | 8.5 / 8.5 / 8 |
| Ease of finding help | 4.5 / 4.5 / 4 | 7 / 7 / 7 |
| Navigation comprehension | 5 / 5 / 4.5 | 7.5 / 8 / 8 |
| Motivation | 6.5 / 6 / 6 | 7.5 / 7 / 6.5 |
| Visual quality | 6 / 5.5 / 5 | 7.5 / 7 / 6.5 |
| Age suitability | 5.5 / 5.5 / 5.5 | 7.5 / 7.5 / 7 |
| Understanding learning progress | 6 / 6 / 5.5 | 6.5 / 6.5 / 6.5 |

Both reviewers recommend **navigation variant A** over B. Variant C was added afterwards at the owner's request and has not been reviewed: a centre button opens and closes the Lerntrainer chat window.

## Fixed after the review
- **Text cut off or overlapping:** button labels now wrap, page badges fit, the mask label is readable, and percentages no longer break.
- **Full-screen task flows on phones:** the "new block", homework and block-wish flows hide the tab bar and ask before entries are discarded. The homework chat asks before ending.
- **Material step:**
  - labelled buttons for Kamera, Fotos, Datei and Seite entfernen, plus a material type select;
  - the heading now reads "Automatisch geschwärzt – bitte prüfen" and names teachers, school and signatures as things to check;
  - the disabled button says why it is disabled.
- **Übungsblöcke:** "Angefordert" (can be withdrawn) is now separate from "Wird erstellt" (cannot). A finished block moves to "Wartet auf dich".
- **Heute:**
  - the finished block is now an open decision;
  - each item appears only once (no "Aktuell" duplicate, no unapproved date under "Als Nächstes");
  - the bell is neutral and shown on every device;
  - "Fehler ansehen" is back;
  - the legal links and the AI disclaimer are back.
- **Fortschritt:** bars are scaled to their values on a minute axis, everything uses the same 4-week period, the tiles match the lists, and the family view shows each child separately.
- **Abo:** shows family prices for every plan, consistent back navigation, and the Trustpilot link again.
- **Mein Design for parents:** "Ablehnen" added (marked as new, needs approval), plus the AGB link in the consent text.
- **New parent goal page (P08)** with the real exercise order, states, materials, "Hinweise für den Lerntrainer", and close/delete with their consequences.
- **New onboarding screen (P14)** as a checklist of the existing steps.
- **Konto:** a "Rechtliches" group including "Verträge hier kündigen". The new light/dark setting is marked as new.
- **Child, KI-Hilfe:** each option says "sofort" or "Papa gibt frei · kommt später".
- **Child, homework chat:**
  - camera button, "Der Lerntrainer kann sich irren", "Block dazu wünschen" and "Nächste Aufgabe" are back;
  - all subjects can be chosen.
- **Child, rewards:** real counts (7 stickers for 7 exercises). Arcade shows only the XP bar.
- **Child, goal page:**
  - "So sicher bist du", "Antworten ansehen", "Lernseiten" and "In Übung 3 fragen" are back;
  - no wish button while the block is still running;
  - theme words are used consistently (Missionsplan, Spielplan, Endspiel).
- **Child, Mein Design:** no preselected sketch. "Ausprobieren" is the main action and "Diese nehmen …" asks first. The Fußball look no longer shows "Skizzen fertig".
- **Child, Lernen and Fortschritt:** Lernbereich status and test count, a "wartet auf Papa" wish state, "Aufgaben gelöst" and "% richtig".
- **Desktop/tablet:** back links on every device. The prototype frame now fits the window, so tablet and desktop are fully visible.

## Still open
- Loading, error and empty states for every screen (§34). Only a few are shown.
- Class 1–2 navigation and the worlds.
- Dark mode for Heft.
- Exercise engine and Lernseiten (excluded by design).
- A second review round on the fixed version and on variant C.
- Real task tests with parents and children.
- New items needing owner approval: parent light/dark setting, declining a design wish, the warning before leaving the homework chat, the desktop document preview beside the chat, the centre chat window (variant C).

## Independent review 2 (owner-supplied, 9 Dec, night)

**Scores:** parents 9.0, children 8.8, overall 8.9, against a target of 9.5.

**Instructions:**
- Parents A, children C.
- The page-aware AI as a separate proposal.
- Parent Heute order with status inside the child cards and a correct bell.
- Child Heute: compact notices, action first, the picture inside the card, the same structure in every look.
- Compact help in Lernen.
- No mastery wording and no cross-subject percentage.
- Adaptive forms.
- Twelve missing states.
- Consistent transitions.
- Before-and-after screenshots.

All of it was done in round 4; see README "Round 4" and `round4/index.html`. A third review round on the round-4 prototype has not run yet.
