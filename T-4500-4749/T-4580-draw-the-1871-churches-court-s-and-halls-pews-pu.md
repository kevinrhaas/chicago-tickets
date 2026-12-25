---
id: T-4580
title: Draw the 1871 churches', court's and halls' pews, pulpit, benches and long tables
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3257
claimed_by: run 12/24/2026, 12:44:46 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T14:38:00Z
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

**Completion note (2026-12-24, PR #3237).** Six pieces drawn from AI-made references (marked reconstructed,
liberty L-1871-church-hall-pieces-4580) and placed wherever 1871's walkable rooms seat these kinds: walnut
pews with scroll ends at the Second Presbyterian Church, Gothic oak pews at St. Michael's and the Court
House, the Second Presbyterian pulpit, lecture-room benches, the judge's bench and Board of Trade
president's desk, and the long tables of the court, the session room, the Exchange and the trades. Pews,
benches and tables keep their carved ends at their own size and stretch only their plain middle to fill
runs of 2.4 to 7.2 m (`glb.run`). Phones keep the procedural models; the GLBs are hosted on R2. Before on
the left, after on the right:

![Second Presbyterian pews](https://github.com/kevinrhaas/chicago-evidence/blob/7ccb66cc5830fb7496e2d414c89055cef16c0110/evidence/T-4580/sp1.png?raw=true)

![Second Presbyterian from the pulpit](https://github.com/kevinrhaas/chicago-evidence/blob/7ccb66cc5830fb7496e2d414c89055cef16c0110/evidence/T-4580/sp2.png?raw=true)

![Second Presbyterian lecture room](https://github.com/kevinrhaas/chicago-evidence/blob/7ccb66cc5830fb7496e2d414c89055cef16c0110/evidence/T-4580/sp3.png?raw=true)

![St. Michael's nave](https://github.com/kevinrhaas/chicago-evidence/blob/7ccb66cc5830fb7496e2d414c89055cef16c0110/evidence/T-4580/sm1.png?raw=true)

![St. Michael's pews](https://github.com/kevinrhaas/chicago-evidence/blob/7ccb66cc5830fb7496e2d414c89055cef16c0110/evidence/T-4580/sm2.png?raw=true)

![Court House circuit court](https://github.com/kevinrhaas/chicago-evidence/blob/7ccb66cc5830fb7496e2d414c89055cef16c0110/evidence/T-4580/ch1.png?raw=true)

![Court House jury room](https://github.com/kevinrhaas/chicago-evidence/blob/7ccb66cc5830fb7496e2d414c89055cef16c0110/evidence/T-4580/ch2.png?raw=true)

![Chamber of Commerce exchange](https://github.com/kevinrhaas/chicago-evidence/blob/7ccb66cc5830fb7496e2d414c89055cef16c0110/evidence/T-4580/cc1.png?raw=true)

Leftovers: bunk, double_bunk, mess_table, arms_rack, globe and school_map stay procedural, because no 1871
room places them yet (1871's schools, barracks and firehouses are not walkable). A stretched piece's middle
carving stretches with it, so a pew with panelled ends reads best; the drawn pieces' backs are guessed.
