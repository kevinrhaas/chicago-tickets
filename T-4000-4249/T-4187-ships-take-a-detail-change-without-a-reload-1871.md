---
id: T-4187
title: Ships take a Detail change without a reload (1871 fleet re-tiers live)
state: done
epic: META
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-13
closed: 2026-12-13
pr: 2912
claimed_by: run 12/13/2026, 12:28:46 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T23:14:35Z
claimed_run: null
claimed_at: 2026-12-13T18:28:47.681Z
decision: null
decision_answer: null
---

Ships take a Detail change without a reload (1871 fleet re-tiers live).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Notes

Owner, 2026-12-13 (thread "Finish town life leftovers"): "Create tickets and work these: Changing Detail still needs a reload before ships pick it up." Left by PR 2673 and T-4172 (L19): fleet.js takes its tier (full, balanced, light) when the layer is made at boot. A Detail change in Settings should re-tier the ships at once, without a visible hitch or a pop, as the streets and trees do.

## Completion (2026-12-13, PR #2912)

- **Done, unit-tested only.** The fleet already took the new Detail level but snapped to it, so ships popped. Now its near edge, reach and far edge ease to the new level over 1.2 s, with no reload. tools/test_fleet_1871.mjs steps Full → Light → Full: nothing moves on the frame of the switch, the largest one-frame change is 0.25 of the fleet's share, and Full restores the fleet.
- No picture: this changes how the fleet moves between settings, not what it draws. The browser check of a live 1871 Detail switch didn't finish in the cloud's software renderer (the city rebuild ran over 8 minutes).
