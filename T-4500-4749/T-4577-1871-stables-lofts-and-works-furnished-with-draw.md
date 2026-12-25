---
id: T-4577
title: 1871 stables, lofts and works furnished with drawn pieces (stalls, feed boxes, carriage, racks, work tables, furnace)
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3268
claimed_by: run 12/24/2026, 12:36:03 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-24T18:36:05.440Z
decision: null
decision_answer: null
---

Stream 4 of the ten furniture-collection streams. Kevin, thread "Assess Tripo and AI 3D for higher fidelity", 2026-12-24 18:18Z: "Keep at it and work 10 streams in parallel"; on the card "Run these ten furniture streams in parallel, each with its own ticket?" he chose **"Run all ten"** (one ticket per stream, its own thread and PR). This is that one ticket; no follow-up tickets.

**Scope:** 1871 stables, lofts and works rooms. Kinds still procedural in 1871: horse_stall, feed_box, oat_bin, hay_rack, carriage, harness_pegs, saddle_peg, tool_rack, work_table, bench_tools (tool_row), furnace, line_shafting, hoist_tackle, woodpile, skids, stock_pile. Museum photograph first where a public-domain one exists; otherwise an AI-drawn reference (reconstructed, not evidence, said in glb.source and glb.credit). TRELLIS.2 on our L4, polished, wired as `<kind>_drawn` models for 1871, GLBs hosted on the media host (not the site).

**Acceptance:** (1) every kind above either has a 1871 GLB model wired in interiors/furniture/models.json at its true size, or is listed as a leftover with the reason (failed piece, long run, too small to matter); (2) pieces face the right way and sit in their slots in a real 1871 stable and works room (before/after pictures from tools/interior_room_shots.mjs); (3) phones keep the procedural models; (4) site budget (798 MiB) and source index budget not exceeded; (5) liberty entry, changelog entry, interiors tests green; (6) one draft PR into dev, handed to the merge thread.

## Completion note (PR https://github.com/kevinrhaas/chicago/pull/3268)

Nine 1871 pieces now draw from TRELLIS.2 models made from AI-drawn references (reconstructed, not evidence): carriage (a closed rockaway), feed box, hay rack, harness pegs, saddle bracket, tool rack, work table, hoist tackle, hot-air furnace. 1871 stable floors gain a hay rack and feed box, harness rooms a saddle bracket, carriage floors an oat bin. Phones keep the procedural models. AIC and Met hold no carriage, stall or works fitting photographed alone, so all references were drawn.

Before | after:

![carriage floor](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/1c90e2d62c51b386f385fa0327f08afe6732a0b1/evidence/T-4577/carriage-floor-before-after.jpg)
![stable hay rack](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/1c90e2d62c51b386f385fa0327f08afe6732a0b1/evidence/T-4577/stable-hay-rack-before-after.jpg)
![tack room saddle bracket](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/1c90e2d62c51b386f385fa0327f08afe6732a0b1/evidence/T-4577/tack-room-saddle-bracket-before-after.jpg)
![workshop tool rack](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/1c90e2d62c51b386f385fa0327f08afe6732a0b1/evidence/T-4577/workshop-tool-rack-before-after.jpg)
![warehouse hoist tackle](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/1c90e2d62c51b386f385fa0327f08afe6732a0b1/evidence/T-4577/warehouse-hoist-tackle-before-after.jpg)
![upper room work tables](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/1c90e2d62c51b386f385fa0327f08afe6732a0b1/evidence/T-4577/upper-room-work-tables-before-after.jpg)

The twelve pieces off the L4:

![pieces](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/1c90e2d62c51b386f385fa0327f08afe6732a0b1/evidence/T-4577/pieces-board.jpg)

**Leftovers (no follow-up tickets):** horse stall came out a 1.5 m-deep box with holes (needs a side-on reference at true 2.8 m depth); oat bin became a chest of drawers; stock pile's top board overhangs; line shafting not drawn (long run, needs a repeating bay); bench_tools not drawn (3.5 cm row of tools); woodpile and skids not placed in any 1871 room; the furnace is wired but 1871 plans have no basements, so no room shows it yet.
