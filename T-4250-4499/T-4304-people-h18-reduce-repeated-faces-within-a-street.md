---
id: T-4304
title: People H18 — Reduce repeated faces within a street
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
claimed_by: run 12/19/2026, 7:51:46 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T01:51:47.242Z
decision: null
decision_answer: null
---

## H18 · Reduce repeated faces within a street

P1 · Population · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — The rollout fixture assigns 50 distinct generic faces to 1,046 generic people from a catalogue of 320. Measure local repetition in scenes. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/test_photo_face_rollout.mjs#L41-L62). Recheck current dev. Reuse [T-3556](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3556-put-everyone-of-1835-in-the-town-with-a-day-as-1.md).

**Work** — Measure repeated face, build, wardrobe and gait combinations among neighbours by year. Widen compatible licensed options for generic residents. Store stable assignments and protect chosen likenesses.

**Start in** [human-variation.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-variation.js).

**Acceptance**

- [ ] Across ten seeded routes per era show zero identical full combinations within 15 m where alternatives exist. Report unavoidable repeats. Reload, distance changes and other outfits preserve identity and age.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H18 review · 2026-12-16

H18 has deterministic identities from PRs [#2355](https://github.com/kevinrhaas/chicago/pull/2355) and [#2371](https://github.com/kevinrhaas/chicago/pull/2371). The rollout fixture still assigns 50 faces to 1,046 generic people. Of 14,317 pairs of 1871 home marks within 15 m, 514 shared a face and body asset. These are static locations, with no proof of simultaneous identical outfits or gait.

**Remaining work**

After H02, sample ten seeded routes per era. Count complete face, build, wardrobe and gait matches within 15 m. Eliminate avoidable repeats with compatible licensed options and report exceptions. Check identity and age across reloads, distances and outfits.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h18--t-4304) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
