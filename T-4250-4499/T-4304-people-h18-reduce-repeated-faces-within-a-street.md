---
id: T-4304
title: People H18 — Reduce repeated faces within a street
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-20
pr: 3087
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T07:03:54Z
claimed_run: null
claimed_at: null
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

## H18 progress · 2026-12-20

[PR #3087](https://github.com/kevinrhaas/chicago/pull/3087) merged into dev. 1,440 generic residents now move off a face that a neighbour within 15 m already wears, onto another of their own compatible faces (`assets/humans/web/photo_faces/streets.json`, written and checked by `tools/street_faces.mjs`).

- Neighbours sharing a face, before → after: 1812 2,072 → 1,478; 1835 1,189 → 555; 1871 1,399 → 451; 1904 58 → 3.
- Avoidable identical full combinations within 15 m: 0 in every era, globally and on all ten seeded routes per era. There is one unavoidable 1871 pair: two children of one household with a single compatible child face.
- Identity, age, sex and height hold across reloads, distances and second outfits (`tools/test_street_faces.mjs`). The historical portrait library was rebuilt, because it pins `human-variation.js`; its textures are byte-identical.

**Still open:** matched before and after views in motion, with browser or hardware evidence (T-4288's review set). Faces still repeat where a reference pool runs out; widening across pools is a depiction decision. Boot bytes with the 11.6 KB table were not re-measured. Any later change to `human-variation.js`, `human-skin.js`, `human-looks.js` or `human-hair-styles.js` needs `historical_photo_faces.py --all` and `photo_face_runtime.mjs` rerun.

**Released 2026-12-20** (claim of run 12/19/2026, 7:51:46 PM CT): Street face table merged in PR #3087; views in motion and hardware evidence remain
