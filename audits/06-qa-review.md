# Increment 6 — QA and independent acceptance framework
Status: review protocol prepared, actual implementation QA blocked until implementation PRs and browser evidence exist. No tests run by PM on 2026-12-06.
## Required checks
ID | Scenario | Expected | Severity
Q01 | Child active/resume | next task visible without scroll at 390x844 with ordinary text size; one primary CTA, correct day opens | high
Q02 | Child no task/pending/completed | honest friendly state, eligible fallback; no dead-end or duplicate primary | high
Q03 | Child navigation | four destinations reachable, back/refresh/deep links correct, no lost request draft | high
Q04 | Theme | Heft, Arcade, worlds, custom retain choice, contrast, status and preview | high
Q05 | Homework and preview | existing eligibility, read-only parent view and privacy constraints preserved | critical
Q06 | Progress | no claim comparing different goals; denominators, empty and partial week labels; chart alternatives | high
Q07 | Parent Heute | identify actionable child and approve request, correct cost, urgent summary matches existing action list | high
Q08 | Parent multi-child | selection and school year consistent; no wrong-child action or data | critical
Q09 | Billing | plan, balance, purchase, withdrawal, cancellation, ledger and deep links remain discoverable and unchanged | critical
Q10 | Shared family and account | ownership restrictions, invites, export/delete, report preferences unchanged | critical
Q11 | Responsiveness | 320/390/768/1440 widths, no clipping/overflow; safe areas, orientation | high
Q12 | Accessibility | keyboard navigation/focus, logical headings, aria-current, 44px touch targets, contrast 4.5:1 normal text, 3:1 large text/UI where applicable, 200% zoom, reduced motion | high
Q13 | Offline/error | existing offline practice and retry states, no false success; no raw technical errors for consumer where avoidable | high
Q14 | Scope regression | no changes to learning pages or exercise content/interaction, existing tests pass | critical
Q15 | Performance | no avoidable full reload on main nav, no extra data requests per tab, compare same fixture/browser baseline | medium
## Test evidence and gates
Run existing npm build, e2e.cjs, e2e-looks.cjs, e2e-lernen.cjs as regression (learning pages unchanged), plus relevant credit/RLS/push tests in isolated safe environment. Confirm exact test availability and environment; do not mark as passed merely because command exists. Add mock navigation/accessibility scenarios and capture screenshots. Use no real children or customer accounts. Record PASS/FAIL/BLOCKED/NOT RUN per ID with PR and commit, screenshot/test log and reviewer. Critical failures block release. High severity failures require correction or explicit product owner exception; privacy/auth/payment critical exceptions not acceptable. 
## Rating and usability
Final rating uses rubric in 02; at least two reviewers or clearly labeled single expert, actual screenshots for visual scores, responsive/keyboard evidence for accessibility. Target >=9/10 both roles, not guarantee. Compare old/new tasks under same fixture, measure clicks, completion and time; proposed targets child next task <=1 action, parent urgent issue <=2 actions, billing <=2 actions, profile <=2 actions. Human test with consent if possible; simulated personas are not observed user behavior.
## Review template
PR/commit, scope, visual evidence, findings by severity (file/line + reproduction + expected), regression evidence, scores by dimension, decision ACCEPT / CHANGES REQUIRED / BLOCKED. Current decision: BLOCKED for release review because no implementation supplied. Management specifications are ready for discussion; production unchanged.
