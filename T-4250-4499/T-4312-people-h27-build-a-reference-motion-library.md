---
id: T-4312
title: People H27 — Build a reference motion library
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-20
pr: 3099
claimed_by: null
blocked_on: null
needs_bake: true
closed_at: 2026-12-20T14:59:40Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H27 · Build a reference motion library

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288, T-4290. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — 35 non-fixture LOD0 exports share 56 joints and three face targets. 32 have only idle and walk embedded. Runtime layers add behaviour. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_export.py). Recheck current dev. Reuse [T-3554](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3554-everyday-motion-for-people-exported-talk-gesture.md).

**Work** — Capture or license full-body idle, slow, brisk, loaded walk, run, pivots, reach and seated transitions. Fit the shared rig. Store speed, contacts, root track, phase markers and rights.

**Start in** [human-gait.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-gait.js).

**Acceptance**

- [ ] Approved clips and procedural comparison exist for six body or activity profiles. Identify motions where the existing solver wins. Foot markers align within one 60 Hz frame and looping poses pass continuity checks.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H27 review · 2026-12-16

H27 remains open. Of 35 non-fixture LOD0 bodies in assets/humans/web, 32 embed only idle and walk. Three add seated driving. Normative gait curves in data/humans/gait are useful comparison material.

**Remaining work**

Capture or license the six reference profiles, document rights, root motion and contacts, then compare the solver and verify one-frame marker alignment at 60 Hz and seamless loops.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h27--t-4312) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H27 progress · 2026-12-20

- PR #3099 merged into dev (b826629c): motion library manifest and schema under data/humans/motion_library/, `tools/motion_library.py --check` and `tools/motion_reference_compare.mjs --check`, both gated. Seeded with the five embedded project clips (idle, idle_natural_v1, walk, sit_drive, sit_drive_look_v2; CC0-1.0 as their exports declare). Six candidate sources listed by name only; nothing fetched or licensed.
- Solver vs embedded walk (Otis, Frances): knee curve 10–11° from the normative curve vs 22–23°; contact markers within 1 frame vs 3. Solver markers are within one 60 Hz frame on straight walks and the run. Otis's 90°/s turn is 3 frames off at toe-off; Frances's run jumps 22.5° in one frame at the loop seam.
- Still open: approved clips for all six profiles (capture or licensing is the owner's decision), comparisons for loaded walk, pivot, reach and sit/stand, and before/after views in motion. Acceptance not met; claim released.

**Released 2026-12-20** (claim of run 12/20/2026, 7:08:28 AM CT): Scaffolding merged in #3099; approved clips need the owner's capture or licensing decision
