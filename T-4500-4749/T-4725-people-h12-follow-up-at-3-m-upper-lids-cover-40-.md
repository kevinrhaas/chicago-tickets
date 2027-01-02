---
id: T-4725
title: People H12 follow-up: at 3 m upper lids cover 40-50% of the eye, no catchlight, iris reads as a slot
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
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

People H12 follow-up: at 3 m upper lids cover 40-50% of the eye, no catchlight, iris reads as a slot.

Split out of T-4298 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Seen in reviews rounds 11-13 (eyes/3m-open): half a pupil shows since round 12, still no catchlight, and the iris reads as a narrow slot on a downward glance.
Tried: #3433's eye change (lids open further at 3 m glancing down, head pitch following, human-life.js) was taken back in #3436 before merge because on the batch pictures it tipped heads down (hair/peck-walk-*, eyes/3m-open). Nothing for H12 landed in round 13.

**Acceptance:** eyes/3m-open shows a full round pupil and iris with a catchlight, and heads stay level in hair/peck-walk-*, on build-server and Mac pictures.

## Round 14 · 2027-01-01/02

#3555, merged into dev 2027-01-02 in batch PR #3577: human-life.js EYE_DOWN, a glance at the ground lands a few metres ahead (standing 12-22 deg, walking 9-19 deg). Pictures (r14-h12r14b-1p vs 53145111678), two independent reviews: the lids no longer cover the eye and the iris and pupil are round; mid-blink frame front-on again; heads level in peck-walk. Still no catchlight in eyes/3m-open (the downward glance's cornea reflects ground, not sky); the level-gaze frames have one. Not fixed: the catchlight needs a shader change or the owner accepting level frames as the acceptance frames.

**Released 2027-01-01** (claim of run 1/1/2027, 7:24:34 AM CT): no reason given

## Round 15 · 2027-01-02

No change shipped. At the pictured moment the look is about 25 deg down (head 10 deg); the stage sun is 17 deg up, so its reflection sits about 33 deg up the cornea, just above the lid edge (~31 deg): in sight in 2-3 of 6 of Mary's eyes at the lid edge, none of John's. The mirrored sky strip is 2-5 rows in the frame and at most 0.04 x 0.44 bright. A deliberately generous test render (run 53285057552: full sky, lids not dimming reflections) still showed no catchlight in eyes/3m-open, only a faint grey strip and a 3 px speck at the lid line. Real eyes also lose it at a 25 deg downward look under a light 17 deg up. Owner decision needed: accept no catchlight in a downward glance and judge on eyes/3m-open-level (which has one), or change the review light or how far down the glance goes.

**Released 2027-01-02** (claim of run 1/2/2027, 4:20:44 AM CT): no reason given
