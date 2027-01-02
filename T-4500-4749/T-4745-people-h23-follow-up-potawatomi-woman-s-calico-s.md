---
id: T-4745
title: People H23 follow-up: Potawatomi woman's calico shirt still through her blanket in the fit-layer test
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2027-01-01
pr: 3577
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T04:54:00Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

People H23 follow-up: Potawatomi woman's calico shirt still through her blanket in the fit-layer test.

Split out of T-3553 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Round 12 note: tools/test_human_fit_layers.mjs still fails on dev for potawatomi_woman_1812 (calico shirt through the blanket), after #3403 cut the 1812 woman's overlap to 0-4 mm2 on its own measure.
Blender note: in the town the blanket was clear at 1280x800 but at 390x780 only against a dark wall.

**Acceptance:** test_human_fit_layers.mjs passes for potawatomi_woman_1812, and phone-size (390x780) town pictures show the blanket clear against a light background.

## Round 14 · 2027-01-01/02

#3559, merged into dev 2027-01-02 in batch PR #3577: human-actions.js, a woman wearing a wrap clasps with her elbows down under it; new test_wrap_clasp_t4745.mjs (sleeve in front of the blanket 8.8/9.3/7.0/5.3 -> 2.6/1.9/1.9/1.3 cm2). test_human_fit_layers passes. Pictures (r14-cloth14b-3 close-ups, r14-cloth14b-2 town phone frames), independent review: FIXED: the blanket edge runs unbroken over her arm in front, three-quarter and blanket-close, and in town the sleeve no longer rises into the blanket. Minor: a small crumple at the blanket's front edge in the side view.

**Reopened 2027-01-01:** PR #3578 was closed without merging.
