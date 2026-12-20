---
id: T-4312
title: People H27 — Build a reference motion library
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: run 12/20/2026, 7:08:28 AM CT
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T13:08:29.091Z
decision: null
decision_answer: null
group: T-4291,T-4293,T-4305,T-4312,T-4455,T-4456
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
