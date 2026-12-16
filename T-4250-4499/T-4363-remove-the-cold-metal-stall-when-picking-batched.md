---
id: T-4363
title: Remove the cold Metal stall when picking batched buildings on Prairie Avenue
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-15
pr: 2986
claimed_by: run 12/15/2026, 6:56:54 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-16T02:49:06Z
claimed_run: People arrivals and loads
claimed_at: 2026-12-16T00:56:55.530Z
decision: null
decision_answer: null
group: T-4360,T-4361,T-4363
---

Remove the cold Metal stall when picking batched buildings on Prairie Avenue.

## Acceptance

Repeat cold arrival and a turn towards Prairie Avenue in 1904 on the
Mac at 120 Hz with the Full scene. Keep the same pick draws and their
geometry, the visible buildings, the pedestrians and the readback. The
repeated hundred-millisecond Metal waits at the batched ID draws must
disappear. Report any remaining gaps in the whole scene separately.

Verify synchronous taps and asynchronous answers against known hits. Check
the ID bytes across byte boundaries and retain ordinary mesh vertex IDs.
Keep the desktop and touch browser checks and the full regression gate.
