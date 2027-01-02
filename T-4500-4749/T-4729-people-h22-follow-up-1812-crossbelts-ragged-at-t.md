---
id: T-4729
title: People H22 follow-up: 1812 crossbelts ragged at the shoulder and ending square at the waist and back
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: null
pr: null
claimed_by: run 1/2/2027, 4:20:53 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2027-01-02T10:20:54.044Z
decision: null
decision_answer: null
---

People H22 follow-up: 1812 crossbelts ragged at the shoulder and ending square at the waist and back.

Split out of T-4308 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Mac check 12/24 (route-1812-full.jpg) saw the belts torn at the shoulder on two near soldiers at Full; the Mac check of 12/27 (live town) saw ragged edges at the shoulder and a square-ended band at the waist; reviews rounds 9-12 note the ends stop square.
Tried: #3228 holds coat cloth under the belts (Node only, back 3.2-4.2 mm -> 0); #3375 found a sign error in fairOuterSteps that moves every carried trim, so the ends need a coordinated fix; #3409's cartridge-box lift over the belt end was taken back (it broke test_human_fit_layers.mjs and was tuned on the old box, now replaced by #3403's modelled box).

**Acceptance:** in the live 1812 town at Full on the Mac and in the review shots, the belt edges are clean at the shoulder and the ends finish naturally at the waist and back, with the cartridge box seated on the new model.

## Round 14 · 2027-01-01 (owner chose "Redo them")

In dev via #3554 (merged 21:53 UTC): fairOuterSteps' sign corrected for the 1812 regulars' coat only (human-fair.js, human-regulars.js); ends taper at LOD0-2. Node: belts off the coat median 7.1 -> 3.6 mm, waist ends 8.2 -> 3.6 mm, shoulder p90 12.5 -> 8.5 mm. Pictures (runs 53148394057, 53155659880 vs 53145111678), independent review: the white rim standing off the coat is gone and the square ends now taper (soldier-crossbelts-1812-front/-back/-hip-back-*); the cartridge box sits properly. Not fixed: torn white shards at the shoulder with the arm raised (shoulders-front), and the back ends stop mid-back in a slight hooked tip. The 1835 garrison and other garments keep the old sign; extending it moved Mary's straps and Peck's lapels through their garments, so it needs its own work. Changelog v4474's first line was corrected in #3570 to claim only what the pictures show.

**Released 2027-01-01** (claim of run 1/1/2027, 7:28:55 AM CT): no reason given
