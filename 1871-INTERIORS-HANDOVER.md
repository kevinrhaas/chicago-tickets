# Walking into Chicago, October 1871

**Interiors handover · updated 1 January 2027**

[Open 1871 on dev](https://dev.chicago.polecat.live/4d/dev/1871/) · [Review epic T-4529](T-4500-4749/T-4529-1871-interiors-compare-rooms-to-period-reference.md) · [Live queue](QUEUE.md) · [Code reviewed](https://github.com/kevinrhaas/chicago/tree/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d) · [Room plans](https://github.com/kevinrhaas/chicago/tree/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/interiors/landmarks) · [Historical hotel scores](#hotel-score-sheet)

**Start with a walk through Palmer House.** Enter from the street, step into the exchange, look back at the door, climb to reception, inspect an object, change the lamps and return outside. A visitor should understand where to go, what the room was for and what the reconstruction is based on. The street should still feel connected to the room through its windows, doors, light and sound.

The first engineering priority is **surface detail and lighting at walking distance**. Before editing, capture the existing build on phone and desktop. The last independent public-room review scored materials **4.60**, texture **4.96** and light **5.02** out of ten. Later work changed all three. The current build still needs an independent verdict.

[Delivery record](#delivery-record) · [Proposed tickets](#proposed-tickets) · [Building priorities](#building-priorities) · [How to verify](#how-to-verify)

## Delivery record

The reviewed `dev` snapshot contains **14 authored landmarks with 270 plan rooms**. The hotels account for 112, including guest floors. Generated shops, homes and workplaces are additional coverage. Room counts measure the plans. They say nothing about visual quality or the ease of completing a visit.

| Work | What landed on dev | What remains to prove |
|---|---|---|
| Crosby’s Opera House | [#2930](https://github.com/kevinrhaas/chicago/pull/2930) opened the auditorium route. [#3049](https://github.com/kevinrhaas/chicago/pull/3049) added the gallery, studios and offices. [#3157](https://github.com/kevinrhaas/chicago/pull/3157) updated the fit to the exterior. | Match the auditorium to the engraving and document the 1871 refit. Review the gallery independently. |
| Palmer, Sherman and Tremont | [#2992](https://github.com/kevinrhaas/chicago/pull/2992) delivered 55 public rooms. Guest floors followed through [#3070](https://github.com/kevinrhaas/chicago/pull/3070). | Repeat the public-room comparisons. Score guest chambers and corridors as a separate set. |
| Lighting and surfaces | [#2798](https://github.com/kevinrhaas/chicago/pull/2798) connected the material library. [#3075](https://github.com/kevinrhaas/chicago/pull/3075) shaped the gas shades. [#3085](https://github.com/kevinrhaas/chicago/pull/3085) added period furniture. [#3123](https://github.com/kevinrhaas/chicago/pull/3123) moved lighting preparation into the entry worker. [#3185](https://github.com/kevinrhaas/chicago/pull/3185) added Ultra comparison controls and street lighting work. | Check material scale, reflection, indoor exposure and the street transition on every detail tier. Ultra comparisons alone cannot certify the phone view. |
| Hotel shadows | [#3175](https://github.com/kevinrhaas/chicago/pull/3175) packed four shadow shapes into one texture, softened furniture contacts and shaded eight stair flights. Shadows follow visible furniture. | Review foot placement and stair fade in motion. These are approximate contact shadows. They do not model every obstruction between a lamp and the floor. |
| Other landmarks | [#3033](https://github.com/kevinrhaas/chicago/pull/3033) civic rooms, [#3035](https://github.com/kevinrhaas/chicago/pull/3035) industrial and domestic rooms, [#3047](https://github.com/kevinrhaas/chicago/pull/3047) churches and [#3045](https://github.com/kevinrhaas/chicago/pull/3045) bank and store. | The bank and store shipped in a batch after #3044 closed. Finish their details under [T-4091](T-4000-4249/T-4091-interiors-first-national-bank-banking-room-and-f.md). |
| Visitor systems | [#2785](https://github.com/kevinrhaas/chicago/pull/2785) door entry, [#2900](https://github.com/kevinrhaas/chicago/pull/2900) occupants and door answering, [#2837](https://github.com/kevinrhaas/chicago/pull/2837) inspection and lamp controls, [#2838](https://github.com/kevinrhaas/chicago/pull/2838) interior sound and fire response. | Test them together with visible controls and a moving camera. Opening drawers and swinging interior doors are separate proposals. |

**Hotel baseline on 23 December.** [The PR gate for #3175](https://github.com/kevinrhaas/chicago/actions/runs/51056238175) passed eight validation jobs, the 32-bit Chrome check and the final gate. The landmark tests sampled all 112 hotel rooms. Peak sampled triangles were 94,303 at Palmer, 128,846 at Sherman and 110,808 at Tremont. Each reached 60 draws. The separate published mobile and desktop walkthroughs were waived for that merge. That December handover used the existing rendered review.

**Hotel update · 1 January 2027.** [#3539](https://github.com/kevinrhaas/chicago/pull/3539) restored colour to the dining rooms under gaslight. [#3543](https://github.com/kevinrhaas/chicago/pull/3543) stopped the barber shop lighting the floor above at Palmer and improved the clear goblets without changing the sampled bottle colours at Tremont. [Compare the rooms and inspect the camera records](https://github.com/kevinrhaas/chicago-evidence/tree/73108050948e5800df1fbc37bde60a61a72ed6fe/evidence/1871-hotel-glass-2027-01-01). These are local desktop and emulated phone views. The extra Palmer walkthrough uses the December 16 street scene.

**All fourteen landmarks · 1 January 2027.** [T-4895](T-4750-4999/T-4895-1871-interiors-finish-the-material-pass-across-a.md) reached [dev](https://github.com/kevinrhaas/chicago/commit/619026c0608edb6103b15ad2b460ca4985743d7c) in [#3549](https://github.com/kevinrhaas/chicago/pull/3549). Second Presbyterian now has 13 rooms, taking the set to 270. Grain runs along timbers and door trim, the bank has a veined marble counter with five clear openings and Field, Leiter’s cloth wraps round its rolls. Look up at the Court House cornice and dome, compare the church panes with the exchange fittings, then check the paintings and box curtains at Crosby’s. The hotel glass now has an inner wall meeting the rim, with the same number of triangles per bowl. The cuts, colours, pictures and glass profile remain reconstructions.

**Walking and inspecting.** [Route atlas and checks](https://github.com/kevinrhaas/chicago-evidence/tree/de2460a7a5f3f525b01895d056fbd8e550b28304/evidence/1871-landmark-finishes-2027-01-01/routes) cover 270 furnished round trips, 28 alternate entrance trips and 21 repeats with alternate church fittings. Every entrance, including both bank doors, and all 29 stair flights passed in both directions. Visibility at each destination passed at eye heights of 1.66 and 1.68 m. Try the plaster beside the O’Leary bedroom door and the floor beside the Palmer stair well. Aiming through the opening should work. Aiming through the solid surface should not. The picker still approximates furnishings with boxes. The check for upper floors applies to the authored 1871 landmarks. Compound buildings with separate room coordinate systems retain the earlier behavior.

**What still needs a visit.** [Matched views, camera records and limitations](https://github.com/kevinrhaas/chicago-evidence/tree/de2460a7a5f3f525b01895d056fbd8e550b28304/evidence/1871-landmark-finishes-2027-01-01) cover 30 views in both local profiles. Each building has a sample. The 270 navigation targets were tested by simulation. No one has visually rated all 270 rooms in this pass. Walk from the pavement in the published town with crowds present and repeat entry on a physical phone. Prioritize the bank steps, Palmer exchange and Crosby’s auditorium. The latter reached 60 draws and 149,958 triangles in its sampled Light walk, leaving little room for more geometry. The generated town is outside this count. The decision on another Lake Street round stays with the owner under T-4075.

[Checks after the merge](https://github.com/kevinrhaas/chicago-evidence/tree/de2460a7a5f3f525b01895d056fbd8e550b28304/evidence/1871-landmark-finishes-2027-01-01/merged) passed all 92 local tests in five suites on the combined build. The Sherman place glass and the gallery matched the reviewed pictures byte for byte. The separate [chair fitting](https://github.com/kevinrhaas/chicago/pull/3548) changed the seats in the Crosby auditorium and side-box views. In the downloadable gallery select **Desktop**, choose Crosby’s auditorium or side box and enable **Show merged seats** to see the combined result.

**Desktop performance.** [T-4912](T-4750-4999/T-4912-1871-interiors-bring-detailed-furniture-in-the-l.md) tracks a pre-existing overrun with detailed furniture. Both builds exceeded 500,000 frame triangles in 18 of the 30 desktop views. [Batch counts](https://github.com/kevinrhaas/chicago-evidence/tree/de2460a7a5f3f525b01895d056fbd8e550b28304/evidence/1871-landmark-finishes-2027-01-01/desktop) isolate 8,466,051 interior triangles in the largest Crosby view. A conservative camera test would still leave the aisle over budget. The phone profile stayed within the Light ceilings.

**Next for A3 and A4.** Inspect the Sherman rim again from the side. The bowl retains angular sides and approximates the cloth seen through it. Compare Palmer’s sunlit parquet at noon against its shaded boards, then check the floor with the dining lamps out and the barber shop lit at 17:30. The noon sample shows clipping in red. Isolate any adjustment to the sunlit finish and protect the grain and the shaded and evening views.

## Proposed tickets

The 17 proposals below are grouped under [T-4529](T-4500-4749/T-4529-1871-interiors-compare-rooms-to-period-reference.md). The short labels below are local references. Existing ticket numbers link to the live queue records. Use the existing tickets for implementation where indicated. Queue order and claims are unchanged. Reproduce a reported defect on the latest build first. If it has disappeared, save the passing case and move on.

Most rendering and walk modules below live in [interiors/lib](https://github.com/kevinrhaas/chicago/tree/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/interiors/lib). The [entry controller](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/renderers/web/js/interior-entry.js) connects them to the visitor.

### First pass · establish the comparison and repair shared problems

| Proposal | Work and starting point | Evidence needed to close |
|---|---|---|
| **A1 · Repeatable views** | Save the published baseline at both sizes. Check that each view shows its subject. Begin with Palmer exchange and office, Sherman dining room, Tremont south office and oyster room, Crosby’s stage and the bank vault. Keep original poses alongside improved ones. | A second reviewer can reproduce the pose, time, light, tier and room. Each view has a reference, a frame and a named defect or pass. Add the worst view from each remaining landmark and one generated shop, home and workplace. |
| **A2 · Wood, plaster and textiles** | Follow the grain around the Sherman seats. Fix radial wedges, oversized knots, identical boards and carpet seams. Check how cloth falls over a table edge. Use measured texture scale and vary wear only where contact explains it. Start in `surfaces.mjs`, `models.mjs` and `hotel-patterns.mjs`. | Compare a chair at arm’s length and across the dining room, the gallery floor and barn boards. Grain follows construction. A slow sideways walk reveals no sliding texture or obvious repeated patch. Check both downloaded pieces and their fallback models. |
| **A3 · Daylight, gaslight and contact** | Compare day, dusk and lamps on/off. Trace clipped sun, bright ceiling corners, missing bounce and shadow gaps. Inspect every hotel flight, especially the Palmer guest stair against its outside wall. Start in `light.mjs`, `lit.mjs`, `lamp-draw.mjs` and `furniture-draw.mjs`. | Window trim and shadowed work surfaces remain readable together. No dark rectangles, wall spill, detached feet, duplicate shadows or sudden exposure jumps on entry. Check with furniture removed by the draw limit. Keep the [lighting benchmark](T-4250-4499/T-4490-1871-keep-interior-lighting-within-the-phone-fra.md) green. |
| **A4 · Glass, mirrors and metal** | Walk past a hotel table, shop display, barber mirror and bank screen. Separate clear glass, frosted shades, polished brass and painted iron by transmission, highlight shape and roughness. | A backlit goblet reads as glass. The street is visible through the window. Reflections change coherently when stepping sideways. A mirror never suggests a false doorway. Capture the lowest supported tier as well as Ultra. |

Capture A1 before changes. For the first paired test, keep the room, camera and light fixed and change only the seat grain in Sherman’s dining room. Compare Palmer’s exchange stair separately with the materials held fixed. A2 and A3 can proceed in parallel on the same baseline. Compare each alone and together before tuning A4. Use the same hour and exposure for paired comparisons.

### Second pass · enter, explore and find the exit

| Proposal | Work and starting point | Evidence needed to close |
|---|---|---|
| **B1 · Find and enter a building** | Test street approach, the first interaction prompt, door swing and step alignment at Palmer and both bank approaches. Start with `interior-entry.js` and `door.mjs`. Try a cold load, immediate reversal and a second visit. | A first-time visitor using touch or keyboard can identify the door, enter, back out and re-enter. No blank frame, sudden relocation, wall crossing, double door or input loss. Record approach-to-control time on both cold and warm loads. |
| **B2 · Stairs, wayfinding and escape** | Follow the Palmer exchange stair up and down, Sherman’s Randolph approach, a guest corridor and a narrow generated shop. Check landings, head clearance, door widths, signs and sightlines. Use `walk.mjs`, `cells.mjs` and `assemble.mjs`. | Walk both ways without flying or resetting. No step snag, head through floor, disappearing landing or camera inside a rail. A visitor can locate the return stair and street exit without a developer overlay. |
| **B3 · Inspect and operate** | Read a ledger, identify a trade item and change a room’s lamps. Check target selection across glass and near walls. Preserve the source, confidence grade and reconstruction note on each card. Start in `inspect.mjs` and the interaction UI. | The nearest visible object wins. No picking through walls. The card is readable at 390 px, closes without losing position, and returns control to the walk. The lamp action shows its state and affects the expected room. |
| **B4 · People who belong in the room** | Extend [T-4321](T-4250-4499/T-4321-people-h36-stage-entrances-and-exits-continuousl.md) for continuous door crossings, [T-4315](T-4250-4499/T-4315-people-h30-plant-feet-independently-on-real-grou.md) for feet and [T-4323](T-4250-4499/T-4323-people-h38-connect-people-to-pavement-and-interi.md) for light. Follow one person from street to counter, then past a stair. Check clerks, seated guests and a resident answering a call. | The same person remains visible through the transition except where genuinely occluded. Shoes meet each tread, hands and seats meet furniture, hats shade faces and occupants leave a usable path. Record the route in both directions. |
| **B5 · Sound, atmosphere and fire** | Compare a busy street, closed door, open door, quiet office and dining room. Check the fire clock on a separate run with a visitor indoors. Preserve mute and reduced-motion preferences. | Street sound changes with the opening. No abrupt loop, doubled source or audio after leaving. Fire is perceptible with sound off. The visitor retains control and can leave, and the ordinary visit remains unaffected. |
| **B6 · Comfort and recovery** | Check keyboard focus, touch reach, readable prompts, reduced motion, screen rotation, pause/resume and repeat entry. Track cold-load stalls and retained resources with [T-4009](T-4000-4249/T-4009-bring-the-1871-downtown-natural-phone-memory-wal.md). | Complete the route three times on a phone and desktop with the UI visible. No stuck prompt, lost focus, forced camera sweep, accumulating duplicate occupants or sustained memory growth. Report frame times, peak memory and any hitch with its location. |

**Optional interaction pilot after B1–B3.** Try one source-supported desk drawer and one interior door before expanding interaction coverage. Model the visible hardware, hinge or slide travel, collision and open/closed state. The visitor must be able to undo the action and exit. Omit unsupported contents. Keep this separate from the already delivered inspection and lamp work.

### Building priorities

Work through these after comparing the shared fixes. The scores are historical review means from different builds and view sets. They identify where to look first. They cannot rank today’s builds or certify progress between unrelated reviews.

| Location and plan rooms | Earlier evidence | Proposed focused ticket and completion test |
|---|---|---|
| Pumping Station 17, Galena elevator 7, O’Leary cottage 4 and barn 1 | [T-4093](T-4000-4249/T-4093-interiors-the-pumping-station-engine-room-a-grai.md) · 3.24 | **C1 · Working equipment.** Start with the elevator scales and engine gallery. Verify iron joints, supports, timber scale and plausible wear. A visitor should be able to identify the work and follow the route without walking through equipment. Compare the cottage and barn for believable domestic scale. |
| Second Presbyterian 13 and St. Michael’s 8 | [T-4092](T-4000-4249/T-4092-interiors-st-michael-s-and-second-presbyterian-n.md) · 4.36 | **C2 · Church volume.** Check pew ends, altar profiles, shafts of light, the lecture-room outline and exterior foliage intrusions. Compare a nave view and side aisle against the best available evidence for each church. |
| Court House 30 and Chamber of Commerce 21 | [T-4090](T-4000-4249/T-4090-interiors-court-house-courtroom-and-chamber-of-c.md) · 4.48 | **C3 · Civic rooms.** Replace generic furniture where evidence supports a raised bench, rail or jury enclosure. Check quotation boards and iron stairs. A visitor should be able to distinguish the courtroom from the exchange without labels. |
| Crosby’s Opera House 44 | [T-4087](T-4000-4249/T-4087-interiors-crosby-s-opera-house-art-gallery-studi.md) · 4.54 for gallery, studios and offices only | **C4 · Auditorium and gallery.** Keep the auditorium comparison in [T-4086](T-4000-4249/T-4086-interiors-crosby-s-opera-house-auditorium-to-the.md). Match tiers, boxes and proscenium to the [1866 engraving](https://hd.housedivided.dickinson.edu/node/45796). Use the [1871 refit account](https://chicagology.com/prefire/prefire083/) for chairs, curtains and finishes. Separately check the glowing laylight, paintings, floor repeat and studio ceiling corner. |
| First National Bank 4 and Field, Leiter 9 | [T-4091](T-4000-4249/T-4091-interiors-first-national-bank-banking-room-and-f.md) · 5.01 across 18 views | **C5 · Vault, offices and merchandise.** Extend the open ticket. Verify the safe door, hinges and lock, office work surfaces, fabric bolts, walnut counters and iron columns. Regrade all 18 views with aisles and stairs clear. |
| Palmer 24, Sherman 46 and Tremont 42 | [T-4088](T-4000-4249/T-4088-interiors-palmer-sherman-and-tremont-house-publi.md) · 5.55 for public rooms. [T-4089](T-4000-4249/T-4089-interiors-walkable-hotel-guest-floors.md) · 4.10 for early guest-floor views at two hotels | **C6 · Rooms with distinct purposes.** Recheck Palmer’s office, Sherman’s dining service, Tremont’s millinery and oyster counter. Look for recognizable stock and work in progress. Compare two guest chambers per hotel for implausible repetition. Score guest and public rooms separately. |
| Generated 1871 shops, houses and workplaces | [T-4075](T-4000-4249/T-4075-interiors-sign-off-the-lake-street-commercial-bl.md) · Lake Street 4.33 | **C7 · Check wider coverage.** Sample a different shop, home and workplace after each shared change. Check that stock, furnishings and wear suit the trade, household and date. Lake Street remains paused by the owner. Use its saved evidence until another round is authorized. |

## How to verify

**First independent visitor test.** Ask a new visitor to find an upstairs room at Palmer House, identify one object and return to the street. Record the route without hints. Repeat at Sherman and in a generated shop with the destination adjusted to its layout. Review what the visitor overlooked before adding prompts. A more visible handle, a line of sight to the stairs or better lighting may solve the problem in the room itself.

**Historical fidelity.** Start with the room’s source records and the [reference set](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/interiors/critic/references-1871.json). Record what a source establishes, what is inferred and what remains unknown. An engraving can establish spatial relationships without settling colour. A present-day photograph can help with material response without proving an 1871 finish. Use cleared assets and preserve attribution.

**Image quality.** Follow the [eight-axis protocol](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/interiors/lib/critic.mjs). An independent reviewer scores each fixed view from 1 to 10 and explains every score. Record a specific fix under 8. Report each building and viewport separately. Require an overall mean of at least **8.0** and **every axis mean at least 7.0**. Retain visibly defective views in the report even when the mean passes. After four rounds, document remaining gaps.

**Visitor experience.** A passing image score cannot close a broken route. Keep the UI visible for a continuous walk. After the unassisted visit, test lamp control, backing through the doorway and reopening an inspection card. Record the first hesitation, missed target or forced reset. A blocked exit, lost input, invisible floor, crash or forced relocation fails the route.

**Performance.** Use the [machine-readable limits](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/memory_ceilings.json). The per-building allowance is 25 MiB. Measure actual device memory with people and the adjacent prefetched building loaded. Software-rendered captures can verify framing but cannot establish device frame rate.

| Detail tier | Interior draws | Interior triangles | Shared kit |
|---|---:|---:|---:|
| Light | 60 | 150,000 | 40 MiB |
| Balanced | 100 | 300,000 | 40 MiB |
| Full | 160 | 500,000 | 80 MiB |

### Reproduce the first comparisons

Run from `chicago/4d` in a complete checkout with the project’s Playwright and Chromium dependencies installed. The [capture tool](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools/shoot_landmark_interior_1871.mjs) uses seed 4086, opens the door and places the camera at each requested view. It hides the UI and holds animation. Record real movement and interaction separately.

```bash
bash tools/publish.sh
out=$(mktemp -d)
for size in mobile desktop; do
  node tools/shoot_landmark_interior_1871.mjs "$out/$size/palmer" "$size" exchange,office,barber palmer
  node tools/shoot_landmark_interior_1871.mjs "$out/$size/sherman" "$size" dining_room,randolph_lobby sherman
  node tools/shoot_landmark_interior_1871.mjs "$out/$size/tremont" "$size" south_office,emerson,oyster tremont
  node tools/shoot_landmark_interior_1871.mjs "$out/$size/crosby" "$size" engraving,box,stage,gallery
  node tools/shoot_landmark_interior_1871.mjs "$out/$size/bank" "$size" vault first_national_bank_1871
done
printf 'Captured frames in %s\n' "$out"
```

Use `all` in place of a hotel’s room list for full coverage. Preserve the raw comparison before correcting a bad camera target. Use [the interior guide](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/docs/INTERIORS.md), [the validation tools](https://github.com/kevinrhaas/chicago/tree/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/tools) and the current [repository instructions](https://github.com/kevinrhaas/chicago/blob/1bd53f79b9b90d738271782cb6eaaa822f24673a/chicago/4d/AGENTS.md) for the full gate. Run the landmark, model, light, door, walk, inspection and ceiling tests relevant to each change. Retain the published desktop and mobile renderer checks for future merges.

### Evidence to attach to each ticket

- [ ] Code SHA, building and room IDs, reference links, uncertainty and asset rights.
- [ ] Same camera, hour, lamp state, tier, browser and device before and after. Include **390 × 780** and **1280 × 800**. Record the actual tier separately from screen size.
- [ ] Paired frames, short moving route, independent scores and notes on unresolved issues.
- [ ] Draws, triangles, memory, frame times, test logs and a clear pass or fail. Put bulky captures in [chicago-evidence](https://github.com/kevinrhaas/chicago-evidence) and link the exact revision.

Update the [existing ticket](T-4500-4749/T-4529-1871-interiors-compare-rooms-to-period-reference.md) or its linked owner ticket before creating another. Keep the [queue](QUEUE.md) as the source of priority. The [wider 1871 photographic review](evidence/1871-photo-review-2026-12-22/README.md) covers the street outside.

## Hotel score sheet

The second mobile review covered **55 public-room frames and 440 ratings**. All 55 archived frames matched the review’s SHA-256 records during handover preparation. These are pre-#3175 observations from one camera per room. The reviews used different reviewers and some different views. The change from 5.14 to 5.55 cannot be attributed to a single intervention.

| House | Rooms | Light | Material | Texture | Geometry | Atmosphere | Post | Composition | History | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Palmer | 14 | 4.93 | 4.64 | 5.36 | 5.64 | 5.21 | 5.71 | 6.64 | 6.14 | 5.54 |
| Sherman | 19 | 5.16 | 4.79 | 5.00 | 5.63 | 5.95 | 5.58 | 7.00 | 6.79 | 5.74 |
| Tremont | 22 | 4.95 | 4.41 | 4.68 | 5.41 | 5.77 | 5.18 | 6.68 | 6.14 | 5.40 |
| **All** | 55 | 5.02 | 4.60 | 4.96 | 5.55 | 5.69 | 5.45 | 6.78 | 6.36 | **5.55** |

**Check the camera before rebuilding the room.** Tremont’s south office scored 3.75 while the camera faced an empty corner. Keep that frame and add a second view facing the desk. If the room reads correctly there, repair the visitor’s sightline or the review pose before adding props. For the oyster room, look for a recognizable serving station and compare the table setting to a period reference.

The columns below follow the same order as the summary. L is lighting, M material, T texture, G geometry, A atmosphere, P post-processing, C composition and H historical accuracy. Means use the original integer scores, rounded to two decimals.

<details>
<summary>Palmer House · 14 public-room views, lowest mean first</summary>

| Room ID | L | M | T | G | A | P | C | H | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `office` | 5 | 5 | 5 | 4 | 3 | 6 | 3 | 4 | 4.38 |
| `barber` | 3 | 4 | 5 | 4 | 4 | 6 | 5 | 5 | 4.50 |
| `tickets` | 5 | 4 | 5 | 4 | 4 | 6 | 4 | 5 | 4.63 |
| `news` | 4 | 4 | 5 | 5 | 5 | 5 | 6 | 5 | 4.88 |
| `tea` | 4 | 4 | 5 | 6 | 5 | 5 | 7 | 5 | 5.13 |
| `exchange` | 3 | 5 | 5 | 6 | 4 | 5 | 8 | 6 | 5.25 |
| `dining` | 4 | 4 | 5 | 6 | 5 | 5 | 8 | 7 | 5.50 |
| `telegraph` | 5 | 5 | 5 | 6 | 5 | 7 | 7 | 5 | 5.63 |
| `reception` | 4 | 5 | 6 | 7 | 6 | 5 | 7 | 7 | 5.88 |
| `north_parlor` | 5 | 5 | 6 | 6 | 6 | 5 | 8 | 7 | 6.00 |
| `coats` | 7 | 5 | 5 | 5 | 6 | 7 | 7 | 7 | 6.13 |
| `lobby` | 6 | 5 | 6 | 6 | 6 | 6 | 8 | 7 | 6.25 |
| `reading` | 7 | 5 | 6 | 7 | 7 | 6 | 7 | 8 | 6.63 |
| `south_parlor` | 7 | 5 | 6 | 7 | 7 | 6 | 8 | 8 | 6.75 |

</details>

<details>
<summary>Sherman House · 19 public-room views, lowest mean first</summary>

| Room ID | L | M | T | G | A | P | C | H | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `business_office` | 4 | 4 | 5 | 4 | 4 | 5 | 6 | 5 | 4.63 |
| `randolph_lobby` | 5 | 5 | 5 | 4 | 5 | 6 | 3 | 5 | 4.75 |
| `writing_room` | 4 | 4 | 5 | 5 | 4 | 5 | 6 | 5 | 4.75 |
| `breakfast_room` | 4 | 4 | 3 | 5 | 6 | 5 | 6 | 6 | 4.88 |
| `dining_room` | 4 | 4 | 3 | 5 | 6 | 5 | 7 | 8 | 5.25 |
| `ladies_ordinary` | 4 | 4 | 3 | 5 | 6 | 5 | 8 | 7 | 5.25 |
| `ladies_lobby` | 5 | 5 | 5 | 6 | 5 | 6 | 6 | 7 | 5.63 |
| `randolph_landing` | 5 | 5 | 5 | 5 | 6 | 5 | 8 | 7 | 5.75 |
| `south_corridor` | 5 | 5 | 5 | 5 | 6 | 6 | 7 | 7 | 5.75 |
| `business_parlor` | 6 | 5 | 6 | 6 | 7 | 5 | 6 | 6 | 5.88 |
| `north_corridor` | 5 | 5 | 5 | 5 | 6 | 6 | 8 | 7 | 5.88 |
| `grand_hall` | 5 | 5 | 5 | 5 | 6 | 6 | 8 | 8 | 6.00 |
| `clark_lobby` | 5 | 6 | 5 | 7 | 6 | 6 | 7 | 8 | 6.25 |
| `ladies_reading` | 6 | 5 | 6 | 6 | 7 | 6 | 7 | 7 | 6.25 |
| `clark_landing` | 6 | 5 | 5 | 7 | 6 | 6 | 8 | 8 | 6.38 |
| `ladies_parlor` | 6 | 5 | 6 | 7 | 6 | 6 | 8 | 7 | 6.38 |
| `conversation_parlor` | 6 | 5 | 6 | 6 | 7 | 6 | 8 | 7 | 6.38 |
| `reading_room` | 6 | 5 | 6 | 7 | 7 | 5 | 8 | 7 | 6.38 |
| `ladies_reception` | 7 | 5 | 6 | 7 | 7 | 6 | 8 | 7 | 6.63 |

</details>

<details>
<summary>Tremont House · 22 public-room views, lowest mean first</summary>

| Room ID | L | M | T | G | A | P | C | H | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `south_office` | 4 | 4 | 5 | 4 | 3 | 4 | 3 | 3 | 3.75 |
| `oyster` | 4 | 4 | 3 | 5 | 4 | 5 | 5 | 4 | 4.25 |
| `lake_passage` | 4 | 4 | 3 | 4 | 4 | 5 | 7 | 6 | 4.63 |
| `hall` | 4 | 4 | 3 | 5 | 6 | 4 | 6 | 5 | 4.63 |
| `corner` | 5 | 5 | 5 | 5 | 4 | 5 | 4 | 5 | 4.75 |
| `private` | 4 | 4 | 3 | 5 | 6 | 5 | 7 | 6 | 5.00 |
| `writing` | 4 | 4 | 6 | 5 | 5 | 6 | 5 | 6 | 5.13 |
| `ordinary` | 5 | 4 | 4 | 5 | 6 | 4 | 8 | 6 | 5.25 |
| `south_store` | 5 | 4 | 4 | 6 | 5 | 6 | 7 | 6 | 5.38 |
| `exchange` | 4 | 4 | 5 | 7 | 5 | 5 | 7 | 6 | 5.38 |
| `emerson` | 6 | 4 | 5 | 5 | 6 | 6 | 7 | 5 | 5.50 |
| `north_passage` | 5 | 5 | 4 | 5 | 6 | 6 | 8 | 7 | 5.75 |
| `beers` | 6 | 4 | 5 | 5 | 7 | 6 | 6 | 7 | 5.75 |
| `reception` | 5 | 4 | 6 | 5 | 7 | 5 | 7 | 7 | 5.75 |
| `rotunda` | 5 | 5 | 5 | 6 | 6 | 5 | 8 | 7 | 5.88 |
| `north_store` | 5 | 5 | 5 | 6 | 6 | 5 | 8 | 7 | 5.88 |
| `drawing_room` | 5 | 5 | 6 | 6 | 6 | 5 | 7 | 7 | 5.88 |
| `south_passage` | 5 | 5 | 4 | 6 | 7 | 6 | 8 | 7 | 6.00 |
| `east_shop` | 6 | 5 | 5 | 6 | 7 | 5 | 7 | 7 | 6.00 |
| `west_shop` | 6 | 5 | 5 | 6 | 7 | 6 | 7 | 7 | 6.13 |
| `south_parlor` | 6 | 5 | 6 | 6 | 7 | 5 | 7 | 7 | 6.13 |
| `reading` | 6 | 4 | 6 | 6 | 7 | 5 | 8 | 7 | 6.13 |

</details>
