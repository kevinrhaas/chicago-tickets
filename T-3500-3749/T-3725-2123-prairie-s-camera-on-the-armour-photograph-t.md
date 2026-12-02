---
id: T-3725
title: 2123 Prairie's camera on the Armour photograph, the photo-match worked down and the image-gate sign-off (after the piece before it)
state: claimed
epic: SOUTH_TIME
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-1930
opened: 2026-11-22
closed: null
pr: null
claimed_by: Codex interactive 12/2/2026 CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-02T21:18:44.981Z
decision: null
decision_answer: null
---

2123 Prairie's camera on the Armour photograph, the photo-match worked down and the image-gate sign-off (after the piece before it).

Piece 3 of 3 of **T-1930 — Refine 2123 masonry and 2125 frame neighbours**, split because the parent needed more than one run's demonstration to be done. The parent keeps the full ask and its links; this ticket owns one slice of it.

## SPLIT WHILE WORK STOOD ON THE PARENT

When T-1930 was split (2026-11-22T12:16:49.327Z), this was already on it. Read it before you claim this piece, and check the PR list for a branch that has already taken it:

- claim — taken 2m ago, run 11/22/2026, 6:15:13 AM CT (https://github.com/kevinrhaas/polecat-platform/actions/runs/45020665665) — held by the run that split it

The run that split it (https://github.com/kevinrhaas/polecat-platform/actions/runs/45020665665) may be working one of the pieces now.

## Image gate stays on T-1930

T-1930 carries an `## Image gate` section. The last of these pieces to close is refused (`done`) until every building it names matches every one of its reference views, so a slice that leaves a difference open says so in the match record.

**Acceptance:** (state it before working — one demonstration, never weakened to pass)

**Released 2026-11-23** (claim of run 11/23/2026, 5:27:07 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45158990805): Camera solved and the photo-match worked down on branch steward/t3725-2123-armour-camera (storeys, basement, mansard, dormers, flank dormer and stack now stand on the print's). Two differences stay open in data/reference_views/house_2123_prairie/chicagology_armour_photo.match.json, so the image gate cannot sign off: the skyline steps ~0.45 m down south of the bow with a corniced, crested head over the second street dormer (K01's front crown refuses the print's north-flank dormer inside its depth; its hooded dormer takes only a flat-headed sash where the print's is round-headed), and the front's south end turns its mansard down at the print's right edge (the sheet's cut entrance corner, liberty L-k01-2123-prairie-3724, not built). The next run on this ticket needs a K01 change for one of those, not more reading.

**Released 2026-11-23** (claim of run 11/23/2026, 1:39:11 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45246141164): Bow basement built on branch steward/t3725-2123-bow-basement: one light under the bow's north principal light (the print's pier under its south one; the second dark opening is the front's own basement light), inside K08's light-tier budget (6126/7000), so that difference is fixed. Still open in the match record: the skyline step south of the bow (a K01 front crown between the two street dormers, 1.95 m apart, collides with one or the other under K01's crown and dormer clearances, so the next run needs a K01 change there), the cut entrance corner at the print's right edge (L-k01-2123-prairie-3724), and the front's basement light beside the bow about 0.5 m wider to the north in the print.

**Released 2026-11-26** (claim of run 11/25/2026, 3:18:45 PM CT): no reason given

**Released 2026-11-26** (claim of run 11/26/2026, 1:30:23 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45883465968): Both open differences need new K01 capability, not more reading: (1) the cut entrance corner — K01's forward block (T-1878, 1721's) can draw the sheet's 1.9 x 2.4 m notch (main front at u 19.57, a 7.08 m block flush with the north corner carrying the bow on_front), but that moves the print's north-flank dormer (2.6 m behind the front) onto the main mansard's street hip, and puts the front's rusticated base, hooded round heads, keys, frieze and blocks onto a K08 face that carries none of them; a native rectangular notch in K01's body (walls, cornice, rings, gutter, cresting, like T-3186's cant) is the clean route; (2) the mansard carried round the bow needs K01 to sweep its cornice, rings, gutter and cresting round a K08 bow. Each is larger than one run, and a sign-off may not split, so released for a run that can take the K01 work whole.


**Claimed 2026-12-02T21:18:44.981Z (interactive Codex, owner queue request).** Continue the merged camera/basement work from PRs #2316, #2334 and #2346. Acceptance: implement the evidence-backed entrance notch and mansard/cornice/cresting following the bowed front, compare the solved Armour view plus desktop/mobile scene views, and close only when the inherited image gate and full repository checks pass. Existing match differences remain open until verified.
