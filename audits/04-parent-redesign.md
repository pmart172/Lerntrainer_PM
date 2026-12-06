# Increment 4 — Parent UX/UI target
Proposal; preserve existing Apple-like src/eltern.css, billing/legal flows and all capabilities.
## Recommended IA
Heute | Kinder | Fortschritt | Konto. Abo & Blöcke remains one tap from Konto and has a visible balance/plan shortcut in parent header or Heute. Feedback moves under Konto/Hilfe, with original voucher/feedback terms unchanged. If testing shows billing discovery worsens, retain explicit Abo & Blöcke as fifth tab rather than force four. No production pricing changes.
## Wireframes
Heute:
  Sonntag, 6. Dezember
  Heute                         [Abo & Blöcke]
  [2 Dinge brauchen deine Aufmerksamkeit >]
  Diese Woche
  Lena · Klasse 7      Mo Di Mi Do Fr Sa So   45 Min
  Noah · Klasse 4      Mo Di Mi Do Fr Sa So   20 Min
  Was ansteht
  Lena · Mathe · Block angefragt [Ansehen]
  Noah · Deutsch · Gerät verbinden [Verbinden]
  [Optional design request / product tip, below primary context unless action urgent]
Kinder:
  [Lena · Kl.7] [Noah · Kl.4] [+ Kind]
  [Übersicht | Ziele | Fortschritt | Verwaltung]
  Overview: next exam, next action, weekly activity, last result, links to goals
  Ziele: grouped by subject; active/archived, new goal/block action
  Fortschritt: child-filtered results, homework metadata, learning area summary
  Verwaltung: device, school year, shared parents, reminders, design, edit
Fortschritt:
  [Alle Kinder / select child] [7 Tage / 30 Tage / Schuljahr]
  Activity: days and minutes (separate practice vs homework help if available)
  Learning objectives: completion and individual subject results
  [Child detail >] [Goal detail >]
  No comparative sibling leaderboard, no averaged mixed-subject mastery.
Konto:
  [Abo & Blöcke] plan/balance, next billing if known
  [Familie] [E-Mail-Berichte] [Hilfe & Feedback]
  [Konto & Daten] export, deletion, logout
  [Schüler-App] copy link, pair instructions
  Admin link only under existing role check.
## Interaction contract
Preserve todayActions existing ordering, approval price and design request. Add compact action summary (count only actionable entries, not waiting/status rows). Keep weekly view high as previously requested. Actions should be short headline, context, next action; details expandable if needed. No new alerts inferred from absent data. One dominant CTA per view; destructive actions remain explicit two-step/typed confirmation as existing. Preserve role ownership rules, shared family, read-only child preview, report preferences, all legal links and cancellation/withdrawal paths. Preserve existing exact costs and estimates, consent, Stripe and server-side behavior.
Goal detail: retain objective, progress, results, analysis, materials, job status and close/delete flows; arrange summary and next action first, then expandable detailed results/documents. Distinguish Ziel (objective) from Übungsblock (unit requested); consistent CTA Neues Ziel or Weiteren Übungsblock anfordern based on operation, not cosmetic rename if semantics differ. Show no estimate as free when data missing.
Design: existing gray grouped background, white/dark surfaces, system typography, blue action, semantic statuses plus text. Suggested spacing 4/8/12/16/24/32; mobile 16px margin; desktop up to ~1100px with meaningful two-column overview, preserve narrow forms. No excessive KPI cards. Keep charts labeled, accessible, with empty and partial-data states; compare only comparable assessments. No new telemetry, backend writes or calculations outside explicitly verified aggregates. 
