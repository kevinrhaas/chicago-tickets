---
id: T-4289
title: People H03 — Correct middle-distance stride and foot travel
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-15
pr: 2974
claimed_by: run 12/15/2026, 11:23:27 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-15T20:55:11Z
claimed_run: Mac crowd continuity
claimed_at: 2026-12-15T17:23:27.918Z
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

## First pass · 2026-12-15 · dev 6b51c2c1a9

A local candidate in the Mac handoff (Patches/T-4289.patch) bakes the procedural walk, stores body stride and scales phase with actual travel. SHA-256 4f0570bd9904a82b660b7ad8713151022242f8bed7a16d4c855e7e907ef73940. A CPU test of 35 bodies × 3 scales × 3 speeds passed. The largest per-body median horizontal footwear drift was 1.75 mm per interval across the tested scales. 11,735 crowd checks and 68 fire checks passed. Idle and run texture samples matched across all 35 bodies. Confirm first-load construction cost and walking transitions around 28 m on hardware. This patch has not landed. Check for concurrent work before applying it.

**Released 2026-12-15** (claim of Codex people audit — crowd motion 12/15/2026, 9:52:51 AM CT): First pass delivered for the Mac handoff. See the findings above and use the supplied Chicago-4D-People bundle. Remaining checks need hardware, visual review or integration. No code changes have shipped.

**Released 2026-12-15** (claim of run 12/15/2026, 9:57:14 AM CT): M5 Max on dev 6b51c2c1a9 and the local stride patch. 315 shoe cases passed, worst body median 1.75 mm. Patrick, Mary, child and fast child at 1.6 m/s crossed 32 to 25 to 44 m on both builds. No blanks, double draws or backward steps. T-4318 still needs pose continuity. Patrick snaps from a stride to feet together at 26.7 m, candidate frames 52 to 53, 23 px centroid shift on the diagnostic lens. All eight runs held position once on return at frame 165, 40.6 to 40.8 m. Three Full Prairie warm passes averaged 55.26 submissions/s, p95 20.8 ms, p99 22.4 ms. Variable CPU load prevents attribution. Review People-Mac/motion/crossings.html, crossings.csv and stride/ before integration.
