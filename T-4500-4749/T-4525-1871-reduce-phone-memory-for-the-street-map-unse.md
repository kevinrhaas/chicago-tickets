---
id: T-4525
title: 1871: Reduce phone memory for the street map, unseen city blocks, train stock and hulls
state: claimed
epic: RENDERING
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: null
pr: null
claimed_by: run 12/22/2026, 5:32:17 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-22T11:32:18.885Z
decision: null
decision_answer: null
---

1871: Reduce phone memory for the street map, unseen city blocks, train stock and hulls.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

- On the 1871 Light phone path, reduce the retained map and height-index footprint with exact outline, path and height comparisons. Keep visible vertices, triangle order and attribute bits unchanged for the indexed trains and hulls. Restore stored city attributes bit for bit on a real read. Check both post-upload behavior and the resident estimate.
- Compare the unchanged ten-stop downtown phone walk to the same dev publish on this host. Record heap, backing, GPU and texture readings in both directions. No forced collection, change to the route, reduction in coverage, or higher threshold. Keep [T-4009](../T-4000-4249/T-4009-bring-the-1871-downtown-natural-phone-memory-wal.md) open until its own stricter acceptance is demonstrated.
