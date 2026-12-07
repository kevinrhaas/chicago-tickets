---
id: T-4029
title: 1893 Jackson Park: archive the first dated map registration and checked shoreline traces
state: done
epic: GROUND
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: T-4027
opened: 2026-12-06
closed: 2026-12-06
pr: 2716
claimed_by: Codex 12/6/2026, 5:31:46 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T03:29:41Z
claimed_run: null
claimed_at: 2026-12-06T23:31:47.075Z
decision: null
decision_answer: null
---

1893 Jackson Park: archive the first dated map registration and checked shoreline traces.

## Acceptance

- Check in the attributed 1893 Union News/Rand McNally map start: versioned pixel trace, measured coordinate transform and controls, verified deterministic output and topology, with independent accuracy and elevation explicitly unresolved.
- Write down the reusable 1871 construction/validation order for follow-on slices. No runtime data, launcher, generated asset, or 1904 changes. This piece does not satisfy T-4027’s terrain preview.
- Open a separate PR to dev after required foreground checks; do not mark ready or merge without the actual expected-head pass and required reviews.

**Released 2026-12-06** (claim of dot 12/6/2026, 3:25:50 PM CT): Recovered the staged source slice and reproduced all eight geometries against current dev a4ac6c62ae (6.49 m internal control fit; not independent accuracy). The earlier cloud working tree disappeared; the bounded recovery of a full checkout timed out before the required four local gate parts could start. No code commit, branch, PR or merge. Candidate preserved for an executor with a complete, durable checkout. The terrain-preview work in T-4027 remains separate.

**Released 2026-12-06** (claim of dot 12/6/2026, 5:20:40 PM CT): Kevin is handing this to Codex. Eight 1893 map features reproduced; the complete exact-dev checkout and local gate launch finally succeeded. No completed four-part gate or PR at handoff. Resume the tested candidate rather than recreate it; only target dev after the required checks.
