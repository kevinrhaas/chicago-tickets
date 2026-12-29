---
id: T-4810
title: 1812 A Note for the Wharf on iPhone — 3D view goes nearly dark while walking south during Goal 1
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: null
pr: null
claimed_by: run 12/29/2026, 4:51:11 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-29T22:51:14.736Z
decision: null
decision_answer: null
group: T-4809,T-4810,T-4814
---

## Environment

Dev Chicago 4D on iPhone via iPhone Mirroring, build `dev@ce410a191` (Dec 29, 2026, 4:16 PM CT). The 1812 Fort Dearborn scene had opened after the automatic retry recorded in T-4808. The tester observed the view problem twice during the same trek.

## Steps to reproduce

1. In 1812, open **Home → Treks → A Note for the Wharf**.
2. Start **Goal 1/5**, “Pass through both south gates.”
3. Turn to roughly **S 181°**. Drag forward on the left side of the screen to walk toward the buildings. Watch the 3D view and the distance shown for the goal.
4. Drag backward to restore the exterior view, then repeat the southward approach starting about 134 ft from the goal.

## Observed behavior

- **First approach** — The goal distance dropped from **116 ft to 83 ft**. The 3D view became almost entirely dark while the HUD and trek card remained visible. Dragging backward restored the exterior view.
- **Second approach** — Starting at about **134 ft**, the tester walked south. Building geometry filled the view at about **97 ft**, and the view became mostly dark again around **87 ft**. Backing up restored the exterior view again.

The tester ended the trek at **0/5** without completing the first goal. The cause of the apparent occlusion is unknown. These observations do not establish the camera position relative to the buildings or how collisions behaved.

## Expected behavior

The 3D view should remain clear enough to navigate toward the south gates as the player approaches the buildings. The player should be able to see the surroundings without having to back up to recover the view.

## Acceptance

Repeat both approaches on iPhone during Goal 1. Check the 3D view at the recorded distances and verify that the player can see the surroundings and navigate while the HUD and trek card remain visible.
