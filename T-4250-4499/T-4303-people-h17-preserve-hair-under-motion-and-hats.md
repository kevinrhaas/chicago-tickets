---
id: T-4303
title: People H17 — Preserve hair under motion and hats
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
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H17 · Preserve hair under motion and hats

P1 · Technical art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4302, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Standard and strong desktops use Full with different sharpness and worker settings. Pose strides, hair budgets and card poses constrain motion. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/device-profile.js#L241-L253). Recheck current dev. Reuse [T-3905](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3905-fill-interior-scalp-gaps-while-preserving-natura.md).

**Work** — Scale hair budgets by projected coverage. Constrain loose ends near ears, collar and hat. Dampen by length and attachment. Blend budget changes rather than resetting the spring. 

**Start in** [human-hair-dynamics.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-hair-dynamics.js).

**Acceptance**

- [ ] Compare 30/60/120 Hz turns and gusts. No root drift over 2 mm, hat breakthrough, one-frame density swap or motion explosion after pause. Retain tied-hair restraint.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
