---
id: T-4129
title: Bring 1835 Full normal at the Hiram shore pose under the ordinary 3,630,000 triangle ceiling (3,662,253, 32,253 over, with no double draw left in it) or re-budget it from this stand
state: done
epic: RENDERING
requested_by: loop
seen: false
effort: S
legacy_id: null
parent: T-4127
opened: 2026-12-10
closed: 2026-12-10
pr: 2819
claimed_by: run 12/10/2026, 1:08:22 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-10T20:50:27Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/48621917855
claimed_at: 2026-12-10T19:08:23.418Z
decision: null
decision_answer: null
---

Bring 1835 Full normal at the Hiram shore pose under the ordinary 3,630,000 triangle ceiling (3,662,253, 32,253 over, with no double draw left in it) or re-budget it from this stand.

Piece 2 of 2 of **T-4127 — Bring 1835 Full triangles at the Hiram shore landing under the X-RAY 3,870,000 and ordinary 3,630,000 ceilings**, split because the parent needed more than one run's demonstration to be done. The parent keeps the full ask and its links; this ticket owns one slice of it.

## SPLIT WHILE WORK STOOD ON THE PARENT

When T-4127 was split (2026-12-10T17:42:42.011Z), this was already on it. Read it before you claim this piece, and check the PR list for a branch that has already taken it:

- claim — taken 32m ago, run 12/10/2026, 11:10:52 AM CT (https://github.com/kevinrhaas/polecat-platform/actions/runs/48596117728) — held by the run that split it
- branch `steward/t4127-xray-ghost-single-pass` — the splitter's own

The run that split it (https://github.com/kevinrhaas/polecat-platform/actions/runs/48596117728) may be working one of the pieces now.

**Acceptance:** (state it before working — one demonstration, never weakened to pass)

## Evidence from T-4128's run (2026-12-10)

Read with `node tools/measure_xray_landing.mjs --rows 40` (T-4128 added `--rows`, `--shots` and the per-row calls) on the published mirror of dev d44a937223 plus T-4128, desktop 1280x800, Full, clock held, at this pose (E 785.21, N 59.87, yaw -3.7616). Normal reads 3,662,253 (shadow 539,982, ordinary 3,122,271), 32,253 over. **No row of the normal frame is a back-then-front pair** (no transparent DoubleSide material in it), so the X-RAY fix in T-4128 has nothing to give here: the 32k is real geometry. The heaviest rows [key, driver draws, triangles, calls, back-then-front calls]:

- `ordinary|frontage|frontage-chunk` 103 draws, 545,034 triangles
- `ordinary|enclosures|enclosures-far-merge` 9 draws, 456,040 triangles
- `ordinary|enclosures|enclosure-chunk` 104 draws, 451,630 triangles
- `ordinary|structures|structures:merged` 3,283 draws, 441,326 triangles
- `ordinary|trees|timber` 27 draws, 347,312 triangles
- `ordinary|flora|flora-near-gpu` 1 draws, 133,308 triangles
- `ordinary|yard|yard-chunk` 39 draws, 124,414 triangles
- `ordinary|yard-ground|yard-road_earth` 365 draws, 122,928 triangles
- `shadow|structures|structures:merged` 948 draws, 122,657 triangles
- `shadow|enclosures|enclosure-chunk` 26 draws, 112,286 triangles
- `shadow|frontage|frontage-chunk` 4 draws, 86,076 triangles
- `ordinary|frontage|frontage-far-merge` 3 draws, 74,690 triangles
- `ordinary|terrain|terrain_base__e1834_harbor_cut` 98 draws, 55,152 triangles
- `shadow|yard|yard-woodpile-chunk` 1 draws, 48,850 triangles
- `ordinary|yard|yard-woodpile-chunk` 1 draws, 48,850 triangles
- `shadow|yard|yard-chunk` 13 draws, 46,686 triangles

Candidates not yet priced: the 1-draw `yard-woodpile-chunk` (48,850 in shadow AND ordinary — one chunk for the woodpiles, whose whole mesh enters the shadow map); the timber's three shadow rows (`timber-shade-leaves` 32,599, `timber-shade-wood` 27,164, `timber` 18,264). Either must be shown invisible at this stand before it is cut; otherwise the re-budget the parent names is the owner's call.
