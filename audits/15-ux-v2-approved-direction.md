# UX V2 — current product direction
Owner discussion 6 December 2026. This is the controlling UX direction for the next implementation phase; retain detailed requirements in 07–14 unless overridden below. Do not treat future Pro ideas as approved implementation. No production changes in this document.

## Goal and scope
Target a premium, coherent UX for existing capabilities before expanding the product. Children and parents, mobile/tablet/desktop, basic Heft and existing personalised themes. Keep learning pages and exercise content/engine out of redesign. Preserve existing pricing, approvals, privacy, AI pedagogy, age/plan gates, API and data contracts. Any new server capability requires explicit separate scope. Target ~9/10 design quality; earlier numeric ratings were narrow source-based estimates, not measured outcomes.

## Navigation and purpose-oriented interaction
Child candidate (grade 3+ where eligible): Heute | Lernen | KI-Hilfe | Fortschritt | Profil. Grade 1–2: age-appropriate navigation without unavailable AI/blocks. Parent candidate: Heute | Kinder | Übungsblöcke | Fortschritt | Konto, always-visible Abo & Blöcke shortcut. Validate both with rendered screens and task tests before committing structural changes. Desktop/tablet layouts designed for available space, mobile bottom navigation; stable routes across themes.
Replace generic 'Scannen' as primary action with a purpose-oriented entry, working label 'Lerntrainer fragen'. Camera is an input option, not the user's objective. Use explicit tasks:
- Hausaufgaben verstehen → existing homework help intake (photo/PDF mandatory under current contract, optional description).
- Für eine Klassenarbeit lernen → existing child block wish, exam date and teacher topics, parental approval.
- Aus Fehlern lernen → existing block wish with corrected work or described mistakes; parent review.
- Ein Thema besser verstehen → existing Lernbereich or block wish; contextual AI only on supported existing surfaces.
Show Foto machen / Hochladen (Fotos or PDF where supported) / Beschreiben according to destination. Typed-only block creation already supported; do not require upload. Standalone text-only homework help is a new feature, not part of UX-only release. Do not promise general AI chat or automatic document classification. Preserve existing 'Frag den Lerntrainer' contextual tutor; distinguish purpose hub from in-exercise tutor. Parent 'Neuer Übungsblock' remains explicit, with correct child and new/existing objective before material input. Reuse shared camera, preparation, masking and upload; no unredacted transmission. Respect per-flow limits.
## Heute action centre (14)
Parent: attention required first (design wish, block request, device/other existing actionable state), then new information, then weekly activity. Child: compact actionable design/block readiness and feedback before next practice; avoid long lists delaying practice. Actions remain until resolved, not merely read. Existing pending/processing states not repeated alerts. Initial UX-only phase derives state from existing authoritative data. Header bell may open current actionable/status overview; persistent history, new read receipts and cross-device sync are separate new functionality. Do not show fabricated historical events or imply unread counts without data. Distinguish open actions from unread items.
## UX-only improvements and acceptance
1. Shared visual tokens and role/age-aware navigation; preserve all existing routes and features.
2. Heute action centre as above; exact child/goal links and shared-parent permissions.
3. Purpose-first entry and shared material workflow; input alternatives based on existing contract, clear local prep vs upload, retry and mask review.
4. Existing homework assistance visibility and chat layout; no new AI capabilities; preserve ephemeral session privacy.
5. Child block hub, wishes, existing progress/evaluation status; parent block creation, approvals and operations; optional future blocks never sold as required.
6. Visual roadmap of actual goals/blocks/results, not generated future plans; explain existing recommended next exercise using current deterministic logic and actual facts only.
7. Progress charts from existing evidence, separate activity/completion/results and AI feedback; no cross-subject mastery claims or new analytics models.
8. Existing theme engine, appearance, terminology, rewards and Mein Design journey across menus; no new mechanics; confirm current sketch count from source.
9. Guide first use through existing registration, child profile, pairing, first learning action; target under 5 min excluding block generation, measure not promise.
10. Account/family/subscriptions/reports/help reorganised without commercial changes.
11. Responsive/accessibility and reliability: 320/390/768/1440, light/dark/applicable themes, keyboard/focus, camera permissions, stale AI callbacks, uploads, loading/empty/error states. Reproduce suspected defects in 08 first.
## Gate and deliverables
Claude first captures baseline per 08 and 13, then provides updated clickable/rendered prototypes for child/parent at phone/tablet/PC, Heft and a real existing personalised theme. Include purpose hub, action centre, document input, AI/help, block request/approval/evaluation, account and onboarding; simulated data only. Compare navigation variants; owner approval before redesign coding. Independent PM review for each increment. Existing acceptance IDs SC/AI/BL/PR/TH/FA/AX/N stay valid with persistent history split out. Do not claim actual QA from source inspection. Roadmap sequencing in ../roadmap/01-product-roadmap.md supersedes prior sequence in 13; detailed QA gates still apply.
