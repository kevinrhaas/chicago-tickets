---
id: T-4800
title: Expose the visible ear to the rear light in the portrait review
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-4723
opened: 2026-12-29
closed: 2026-12-29
pr: 3489
claimed_by: Chicago people and weather 2026-12-29T20:32:06.289Z
blocked_on: null
needs_bake: false
closed_at: 2026-12-29T23:12:53Z
claimed_run: null
claimed_at: 2026-12-29T20:32:06.289Z
decision: null
decision_answer: null
group: T-4724,T-4798,T-4800
---

Expose the visible ear to the rear light in the portrait review.

Piece 1 of 2 of T-4723. Chicago people and weather held the parent while separating the local renderer change from independent hardware review. The parent retains the original evidence and acceptance criteria. The implementation is grouped with T-4724.

**Acceptance**

With the same pose and camera, show a rear rim and near-ear light in a matched browser render. Preserve the old light for comparison. Verify the source is behind the person.

## Review

[Chicago PR #3489](https://github.com/kevinrhaas/chicago/pull/3489). [WebGL portrait studies](https://github.com/kevinrhaas/chicago-evidence/tree/5627dc3d525aff6a7efdac68167927fff1ebf49a/evidence/portraits-4724-2026-12-29). All three lights improve on each sampled region. T-4799 and T-4801 retain the separate hardware and full picture checks.
