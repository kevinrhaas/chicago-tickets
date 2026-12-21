---
id: T-4322
title: People H37 — Make groups respond to one another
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
claimed_by: run 12/20/2026, 9:12:31 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-21T03:12:32.171Z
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

## H37 review · 2026-12-16

H37 is partial. PR [#2969](https://github.com/kevinrhaas/chicago/pull/2969) adds passing conversations in 1871 and PR [#2982](https://github.com/kevinrhaas/chicago/pull/2982) directs attention. The current fixture covers 865 rounds of talk.

**Remaining work**

Review 60-second household, queue, work and play interactions across years. Verify listeners, interruptions, personal space, group pace and freedom from synchronized gestures or staring.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h37--t-4322) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
