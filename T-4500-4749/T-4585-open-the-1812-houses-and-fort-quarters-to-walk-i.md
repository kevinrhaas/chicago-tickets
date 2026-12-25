---
id: T-4585
title: Open the 1812 houses and fort quarters to walk into and furnish them with drawn 1812 pieces
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3266
claimed_by: run 12/24/2026, 12:49:33 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-24T18:49:34.548Z
decision: null
decision_answer: null
---

Stream 8 of the ten furniture-collection streams. Kevin, thread "Assess Tripo and AI 3D for higher fidelity", 2026-12-24 18:18Z: "Keep at it and work 10 streams in parallel"; on the card "Run these ten furniture streams in parallel, each with its own ticket?" he chose **"Run all ten"** (one ticket per stream, its own thread and PR). This is that one ticket; no follow-up tickets.

**Scope.** (1) Walk-in: the 1812 settlement and first Fort Dearborn opened to walk into from their own doors, as T-4440 opened 1904's Prairie houses. The plans already exist (interiors/lib/early.mjs from interiors/exteriors/1812.json, T-4099/T-4108: 33 of 35 buildings plan; the flagstaff and parade are no buildings). The shared walk-in path for the early towns (1812 and 1835) is written once, by the 1835 stream (T-4579); this ticket adds the 1812 specifics on top: the fort's barracks, officers' and commanding officer's quarters, blockhouses and magazine, the Kinzie house and its outbuildings, the cabins and log houses (Burns, Lee, Lalime, Lemai, Ouilmette, the Forks houses, Lee's Place), the factory, agency and shops outside the fort, entered through the doors the house-doors layer already swings (data/humans/doors_1812.json). The Potawatomi lodges are camps, not buildings, and stay closed. (2) Pieces: the kinds 1812 rooms place that are still procedural in 1812, drawn as `<kind>_d1812` (museum photograph first, else an AI-drawn reference, reconstructed): settle, dresser, washstand, double_bunk, mess_table, arms_rack, powder_keg, workbench, tool_rack, forge, horse_stall, manger, feed_bin, trade_counter, wall_shelves, scales, bale, barrel, keg. Built-ins (hearth, fireplace, loopholes, pegs) and cloth (straw ticks) stay procedural.

**Acceptance:** (1) a visitor walks into the 1812 fort quarters, barracks and blockhouses, the Kinzie house and the settlement's cabins through their own doors, on a computer and a phone, with no page errors; (2) every kind above has an 1812 GLB model wired in interiors/furniture/models.json at its true size, facing the room, or is listed as a leftover with the reason; (3) phones keep the procedural models; (4) site budget (798 MiB) and source index budget not exceeded; (5) liberty entry, changelog entry, interiors tests and the gate by parts green; (6) before and after pictures inside 1812 rooms; one draft PR into dev, handed to the merge thread.

## Completion (PR #3266, 2026-12-25)

**Done.** (1) All 33 planned 1812 buildings open through their own swung doors (every street door binds its leaf except the small SW house, a bare doorway with its own hung leaf, and Lee's Place's fourth door); 0 page errors on a computer and a phone (Burns house). (2) 15 pieces wired for 1812 at true size, the settle turned to face the room: settle, dresser, double bunk, mess table, arms rack, powder keg, workbench, tool rack, forge, manger, scales, fur bale, barrel, keg (AI-drawn references) and the washstand from the Met's William Hook basin stand (10.125.342). (3) Phones keep the procedural models. (4) No site or source-index growth (GLBs on the furniture host). (5) Liberty L-1812-walk-in-4585, changelog.d/T-4585.json, interiors tests green, phone smoke all 15 stages green, gate by parts red only on cloud-only steps. Log walls now read as timber, and the pale yard ground under the floors and along the wall foot is gone (yards.js hold cut, shared with T-4579).

**Leftovers (no follow-up tickets):** feed bin (L4 ran out of GPU memory; retry queued in the shared batch), horse stall (the drawing came out as a gate), trade counter and wall shelves (too short for the long runs, kept procedural), built-ins and the straw tick (procedural by scope), lodges stay closed.

Soldiers' barracks, before / after
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fd3cd6da970cce731c409a12836f4f4a38744e0f/evidence/T-4585/barracks.jpg?raw=true" width="800">

Armourer's shop
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fd3cd6da970cce731c409a12836f4f4a38744e0f/evidence/T-4585/armourers-shop.jpg?raw=true" width="800">

Agent's house hall
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fd3cd6da970cce731c409a12836f4f4a38744e0f/evidence/T-4585/agents-house-hall.jpg?raw=true" width="800">

Kinzie trade room
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fd3cd6da970cce731c409a12836f4f4a38744e0f/evidence/T-4585/kinzie-trade-room.jpg?raw=true" width="800">

Stable
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fd3cd6da970cce731c409a12836f4f4a38744e0f/evidence/T-4585/stable.jpg?raw=true" width="800">

The 15 pieces
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fd3cd6da970cce731c409a12836f4f4a38744e0f/evidence/T-4585/pieces.jpg?raw=true" width="800">
