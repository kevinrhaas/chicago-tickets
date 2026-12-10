---
id: T-4106
title: Walking frame rate on low-power PCs
state: review
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: null
pr: 2772
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Walking frame rate on low-power PCs (Kevin 2026-12-08: "frame rate should be higher").

Measured on the low-end test PC (Intel UHD 630, Bill-class), Balanced detail: 17 fps strolling and 10-11 fps walking fast, in 1904, 1871, 1835 and 1812 alike. The main thread is 94% busy, spread across the shadow map (24%), scene draw (25%), humans (7%), town transport (6%) and batch culling.

**Acceptance:** walking frame rate on that PC at Balanced rises measurably in all four years (A/B on the same build), with no loss of people, horses, carriages or wagons (every device keeps the living town) and no change to desktop Full.
