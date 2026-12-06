# 3–5. Journey analysis, UX principles and navigation
Proposals pending product-owner review. Design for three distinct jobs: understand curriculum; get immediate help; prepare/improve over multiple sessions. Parent manages spending and observes outcomes, not surveillance.
## Journey matrix
J1 parent exam prep P02/P03→P05→S01–08→P04→K02/K03→K09→P22. Test typed-only, corrected paper and topic PDF; preserve dates, teacher hints, quote and result.
J2 child help now K02→K10→S01–07→K11→S09→K07→P09. Show scan purpose and privacy, guide without answer, preserve subject and confirmed original pages when explicitly requesting block; not solution photos unless supported. Explain chat disappears when leaving.
J3 child requests K02/K07→P09 approval→K08→K03. No purchase/price to child; parent sees exact balance and request data. Pending and declined distinct.
J4 adaptive loop K03→completion→K09/P22→P04 next block. Automatic review, no extra charge for included review, no fabricated progress percentages, no need to wait if existing replacement allowed. Preserve earlier results.
J5 family P02→P03→P22/P19/P10/P17. Child context persistently visible; weekly activity separate from mastery. No sibling ranking.
J6 design K13→K14→P13→K15→K02; preserve one-time decision, previews, local photo, parent purchase and error states.
J7 new family P01→P10→K01→K02; age and plan conditions, mixed ages, no child account, shared parent restrictions.
## UX principles
1 Task-first: today's most valuable action visible immediately; secondary discovery doesn't obstruct it.
2 Distinguish Lernbereich, KI-Hilfe and Übungsblöcke visually and in copy; no generic AI chat promise unsupported by endpoints.
3 Explain what happens next at every asynchronous boundary (scan, upload, request, generation, evaluation, design); truthful status, not fake percent.
4 Scan locally and preview before send. Show automatic assistance as fallible; never equate OCR with anonymization.
5 Parent controls purchases; children initiate requests without pressure or prices. Homework metadata only to parents, no transcript.
6 Personalize without moving controls: Heft, Arcade, worlds and custom are visual layers on shared IA. No forced theme or punitive gamification.
7 Positive learning language; scores and dates factual, no grade guarantees. Clear unit labels and empty states.
8 Mobile-first, responsive, visible focus, accessible controls, readable German, one primary CTA per task; preserve current legal and consent flows.
## Candidate navigation (validate against current)
Child >= grade 3: Heute | Lernen | KI-Hilfe | Fortschritt | Profil. KI-Hilfe destination is photo homework intake/discovery, not standalone free chat; contextual Frag den Lerntrainer remains on existing learning/Übung surfaces. Lernen houses Lernbereich and Übungsblöcke with distinct cards and wish action. Alternative: four tabs Heute/Lernen/Fortschritt/Profil + prominent contextual AI shortcut. Compare task time and comprehension; do not hide AI when status temporarily unavailable without clear eligible fallback. Grade 1–2: Heute | Lernen | Fortschritt | Profil only; no blocked upsell. Existing restrictions server-authoritative.
Parent candidate Heute | Kinder | Übungsblöcke | Fortschritt | Konto; explicit Abo & Blöcke shortcut one tap from header and Konto. Übungsblöcke is operational, Abo & Blöcke commercial. Alternative retain Abo & Blöcke as top tab and put operational queue in Kinder/Heute. Test confusion and duplication before choosing. New Block shortcut asks child/context before scan. Existing child-specific goal and settings deep links retained.
## Wireframe layout contracts
Child Heute: greeting + compact theme status; primary resume card; immediately accessible three mode tiles (Übungsblöcke/Lernbereich/Hausaufgaben-Hilfe when allowed); upcoming exam; weekly streak; new feedback/request status. Child Lernen: assigned goals by state, block progress, request, curriculum link; KI-Hilfe: scan CTA, explanation and access state; Fortschritt: activity/achievement and comparable results; Profil: appearance and preferences.
Parent Heute: concise urgent count, weekly family overview, next exam/action cards, visible commercial balance shortcut. Kinder: selected child header, overview/goals/progress/management subnav. Operations: child/status filters, request and generation rows, next step and material state, no invented server job state. Progress: child/time filter, evidence and links. Account: billing, family, reports, support, data.
## Visual design
Preserve parent Apple-like system typography, gray canvas, grouped surfaces, blue action, semantic color+text. Child theme tokens and typography remain; stable icon family and semantic controls, no new hardcoded theme color. Spacing 4/8/12/16/24/32, 16px outer margin mobile, 44px touch targets, desktop two-column overview where useful, narrow forms 640–760px. Clear heading hierarchy; chart/table alternatives; bottom safe area; 200% zoom. Final visual rating requires screenshot evidence.
