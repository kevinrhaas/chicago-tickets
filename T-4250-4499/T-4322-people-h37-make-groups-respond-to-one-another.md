---
id: T-4322
title: People H37 — Make groups respond to one another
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

## H37 · Make groups respond to one another

P2 · Behaviour · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4299, T-4316, T-4320. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — The rollout fixture assigns 50 distinct generic faces to 1,046 generic people from a catalogue of 320. Measure local repetition in scenes. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/test_photo_face_rollout.mjs#L41-L62). Recheck current dev. Reuse [T-3554](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3554-everyday-motion-for-people-exported-talk-gesture.md).

**Work** — Add listener turns, pauses, personal space, brief greetings and group pace. Prioritize documented daily roles. Keep invented incidental behaviour distinct from historical claims. 

**Start in** [human-actions.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-actions.js).

**Acceptance**

- [ ] Review 60 s of household conversation, queue, work and children at play in different years. Visible addressees and interruptions agree, no synchronized crowd gesture or persistent stare.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
