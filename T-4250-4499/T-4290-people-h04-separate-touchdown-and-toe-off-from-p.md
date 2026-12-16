---
id: T-4290
title: People H04 — Separate touchdown and toe-off from planted slip
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-16
pr: 3016
claimed_by: run 12/16/2026, 11:44:43 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-16T19:40:29Z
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

- [x] At 30, 60 and 120 Hz report maximum and p95 slip by phase on all bodies. Keep existing 4 mm turn test. Classify every event over 10 mm against 0.25× playback before changing the solver.
- [x] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## First pass · 2026-12-15 · dev 6b51c2c1a9

The Mac handoff contains a diagnostics-only candidate (Patches/T-4290.patch) and First-pass/T-4290/phase-summary.csv. At 30, 60 and 120 Hz on John and Mary, the largest loaded per-interval median shoe movement was 0.437 mm. Of 97 flagged segments, 70 were near-ground swing and 27 crossed phase boundaries. None was a steady loaded segment. The close gait solver is unchanged. Check the remaining 33 bodies and review flagged segments visually at quarter speed. No code PR yet.

**Released 2026-12-15** (claim of Codex people audit — shoe diagnostics 12/15/2026, 9:52:59 AM CT): First pass delivered for the Mac handoff. See the findings above and use the supplied Chicago-4D-People bundle. Remaining checks need hardware, visual review or integration. No code changes have shipped.

**Released 2026-12-15** (claim of run 12/15/2026, 9:57:17 AM CT): Mac diagnostics on dev 6b51c2c1a9 with the T-4290 patch. 35 bodies at 30, 60 and 120 simulated Hz produced 105 walks. Worst loaded per-sample travel was 0.604 mm rounded up. All 1,743 flagged segments were near-ground swing (1,264) or phase transitions (479). The gait suite passed. The local People-Mac motion/review.html and motion/phase-summary.csv cover all 210 foot traces. These are algorithmic labels. Quarter-speed visual adjudication and integration of the diagnostic fixture remain open. The gait solver is unchanged.

## H04 verification · 2026-12-16

[PR #3016](https://github.com/kevinrhaas/chicago/pull/3016) separates impact, steady load, push-off and near-ground swing. It keeps the 4 mm turn test. The old 60 Hz window reproduced John at 62 mm and Mary at 89 mm on 6b51c2c1a9. On 152238c95 the same sampler measured 70 and 64 mm. That is total proximity movement across phases.

[CPU summaries](https://github.com/kevinrhaas/chicago-evidence/tree/1b50fc36b9cb861ee2a9e12b1bb872b1c6a8ba30/evidence/people-8c-2026-12-16/H04) and [Metal replay evidence](https://github.com/kevinrhaas/chicago-evidence/tree/1b50fc36b9cb861ee2a9e12b1bb872b1c6a8ba30/evidence/people-8c-2026-12-16/H04-Metal-QA) give p95 and maximum movement by phase for both feet on 35 bodies at 30, 60 and 120 simulated Hz. The actual quarter-speed replay captured 22,155 consecutive frames. Comparing dressed shoe coordinates with the CPU intervals classified all 1,866 source flags, with 1,843 exact and 23 shifted at the 8 mm boundary. They comprised 1,245 swing, 432 landing and 189 release events. One additional dressed swing crossed the threshold. No steady-load event exceeded 10 mm.

These labels are automated classifications against playback. The visual_review column records a separate perceptual decision. T-4313 retains that work. The [second set of 105 replays](https://github.com/kevinrhaas/chicago-evidence/tree/1b50fc36b9cb861ee2a9e12b1bb872b1c6a8ba30/evidence/people-8c-2026-12-16/T4393-Metal-comparison) covers the changes in PR #3015. No solver change is part of #3016.
