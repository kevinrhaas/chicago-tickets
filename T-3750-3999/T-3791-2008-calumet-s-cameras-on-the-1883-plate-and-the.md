---
id: T-3791
title: 2008 Calumet's cameras on the 1883 plate and the engraving, the photo-match worked down and the image-gate sign-off (after the piece before it)
state: done
epic: SOUTH_TIME
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-1940
opened: 2026-11-27
closed: 2026-12-11
pr: 2813
claimed_by: run 12/10/2026, 8:45:23 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T09:52:46Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/48569548942
claimed_at: 2026-12-10T14:45:24.263Z
decision: null
decision_answer: null
---

2008 Calumet's cameras on the 1883 plate and the engraving, the photo-match worked down and the image-gate sign-off (after the piece before it).

Piece 2 of 2 of **T-1940 — Refine 2008 Calumet Hanford exterior**, split because the parent needed more than one run's demonstration to be done. The parent keeps the full ask and its links; this ticket owns one slice of it.

## SPLIT WHILE WORK STOOD ON THE PARENT

When T-1940 was split (2026-11-27T13:21:11.352Z), this was already on it. Read it before you claim this piece, and check the PR list for a branch that has already taken it:

- claim — taken 5m ago, run 11/27/2026, 7:16:02 AM CT (https://github.com/kevinrhaas/polecat-platform/actions/runs/46004831785) — held by the run that split it
- branch `steward/t1940-2008-calumet-hanford` — the splitter's own

The run that split it (https://github.com/kevinrhaas/polecat-platform/actions/runs/46004831785) may be working one of the pieces now.

## Image gate stays on T-1940

T-1940 carries an `## Image gate` section. The last of these pieces to close is refused (`done`) until every building it names matches every one of its reference views, so a slice that leaves a difference open says so in the match record.

**Acceptance:** (state it before working — one demonstration, never weakened to pass)

**Released 2026-11-27** (claim of run 11/27/2026, 1:01:13 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46047887285): Cameras solved on the 1883 plate and the blog's copy (same drawing) and the house re-read through them in PR #2410 (verified green locally; on resume while CI's gate runs). Both match records 'differs' with 5 open, 4 of which need new K01 capability, not more reading: (1) the pointed roof's two gabled dormers (street face over the window bay, south face) — K01's hipped crown carries no dormer; (2) its apex ~0.8 m behind the plate's — end pitch capped at K05's 65 degrees; (3) the pavilion's 4.05 m face with the front stepped back north of it — a pointed crown stands only on its own pavilion's full width, so the record stands a 6.0 m corner block; (4) one chamber light over the flank's three narrow principal lights — K01 side bays run one set of centres up every storey, and the bay kit refuses a 0.15-0.3 m K08 projection's recesses; plus (5) the stoop's north-running flight, which K01's side stoop refuses. A sign-off may not split, so released for a run that can take the K01 crown work whole.

**Released 2026-11-30** (claim of run 11/30/2026, 9:21:12 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46561943635): PR #2597 builds K01 hipped-crown dormers and the plate's two on 2008's pointed roof (both within the camera's rms; on resume for its smoke legs). Four match-record differences stay open and need K01 work: chamber-storey single light over three, the crown's apex ~0.8 m behind the plate's, the pavilion's 4.05 m face with the step, and the stoop's north-running flight.

## South windows checked against the 1883 plate, December 2, 2026

The working model now has one chamber window above three narrow principal-floor windows and three basement windows on the south wall between the oriel and the Calumet corner. The patch uses individual openings in the existing K01 kit. I checked the rebuilt model against both registered views. The blog view is a crop of the same 1883 engraving.

The master rebuilt byte-for-byte, the 12 hipped-crown dormer tests passed, and the compressed web asset rendered at 1280 and 390 pixels wide. Both reference views still report three open differences: the pointed roof apex, the width and setback of the front pavilion, and the direction of the porch stairs. The window changes are saved as a reproducible patch against dev commit `0f6bb5b4b`. [Patch, rendering comparison and reproduction steps](https://github.com/kevinrhaas/chicago-evidence/tree/4e86c30c6f5b5517e008d0239bb81dd9102b4c68/evidence/t3791-hanford-south-windows-2026-12-02)

## South window changes merged to dev

The single chamber window, three narrow principal windows and three basement openings landed in dev on December 2, 2026. The same PR updates the 1904 inspection card and both reference views. All eight gate parts, the aggregate and the 1904 desktop and phone smoke checks passed on the reviewed head. [PR #2637](https://github.com/kevinrhaas/chicago/pull/2637) · [Dev merge d677a103](https://github.com/kevinrhaas/chicago/commit/d677a1032400ae5f5fb40f0ea0c7915685ad96f7)

The roof apex, pavilion setback and direction of the porch stairs remain open. The ticket returns to the queue at its existing rank.

**Released 2026-12-03** (claim of Chicago 4D Hanford study 12/2/2026, 9:35:37 PM CT): [PR #2638](https://github.com/kevinrhaas/chicago/pull/2638) landed in dev as [a16b9fa3](https://github.com/kevinrhaas/chicago/commit/a16b9fa336be2261265c858af97be125e3ac9023). The pointed crown follows the fitted view of the 1883 engraving and spans the 4.05 m pavilion and recessed bay. The stairs face Calumet Avenue with sloping stone cheeks and capped newels. The regenerated Hanford yard, walk join and rear stoop records follow the model. Both reference views retain the square-headed opening below the south side of the porch landing as the sole open difference. T-3791 keeps its position in the queue and T-1940 retains the image gate.
