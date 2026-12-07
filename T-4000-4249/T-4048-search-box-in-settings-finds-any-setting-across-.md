---
id: T-4048
title: Search box in Settings finds any setting across tabs
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-07
pr: 2734
claimed_by: run 12/7/2026, 9:32:25 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T18:10:28Z
claimed_run: null
claimed_at: 2026-12-07T15:32:26.103Z
decision: null
decision_answer: null
---

Search box in Settings finds any setting across tabs.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Completion (PR #2734, merged to dev 2026-12-07)

Kevin, 2026-12-07: "would it be possible to add a search for the settings like there are so many settings now its hard to find one".

A search box leads the Settings card. Typing filters every tab at once (labels, choices, notes, plain words like "volume"; Spanish with accents optional, and English while Spanish is on). Enter jumps to the first match in its tab; Escape clears; "/" focuses the box; a controller reaches it by focus. Off Expert mode, Expert-only matches stay hidden and one line names them with a key to the Expert tab.

Before and after, desktop ("sound"):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b95b0b2738680effa964a80d81140de5cf546d3/evidence/2026-12-07-t4048-settings-search/desktop-before-after-sound.jpg?raw=true" width="760">

Before and after, phone ("volume"):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b95b0b2738680effa964a80d81140de5cf546d3/evidence/2026-12-07-t4048-settings-search/phone-before-after-volume.jpg?raw=true" width="520">

Simple mode, an Expert-only setting ("units"):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b95b0b2738680effa964a80d81140de5cf546d3/evidence/2026-12-07-t4048-settings-search/desktop-units-expert-line.jpg?raw=true" width="380">
