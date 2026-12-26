---
id: T-4586
title: Draw the 1871 table oil lamp, gas wall bracket and hanging lamp from collection pieces
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3259
claimed_by: run 12/24/2026, 12:50:13 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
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

## Done, 2026-12-25: PR 3259

Draft PR https://github.com/kevinrhaas/chicago/pull/3259 into `dev` (one change for the whole ticket).

- **Table kerosene lamp.** A new collection piece (black foot, milk-glass font, brass burner, glass chimney, 0.5 m) stands on the table, bureau or washstand the furnishing set the lamp on, and its glass burns with it. One lamp to every 0.6 m of a surface; the rest stay by a wall with their rods and globe. In 150 buildings sampled across the town, 758 oil lamps take the piece and 280 stay by a wall.
- **Gas wall bracket.** A new collection piece (round wall plate, scrolled arm, frosted shade, 0.3 m) is drawn with its plate flat on its wall for all 75 gas brackets in the sample.
- **The light** changes only where a lamp moved onto its table. Found on the way and fixed: a lamp set beside a light probe made night views that saw its room 3.5 stops too bright. Test added.
- **Phones** keep the rods and globes.
- Both pieces are AI-drawn from an 1870s description and marked reconstructed, not evidence (liberties `L-1871-drawn-lamps-4586`, `L-1871-table-lamps-4586`). The table lamp's glass came back from the 3D service in shards, so the piece is turned again from its own outline; the bracket's wall plate came back tilted and ragged, so a round plate of the same width is turned in its place.
- Checked three times on a real graphics card (Apple M5 Max), zero page errors: the burner reads as brass, the plate is a smooth dished disc, lit glass is a warm cream.
- Interiors tests pass (light 21/21, models 13/13, furnish 7/7, door 14/14, dress 7/7, house 9/9). Local gate on the final head 7439e67b9: only the reds the cloud clone always shows (T-2331, T-1790, T-2804) and one dev's own people files carry (`test_human_collar.mjs`); page smoke for the change passes on phone and desktop.

Left out: the hanging kerosene lamp. Its picture came out wrong twice (a bowl, then a burner above its shade), and the lamp kit has no hanging kerosene kind, so no rule for it is sourced.

Known and left: at night the undersides of the burner's rings on the side away from the room's light go fully black, and the bracket's shade has faint flat patches you have to look for.

Before on the left, after on the right (21:00, lamps burning, unless said).

The two pieces close up, lit and by day:
![close](https://github.com/kevinrhaas/chicago-evidence/blob/01e8d6bb79260d447e2c811eb8f76980632e9f07/evidence/T-4586/lamps-close.jpg?raw=true)

Kitchen, the lamp on its table:
![kitchen](https://github.com/kevinrhaas/chicago-evidence/blob/01e8d6bb79260d447e2c811eb8f76980632e9f07/evidence/T-4586/table-lamp-kitchen-ba.jpg?raw=true)

Kitchen by day:
![kitchen by day](https://github.com/kevinrhaas/chicago-evidence/blob/01e8d6bb79260d447e2c811eb8f76980632e9f07/evidence/T-4586/table-lamp-kitchen-day-ba.jpg?raw=true)

Upper chamber, the lamp on the washstand:
![chamber](https://github.com/kevinrhaas/chicago-evidence/blob/01e8d6bb79260d447e2c811eb8f76980632e9f07/evidence/T-4586/table-lamp-chamber-ba.jpg?raw=true)

Stair hall, the gas bracket:
![hall](https://github.com/kevinrhaas/chicago-evidence/blob/01e8d6bb79260d447e2c811eb8f76980632e9f07/evidence/T-4586/gas-bracket-hall-ba.jpg?raw=true)

The table lamp as the 3D service made it, and turned again:
![turned](https://github.com/kevinrhaas/chicago-evidence/blob/01e8d6bb79260d447e2c811eb8f76980632e9f07/evidence/T-4586/table-lamp-turned.jpg?raw=true)

Gasolier, lit glass no longer a flat white disc:
![gasolier](https://github.com/kevinrhaas/chicago-evidence/blob/01e8d6bb79260d447e2c811eb8f76980632e9f07/evidence/T-4586/gasolier-ba.jpg?raw=true)

### Correction, 2026-12-25: some lamps still floated (PR 3333, draft)

The chamber picture above does not show a lamp on the washstand. It hung 18 cm over the marble, at the height of the splash. Measured on 150 sampled 1871 buildings after the merge, 158 of 771 table lamps hung 3 to 25 cm over washstands, sideboards, sewing tables and standing desks. PR 3333 sets lamps, jugs and kettles on the drawn top: 0 of 771 lamps float, and small things more than 3 cm off fall from 923 to 131 of 2,200. Those 131 stand on dresser and rack shelves and are not fixed. Only 1871's pieces were measured.

Before on the left, after on the right.

Washstand:
![Washstand](https://github.com/kevinrhaas/chicago-evidence/blob/8ec0b1794c5b32b6d7cd0316f28a39274ed3ffe1/evidence/T-4586/rests/washstand.jpg?raw=true)

Sideboard:
![Sideboard](https://github.com/kevinrhaas/chicago-evidence/blob/8ec0b1794c5b32b6d7cd0316f28a39274ed3ffe1/evidence/T-4586/rests/sideboard.jpg?raw=true)

Sewing table:
![Sewing table](https://github.com/kevinrhaas/chicago-evidence/blob/8ec0b1794c5b32b6d7cd0316f28a39274ed3ffe1/evidence/T-4586/rests/sewing_table.jpg?raw=true)

Standing desk:
![Standing desk](https://github.com/kevinrhaas/chicago-evidence/blob/8ec0b1794c5b32b6d7cd0316f28a39274ed3ffe1/evidence/T-4586/rests/standing_desk.jpg?raw=true)

Cook stove, the kettle on the front hob:
![Cook stove, the kettle on the front hob](https://github.com/kevinrhaas/chicago-evidence/blob/8ec0b1794c5b32b6d7cd0316f28a39274ed3ffe1/evidence/T-4586/rests/cook_stove.jpg?raw=true)
