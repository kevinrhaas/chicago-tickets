---
id: T-3783
title: 213, 215 and 217 East Twentieth's cameras on the four 2009 photographs, the photo-match worked down and the image-gate sign-off (after the piece before it)
state: open
epic: SOUTH_TIME
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-1939
opened: 2026-11-26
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

213, 215 and 217 East Twentieth's cameras on the four 2009 photographs, the photo-match worked down and the image-gate sign-off (after the piece before it).

Piece 3 of 3 of **T-1939 — Refine 213, 215 and 217 East Twentieth Street context**, split because the parent needed more than one run's demonstration to be done. The parent keeps the full ask and its links; this ticket owns one slice of it.

## SPLIT WHILE WORK STOOD ON THE PARENT

When T-1939 was split (2026-11-27T04:22:51.800Z), this was already on it. Read it before you claim this piece, and check the PR list for a branch that has already taken it:

- claim — taken 2m ago, run 11/26/2026, 10:21:02 PM CT (https://github.com/kevinrhaas/polecat-platform/actions/runs/45936708134) — held by the run that split it

The run that split it (https://github.com/kevinrhaas/polecat-platform/actions/runs/45936708134) may be working one of the pieces now.

## Image gate stays on T-1939

T-1939 carries an `## Image gate` section. The last of these pieces to close is refused (`done`) until every building it names matches every one of its reference views, so a slice that leaves a difference open says so in the match record.

**Acceptance:** (state it before working — one demonstration, never weakened to pass)

**Released 2026-11-29** (claim of run 11/29/2026, 8:02:25 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46269096497): PR #2485 fixes 217's flank window column (breadth, second sill) and round-headed ground light; 4 differences stay open and need K01 work: flank gable with finial and turret, oriel turning the corner to the wall head, third-storey head ~0.6 m under the photo's (K01 soffit clearance), the oriel in 220

**Released 2026-11-30** (claim of run 11/30/2026, 1:55:01 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46498532263): PR #2562 (open, resume: CI gate still running) builds 217's corner oriel across its corner up to the wall head (match records 106/220: fixed). Still open on 217, so the image gate cannot close this last piece: the oriel's pierced copper cresting, the flank gable with its finial and turreted dormer (needs a K01 flank gable), and the flank's third-storey head about 0.6 m low (K01 soffit clearance).

**Released 2026-11-30** (claim of run 11/30/2026, 9:22:38 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46561933707): PR #2591 builds 217's oriel cresting (match record 106: fixed) and its turreted dormer, and fixes the lathed cap's shadowed points (2140's tower cresting floated at 27.9 m). Still open on 217, so the image gate cannot close this last piece: the flank gable with its finial (a trial street-front shaped gable read edge-on from 106's camera, so its face is the flank's; K01 lays no gable over a side slope), and the photograph's ~1 m red-brick band over the flank's copper cornice — the build's wall head sits at that cornice, so its hip, the new dormer (~1 m low) and the third-storey light (~0.6 m low) all start low. Raising the flank's wall head with the oriel kept at the lower cornice is the next step.

## 2026-12-02 — 217 East Twentieth roofline

Draft [PR #2635](https://github.com/kevinrhaas/chicago/pull/2635) raises the main wall from 10.95 m to 11.85 m and the alley-side third-floor sash head from 10.25 m to 10.75 m. The solved camera for photograph 106 reads the sash head at about 10.7 m. The copper bay cap stays at 10.95 m. The target remains July 1, 1904.

[Warren LeMay's 2022 street photograph](https://www.flickr.com/photos/59081381@N03/52908293829/) (CC BY-SA 2.0) shows the steep gable facing the street above the oriel, with two arched lights. Use that view to correct the earlier flank-gable reading. The projecting copper cornice, gable and dormer fit still need work.

The K01 rebuild, scoped generated records and compressed model passed their local checks. Local Chromium crashed during photo comparison. Keep sign-off open until all four reference views are refreshed and reviewed against the final meshes. [Repository gate](https://github.com/kevinrhaas/chicago/actions/runs/46980472526)

**Released 2026-12-10** (claim of run 12/10/2026, 8:45:08 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/48569516481): PR #2815 rebuilds 217's corner oriel to its two solved cameras (ring 1.02 m, springing from the corner, silhouette within ~0.1 m of both photographs; was lapping 1.6 m over the flank), lowers its lights, and re-renders and reviews the match records (third-storey light fixed). Still open on 217, so the image gate on T-1939 cannot close: (1) the street-facing gable over the oriel — red brick face, copper rakes and finial, no pinnacles — needs K01's wall gable to take a brick face and drop its pinnacles, a change to k01_frontage.py (hashed by every K01 mesh, so a K01-wide restamp); (2) the slope dormer ~0.8 m low and ~0.8 m back (K01's hip limit); (3) the lower copper cornice on the flank and the oriel's own cornice ~1 m under the wall head (K01 lays no cornice below the wall head and caps an across-corner ring at the eave); (4) the oriel's ~0.7 m copper underside vs the kit's 0.5 m maximum round apron. Each is a kit extension, not a record change.

**Released 2026-12-10** (claim of run 12/10/2026, 11:32:16 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/48602345910): PR #2817 (resume: CI gate queued; complete and locally green) deepens 217's oriel underside to the photographs' copper bowl: K08's round apron taken from 0.5 to 0.8 m with a ring's inset underside meeting the wall's face, 217's apron 0.6 m to a foot at 3.75 m; match record 220 now matches, 106's underside fixed. Still open on 106, so the image gate on T-1939 cannot close: (1) the street-facing red-brick gable with copper rakes and finial, no pinnacles (K01 wall-gable extension in k01_frontage.py); (2) the slope dormer ~0.8 m low and back (K01 hip limit); (3) the lower copper cornice on the flank and the oriel's own cornice ~1 m under the wall head (K01 lays no cornice below the wall head). Each is a kit extension.

**Released 2026-12-10** (claim of run 12/10/2026, 5:53:20 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/48667267445): PR #2831 (resume: CI gate queued; complete, locally green bar shallow-clone steps) builds 217's street-facing front gable over the oriel off Warren LeMay's 2022 street photograph (new source record): K01's wall gable extended with a face_brick face, copper rakes and finial, no pinnacles, brick rings and round-headed lights in the pediment; match record 106's gable difference fixed. Still open on 106, so the image gate on T-1939 cannot close: (1) the slope dormer about 0.8 m low and back (K01 hip limit) — the 2022 photograph shows it on the FRONT slope west of the gable, not the flank's; (2) the lower copper cornice on the flank and the oriel's own cornice about 1 m under the wall head (K01 lays no cornice below the wall head).
