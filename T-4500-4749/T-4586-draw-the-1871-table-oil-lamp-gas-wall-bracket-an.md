---
id: T-4586
title: Draw the 1871 table oil lamp, gas wall bracket and hanging lamp from collection pieces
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
claimed_by: run 12/24/2026, 12:50:13 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-24T18:50:14.228Z
decision: null
decision_answer: null
---

Kevin, 2026-12-24 (thread "Assess Tripo and AI 3D for higher fidelity"): "Keep at it and work 10 streams in
parallel"; on the card "Run these ten furniture streams in parallel, each with its own ticket?" he chose
"Run all ten". This is stream 1, more 1871 lamps (brief: ten-streams/BRIEF.md in the project files).

**Scope.** Three more lamp bodies through `models.json` `lamp_bodies` and `lamp-draw.mjs` (T-4569):
- the table kerosene lamp (`oil_lamp`, the most common lamp of the 1871 houses), standing on the table,
  bureau or mantel the furnished plan sets it on. Today the page's bake spreads lamps without the
  furniture (door.mjs returns the unfurnished plan), so these lamps hang beside a wall at 0.8 m;
- the gas wall bracket (`gas_bracket`) of halls, stairs and corridors;
- the hanging kerosene lamp, redrawn (the first drawing came out as a bowl), for kerosene houses' parlour,
  sitting-room and dining tables if a rule for it is sourced; else recorded as left out.
Each drawn once as an AI reference (reconstructed, not evidence), made 3D on the L4, wired and hosted.

**Acceptance:**
- A table oil lamp stands on a surface in furnished 1871 rooms, never in mid-air; its glass burns with it.
- The gas wall bracket is drawn on its wall. A room's light changes only where a lamp moved onto its table.
- Interiors tests and the gate green; pictures before and after; phones keep the rods and globes.

## Progress, 2026-12-24: first change, PR 3259

Draft PR https://github.com/kevinrhaas/chicago/pull/3259 into `dev`. The ticket stays open for the second change.

Done in it:
- Table kerosene lamps burn and are drawn on the table, bureau or washstand the furnishing set them on (150 buildings probed: 725 on a surface, 253 by a wall on a small bracket). One lamp to every 0.6 m of a surface.
- Found on the way and fixed: a lamp set beside a light probe made night views that saw its room 3.5 stops too bright. Test added.
- From a check on a real graphics card: lit glass of the drawn lamps no longer a flat white disc, unlit glass pale, rods and hooks in the fitting's metal.
- Liberty `L-1871-table-lamps-4586`.

Still to do (second change): the drawn table lamp and gas wall bracket pieces. Their reference pictures are drawn and cut out; the 3D request waited two hours in the GitHub Actions queue and was withdrawn, to be sent again after PR 3259 is in.

Left out: the hanging kerosene lamp. Its second drawing came out wrong (burner above the shade), and the lamp kit has no hanging kerosene kind, so no rule for it is sourced.

Before on the left, after on the right (21:00, lamps burning).

Kitchen, the lamp on its table:
![kitchen](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4586/kitchen-ba.jpg?raw=true)

Upper chamber, the lamp on the washstand:
![chamber](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4586/chamber-ba.jpg?raw=true)

Gasolier, lit glass:
![gasolier](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4586/gasolier-ba.jpg?raw=true)
