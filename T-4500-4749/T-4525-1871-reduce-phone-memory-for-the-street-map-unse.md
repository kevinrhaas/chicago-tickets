---
id: T-4525
title: 1871: Reduce phone memory for the street map, unseen city blocks, train stock and hulls
state: done
epic: RENDERING
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: 2026-12-22
pr: 3174
claimed_by: run 12/22/2026, 5:32:17 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-22T14:53:14Z
claimed_run: null
claimed_at: 2026-12-22T11:32:18.885Z
decision: null
decision_answer: null
---

1871: Reduce phone memory for the street map, unseen city blocks, train stock and hulls.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

- On the 1871 Light phone path, reduce the retained map and height-index footprint with exact outline, path and height comparisons. Keep visible vertices, triangle order and attribute bits unchanged for the indexed trains and hulls. Restore stored city attributes bit for bit on a real read. Check both post-upload behavior and the resident estimate.
- Compare the unchanged ten-stop downtown phone walk to the same dev publish on this host. Record heap, backing, GPU and texture readings in both directions. No forced collection, change to the route, reduction in coverage, or higher threshold. Keep [T-4009](../T-4000-4249/T-4009-bring-the-1871-downtown-natural-phone-memory-wal.md) open until its own stricter acceptance is demonstrated.

**Measurements, December 22, 2026.** [Eight natural walks and a touch regression](../evidence/T-4525/README.md) for [#3174](https://github.com/kevinrhaas/chicago/pull/3174). The two initial walks reduced peak usage by 85.9 and 125.5 MiB against matched dev runs. The regenerated build peaked at 1,209.9, 1,002.4 and 1,022.6 MiB. The first exceeded the ordinary limit. All eight walks completed with zero page errors and residency violations. T-4009 remains open. The map, road, restored attribute, train, ride, fleet, upload, black box and touch tests passed. The touch check returned the same fascia sign, 58,976 buildings and 3,278 nearby meshes after Full to Light switching.
