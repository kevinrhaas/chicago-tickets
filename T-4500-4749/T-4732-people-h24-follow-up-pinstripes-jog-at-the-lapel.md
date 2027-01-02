---
id: T-4732
title: People H24 follow-up: pinstripes jog at the lapel notch; new sleeve seam sits a little low
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

People H24 follow-up: pinstripes jog at the lapel notch; new sleeve seam sits a little low.

Split out of T-4309 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Stripes kink across John's lapels in reviews rounds 11-12 (materials/wool.jpg) and zigzag in the Mac check of 12/27; round 13 still shows the jog at the lapel notch.
Tried: #3392 ran stripes along lapel roll lines and sleeves; #3405 carried the stripe lay across the notch; #3429 added a set-in sleeve seam that round 13 says reads real but a little low.
Also confirm on pictures that striped shirt sleeves now run along the arm (H22 measured 98% running round the arm before #3392).

**Acceptance:** pinstripe close-ups on John and a striped shirt sleeve show stripes continuous across the lapel notch and along the sleeve, with the seam at the shoulder line.

## Round 14 · 2027-01-01

In dev via batch #3570: human-trim.js holdChest/CHEST_HELD keeps the lapel on the chest as the arms lower; fabric.js LAY.lean .45. Node: notch shear 22.5 -> 2.3 mm (collar), 25.9 -> 3.7 mm (facing); seam lean at the shoulder top 62 -> 45 deg. Pictures (run 53173961331 vs 53145111678), independent review: the big zigzag in materials/wool is gone and the seam reads at the shoulder point; lapel close-ups (wool-r14-lapel, -yawm16) still show stepped stripes at the notch, and the chest stripes wobble slightly. Not fixed yet. Charles coat study re-pinned in #3570 (his coat has no stripe).

**Released 2027-01-01** (claim of run 1/1/2027, 7:24:43 AM CT): no reason given

## Round 15 · 2027-01-02

PR #3590, in batch PR #3597. Cause: the chest beside the armhole moves partly with the upper arm, so stripes laid arms-out bent at triangle edges once the arms came down. fabric.js now lays lined cloth (stripes, checks, plaids, pinstripes, herringbone, windowpane) on arms-down points at near levels (LAY.down); figured prints stay on the bind pose (LAY.figured), which removed the first version's streak on Kate Ryan's bodice. New tools/test_fabric_t4732_chest_lay.mjs. Node (John's coat, 90th pct stripe turn): 13.4 -> 6.2 deg; lapel views 15.3 -> 7.9 and 14.5 -> 7.8. Pictures (runs 53292543424, 53311818034 vs 53284093298), two independent reviews: lapel chevrons (wool-r14-lapel) and left-notch kink (wool-r14-lapel-yawm16) FIXED, one short stub left; sleeve seam improved at yaw60/yawm60, NOT FIXED in side-yaw90. Charles coat re-pinned in the batch.

Batch PR #3597 merged into dev 2027-01-02, with the Charles coat study re-pinned (his plain coat unchanged). Released with the side-yaw90 sleeve seam open.

**Released 2027-01-02** (claim of run 1/2/2027, 4:20:56 AM CT): no reason given
