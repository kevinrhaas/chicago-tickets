---
id: T-4287
title: People H01 — Establish a reproducible high-end baseline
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
claimed_by: run 12/15/2026, 9:57:05 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: Mac hardware testing
claimed_at: 2026-12-15T15:57:06.615Z
decision: null
decision_answer: null
---

## H01 · Establish a reproducible high-end baseline

P0 · Performance · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — Independent start. May start in parallel.

**Baseline** — Software rendering cannot certify desktop performance. Use real hardware counters and vsync traces with the full town rendered. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_frame_costs.mjs#L1-L32). Recheck current dev. Reuse [T-3553](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Pin build, power, refresh, browser, drawing buffer, governor and camera. Record cold and warm 1904 approaches, then four era routes at normal vsync. Keep pass isolation separate. Use the existing T-4174 Ultra switch for a paired Full versus Ultra comparison. Test 3840×2160 at 60 Hz and 2560×1440 at 120 Hz where supported. Proposed p95 / p99 interval targets are 17.5 / 25 ms and 9 / 12.5 ms respectively. Record actual buffer and refresh. A CPU-rendered run cannot provide this sign-off.

**Start in** [measure_people_ready.mjs](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/measure_people_ready.mjs).

**Acceptance**

- [ ] Three 60 s traces per route and target device include frame intervals, people counts by tier, residency, stalls and clock alignment. Identify software renderers and reject their speed results.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## First pass · 2026-12-15 · dev 6b51c2c1a9

The owner’s Mac handoff bundle contains Mac-tools/people-frames.mjs and its README. This runner counts successful town scene submissions at normal browser pacing and records route, resolution, actor detail and stalls. Synthetic browser checks passed. Run Full first on clean dev, then pair Ultra on eligible hardware. Record a separate presentation trace. No Mac timings or release verdict yet.

**Released 2026-12-15** (claim of Codex people audit — Mac harness 12/15/2026, 9:53:06 AM CT): First pass delivered for the Mac handoff. See the findings above and use the supplied Chicago-4D-People bundle. Remaining checks need hardware, visual review or integration. No code changes have shipped.
