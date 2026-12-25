---
id: T-4581
title: Draw period patterns on carpets, rugs, curtains, covers, coverlets, prints and shades
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3239
claimed_by: run 12/24/2026, 12:47:12 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T14:38:02Z
claimed_run: null
claimed_at: 2026-12-24T18:47:14.288Z
decision: null
decision_answer: null
---

Draw period patterns on carpets, rugs, curtains, covers, coverlets, prints and shades.

Stream 10 of the ten furniture-collection streams. Kevin, thread "Assess Tripo and AI 3D for higher fidelity", 2026-12-24 18:18Z: "Keep at it and work 10 streams in parallel"; on the card "Run these ten furniture streams in parallel, each with its own ticket?" he chose **"Run all ten"** (one ticket per stream, its own thread and PR). This is that one ticket; no follow-up tickets.

**Scope:** cloth and paper that the interiors draw as one flat colour: carpets and carpet squares, hearth, bedside and rag rugs, hall runners, floorcloths, door and coir mats, table covers, coverlets and blankets, towels, curtains, window shades, framed prints and samplers, and printed sheets (notices, almanacs, maps). These are flat, so the work is drawn period patterns on the existing flat, drape, curtain, framed and sheet models, not 3D pieces. Patterns are made in code at load (no image files), so the site budget (798 MiB) does not grow.

**Acceptance:** (1) each kind above draws a period pattern in the years it is placed, sharp at its true size, its colours varying from house to house; (2) the pattern's source or its reconstructed tier is recorded (liberty entry); (3) the furniture draw count does not grow (one draw per model and class, as now); phones keep working within the interior memory and draw ceilings; (4) before/after pictures of real 1871 and 1904 rooms; (5) interiors tests and the gate green; (6) one draft PR into dev, handed to the merge thread.

## Completion note (2026-12-24, PR 3239)

Built as specified. 32 period patterns are drawn in code on the entry worker for rugs, carpets, mats, floorcloths, table covers, coverlets, counterpanes, blankets, towels, curtains, shades, framed prints, samplers, notices, almanacs, texts and maps. There are no image files and no extra draws. 1871 houses also get fitted ingrain carpet where the room library lays carpet over pine, and wallpaper by room. Source: Beecher and Stowe 1869, chapter VI. Liberty: L-cloth-patterns-4581.

The pictures are an 1871 villa at 2 pm. Before (left) is dev; after (right) is PR 3239.

![parlour](https://github.com/kevinrhaas/chicago-evidence/blob/12942c0f34caa8b0216fd19d4fc6bd2d8b3d7924/evidence/T-4581/parlor-ba.jpg?raw=true)
![sitting room](https://github.com/kevinrhaas/chicago-evidence/blob/12942c0f34caa8b0216fd19d4fc6bd2d8b3d7924/evidence/T-4581/sitting-ba.jpg?raw=true)
![dining room](https://github.com/kevinrhaas/chicago-evidence/blob/12942c0f34caa8b0216fd19d4fc6bd2d8b3d7924/evidence/T-4581/dining-ba.jpg?raw=true)
![hall](https://github.com/kevinrhaas/chicago-evidence/blob/12942c0f34caa8b0216fd19d4fc6bd2d8b3d7924/evidence/T-4581/hall-ba.jpg?raw=true)
![chamber](https://github.com/kevinrhaas/chicago-evidence/blob/12942c0f34caa8b0216fd19d4fc6bd2d8b3d7924/evidence/T-4581/chamber-ba.jpg?raw=true)
![coverlet](https://github.com/kevinrhaas/chicago-evidence/blob/12942c0f34caa8b0216fd19d4fc6bd2d8b3d7924/evidence/T-4581/bed-ba.jpg?raw=true)
![table cover](https://github.com/kevinrhaas/chicago-evidence/blob/12942c0f34caa8b0216fd19d4fc6bd2d8b3d7924/evidence/T-4581/table-ba.jpg?raw=true)
![phone size](https://github.com/kevinrhaas/chicago-evidence/blob/12942c0f34caa8b0216fd19d4fc6bd2d8b3d7924/evidence/T-4581/phone.jpg?raw=true)

Leftovers, not filed:
- The curtains window.mjs hangs are still plain.
- The parlour paper's maroon border is not drawn.
- 1812, 1835 and 1904 have no carpet or paper finishes, so they get the cloth patterns only.
- No 1904 Prairie house pictures were taken.

## Round 2 note (2026-12-25, PR 3300)

Kevin asked to keep going on the leftovers. PR 3300 adds dotted muslin curtains with a coloured hem at 1871 house windows, the parlour paper's narrow maroon border, and a green border on the table cover that read as wood. It also carries 1904 pictures from the Kimball house.

![curtains](https://github.com/kevinrhaas/chicago-evidence/blob/2539f5408dfec633f060c5114d9d0e64b238aa41/evidence/T-4581/r2-parlor-curtains.jpg?raw=true)
![hem](https://github.com/kevinrhaas/chicago-evidence/blob/2539f5408dfec633f060c5114d9d0e64b238aa41/evidence/T-4581/r2-hem-close.jpg?raw=true)
![border](https://github.com/kevinrhaas/chicago-evidence/blob/2539f5408dfec633f060c5114d9d0e64b238aa41/evidence/T-4581/r2-parlor-border.jpg?raw=true)
![1904 dining](https://github.com/kevinrhaas/chicago-evidence/blob/2539f5408dfec633f060c5114d9d0e64b238aa41/evidence/T-4581/r2-1904-dining.jpg?raw=true)
![1904 kitchen](https://github.com/kevinrhaas/chicago-evidence/blob/2539f5408dfec633f060c5114d9d0e64b238aa41/evidence/T-4581/r2-1904-kitchen.jpg?raw=true)
![1904 phone](https://github.com/kevinrhaas/chicago-evidence/blob/2539f5408dfec633f060c5114d9d0e64b238aa41/evidence/T-4581/r2-1904-phone.jpg?raw=true)

Still left, not filed: the holland blinds are plain, and 1812, 1835 and 1904 rooms have no carpet or paper finishes.

## Readable notices note (2026-12-25, PR 3312)

Kevin said a notice in an 1871 shop at Franklin and Lake "looks like alien language". PR 3312 sets the notices, almanacs, scripture cards and samplers of 1812, 1835, 1871 and 1904 in real words and period type. Notices quote rules of their own year.

![1871 shop, before and after](https://github.com/kevinrhaas/chicago-evidence/blob/5ff6c7f566d57c350b4b74b52077131bb9a45302/evidence/readable-notices/1871-shop-notice.jpg?raw=true)
![1871 phone, before and after](https://github.com/kevinrhaas/chicago-evidence/blob/5ff6c7f566d57c350b4b74b52077131bb9a45302/evidence/readable-notices/1871-phone-notice.jpg?raw=true)
![1871 sampler, before and after](https://github.com/kevinrhaas/chicago-evidence/blob/5ff6c7f566d57c350b4b74b52077131bb9a45302/evidence/readable-notices/1871-sampler.jpg?raw=true)
![1835 and 1904](https://github.com/kevinrhaas/chicago-evidence/blob/5ff6c7f566d57c350b4b74b52077131bb9a45302/evidence/readable-notices/1835-1904.jpg?raw=true)

Left, not filed: hotel timetables, newspapers and outdoor bills still show grey bars for small print.
