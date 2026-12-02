---
id: T-1938
title: Refine south-east service buildings
state: done
epic: SOUTH_TIME
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: T-1837
opened: 2026-10-01
closed: 2026-12-02
pr: 2631
claimed_by: Codex 12/2/2026, 12:00:33 PM CT
blocked_on: null
needs_bake: true
closed_at: 2026-12-02T23:49:09Z
claimed_run: null
claimed_at: 2026-12-02T18:00:41.632Z
decision: null
decision_answer: null
---

Package **R35E**, one part of the owner-requested [T-1837](../T-1750-1999/T-1837-assess-the-complete-prairie-avenue-1904-architec.md) architectural programme. See the [design study](../evidence/T-1837-prairie-1904-architectural-study/README.md), [named-building register](../evidence/T-1837-prairie-1904-architectural-study/BUILDING-REGISTER.md), [every mapped frontage](../evidence/T-1837-prairie-1904-architectural-study/FRONTAGE-REGISTER.md) and [component / Glessner acceptance contract](../evidence/T-1837-prairie-1904-architectural-study/ASSET-CATALOG.md).

[Sparse-evidence design rules](../evidence/T-1837-prairie-1904-architectural-study/RECONSTRUCTION-RULES.md) provide declared starting ranges and the complete exterior checklist.

**Scope:** Sheet 35 east rear polygons 2001-2141, including mixed brick/frame structure behind 2035, barns, 2125 stable and rear rowhouse wings distinguished from detached buildings.

**Acceptance:**

1. Every detached polygon reconciled and visible in one alley segment; mixed construction and height transitions preserved, no implication that vacant frontage means no rear structure.
2. Preserve the 1904-07-01 target, per-attribute attested/inferred/reconstructed provenance and a replaceable working interpretation for uncertain fabric. Map-only houses receive an explicit bounded design, never an unexplained blank or a duplicate landmark. Ingest source handles actually used into the canonical source system and apply existing rights rules.
3. Supply engine-neutral parameter/source data, reproducible generator or authored-asset provenance, material/license records and compressed full/balanced/light exports as applicable. Verify the actual browser result with repeatable front, oblique, rear and roof views, including 1280×800 desktop and 390×780 mobile. Record scene load, texture/mesh and draw/frame costs; fix visible defects before closure.

**Dependencies:** [T-1842](../T-1750-1999/T-1842-reconcile-sheet-35-building-entities-for-1904.md); [T-1854](../T-1750-1999/T-1854-coach-houses-stable-fittings-and-service-wings.md); [T-1856](../T-1750-1999/T-1856-age-surface-variation-and-ground-contact.md); [T-2161](../T-2000-2249/T-2161-draft-the-20th-22nd-prairie-block-with-the-draft.md)

**Execution gate:** owner approved resumption on 2026-10-01 (America/Chicago): “Go”, then “Push the tickets to dev queue in one group below”. The inherited 2026-09-30 construction hold is lifted. This ticket is open in the single Prairie programme group at the bottom of QUEUE.md. Its listed dependencies and needs_bake requirement still apply; read their current state before claiming.

**Bound:** complete the stated package using shared components. If full-resolution source inspection or the rear-polygon census makes it larger than one run, split this specific child before claiming; retain the whole acceptance and parent links. Glessner roof repairs remain with T-1830/T-1833; legal-lot work remains with T-1745 and road/sidewalk materials with T-1728.

## Refines the district draft (owner, 2026-10-08)

Owner, 2026-10-08: *"once you do your architectural analysis and build all the components, you should go through and do maybe up to 5 tickets and draft the whole district, I don't want you to keep propagating all those tickets out so it winds up with a ticket for each building like you already have, but should be a controlled set of tickets to do an initial pass of the whole district based on what you know, and then the tickets later for each building can refine your initial serviceable good draft model layer"*.

This package no longer builds from an empty lot. [T-2161](../T-2000-2249/T-2161-draft-the-20th-22nd-prairie-block-with-the-draft.md), one of the five district draft tickets (T-2159 to T-2163), stands a serviceable draft of everything this package covers before this ticket can be claimed: footprint, height, walls, roof, openings, front and every closed face, built from the study and the shared components. **This ticket refines that draft in place:**

- keep the draft's structure IDs, and its footprint and placement unless this package's sources show otherwise;
- replace the draft-tier attributes with the property-specific architecture in the brief above (bespoke silhouette, carving, openings, materials, rear elevations, phase decisions), lifting each attribute's tier and basis and clearing its `replaceable_by`;
- retire, in `docs/LIBERTIES.md`, the part of the draft's block liberty this package supersedes;
- compare before and after against the draft from the same camera poses.

Rebuilding a house from scratch beside the draft, or leaving a draft copy and a refined copy both standing, is a defect. The acceptance above is unchanged: refinement is judged to the same Glessner standard.

## Image gate (owner, 2026-10-11, T-2368)

Owner, 2026-10-11: "if you have an image you should work towards it until it's a photographic representation of any images even drawings are ok, but it should look exactly perfectly like the image or drawing", and "you don't wrap the case until it matches the photo".

