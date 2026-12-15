---
id: T-4302
title: People H16 — Rebuild hairlines, moustaches and sideburns
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H16 · Rebuild hairlines, moustaches and sideburns

P1 · Groom art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3792](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3792-scalable-period-hair-with-controlled-motion-and-.md).

**Work** — Layer tapered groom cards or strand clusters over scalp coverage. Break up hard outlines and density. Align highlights with fibres. Bind facial hair to deforming skin. 

**Start in** [human-hair.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-hair.js).

**Acceptance**

- [ ] John’s moustache follows the upper lip and the 1812 hairline has no hard cap edge in backlight. No scalp gaps at 360 degrees, lip penetration or crawling edge in a 10 s pan.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
