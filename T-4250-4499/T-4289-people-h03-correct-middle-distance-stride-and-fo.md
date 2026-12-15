---
id: T-4289
title: People H03 — Correct middle-distance stride and foot travel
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
claimed_by: Codex people audit — crowd motion 12/15/2026, 9:52:51 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-15T15:52:52.937Z
decision: null
decision_answer: null
---

## H03 · Correct middle-distance stride and foot travel

P0 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — Independent start. May start in parallel.

**Baseline** — The middle crowd advances 181.25 mm per sample at default pace. On four adult meshes the near-ground surface retreats only about 90 mm. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/crowd.js#L530-L532). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Bake the procedural walk on a stationary root like the run. Store measured stride per body and scale. Drive playback by distance travelled and preserve natural cadence. Keep interpolation. The crowd advances 1.45 m per default cycle. A typical exported walk encodes 0.6 m/s for 1.2 s. Check each asset and the 45 mm Full clustering on current dev. The original 12 mm low-surface probe could include hems. Preserve the run bake and idle.

**Start in** [crowd.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/crowd.js).

**Acceptance**

- [ ] All eligible bodies pass a shoe-only test at 0.8, 1.25 and 1.6 m/s with three scales. Median loaded-sole travel under 10 mm per 1/8 cycle at default pace, no cadence doubling or run regression. Verify walking past 28 m.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
