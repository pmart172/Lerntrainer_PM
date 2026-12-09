# Private UX V2 — visual samples for Claude

**Design reference only.** Supplements [approved direction](../../audits/15-ux-v2-approved-direction.md) and existing audits 07–14. Educational Lernseiten remain Priority 1. No production edits or feature approval implied.

## Open the sample
Open [ui-samples.html](ui-samples.html) locally in a browser after downloading the raw file (GitHub's file viewer shows source, not a running application). Self-contained HTML/CSS/JS, no network requests, no login, no real records. Use the Ansicht selector for parent Heute, child Heute and child Lerntrainer fragen. Select Heft or Arcade study for child screens. Resize to 390, 768 and 1440 CSS pixels. Click actions to inspect intended routing in a dialog; no backend operation is performed. Navigation outside the three sample screens displays destination guidance, not a full implemented screen.

## Screen-specific direction

| Sample | Key requirement |
|---|---|
| Parent Heute | Outstanding actions first, then family cards and activity; exact child/goal destinations; no open-count invented from unread history. Desktop uses sidebar and separate secondary information column. |
| Child Heute (Heft) | Small actionable design/ready item before one primary resume action; progress means completed exercises, not mastery. |
| Child Heute (Arcade study) | Same hierarchy and navigation as Heft; production theme tokens, pixel branding and existing rewards must override study styling. |
| Child Lerntrainer fragen | Purpose first, source second; each action opens existing specific workflow. Homework photo/PDF required, optional description; typed-only block request supported. |
| Parent approval | Example detail dialog shows routing/confirmation semantics only. Actual approval must show real child, material, entitlement, charge and payer permission before confirmation. |

## Brand and design
Parent palette drawn from src/eltern.css: paper #f2f2f7, ink #1d1d1f, secondary #6e6e73, action #2347b5, green #157a47, 18px corner radius. Heft palette and font stack from src/design.css: #fbf8f1, #1f2a44, #2347b5, #e7dfcf, Atkinson Hyperlegible with fallback. SVG wordmark copied from public/logo/lerntrainer-schriftzug.svg. No font files included. Arcade palette and type are illustrative, not verified production theme; use actual existing engine. Do not copy illustrative glyphs as final icons: reuse existing accessible icon assets. No changes to the logo or brand decisions.

## Implementation handover
- Reuse existing parent.js and kid.js state, routes, entitlements and permissions. Do not duplicate backend functions.
- Retain all capabilities and existing feature gates; sample represents eligible grade 7 child, not grade 1–2. Develop age-specific younger-child navigation and existing worlds separately.
- Parent open actions remain until resolved. If none, promote children overview. Show processing separately.
- Child uses actual resume logic and exercise order; no invented recommended activity, marks or mastery.
- Use true production dark mode and all existing personalised themes. Sample covers parent light, Heft light and approximate Arcade only.
- Phone uses bottom navigation and sequential layouts. Tablet uses sidebar and compact sections; desktop uses two-column task/detail composition. Refine separately on actual devices, not merely through breakpoints.
- Preserve material masking before upload, ephemeral homework privacy, no child prices and exact payment confirmation.
- Provide accessible focus management, touch targets, text zoom, 320px reflow, reduced motion and keyboard support. No production changes until owner approves rendered prototypes per audit 15.

## Review status
Three HTML screen samples plus theme variant created; source inspection only. No browser rendering, screenshots, independent visual evaluation or automated UI test has been completed in this session. Dialogs are route annotations, not actual workflows. Simulated names, scores, dates and block counts are illustrative. This is a starting point for the prototype gate, not evidence that the UX redesign has been implemented or approved.
