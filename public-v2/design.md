# Public website V2 · exploration · 6 December 2026

The evaluation URL is /v2/. Pablo retains final approval. Product baseline 39a4a91, PM baseline 16f7b3b. The app, exercises, learning engine and main release path remain Claude’s separate scope. Public URL returned 404 before work. The Apache site denies framing, so an embedded probe would fail. Use real deep links and a clearly named interactive extract.

## Rendered baseline

Live Chrome, fresh contexts, reduced motion. [390](screens/A-390.png) · [768](screens/A-768.png) · [1024](screens/A-1024.png) · [1440](screens/A-1440.png). At 390 the demonstration is offscreen, the floating assistant covers the checklist and the page runs to 17,007 px. At 768 the header loses section links and the demo barely enters the viewport. At 1440 the title breaks over four lines and a static grade dominates. Strengths include readable text, clear signup, real evidence and family pricing. Trustpilot and the test-family offer depend on live availability. The active offer is inserted by script. Keep its conditions independent from public reviews.

## Compositions considered before implementation

Wireframes read top to bottom. A slash separates columns, plus means one row. Scores are concept judgments for comprehension, ability to try, and parent confidence, each out of five. No measured conversion claim.

| Direction | Desktop | Phone | Scores |
|---|---|---|---|
| Observatory | Horizontal nav. Proposition and two actions / working day–night globe. Result comparison / explanation. Subject index. Pinned demo with changing chapters. Plan comparison. | Logo + login + menu. Two-line promise, start + explore, time dial and globe, real example. Single chapter player and compact picker. | 5, 5, 4 |
| Case journal | Editorial masthead with section index. Centred promise, then a broad open workbook with the topic list / marked answer / next exercise. Registration follows the evidence. | Begin with the two results and one annotated mistake. Tap through the correction, try the example, then start. Sticky chapter selector. | 4, 3, 5 |
| Lesson finder | Minimal header with search-like state, grade and subject selection directly below a centred title. A wide live library leads to the matching free lesson, tutor and plans. | Full-width grade wheel, then one subject and a short lesson list. Persistent start action. Preparation and proof are contextual disclosures. | 3, 5, 3 |

The observatory gives a child a meaningful action without asking for information and gives a parent an immediate route to both proof and terms. The journal overweights a single result. Finder asks for decisions before showing the breadth of the product and has sparse combinations. Preserve its curriculum selection lower down.

### Selected tablet compositions
Portrait uses a centred intro and a horizontal experiment with the globe beside its controls. Two-column selection, compact chapter browser and three aligned plan columns. Landscape pairs the promise and experiment and uses a split story reader with touch controls. Desktop gets the scroll sequence. Phone gets direct chapter selection and one view at a time. No autoplay or forced scrolling.

### Invariants
Use existing .brand and both SVG masters at 5.208, untouched star and wordmark, favicon and sharing image. Atkinson Hyperlegible, Kalam only for product annotations. Public site tokens from site.css over design.css in both modes. No new tracking. Reuse the live calculator, availability logic, conditional offer, assistant, FAQ and original chapter artwork. Reference audits 09–15 for parent approvals, ephemeral homework support, purpose-led intake and accessible controls. No planned Pro functionality.
