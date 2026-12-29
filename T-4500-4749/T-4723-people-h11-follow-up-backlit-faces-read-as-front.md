---
id: T-4723
title: People H11 follow-up: backlit faces read as front-lit, with no rim or ear glow
state: split
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2026-12-29
pr: null
claimed_by: Chicago people and weather 2026-12-29T20:32:06.289Z
blocked_on: null
needs_bake: false
closed_at: 2026-12-29T20:45:57.314Z
claimed_run: null
claimed_at: 2026-12-29T20:32:06.289Z
decision: null
decision_answer: null
---

People H11 follow-up: backlit faces read as front-lit, with no rim or ear glow.

Split out of T-4297 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Every independent review since round 8 says the backlight shot looks like daylight, so ear transmission cannot be judged (rounds 10-13 skin/*).
Tried: #3372 stopped light through skin in front of the ears (red pixels 129 -> 0, Node); #3433 added a BACK_FUZZ rim at the silhouette (round 13); pictures unchanged.
Also confirm the red glow at the far eye corner under backlight (round 9, skin/potawatomi_woman-backlight) is gone; no later review mentions it either way.
The review rig's backlight setup may itself be the cause; check the light position before more shader work.

**Acceptance:** the backlight review shot reads as lit from behind, with a visible rim and ear glow and no red patch at the eye corner, on build-server and Mac pictures.
