---
id: T-4324
title: People H39 — Stabilize thin edges in motion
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
claimed_by: run 12/20/2026, 9:12:37 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-21T03:12:38.318Z
decision: null
decision_answer: null
---

## H39 · Stabilize thin edges in motion

P1 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4291, T-4302, T-4309. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3792](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3792-scalable-period-hair-with-controlled-motion-and-.md).

**Work** — Compare filtered alpha coverage and improved sampling against existing multisampling. Prototype temporal resolve only with accurate previous skinned poses, disocclusion resets and cut detection.

**Start in** [main.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/main.js).

**Acceptance**

- [ ] Use identical camera pans at 1440p and 4K. Reduce tracked edge flicker by 30% versus baseline or meet agreed reference floor. No double images on fingers, hair, glasses, lace or camera cuts.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H39 review · 2026-12-16

Dev [#376](https://github.com/kevinrhaas/chicago/pull/376) enables multisampling. [#2993](https://github.com/kevinrhaas/chicago/pull/2993) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) improve visible joins. T-4393 refines a sleeve surface. None establishes a tracked edge change at 1440p and 4K. T-4393 is a separate candidate at this review.

**Remaining work**

Compare matched pans against current multisampling at both resolutions. Reduce tracked flicker by 30% or meet the agreed floor with no doubled fingers, hair, glasses or lace through cuts. Require prior poses and reset checks for temporal sampling.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h39--t-4324) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
