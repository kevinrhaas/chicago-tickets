---
id: T-3043
title: Guide's glossary tap check finds no locked term on Home since its Confidence view tile became a button
state: withdrawn
epic: META
requested_by: loop
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-10-22
closed: 2026-12-02
pr: 1227
claimed_by: run 10/22/2026, 9:04:47 PM CT
blocked_on: Duplicate of T-3022, merged into dev in PR #1228. The Navigator smoke checks the Confidence view tooltip on Home.
needs_bake: false
closed_at: 2026-12-02T17:30:31.172Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/39886206584
claimed_at: 2026-10-23T02:04:47.939Z
decision: null
decision_answer: null
---

Guide's glossary tap check finds no locked term on Home since its Confidence view tile became a button.

Found in the T-3029 smoke run (2026-10-22). The smoke line "Guide's glossary gives the seven
locked terms their lines ... and a term's first appearance explains itself on tap (T-2662)" fails
at both viewports (mobile part 11-12, desktop part 12). It reads
`tap: {"term":null,"shown":false}`: `document.querySelector('#nav-home .locked-term')` finds nothing.

Cause: T-3021 (#1203) made Home's MOVE and CONFIDENCE VIEW tiles buttons. `markTerms`
(renderers/web/js/term-tips.js) skips text inside a control (`INSIDE_CONTROL`), so "Confidence view"
on Home is no longer marked, and Home has no other first appearance of a locked term. The failure
was on dev before T-3029 merged.

**Acceptance:** a locked term's first appearance in the Navigator again shows its line on tap
(either a marked term on Home outside the tile button, or the check pointed at the first appearance
that now exists), and the T-2662 smoke line passes at both viewports. The tap inside a tile must
not both open the tip and the app.

**2026-10-23:** T-3022 (PR 1228, the Navigator thread) fixes this, and mobile part 12 passes with it. Withdraw T-3043 as a duplicate once 1228 is on dev.

**Unblocked 2026-10-23:** T-3022 merged (PR #1228); this took its place in the queue. The block read: T-3022
