---
id: T-4113
title: Interiors: redraw the downtown 1871 exteriors that disagree with the 1868-9 Sanborn sheets
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-08
closed: 2026-12-09
pr: 2796
claimed_by: null
blocked_on: worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08: "Merge to dev when green"), never by the loop
needs_bake: false
closed_at: 2026-12-10T04:15:54Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: redraw the downtown 1871 exteriors that disagree with the 1868-9 Sanborn sheets.

Requested by the owner on 2026-12-08, answering the interiors thread: "Match the Sanborn map". T-4085 (#2784) lifted generated interiors with the 1868-9 Sanborn sheets and found 362 downtown buildings whose drawn exterior disagrees with the sheet on storey count or on brick versus frame (68 more moved from reconstructed to inferred). Their interiors cannot follow the sheets while the exteriors don't.

Worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08); never by the loop. Nothing to prod.

**Acceptance:** (state it before working: the definition of done, never weakened to pass)
- Every one of the 362 disagreeing downtown buildings is drawn with the sheet's storey count and its brick or frame, graded and cited to the sheet; none left disagreeing without a named reason (sheet illegible, lot not on a sheet).
- The interiors of those buildings follow the sheets (T-4085's lift no longer reports them as disagreeing).
- Before-and-after views of a sample of the changed blocks, and 1871 phone memory and frame gates no worse than dev.
