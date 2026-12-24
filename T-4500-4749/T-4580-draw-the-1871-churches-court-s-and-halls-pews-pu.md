---
id: T-4580
title: Draw the 1871 churches', court's and halls' pews, pulpit, benches and long tables
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: null
pr: null
claimed_by: run 12/24/2026, 12:44:46 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-24T18:44:48.300Z
decision: null
decision_answer: null
---

Kevin, 2026-12-24 (thread "Furniture", messages 18:18Z "Keep at it and work 10 streams in parallel" and 18:20Z
"You can use my MacBook also"), card "Run these ten furniture streams in parallel, each with its own ticket?":
he chose **"Run all ten"** (one ticket per stream, its own thread and PR). This is stream 5, 1871 churches,
schools and halls (brief: project files ai3d-pilot-2026-12-17/ten-streams/BRIEF.md).

**Scope.** The pieces of this stream that 1871 rooms actually place today, drawn as AI references
(no museum holds a pew, pulpit or court bench photographed alone; reconstructed, not evidence), made 3D on
our L4 and wired through `interiors/furniture/models.json`:
- the walnut pews of the Second Presbyterian Church (124, 2.8 to 6.5 m long) and its choir seats;
- the oak pews of St. Michael's (184) and the Court House spectators' benches (`pew`, 12);
- the Second Presbyterian pulpit;
- the lecture room's benches (`school_bench`, 15);
- the judge's bench in the circuit court and the Board of Trade president's desk (`master_desk`);
- the long tables: counsel and jury tables, the session room, the Exchange's sample tables, Field & Leiter's
  goods tables and the trades' eating and tailoring rooms (`long_table`).
Pews, benches and tables stand in runs from 2.4 m to 7.2 m, and a generated piece is drawn at one scale, so
a long piece keeps its ends at their own size and stretches only its plain middle (`glb.run`).

Not drawn, because no 1871 room places them yet (1871's schools, barracks and firehouses are not walkable):
bunk, double_bunk, mess_table, arms_rack, globe, school_map. They stay procedural; the 1835 and 1812 streams
own those years' pieces.

**Acceptance:**
- Each kind above draws its new piece in the 1871 rooms that place it, facing the right way, filling its run.
- A phone keeps the procedural models; the GLBs are hosted, not in the site.
- Interiors tests and the gate green; pictures before and after (Second Presbyterian, St. Michael's, the
  Court House, the Chamber of Commerce).
