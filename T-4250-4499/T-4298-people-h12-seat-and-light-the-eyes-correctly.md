---
id: T-4298
title: People H12 — Seat and light the eyes correctly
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
claimed_by: run 12/21/2026, 9:03:49 PM CT
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: 2026-12-22T03:03:50.168Z
decision: null
decision_answer: null
group: T-4295,T-4298,T-4299,T-4300,T-4301,T-4302,T-4303,T-4309,T-4311,T-4328
---

## H12 · Seat and light the eyes correctly

P1 · Character art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4295. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3836](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3836-realistic-human-eyes-visible-pupils-natural-eyel.md).

**Work** — Fit cornea, iris depth, sclera shading, tear line and lid contact. Derive catchlights from actual light sources. Include spectacles, lashes and hat occlusion.

**Start in** [human-skin.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skin.js).

**Acceptance**

- [ ] At 1 m and 3 m across nine gaze targets, no iris clipping or light leaks. Lids close completely. Catchlights track moving light and neither pupil disappears in normal shade.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H12 review · 2026-12-16

H12 inherits corneal shading and pupil work from PRs [#1763](https://github.com/kevinrhaas/chicago/pull/1763) and [#2453](https://github.com/kevinrhaas/chicago/pull/2453) and moving iris targets from [#3005](https://github.com/kevinrhaas/chicago/pull/3005). On merged code across 35 bodies, four detail levels and nine directions, peak gaze error was 0.85° at 1 m and 0.83° at 3 m. All 1,108 blinks per distance reached full weight.

**Remaining work**

After H09, verify physical lid contact, tear line, iris depth, clipping, leaks, shaded pupils and moving-light catchlights at both distances. Include spectacles, lashes and hats. Blink weights alone cannot prove visual closure.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h12--t-4298) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
