---
id: T-4728
title: People H22 follow-up: Mary's apron strap frill corner stands out past her shoulder from the front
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

People H22 follow-up: Mary's apron strap frill corner stands out past her shoulder from the front.

Split out of T-4308 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Seen in reviews rounds 9-13 (collars/mary-apron-bib-three-quarter and front views) and confirmed real in the Mac check of 12/27.
Tried: #3375 built the frills 4 mm out instead of 12; #3397 brought them from 47 to 20-22 mm past the strap; #3428 narrowed the frill over the shoulder; the corner still shows in round 13.
Also open from Node: bib lift at LOD2 still 9.1% (round 8).

**Acceptance:** front and three-quarter review shots of Mary, and a Mac render with her arm raised, show the frill lying along the strap with no corner past the shoulder line.

## Round 14 · 2027-01-01/02

Draft PR #3560, held by me, but merged into dev on 2027-01-02 by the batch PR #3577 (merge thread, on Kevin's ask). Pictures: the frill outline is within 1-3 px of dev in mary-apron-bib-front and -three-quarter, so the corners still stand past the shoulders. The first version's dashed seam line is gone, but in mary-apron-bib-three-quarter the near strap's seam line is longer and darker than dev's. Not fixed; PR held.

**Released 2027-01-01** (claim of run 1/1/2027, 7:24:40 AM CT): no reason given

So dev now shows the longer, darker near-strap seam line in mary-apron-bib-three-quarter; the next round should fix it with the frill.

## Round 15 · 2027-01-02

PR #3593 (human-trim.js: the strap narrowed over the shoulder; round 14's weight hold taken out; new tools/test_human_h22_round15.mjs), in batch PR #3597. Node (dev -> now, Mary LOD0): strap out 157.1 -> 121.6 mm, frill out 166.3 -> 140.2 mm (shoulder joint 159), corner 44 -> 17.6 mm, bodice through frill 6 -> 0. Pictures (runs 53291590322, 53297072373 vs dev 53284093298), two independent reviews (REVIEW-2027-01-02-r15.md): front corners FIXED (mary-apron-bib-front); near corner in mary-apron-bib-three-quarter smaller, a small grey nub left, NOT FIXED; the seam line is as on dev (round 14's darker line never reached dev). New: a barely visible ~8x25 px grey sliver at the strap's inner edge by the collar (mary-r15-shoulders-front), judged acceptable; far strap edge a little wavier in three-quarter view.

Batch PR #3597 merged into dev 2027-01-02. Released with the three-quarter nub and the collar sliver open.

**Released 2027-01-02** (claim of run 1/2/2027, 4:20:50 AM CT): no reason given