Before building, open every picture listed here (the image store holds them all since 2026-10-11: `https://kevinrhaas.github.io/chicago-images/prairie-1904/files/<id>.jpg`; the Prairie viewer shows each with its credit). Read the building off the pictures themselves, not off their one-line summaries. Solve each picture's camera into `data/reference_views/<structure_id>/<view>.json` and build. Then render with `node tools/photo_match.mjs` and work the side-by-side down until nothing the picture shows differs: massing, bays, every opening's shape and height, ornament, cornice, porch and stoop, roof and chimneys, fence, materials and tone. A later picture is evidence of its own date, so an alteration it shows is argued in the match record, not copied (AGENTS.md rule 11; `data/reference_views/README.md`).

`ticket.mjs done` refuses this ticket until every building below matches every one of its reference views.

Pictures:
  `reid_house_2013_prairie_coach_house`: a20-reid-nrhp-2003-photo-rear (photograph, rear, February 2003 (photo labels "2/03")), a20-reid-nrhp-2003-photo-rear-garden (photograph, rear, February 2003 (photo labels "2/03"))

- reid_house_2013_prairie_coach_house

**Released 2026-11-26** (claim of run 11/25/2026, 3:12:25 PM CT): no reason given

**Released 2026-11-26** (claim of run 11/26/2026, 1:39:49 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45883475276): PR #2367 (resume: 2011's back yard regression, gate parts not run) refines 2001's and 2009's alley buildings (house_2001_prairie_coach_house, mayer_house_2009_prairie_coach_house) in place onto the K12 kit from the 1911 sheet: 2001's 16.07 x 6.66 m at its alley end's width, set back 0.99 m from 20th Street and the alley, gable to the street; 2009's 13.89 x 8.47 m on the alley line with its window mark, the house's range against its yard wall; draft rules skip s35-2001-rear and s35-2009-rear. Both viewports QA green. Open on the PR: lot prairie_2011 drops out of the back-yards layer (diagnosis in the PR body). Still to do: 2011, 2013 (Reid, image gate), 2017, 2021, 2031, 2033, 2035, 2101, 2109, 2115, 2123, 2125, still the draft's. Not split: the gate stays on this ticket.

**Released 2026-11-26** (claim of run 11/26/2026, 3:07:52 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45894289367): PR #2367 merged: 2001's and 2009's alley buildings (house_2001_prairie_coach_house, mayer_house_2009_prairie_coach_house) refined in place onto K12 from the 1911 sheet; the back-yards layer now keeps a neighbour's cells out of a house's plan, so prairie_2011 (and indiana_1807) are laid again. Still to do: 2011, 2013 (Reid, image gate), 2017, 2021, 2031, 2033, 2035, 2101, 2109, 2115, 2123, 2125, still the draft's. Not split: the gate stays on this ticket.

**Released 2026-11-26** (claim of run 11/26/2026, 4:49:33 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45905322455): PR #2376 (resume: CI gate still queued, nothing red) refines 2011's and 2017's alley buildings (house_2011_prairie_coach_house, house_2017_prairie_coach_house) in place onto K12 from the 1911 sheet: 2011's 14.64 x 7.84 m between two party walls on its lot lines' fire-wall signs, with its window mark; 2017's 15.23 x 10.63 m in mirror image, party wall north, two carriage bays, the window mark and the kit's workyard; draft rules skip s35-2011-rear and s35-2017-rear. Both viewports QA green. Still to do once it merges: 2013 (Reid, image gate), 2021, 2031, 2033, 2035, 2101, 2109, 2115, 2123, 2125, still the draft's. Not split: the gate stays on this ticket.

**Released 2026-11-26** (claim of run 11/26/2026, 9:20:36 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45932289997): PR #2379 merged: 2031's and 2033's alley buildings (tolman_house_2031_prairie_coach_house, otis_house_2033_prairie_coach_house) refined in place onto K12 from the 1911 sheet, each between two party walls (14.65 x 7.86 m and 14.71 x 7.75 m, sharing the wall on their lot line), with their window marks and workyards; draft rules skip s35-2031-rear and s35-2033-rear; both viewports QA green. Still to do: 2013 (Reid, image gate), 2021 (tin-clad upper storey and one-storey south end), 2035, 2101, 2109, 2115, 2123, 2125, still the draft's. Not split: the gate stays on this ticket.

**Released 2026-11-27** (claim of run 11/26/2026, 10:36:55 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45940062472): PR #2386 (resume: CI gate still queued, nothing red) refines 2109's and 2123's alley buildings (roloson_house_2109_prairie_coach_house, house_2123_prairie_coach_house) in place onto K12 from the 1911 sheet: 2109's 15.22 x 10.37 m between two party walls (2101's one-storey range north, 2115's garage south), two carriage bays and its alley window mark (its north-wall mark not built: the party wall takes no opening); 2123's 11.66 x 13.74 m in mirror image, party wall north on the lot line, open south gable carrying its second mark; draft rules skip s35-2109-rear and s35-2123-rear. Both viewports QA green. Still to do once it merges: 2013 (Reid, image gate), 2021 (tin-clad upper storey and one-storey south end), 2035 (brick and frame), 2101 (two-storey block on 21st Street with a one-storey range south of it along the alley; the kit has no fitting for that), 2115 (the largest, after T-3713), 2125 (frame), still the draft's. Not split: the gate stays on this ticket.

