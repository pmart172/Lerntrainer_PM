# 14 — Heute as action centre and notification architecture
Product owner approved 6 December 2026. Applies to parent and child menus on mobile, tablet and desktop, across all existing visual themes. Supersedes any earlier specification that places weekly activity above unresolved actions. Preserve underlying business rules and learning surfaces.

## Layout
Parent Heute: header with notification bell and unread count; date/title; Deine Aufmerksamkeit (unresolved actions), Neuigkeiten (new informational events), then Diese Woche (family activity), upcoming exams and other dashboard content. Example action rows: Lena — Mein Design gewünscht — Wunsch ansehen; Noah — Übungsblock angefragt — subject, topic, number of available documents and actual block cost — Anfrage prüfen. Show real child, timestamp if known, concise description, and direct link to existing approval screen. Example news: Auswertung fertig — child, subject and block — view analysis. Hide empty sections or show a concise all-clear message. On desktop/tablet use a prominent full-width action area or leading column before weekly activity; don't bury approvals in a secondary column. For many items, show the highest priority and a clearly visible count/link to all. One dominant primary action, other rows clear secondary actions. 

Child Heute: greeting then compact actionable cards for design selection, newly available block and unread evaluation before regular next-practice card. Example: Deine Designs sind da! → Jetzt ausprobieren; Dein neuer Übungsblock ist bereit! → Block öffnen. Keep the next learning task readily visible; collapse long informational lists. Waiting on parental approval or generation is a passive status, not an instruction to ask again. No prices, payment alerts or purchase pressure to children. Age/entitlement restrictions stay authoritative.

## Event matrix
Event | Parent | Child
Mein Design requested | Action: review wish | Pending approval
Mein Design approved/purchased | Confirmation if supported | Action: start designing
Sketches available | No alert necessary | Action: preview and choose actual available sketches
Final design ready | Information if supported | News: explore world
Block requested | Action: review and approve/decline | Pending approval
Block approved | Confirmation | Generation status
Block ready | News | Action: start practice
Block completed | News | Achievement; review pending
AI evaluation ready | News: open analysis | News: open feedback
Upcoming exam | Contextual reminder | Contextual reminder
No recent activity | Contextual reminder if warranted | Gentle encouragement only
Subscription/balance issue | Action where required | Not visible
Device pairing needed | Action | Existing pairing guidance
Failure/cancellation/decline | Relevant actual status and recovery | Neutral status and eligible next step

## Interaction and architecture
Separate unresolved action, unread informational event, and ongoing status. Reading a request must never resolve it; only authoritative approval, decline or other completion resolves it. Informational items can be marked read/dismissed. Bell opens role-appropriate notification history, with actionable and informational sections; unread count is distinct from open action count and is accessible. Deduplicate by event/object/recipient; do not generate alerts on every poll. Link to exact child/goal/request/design using existing routing and deep links. Revalidate permission and current state when opening stale events. Shared-parent resolution must update both views without double approval. Do not expose homework transcripts or photos as notifications, or private details on lock screens. Use actual timestamps only, no fake progress or invented events. Preserve existing push/email preferences; in-app action visibility is independent of permission for push notifications. 
Reuse current parent todayActions, request and design states, job and evaluation states and existing child comingCard/feedbackCards/design workflow. First increment can derive action centre from existing authoritative state. Persistent notification history/read receipts and cross-device synchronization are additional capability: inspect available schema and agree storage/retention/access rules before implementation; do not imply existing backend already supports it. Do not add backend changes silently.
## Acceptance
N01 Parent pending design and block requests appear above weekly activity on all widths; correct child, action and quote.
N02 Opening marks read if implemented but doesn't remove unresolved approval; resolution updates counts and lists.
N03 Multiple simultaneous requests and shared-parent resolution; stale links safe; no duplicate orders.
N04 Child can find available designs and new blocks immediately; pending states do not compete with next practice; no pricing or purchase pressure.
N05 Bell opens history, distinguishes unread and actionable; mark read/dismiss informational only; keyboard and screen-reader labels, 44px touch targets.
N06 No repeated alerts during generation, no fabricated event data or dates. Offline and failed states honest.
N07 All existing age/role/entitlement restrictions, privacy, consent and push/email behavior preserved.
N08 Heft, Arcade, worlds/custom themes, parent look; 320/390/768/1440 widths; contrast, zoom and safe areas.
N09 No regression to learning pages, exercise content, billing/approval logic or existing deep links.
## Delivery
Integrate into I1 navigation and I4/I5 block experiences, I6 evaluation, I7 personalization. First deliver actionable Heute using existing data, then separately scope full notification history. Baseline screenshots and tests still required. No production changes in this PM document.
