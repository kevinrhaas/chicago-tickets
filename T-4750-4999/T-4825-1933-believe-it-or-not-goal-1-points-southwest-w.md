---
id: T-4825
title: 1933 Believe It or Not Goal 1 points southwest while asking the visitor to go south-southeast
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3511
claimed_by: steward 12/30/2026, 3:01:10 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T00:47:40Z
claimed_run: null
claimed_at: 2026-12-30T21:01:11.024Z
decision: null
decision_answer: null
group: T-4814,T-4825,T-4815
---

On dev@a75ae5fd8 via iPhone Mirroring on 30 December 2026, open 1933, choose Believe It or Not and Jump there. Goal 1 said to face south-southeast and walk between the ticket windows while the same card said “Head south-west, then left in 99 ft.” Distance remained at 1,964 ft through attempted drags. Sustained walking and input delivery were not established. Run ended deliberately at 1:53, 0/6.

**Acceptance** The initial card gives one consistent direction and retains useful landmarks. Check the authored start and the live route together. Preserve turn updates as the visitor moves. Verify on a phone before release.

## Local candidate for PR #3505 · 30 December 2026

Removed the fixed compass direction from the ticket-window hint. Tested the authored Goal 1 hint against a simulated initial southwest leg and left turn. Walk the actual gate route on the phone to verify clearance.

All four local gate parts and the staged mobile and desktop smoke runs passed. Physical iPhone confirmation is still required before production.

## Reopened 2026-12-30 after PR #3505

iPhone Mirroring · dev@a0a7a2985 · Dec 30, 2026 1:36 PM CT. System Check Ready / Light Detail on relaunch. Selected 1933 Play Here. Wi-Fi icon visible. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

1933 → Jaunts → Believe It or Not → Jump there at 20:58:04 UTC. The old fixed south-southeast instruction is gone. The updated card says “Follow the route arrow through the opening between the ticket windows” and “Head south-west, then left in 99 ft”. Facing SW 223° at 20:58:35 the card arrow pointed approximately ahead, but a second yellow arrow at the left edge pointed left. At 137° the right arrow grazed Interact (T-4814). Code distinguishes route and final beacon but the two arrows can give a visitor competing guidance. Make the route cue unambiguous where they diverge. Preserve the goal marker and turn updates. After mirrored drag and keyboard attempts the goal fell from 1964 to 1906 ft and the left turn from 99 to 42 ft. View under the canopy, no sustained movement beyond there confirmed. Delivery, collision and gate clearance unverified. No interruption banner or reset seen through deliberate End at 1:48, 0/6. Kept exploring.

## Local candidate checks · December 30, 2026 · awaiting full gate

Local 430 × 874 Chromium, real 1933 scene with candidate modules and simulated input. Facing 223° after Jump there showed a goal flag at the left and one route arrow ahead. At 137° the right flag cleared Interact. A forward hold changed the turn distance from 99 to 75 ft and the goal from 1964 to 1939 ft. No page errors. The goal light and direct guidance remain. Full physical gate clearance and iPhone acceptance remain unverified.
