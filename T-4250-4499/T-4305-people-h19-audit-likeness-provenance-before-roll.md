---
id: T-4305
title: People H19 — Audit likeness provenance before rollout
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

## H19 · Audit likeness provenance before rollout

P1 · Research · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — The rollout fixture assigns 50 distinct generic faces to 1,046 generic people from a catalogue of 320. Measure local repetition in scenes. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/test_photo_face_rollout.mjs#L41-L62). Recheck current dev. Reuse [T-3861](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3861-photographic-people-person-by-year-coverage-and-.md).

**Work** — Link each high-detail face to permitted sources, scene age and provenance. Preserve own portraits, labelled substitutes, fictional variety and visitor choices. Review period and community records with appropriate expertise. Use the current T-3861 person-by-year coverage tooling. Preserve approved historical fits, stand-in labels and visitor overrides.

**Start in** [photo_people.html](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/photo_people.html).

**Acceptance**

- [ ] Every upgraded record resolves to approved rights and a label. Zero adult references assigned to children, personal overrides lost or inferred features presented as verified. Check each era and catalogue.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