**Released 2026-11-28** (claim of run 11/28/2026, 1:07:22 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46118889531): PR #2428 (resume: CI gate still queued, nothing red) refines 2021's alley building (high_house_2021_prairie_coach_house) in place onto K12 from the 1911 sheet: 9.24 m deep, a two-storey body 10.93 m along the alley with a one-storey south end 3.58 m more as the kit's range, free at its north gable, the window mark as a stable sash, and the body's south gable above the range's roof tin-clad (the sheet's 'TIN CL. 2ND'); the kit gained a range on a free-gabled brick building and gable_upper: tin; draft rules skip s35-2021-rear. Both viewports QA green. Still to do once it merges: 2013 (Reid, image gate), 2035 (brick first storey and frame above, two and three storeys, joined at the alley corner), 2101 (two-storey block on 21st Street with a one-storey range south of it; the kit's new free-gable range may now fit it if its north end is free), 2115, still the draft's. Not split: the gate stays on this ticket.

**Released 2026-11-29** (claim of run 11/29/2026, 7:57:38 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46269070064): PR #2489 refines 2101's alley building (house_2101_prairie_coach_house) in place onto K12 from the 1911 sheet: 8.30 m deep, a two-storey body 16.69 m along the alley free at its north gable on the 21st Street lot line and a one-storey south end 6.32 m more as the kit's full-depth range against 2109's stable, the window mark as a stable sash, two carriage bays; no kit change; draft rules skip s35-2101-rear. Both viewports QA green. Still to do once it merges: 2013 (Reid, image gate), 2035 (brick first storey and frame above, two and three storeys, joined at the alley corner), 2115 (the largest), still the draft's. Not split: the gate stays on this ticket.

**Released 2026-11-29** (claim of run 11/29/2026, 10:27:47 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46282572339): slice 5/8 resumed PR #2489 (2101 garage piece); gated locally, waiting on CI to merge; T-1938 stays open for 2013, 2035 and 2115

**Released 2026-11-30** (claim of run 11/30/2026, 1:50:56 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46498445116): PR #2560 refines 2115's alley building (armour_house_2115_prairie_coach_house) in place onto K12 from the 1911 sheet: 15.39 x 18.26 m, the largest on the alley, mirror with its party wall north against 2109's stable and its open gable south toward 2123's, two carriage bays, the alley and south-gable marks as stable sash (the north-wall mark not built: party wall), 30-degree roof; draft rules skip s35-2115-rear. Both viewports QA green. Still to do once it merges: 2013 (Reid, image gate) and 2035 (brick first storey and frame above, two and three storeys, joined at the alley corner: the kit needs a mixed-construction fitting), still the draft's. Not split: the gate stays on this ticket.

**Released 2026-11-30** (claim of run 11/30/2026, 8:52:21 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46561888065): PR #2594 refines 2035's rear building (stone_house_2035_prairie_rear_building) in place onto K12 from the 1911 sheet: the two-storey brick block on the alley, 12.24 x 7.46 m, mirror with its party wall north against 2033's garage and its open gable to 21st Street; and the 'BRICK 1ST' range behind it as the kit's wing, which gained end: wall and upper: frame (brick to 3.2 m, clapboard to 5.6 m, closed against the house's rear range 8.43 m back); every other K12 asset byte-identical; draft rules skip s35-2035-rear. Gate 8/8 green, both viewports QA green. Still to do once it merges: 2013 (Reid, the image gate), the last alley building still the draft's. Not split: the gate stays on this ticket.

## Queue audit, December 2, 2026

[PR #2594](https://github.com/kevinrhaas/chicago/pull/2594) merged into dev. The detached Reid coach house at 2013 Prairie is still represented by the district draft `reid_house_2013_prairie_coach_house`, from sheet 35 polygon `s35-2013-rear`. Refine that record in place and run this ticket’s image gate to finish the east-alley package.

## Reid rear lot, December 2, 2026

The National Register nomination dates the detached coach house to 1910 (section 7, page 1). The 1911 Sanborn sheet traces it at the alley. Nomination photo 9 is of the 1894 residence, and photo 23 shows the later garage. The dated exclusion keeps the garage out of July 1904 and records the historical evidence. The July 1904 yard layout is reconstructed.

[PR #2631](https://github.com/kevinrhaas/chicago/pull/2631) carries the dated exclusion, source credits and regenerated scene data. The documented construction date resolves the coach house photo requirement for July 1904. [Browser comparisons and measurements](../evidence/T-1938-reid-rear-lot-1904/README.md) cover desktop and mobile.
