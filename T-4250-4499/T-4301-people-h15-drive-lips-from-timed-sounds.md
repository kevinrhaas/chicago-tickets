---
id: T-4301
title: People H15 — Drive lips from timed sounds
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

## H15 · Drive lips from timed sounds

P1 · Audio animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4300. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Tour host jaw follows voice level or an automatic beat. Timed word shapes need a new input. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/jaunt-hosts.js#L28-L35). Recheck current dev. Reuse [T-3554](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3554-everyday-motion-for-people-exported-talk-gesture.md).

**Work** — Generate reviewed phoneme timings per voiced track, map to mouth shapes and blend neighbouring sounds. Add jaw, teeth and tongue articulation. Keep amplitude fallback for unaligned audio. 

**Start in** [jaunt-hosts.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/jaunt-hosts.js).

**Acceptance**

- [ ] Three voiced tour stops cover lip closure, vowels, pauses, interrupt, seek and language change. Median closure error under 50 ms and p95 under 90 ms against reviewed audio. No silent mouthing.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
