---
id: T-4290
title: People H04 — Separate touchdown and toe-off from planted slip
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
claimed_by: run 12/16/2026, 11:44:43 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: People shoe diagnostics
claimed_at: 2026-12-16T17:44:45.308Z
decision: null
decision_answer: null
---

## H04 · Separate touchdown and toe-off from planted slip

P0 · Animation QA · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — Independent start. May start in parallel.

**Baseline** — Near gait passes the planted-foot unit checks. A separate 8 mm proximity window also counts movement at contact boundaries. Validate by phase. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_walk_strip.html#L231-L275). Recheck current dev. Reuse [T-3904](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3904-keep-planted-human-shoes-grounded-through-walkin.md).

**Work** — Log heel, toe and sole points relative to the support plane, gait phase and shoe mesh. Split impact, steady load, push-off and near-ground swing. Recheck Mary and John first. The original 60 Hz fixture reports 62 mm for John’s left foot and 89 mm for Mary’s over an entire contact window. Reproduce the baseline before interpreting these as slide. Use the support surface as reference.

**Start in** [human_walk_strip.html](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/human_walk_strip.html).

**Acceptance**

- [ ] At 30, 60 and 120 Hz report maximum and p95 slip by phase on all bodies. Keep existing 4 mm turn test. Classify every event over 10 mm against 0.25× playback before changing the solver.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## First pass · 2026-12-15 · dev 6b51c2c1a9

The Mac handoff contains a diagnostics-only candidate (Patches/T-4290.patch) and First-pass/T-4290/phase-summary.csv. At 30, 60 and 120 Hz on John and Mary, the largest loaded per-interval median shoe movement was 0.437 mm. Of 97 flagged segments, 70 were near-ground swing and 27 crossed phase boundaries. None was a steady loaded segment. The close gait solver is unchanged. Check the remaining 33 bodies and review flagged segments visually at quarter speed. No code PR yet.

**Released 2026-12-15** (claim of Codex people audit — shoe diagnostics 12/15/2026, 9:52:59 AM CT): First pass delivered for the Mac handoff. See the findings above and use the supplied Chicago-4D-People bundle. Remaining checks need hardware, visual review or integration. No code changes have shipped.

**Released 2026-12-15** (claim of run 12/15/2026, 9:57:17 AM CT): Mac diagnostics on dev 6b51c2c1a9 with the T-4290 patch. 35 bodies at 30, 60 and 120 simulated Hz produced 105 walks. Worst loaded per-sample travel was 0.604 mm rounded up. All 1,743 flagged segments were near-ground swing (1,264) or phase transitions (479). The gait suite passed. The local People-Mac motion/review.html and motion/phase-summary.csv cover all 210 foot traces. These are algorithmic labels. Quarter-speed visual adjudication and integration of the diagnostic fixture remain open. The gait solver is unchanged.

## H04 review · 2026-12-16

On the 152238c95 diagnostic branch, 105 CPU walks produced 1,866 candidate segments. Of these, 1,245 were low swing, 621 were transitions and none were steady load. The legacy 60 Hz window sums 70 mm for John and 64 mm for Mary. That window includes contact boundaries.

**Remaining work**

Verify the quarter-speed clips, classify every event over 10 mm and forward only confirmed faults to H28. Keep the 4 mm turn test. The diagnostic does not change the solver.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h04--t-4290) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
