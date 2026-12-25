---
id: T-4587
title: 1871 shops and bars: drawn counters, back bar, show case, shelves, barber chair, scales (repeating bays for long runs)
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3270
claimed_by: run 12/24/2026, 12:50:37 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T14:38:02Z
claimed_run: null
claimed_at: 2026-12-24T18:50:39.112Z
decision: null
decision_answer: null
---

Stream 3 of the ten furniture-collection streams. Kevin, thread "Assess Tripo and AI 3D for higher fidelity", 2026-12-24 18:18Z: "Keep at it and work 10 streams in parallel"; on the card "Run these ten furniture streams in parallel, each with its own ticket?" he chose **"Run all ten"** (one ticket per stream, its own thread and PR). This is that one ticket; no follow-up tickets.

**Scope:** 1871 shops, saloons and barbers. Kinds still procedural in 1871: shop_counter, trade_counter, walnut_counter, bar_counter, back_bar, show_case, stock_shelves, walnut_shelves / walnut_low_shelves, shoe_shelves, barber_chair (today a leather club chair), scales, weights, letter_press (a copying press). Museum photograph first where a public-domain one exists; otherwise an AI-drawn reference (reconstructed, not evidence, said in glb.source and glb.credit). TRELLIS.2 on our L4, polished, wired as `<kind>_drawn` models for 1871, GLBs hosted on the media host (not the site). Long runs (counters 1.5-7 m, shelving, back bars) are drawn as one bay and repeated along the slot (`glb.bay`), never one stretched piece.

**Acceptance:** (1) every kind above either has a 1871 GLB model wired in interiors/furniture/models.json at its true size, or is listed as a leftover with the reason (failed piece, glass, too small to matter); (2) long runs repeat whole bays that fill the slot end to end, and pieces face the room, in a real 1871 grocer's/dry goods sales room, saloon and barber's (before/after pictures from tools/interior_room_shots.mjs); (3) phones keep the procedural models; (4) site budget (798 MiB) and source index budget not exceeded; (5) liberty entry, changelog entry, interiors tests green (with a test for the bay fit); (6) one draft PR into dev, handed to the merge thread.

## Completion (PR #3270)

Ten AI-drawn pieces made on the L4 and wired to eleven 1871 kinds (computers only; phones keep the code pieces): shop counter (also the trade counter), bar counter, back bar, stock shelving, pine and walnut wall shelving, shoe pigeonholes (letter case), barber's chair, balance scales and weights. Long counters and shelving repeat one piece in whole lapped bays (`fitBays`), never stretched. Liberty L-1871-shop-fittings-4587.

Left out: show case (glass came out grey and opaque), copying press (never drawn on a stand), the trade counter's own piece (blobby front), walnut counter (GPU memory; retry still queued). The barber chair's pedestal may postdate 1871.

Before (left) and after (right), desktop:

![saloon back bar](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/main/evidence/T-4587/saloon-back_bar.jpg)
![saloon bar counter](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/main/evidence/T-4587/saloon-bar_counter.jpg)
![grocer wall shelves](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/main/evidence/T-4587/grocer-wall_shelves.jpg)
![grocer scales](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/main/evidence/T-4587/grocer-scales.jpg)
![druggist wall shelves](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/main/evidence/T-4587/druggist-wall_shelves.jpg)
![shoes shelves](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/main/evidence/T-4587/shoes-shoe_shelves.jpg)
![barber chair](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/main/evidence/T-4587/barber-barber_chair.jpg)
