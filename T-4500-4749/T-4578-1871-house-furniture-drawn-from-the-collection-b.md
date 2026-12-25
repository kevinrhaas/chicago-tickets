---
id: T-4578
title: 1871 house furniture drawn from the collection: beds, bureaus, washstands, tables, clock, range, sink
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3282
claimed_by: run 12/24/2026, 12:41:52 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-24T18:41:53.833Z
decision: null
decision_answer: null
---

Stream 2 of the ten furniture-collection streams. Kevin, thread "Assess Tripo and AI 3D for higher fidelity", 2026-12-24 18:18Z: "Keep at it and work 10 streams in parallel"; on the card "Run these ten furniture streams in parallel, each with its own ticket?" he chose **"Run all ten"** (one ticket per stream, its own thread and PR). This is that one ticket; no follow-up tickets.

**Scope:** 1871 house rooms (bedrooms, parlours, dining rooms, kitchens, offices in houses). Kinds still procedural in 1871: bedstead, bureau, chest_of_drawers, wardrobe, washstand, desk, table, deal_table, console_table, cabinet, leather_chair, nurse_chair, settle, crib, cot, whatnot, shelf_clock, coal_range, kitchen_sink, bath, pitcher_basin, strongbox. Museum photograph (public domain, made about 1855-1871) first where one exists; otherwise an AI-drawn reference (reconstructed, not evidence, said in glb.source and glb.credit). TRELLIS.2 on our L4, polished, wired as 1871 models at true size, GLBs hosted on the media host (not the site).

**Acceptance:** (1) every kind above either has an 1871 GLB model wired in interiors/furniture/models.json at its true size, or is listed as a leftover with the reason; (2) pieces face the right way and sit in their slots in real 1871 house rooms (before/after pictures from tools/interior_room_shots.mjs); (3) phones keep the procedural models; (4) site budget (798 MiB) and source index budget not exceeded; (5) liberty entry, changelog entry, interiors tests green; (6) one draft PR into dev, handed to the merge thread.

**Completion note (2026-12-25, PR #3282).** Eighteen kinds are drawn in the 1871 houses from collection
pieces, on computers: the bedstead, cot, crib, wardrobe, cabinet, chest of drawers, console table, deal
table, settle, strongbox, whatnot, leather chair, nursing chair, shelf clock, pitcher and basin, bath, coal
range and kitchen sink. The console table (Belter, Met 1999.303), crib (Phyfe, Met 2010.219) and cot
(Shaker bedstead, Met 1981.226) come from museum photographs; the other fifteen from drawn references,
marked reconstructed. Five kinds no 1871 house placed now have rooms: a wardrobe in 30% of chambers, a
nursing chair in 20%, a crib in 10%, a chest of drawers in half the attic chambers, a console table in 30%
of parlours. The chamber lamp stands on the bureau, so 393 of 510 washstands in 150 houses now carry a
pitcher and basin (none did). Phones keep the simple pieces. Budgets hold: site 793.5 MB of 798, source
index unchanged.

Left over: the bureau, washstand and desk (our L4 ran out of GPU memory on them twice, and a try through
fal got no GitHub runner in two hours); the table (drawn as a small drop-leaf); the coal range, kitchen
sink and deal table are wired but no 1871 room places them; the whatnot is drawn about 1 m high. A look on
a real GPU was not run.

Left: the same room with the simple built pieces. Right: the collection pieces.

![chamber bedstead](https://github.com/kevinrhaas/chicago-evidence/blob/086e72d29a96786846a30806893c53bed75d2fbb/evidence/T-4578/chamber-bedstead.jpg?raw=true)

![washstand with pitcher and basin](https://github.com/kevinrhaas/chicago-evidence/blob/086e72d29a96786846a30806893c53bed75d2fbb/evidence/T-4578/chamber-washstand-pitcher.jpg?raw=true)

![wardrobe](https://github.com/kevinrhaas/chicago-evidence/blob/086e72d29a96786846a30806893c53bed75d2fbb/evidence/T-4578/chamber-wardrobe.jpg?raw=true)

![parlour console table and clock](https://github.com/kevinrhaas/chicago-evidence/blob/086e72d29a96786846a30806893c53bed75d2fbb/evidence/T-4578/parlour-console-table-clock.jpg?raw=true)

![bath room](https://github.com/kevinrhaas/chicago-evidence/blob/086e72d29a96786846a30806893c53bed75d2fbb/evidence/T-4578/bath-room.jpg?raw=true)

![nursing chair](https://github.com/kevinrhaas/chicago-evidence/blob/086e72d29a96786846a30806893c53bed75d2fbb/evidence/T-4578/chamber-nursing-chair.jpg?raw=true)

![attic chest of drawers](https://github.com/kevinrhaas/chicago-evidence/blob/086e72d29a96786846a30806893c53bed75d2fbb/evidence/T-4578/attic-chest-of-drawers.jpg?raw=true)

![garret cot](https://github.com/kevinrhaas/chicago-evidence/blob/086e72d29a96786846a30806893c53bed75d2fbb/evidence/T-4578/garret-cot.jpg?raw=true)
