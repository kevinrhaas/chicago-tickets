---
id: T-4187
title: Ships take a Detail change without a reload (1871 fleet re-tiers live)
state: claimed
epic: META
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-13
closed: null
pr: null
claimed_by: run 12/13/2026, 12:28:46 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-13T18:28:47.681Z
decision: null
decision_answer: null
---

Ships take a Detail change without a reload (1871 fleet re-tiers live).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Notes

Owner, 2026-12-13 (thread "Finish town life leftovers"): "Create tickets and work these: Changing Detail still needs a reload before ships pick it up." Left by PR 2673 and T-4172 (L19): fleet.js takes its tier (full, balanced, light) when the layer is made at boot. A Detail change in Settings should re-tier the ships at once, without a visible hitch or a pop, as the streets and trees do.
