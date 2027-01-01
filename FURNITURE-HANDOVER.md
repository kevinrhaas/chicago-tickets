# Furniture across six eras · handover and proposed tickets

**23 December 2026** · [Explore Architecture](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#library) · [Browse furniture](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#furniture) · [Open interiors](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#interiors) · [13 screenshots and reproducible audit](https://github.com/kevinrhaas/chicago-evidence/tree/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23) · [Proposed tickets](#proposed-tickets)

**Start with the Windsor chair, the electric refrigerator and one complete room.** The Windsor has a visible break and the highest placement count of any detailed piece. The simplified refrigerator looks like a wooden cupboard. The House of Tomorrow kitchen lets us judge object quality, room lighting and the trip from search to room and back in one visit. Fix these before commissioning another large batch.

[Inventory](#inventory-at-the-measured-build) · [Visual findings](#look-here-first) · [Review protocol](#review-protocol) · [Developer instructions](#how-to-resume-development) · [Related work](#related-work)

## What shipped to dev

| Merged change | What a visitor can do |
|---|---|
| [#3085](https://github.com/kevinrhaas/chicago/pull/3085) and [#3094](https://github.com/kevinrhaas/chicago/pull/3094) · [T-4449](T-4250-4499/T-4449-period-furniture-collection-museum-and-drawn-pie.md) and [T-4453](T-4250-4499/T-4453-place-the-1871-loveseat-footstool-parlour-organ-.md) | Inspect the first 125 detailed pieces for 1871 and 1904, plus seven additional 1871 household pieces. The collection mixes museum photographs and drawn references. |
| [#3108](https://github.com/kevinrhaas/chicago/pull/3108) · Architecture | Search houses, parts, kits, interiors and furniture. Narrow furniture by year, form, reference, building and room type. Rotate, zoom, reframe, switch to the procedural model, follow sources and related models, and [save locally](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#saved). |
| [#3139](https://github.com/kevinrhaas/chicago/pull/3139) · four more eras | Browse 77 further selections from TRELLIS.2 across 1812, 1835, 1893 and 1933. The batch contributed 28 museum-based and 49 drawing-based models. A failed cabinet was excluded and a sideboard reworked. |
| [#3172](https://github.com/kevinrhaas/chicago/pull/3172) · early interiors | Explore 779 early plans and their inventories, including the [Kinzie house](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#inside/kinzie_house_1812?room=1) and [Green Tree Tavern](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#inside/green_tree_tavern). Open grounds, poles and an unbuilt hotel were excluded. |
| [#3182](https://github.com/kevinrhaas/chicago/pull/3182) · exposition years | Switch between plan and 3D, inspect a piece and return to the room. The 58 studies for 1893 cover five fair buildings and 53 Prairie Avenue properties. The 14 for 1933 cover nine fair buildings and five Prairie properties. Together they contain 741 rooms and 2,631 furniture instances. |

**Historical limits.** The fair studies subdivide selected footprints. Some Prairie Avenue studies borrow 1904 outlines. Retain the conjecture labels. An object’s museum record supports its design, and a room inventory shows a design choice. Neither establishes that the object stood at that address. These studies open in Architecture and have no street entrance.

## Inventory at the measured build

[Dev build 1bd53f79b](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/interiors/furniture/models.json) · [Room index](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/renderers/web/architecture/rooms.json.gz) · [Counting script](https://github.com/kevinrhaas/chicago-evidence/blob/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23/audit.py)

**434 designs** include 209 detailed GLBs and 225 procedural-only designs. Of the 209, 58 derive from museum photographs (36 Met, 21 Art Institute of Chicago, one Smithsonian) and 151 from AI-drawn reconstructions. “Detailed” describes the available file. Historical confidence and visual quality need separate judgments.

| Collection | Museum | Drawn | Detailed IDs used / available in that year | Plans | Rooms | Rooms with no detailed ID |
|---|---:|---:|---:|---:|---:|---:|
| [1812](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#furniture?year=1812) | 8 | 10 | 9 / 18 | 33 | 65 | 17 |
| [1835](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#furniture?year=1835) | 10 | 10 | 9 / 20 | 746 | 2,097 | 840 |
| [1871](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#furniture?year=1871) | 22 | 56 | 52 / 78 | 14 | 268 | 2 |
| [1893](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#furniture?year=1893) | 10 | 9 | 19 / 19 | 58 | 647 | 0 |
| [1904](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#furniture?year=1904) | 8 | 46 | 46 / 54 | 66 | 1,823 | 303 |
| [1933](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#furniture?year=1933) | 0 | 20 | 20 / 20 | 14 | 94 | 0 |
| **Total** | **58** | **151** | **155 / 209 in their own year** | **931** | **4,994** | **1,162** |

- **157 unique detailed IDs appear anywhere in this index.** Three 1871 designs also appear in 1904. Two of those add to the same-year total. Investigate the remaining 52 before making more. Empty rooms, circulation and service spaces can be appropriate.
- **Only the 72 studies for 1893 and 1933 have room positions for Architecture’s 3D cutaway.** The other 859 plans have inventories. The separate city walk has its own rendering and placement path.
- **All 39 detailed fair-era designs appear**, yet the 741 rooms reduce to 30 combinations of year, room type and sorted model quantities. This measure ignores geometry and position. Use it to find repetitive rooms for inspection.
- **The 209 distinct files total 105.90 MiB on demand.** The New Jersey parlor references 4.70 MiB of distinct models and the House of Tomorrow kitchen 2.13 MiB. Measure network transfer, decoded memory and frame time separately. The materials declare 209 base-color slots, 153 metallic/roughness slots and zero normal-map slots. Shader response needs a moving light test.

## Look here first

| [1835 Windsor](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#piece/chair_windsor_gchair_d1835) | [1933 refrigerator](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#piece/ice_box_gice_box_d1933) | Same object in simplified mode |
|---|---|---|
| ![Windsor chair with gaps below the arms](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23/windsor.jpg) | ![White enamel cabinet with raised compressor and legs](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23/fridge.jpg) | ![Brown box cabinet with the compressor and legs missing](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23/fridge-simple.jpg) |
| Both front supports stop short of the arms. The [input drawing](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/ai3d_pilot/inputs/1835/ai/chair.webp) shows continuous supports. | The viewer reports 0.73 × 0.79 × 1.62 m, width × depth × height. Inspect the pitted compressor housing. | The viewer reports 0.94 × 0.64 × 1.40 m. Its height drops about 14% and the appliance reads as an ordinary cupboard. |

| [1893 New Jersey parlor](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#inside/state_new_jersey_1893?room=0&view=3d) | [Woman’s Building, whole room](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#inside/womans_building_1893?room=0&view=3d) | [1933 House of Tomorrow kitchen](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#inside/house_of_tomorrow_1933?room=3&view=3d) |
|---|---|---|
| ![Parlor grouping on a striped floor](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23/parlor.jpg) | ![Gallery with furnishings barely visible at whole-room scale](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23/gallery-whole.jpg) | ![Kitchen furniture in the room cutaway](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23/kitchen.jpg) |
| Check clock contact on the table, repeated floorboards and how the low walls affect scale. | Compare the [closer view](https://github.com/kevinrhaas/chicago-evidence/blob/3bbf52e6e609e6c08959fec4a8c8d6a5959c61e5/evidence/furniture-2026-12-23/gallery.jpg). The cases and bench disappear at room scale. Show visitors where the furnished area is. | Use this group for the light, scale and return-to-room tests. Keep an identical camera for each revision. |

**Verification boundary.** On 1bd53f79b the two targeted Node suites passed all 23 tests and the furniture media stamp check passed. On published dev, Chromium opened all 21 linked Architecture routes, returned 20 results for 1933 and retained a saved refrigerator after reload. The earlier #3182 release passed 11 GitHub checks and all 39 fair-era files were checked on that release. These captures used software rendering and a simulated phone viewport. Physical phone performance, independent photographic scores and visitor success rates remain unmeasured.

## Proposed tickets

Filed on 2027-01-01 in the [project queue](QUEUE.md). The numbered records below carry current scope and status. The original analysis follows for comparison.

| Priority | Proposal | Ticket | Work |
|---|---|---|---|
| P0 | F01 | [T-4899](T-4750-4999/T-4899-furniture-p0-f01-fix-the-review-cameras-and-sour.md) | Fix the review cameras and source comparisons |
| P0 | F02 | [T-4900](T-4750-4999/T-4900-furniture-p0-f02-repair-the-windsor-and-meeks-ch.md) | Repair the Windsor and Meeks chair geometry |
| P0 | F03 | [T-4901](T-4750-4999/T-4901-furniture-p0-f03-keep-appliance-identity-and-dim.md) | Keep appliance identity and dimensions through fallback |
| P0 | F04 | [T-4902](T-4750-4999/T-4902-furniture-p0-f04-establish-performance-and-loadi.md) | Establish performance and loading budgets |
| P1 | F05 | [T-4903](T-4750-4999/T-4903-furniture-p1-f05-make-wood-upholstery-and-enamel.md) | Make wood, upholstery and enamel respond to light |
| P1 | F06 | [T-4904](T-4750-4999/T-4904-furniture-p1-f06-light-and-furnish-two-rooms-at-.md) | Light and furnish two rooms at human scale |
| P1 | F07 | [T-4905](T-4750-4999/T-4905-furniture-p1-f07-help-visitors-find-a-piece-by-e.md) | Help visitors find a piece by everyday language |
| P1 | F08 | [T-4906](T-4750-4999/T-4906-furniture-p1-f08-compare-inspect-and-record-a-de.md) | Compare, inspect and record a decision |
| P1 | F09 | [T-4907](T-4750-4999/T-4907-furniture-p1-f09-return-from-an-object-to-its-ex.md) | Return from an object to its exact place |
| P2 | F10 | [T-4908](T-4750-4999/T-4908-furniture-p2-f10-give-repeated-rooms-individual-.md) | Give repeated rooms individual identities |
| P2 | F11 | [T-4909](T-4750-4999/T-4909-furniture-p2-f11-reuse-existing-models-and-exten.md) | Reuse existing models and extend earlier plans |
| P2 | F12 | [T-4910](T-4750-4999/T-4910-furniture-p2-f12-build-a-source-led-acquisition-.md) | Build a source-led acquisition and rejection process |
| P2 | F13 | [T-4911](T-4750-4999/T-4911-furniture-p2-f13-validate-the-complete-visit.md) | Validate the complete visit |

F01–F13 are the original proposal labels. Effort is relative, with S for a localized change, M for a feature spanning several files and L for a staged investigation or rollout. P0 establishes a trustworthy baseline and repairs high-impact defects. P1 completes one excellent visitor journey. P2 extends what worked across the collection.

**Suggested first delivery.** Run F01 and F04 together, then F02 and F03. Bring the matched chair views, simulated network failure and phone readings to the first review. Use those results to choose the next material and room work.

### P0 · Establish quality and correct misleading models

#### F01 · Fix the review cameras and source comparisons · M · Art QA

- **Work.** Extend [T-4529](T-4500-4749/T-4529-1871-interiors-compare-rooms-to-period-reference.md) with a furniture sheet. Pair the [1812 chest](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#piece/chest_of_drawers_federal_gchest_of_drawers_met2004), Windsor, [1871 Meeks chair](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#piece/parlor_chair_g1871), 1893 parlor, [1904 sideboard](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#piece/sideboard_1900_gsideboard_d1904) and 1933 refrigerator with their best permitted references. Keep the gallery and kitchen as scale checks.
- **Accept when** a second reviewer can replay the same camera, lens, lighting, build, device and quality mode. Capture front, rear, three-quarter, joint detail and a moving orbit for objects. Record source, rights, measured or estimated dimensions and unseen sides. Keep an independent score and worst defect for each example using the [review protocol](#review-protocol).

#### F02 · Repair the Windsor and Meeks chair geometry · M · Asset artist · After F01

- **Work.** Start with the 1,172 Windsor instances. Compare the source, raw reconstruction and polished mesh to locate where the supports vanish. Rebuild the spindles by hand if needed. Inspect the Meeks pierced crest and mottled turquoise seat against [AIC 36520](https://www.artic.edu/artworks/36520). Preserve intentional holes and carving.
- **Accept when** the supports meet the arms from every angle, legs sit on the ground plane, the crest openings survive simplification and no triangles flicker in a slow orbit. Attach close-ups at both scales, update thumbnails and content hashes and verify stable IDs and unchanged placement counts.

#### F03 · Keep appliance identity and dimensions through fallback · M · Modeling and viewer · After F01

- **Work.** Give the 1933 procedural refrigerator a pale enamel body, raised compressor, feet and correctly placed handle. Align its origin and bounds to the approved detailed asset. Audit the sideboard’s 1.60 × 1.00 × 0.55 m slot against the detailed 1.40 × 2.265 × 0.578 m bounds (width × height × depth). Check for a mirror or upper section before resizing. Resolve missing `glb.size` on the 1871 parlor chair, center table, sofa and stove.
- **Accept when** forced 404, timeout and manual simplification all show a recognizable appliance with each dimension within 5% of its approved target. Retry restores detail without a jump or overlap. Verify wall clearance and tabletop heights in context. Record sources and flag estimated dimensions.

#### F04 · Establish performance and loading budgets · M · Web performance · Start alongside F01

- **Work.** Record cold and warm timings on a named midrange phone and desktop for the 1933 list, refrigerator, kitchen and New Jersey parlor. Log first useful image, ready-to-orbit time, decoded textures, peak memory, draws, triangles and frame times. Repeat ten object–room round trips, including aborted fetches and loss of WebGL context.
- **Accept when** browsing the grid fetches no full GLBs, cancelled loads never replace the active model, recovery works and resource counts plateau. Proposed phone targets at 10 Mbps and 80 ms latency are a usable preview within 2 s, detailed refrigerator within 4 s and p95 orbit frames ≤33 ms after warm-up. Report misses. Keep the existing 1.5 MiB per-file cap and city mobile gates from [T-4126](T-4000-4249/T-4126-interiors-fit-the-furniture-under-the-phone-s-60.md).

### P1 · Make the object and its setting convincing

#### F05 · Make wood, upholstery and enamel respond to light · L · Materials · After F02–F04

- **Work.** Pilot the Federal chest, Meeks chair and refrigerator. Separate baked shadows from surface color. Orient grain per board, scale the weave to real fabric, bevel enamel edges and tune roughness separately for handles, varnish and cloth. Trial a small normal map only where it improves the moving close-up.
- **Accept when** the same three objects survive a moving neutral light and warm room light without painted highlights, obvious seams or crawling weave. Compare matched crops blindly, record the material score and cost per piece, and retain only improvements that pass F04.

#### F06 · Light and furnish two rooms at human scale · L · Rendering and interiors · After F03–F05

- **Work.** Keep the plan and cutaway. Add an eye-level view for the New Jersey parlor and House of Tomorrow kitchen. Use plausible window direction, bounced fill, contact under each foot and grounded tabletop props. Vary board lengths and grain. Add period trim, wall finishes and signs of use where supported by research.
- **Accept when** the clock sits on the table, no object floats or cuts a wall, light stays consistent through an orbit and corners retain detail. Compare matched doorway, seated and close views on both devices against the references. Label inferred finishes and openings. Keep the diagram view usable on slower devices.

#### F07 · Help visitors find a piece by everyday language · M · Search and design · After F04

- **Work.** Extend existing filters with synonyms, visible active filters, result counts and a one-step recovery from zero results. Distinguish detailed availability, reference type and placement. The six year filters return 209 results combined. Explain how to find the other 225 designs and avoid assigning them invented dates. Try “icebox”, “fridge”, “parlour chair”, museum IDs and a misspelling. Rank exact names first and explain broader matches.
- **Accept when** each fixture returns the intended item in the first five or offers an explicit spelling correction. A 1933 filter excludes earlier cabinets. A copied URL and browser Back restore the query, filters, page, scroll and focused card. Verify keyboard navigation and announcement of result changes at 390 px.

#### F08 · Compare, inspect and record a decision · M · Viewer and accessibility · After F01 and F04

- **Work.** Expand the object to full screen, offer keyboard camera presets and true-scale comparison of two saved items. Pair the model with a rights-cleared reference or museum link. Show the reconstruction label, dimensions, uncertainties and detailed/fallback status together. Add local notes, defect tags and an exportable review list.
- **Accept when** a visitor can compare the two Windsors, inspect the rear, mark a broken joint and export IDs, build, view, source and notes. Reload retains local work. A shared object URL carries no private notes. Check Escape, focus return, reduced motion, pinch, 44 px touch targets and readable static content without WebGL.

#### F09 · Return from an object to its exact place · M · Navigation · After F07–F08

- **Work.** Let visitors select a piece in a room or inventory, highlight its instance, then return to the same room and camera. Show a locator for the furnished zone in the Woman’s Building, distinguish unmodeled floor area and offer “Fit furnishings” beside the whole-room view.
- **Accept when** phone and keyboard users complete list → kitchen → refrigerator → room → list with state intact. Test reload, browser Back, two identical chairs, missing media and a plan without positions. Keep an inventory route available for that plan and avoid promising a 3D view.

### P2 · Broaden coverage with evidence

#### F10 · Give repeated rooms individual identities · L · Historical research and placement · After F06 and F09

- **Work.** Sample two comparable Prairie Avenue homes per fair year, the gallery and House of Tomorrow. Research function, household means and exhibition purpose. Vary groupings, sight lines and period stock with documented reasons. Compare the [1933 Kimball property](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#inside/kimball_house_1801_prairie_1933?view=3d) with its earlier use.
- **Accept when** each of six rooms has a reference or explicit conjecture, one recognizable activity and a clear path through doors. Check collisions and supports automatically. Ask a reviewer to infer function from unlabelled views and record mistaken identifications. Avoid random clutter to inflate variety.

#### F11 · Reuse existing models and extend earlier plans · L · Content and geometry · After F03 and F09

- **Work.** Classify all 52 unplaced detailed IDs by period fit, duplication, scale, quality or missing setting. Sample the 840 rooms without detailed assets in 1835 by use. Pilot one furnished room each in Kinzie house, Green Tree Tavern, a documented 1871 home and a 1904 Prairie residence.
- **Accept when** all 52 decisions are recorded, unsupported rooms remain labelled, and four pilots pass clearance, era, frame and return-path checks. Compare shared placements against the city walk. Record before/after coverage per era and explain intentional empty areas.

#### F12 · Build a source-led acquisition and rejection process · M · Research and asset pipeline · After F01 and F11

- **Work.** Start with the all-drawn 1933 collection. Find dated manufacturer catalogs or museum views for the refrigerator, seating and storage. Record accession, rights, scale, alternate angles and evidence for Chicago use. Compare hand repairs with one small approved regeneration trial where a real gap remains.
- **Accept when** each candidate has a traceable source, estimated cost, existing alternative, approval and rejection reason where applicable. No replacement ships on a frontal image alone. Inspect the reverse, underside, silhouette, moving highlights, fallback and room fit. Preserve stable links and the prior asset for rollback.

#### F13 · Validate the complete visit · M · Independent review · After F06–F09, repeat for each rollout

- **Work.** Give five unfamiliar visitors on each device class four unaided tasks. Find a 1933 appliance, distinguish a drawing from museum evidence, compare and save two chairs, then return from a piece to its exact room. Include keyboard-only and assistive-technology sessions.
- **Accept when** at least four of five per device complete each task unaided, median time to the first correct model is under 30 seconds and nobody loses saved work. Report errors by task and device, fix blockers and retest. Treat this as a small usability study and keep photographic sign-off separate.

## Review protocol

Follow the [interior review method](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/docs/INTERIORS.md#judging-a-room-t-4061) and [eight axes](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/interiors/lib/critic.mjs). For rooms, use an independent reviewer and matched 1280 × 800 and 390 × 780 frames. Score lighting and shadow, material realism, texture detail and repetition, geometry and silhouette, atmosphere, post-processing, composition and historical accuracy. Require **mean ≥8/10 and every axis ≥7** for each room and viewport. Write a fix for every score below 8. Record unresolved issues after four rounds.

For isolated pieces, use the applicable axes and report room-only criteria separately. Blind the reviewer to which render is newer. Always inspect the back and underside. A disconnected support, wrong object, uncredited source or obstructed doorway fails the proposed furniture review regardless of the average. Keep the source comparison, unedited frames, motion clip and device readings together.

| Build and route | Reference and rights | Camera and device | Weakest angle and score | Fix and owner | Retest evidence |
|---|---|---|---|---|---|
| Copy once per view | Include unknowns | Pose, light, mode | Name visible defect | One action | Link both frames |

The numeric UX targets in the proposals are starting points for testing. The existing room scoring rule and asset limits come from the project.

## How to resume development

1. **Find the right renderer.** Start with [Architecture navigation](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/renderers/web/architecture/architecture.js), [search](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/renderers/web/architecture/library.js), [viewer and cutaways](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/renderers/web/architecture/furniture.js), [studies](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/architecture_studies.mjs) and [room export](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/architecture_rooms.mjs). For the city walk check [model selection](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/interiors/lib/models.mjs) and [batched drawing](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/interiors/lib/furniture-draw.mjs) independently.
2. **Trace the asset.** Read the [collection workflow](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/ai3d_pilot/README.md), year-specific sources and prompts under `tools/ai3d_pilot/inputs/`, the [four-era manifest](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/ai3d_pilot/l4/jobs-1812-1835-1893-1933.json) and [second pass](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/ai3d_pilot/l4/jobs-1812-1835-1893-1933-r2.json). Retain the original reference, model ID, credit, production date, dimensions and procedural counterpart.
3. **Control spend.** Pushing an active `tools/ai3d_pilot/l4/jobs.json` on a work branch can start the [paid workflow](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/.github/workflows/chicago-4d-ai3d-l4.yml). Its default order is `STANDARD SPOT`. For Spot-only work prevent the automatic run before dispatching with `provisioning=SPOT`. The drawing request `make.json` can also incur costs. Keep requests off dev and main. The earlier $25 allowance covered the previous batch. Confirm the next budget, quota, reference rights and current nvdiffrast and DINOv3 terms before spending. Verify instance deletion and record billing after each run.
4. **Integrate accepted assets.** For new picks scoped to one year use [wire_generated.py](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/ai3d_pilot/wire_generated.py) with `picks.json --era YEAR --scene`. Check the catalog diff for unintended date changes. If historical assumptions change, update `docs/LIBERTIES.md` and rerun `python3 tools/compile_liberties.py` and `python3 tools/compile_source_use.py`.
5. **Refresh and check** from `chicago/4d` after asset changes. Review generated diffs and keep unrelated changes out.

```sh
python3 tools/stamp_furniture_media.py
PW_EXECUTABLE=/usr/bin/chromium node tools/architecture_thumbs.mjs
node tools/architecture_rooms.mjs
python3 tools/architecture_site.py --check
python3 tools/stamp_furniture_media.py --check
node --test tools/test_architecture_library.mjs tools/test_interiors_models.mjs
```

6. **Verify publication.** Follow the current repository gates. After green checks and merge, verify the [host publication](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/.github/workflows/chicago-4d-furniture-host.yml), [dev build](https://dev.chicago.polecat.live/4d/dev/build.json), changed media URLs and content hashes. Test live with and without a working media host. The [local stand-in](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/furniture_media_stand_in.mjs) can hide upload failures. Recheck saved state, deep links and return to room. Roll back a faulty replacement with its matching catalog, thumbnails and room index.

## Related work

Coordinate room review with [T-4529](T-4500-4749/T-4529-1871-interiors-compare-rooms-to-period-reference.md), people and seating with [T-4323](T-4250-4499/T-4323-people-h38-connect-people-to-pavement-and-interi.md), Crosby’s with [T-4086](T-4000-4249/T-4086-interiors-crosby-s-opera-house-auditorium-to-the.md) and the bank and store with [T-4091](T-4000-4249/T-4091-interiors-first-national-bank-banking-room-and-f.md). Preserve the owner hold on Lake Street [T-4075](T-4000-4249/T-4075-interiors-sign-off-the-lake-street-commercial-bl.md). Reuse completed work on models [T-4116](T-4000-4249/T-4116-interiors-models-for-the-furniture-and-dressing-.md), handling [T-4096](T-4000-4249/T-4096-interiors-inspect-and-handle-furniture-lamps-dra.md) and published checks [T-4501](T-4500-4749/T-4501-make-published-4d-checks-use-local-furniture-and.md).

[1871 interiors](1871-INTERIORS-HANDOVER.md) · [1871 city](1871-HANDOVER.md) · [1893](1893-HANDOVER.md) · [1933](HANDOVER-1933.md)
