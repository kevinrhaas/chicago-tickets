# QUEUE — top is next. The parser reads only uncommented T-NNNN lines; ticket files hold evidence and acceptance.
# The owner sets the order; every re-rank is logged in QUEUE_ORDER.md. Work top-down, skipping a blocked ticket or a
# LIVE claim (a claim past the 3h run window is a dead run, and `claim` takes it). Read each ticket before you claim it.
#
# STANDING RULES
# - Add a finding to the ticket it was found in before filing a new one. `ticket.mjs new` refuses at 140 queue lines
#   (T-1295) unless `--anyway --why "<reason>"`.
# - A follow-up goes to the band of its KIND (owner, 2026-10-20): performance, GPU, memory and frame-time work to the foot of
#   band 1; a building's to that building's band, beside its own tickets; loop operations (tooling, lap, claims, bake and
#   rederive faults, measurement gaps) to the foot of band 9 (owner, 2026-09-27), unless dev's gate is red or the build in
#   hand cannot finish without them.
# - A decision only the owner can make: `ticket.mjs ask`. The ticket keeps its place and runs skip it until answered.
# - Human figures are drawn once the portable-humans tickets (8C) render them, and Native and Metis people may be depicted
#   on informed, evidence-bounded judgement (owner, 2026-10-16; T-2672 updates the standing constraint).
#   Keep review flags and reasons; they do not veto release. The August gathering is excluded from 1 July 1835.
#   Black residents, families and businesses stay identified. Respect needs_bake and every ticket-level blocker.
# - Order (owner, 2026-11-05: "finish prairie Ave first and keep the rest of the tickets in sections where they can be
#   worked by separate agents later"; "Pullman should def be finished next"): performance and GPU (band 1), loop operations
#   (band 9), Prairie Avenue 1904 in progress: Pullman, 1801, Glessner and the owner's photo reworks (band 2), the balance of
#   Prairie Avenue 1904, nearest Glessner first (band 7), the Navigator (band 3), then one band per area, each workable by its
#   own agent: 1835 (band 4), 1812 (band 5), portable humans (8C), carriages (8D), horses (8E); 8C-8E consolidated 2026-11-12. The Unreal holds and the
#   playtests are commented out, by hand only. A bare `ticket.mjs new` or `unblock` lands at the foot of this file, under 8b,
#   where no lane reaches it: pass --after, or move the line into its area's band at once.

# --- 1. PERFORMANCE AND GPU — the whole optimization group, cleared first (owner, 2026-10-16: "move all of those gpu and performance
# ---    tickets above all of the house tickets let's clear those first"; earlier the same day: "clear all of the optimization tickets").
# Owner, 2026-10-16: "in a browser on mobile we get memory crashes and it's getting jittery ... keep it simple and lightweight ... rely on the local cpu gpu". Mobile performance and memory group T-2546..T-2558 (not T-2552), dependency order: measure, cut CPU/geometry, cut textures, smooth frames, then the WebGPU spike (T-2558, ruled (a) 2026-10-16). Same day: "tap into local computing resources ... based on the browser and platform or ... a big package app download that happens up front" added T-2559 (device profile), T-2560 (prebuilt town), T-2561 (download the year to disk).
# Owner, 2026-11-05 re-rank: dev's red content-build smoke and the phone's shadow-caster cut, moved up from 8b's foot and band 7.
# Owner, 2026-12-11 (thread "Cut low-end PC memory and 1871 load time": "Yes"): T-4107, T-4009, T-4010 up from the queue's foot, T-4107 first; the 1871 low-end load time and freezes folded into T-4107.
T-4809 — 1835 People search on iPhone leaves the viewport enlarged and rightmost rail controls clipped after keyboard dismissal
T-4009 — Bring the 1871 downtown natural phone memory walk below 900 MiB on the public-facilities build
T-4912 — 1871 interiors — bring detailed furniture in the landmark rooms within the Full triangle budget
# Owner, 2026-12-12 (thread "List unfinished leftovers from past work": "file all these tickets ... put them in queue and start working them in parallel"): T-4163, T-4164, the speed and memory leftovers.


# --- 9. LOOP IMPROVEMENTS — operations: the loop's own tooling (lap, claims, merge, gates, tickets). Owner, 2026-10-20: right under
T-4504 — People review: check eleven merged people changes by eye and on devices
T-4871 — Measure the slow recovery boot when the mobile scene-detail sweep runs before the crash test
T-4896 — Restore missing corn stalks and close crop details in the 1812 and 1835 gardens
T-4897 — Fit the soil around 1871 boxed street trees and 1904 Prairie Avenue tree roots to the planting space
T-4898 — Close the 1893 flowerbeds and keep 1933 fair soil steady as the flowers change with the season and distance
T-4915 — Close the 1812 wharf planks and give the 1835 river landings fitted weathered boards
T-4916 — Keep the Illinois Central lake edge timbers full width and supported in 1871 and 1904
T-4917 — Seat the planks and joints on the boat landings at both the 1893 and 1933 fairs
T-4921 — Support both ends of the 1871 State Street viaduct railings on Full and Light
T-4922 — Seat the 1871 dockyard dray beds on both axles and connect their shafts
T-4923 — Keep all four 1871 locomotive driving wheels visible until the distant engine takes over
T-4924 — Seat the winches and both stays on the 1871 dock derricks
T-4925 — Restore waiting passengers when the 1871 depot plan finishes loading
T-4929 — Stop extinguished 1871 gas lamps lighting passing people and horses
T-4930 — Remove street name bands with broken lantern panes in the 1871 fire
T-4931 — Space the 1871 ballpark spectators along the foul lines and outfield ropes
T-4926 — Support the cordwood stacks in 1812 and 1835 yards on timber skids
T-4927 — Fit 1871 hand pump spouts and handles and close the 1904 clothesline crossarms
T-4928 — Support the 1893 Midway tents and fit awnings and panels to 1933 fair booths
T-4933 — Stop 1871 shop signs flickering when a nearer sign needs the last sharp texture
T-4934 — Make the 1871 baseball grounders touch the field on each audible bounce
# ---    the performance band, and GPU or performance follow-ups go to band 1, a building's to its own band, not here.

# --- 2. PRAIRIE AVENUE 1904 IN PROGRESS — every Prairie Avenue house already begun, finished next (owner, 2026-10-16: "finish any
# ---    existing in progress buildings in 1904"): Keith (1808), Glessner's sign-off, 1621-1625, 1637, then 1801, 1812 and 1811,
# ---    whose K01 massing pieces have merged.
# Owner, 2026-10-13: "Sure" (move T-1882 to the top) — 1808 Prairie rebuilt to its photographs, thread "Keith house vs photos"; T-1883 waits on it and takes this line when it merges.
# Owner, 2026-10-12: "Can you move these up to top you started most of this house finish it" (T-2369 is worked interactively; T-2370, T-2371 for the loop).
# Owner, 2026-10-13, with the 1887-91 Prairie Avenue sidewalk postcard: "we want to emulate this" (curbs and carriage walks, parkway trees with a Trees setting, soft surface edges). T-2473..T-2475, worked interactively in thread "Prairie Avenue streetscape", one PR each.
# Owner, 2026-10-13, thread "1812 structures": "For 1812 did I ask you to build the other buildings from that era ... all known structures from history"; card answer "After Prairie group"; "You can include native lodges as documented" (T-2490); card answer "Move to 14 August" (T-2490 moves the 1812 scene date first). T-2485 and T-2486 wait on T-2484 (same site) and take its line in turn.
# Owner, 2026-10-12, with photographs of the Prairie Avenue door: "the front door arch on the east also has the same stone treatment and should stand out more ... refer to the photos in the reference to make it photographic perfect" (T-2416 + T-2215, one PR, worked interactively; T-2212 waits on them).
# Owner, 2026-11-05, thread "Correct Glessner roofs and window stone": "Please create multiple tickets as needed for this and work through these as a priority #1". Worked interactively, chained one at a time (same bake): T-3371 -> T-3372 -> T-3373 -> T-3374.
# Owner, 2026-11-05, thread "Reorder queue to finish Prairie Avenue first": Pullman first ("Pullman should def be finished next"), then 1801
# reopened, Glessner, then the owner's photo reworks already in hand. T-3273 (the Pullman conservatory, filed 2026-10-31) came up from 8b's foot.
# Owner, 2026-10-28, thread "Rework Pullman estate photo match": 1729 Prairie "is still way off from a photographic match ... you need to reenter the photographic match". Reopened in place (they had closed through split pieces without their image gate, T-3235); worked interactively, one PR each.
# Owner, 2026-11-29, thread "Simplify the Pullman courtyard to match photos": the court east of the house is "overly complicated ... a much simpler configuration with a series of landings and wide stair walkways ... rematch all of it". T-1934 reopened in place, worked interactively.
# Owner, 2026-11-05: "1801 prairie should also reenter photo matching the facade on prairie is still way off". Reopened in place (its ## Reopened section).
# Glessner (owner photo markup, 2026-11-05), up from 8b's foot.
# The owner's photo reworks of 1919, 1936 and 2009 Prairie (2026-11-03/04), already claimed, up from band 7.

# --- 7. SOUTH THROUGH TIME — PRAIRIE AVENUE 1904, ARCHITECTURAL ASSET PROGRAMME (T-1837)
# Umbrellas T-0475, T-0476 and T-0477 were closed as split into the T-1837 children below (2026-10-16); their files keep the scope.
# Owner, 2026-10-01: “Go”; “Push the tickets to dev queue in one group below”.
# One contiguous group below all existing work. Dependencies first; individual dependency and needs_bake gates remain in each ticket.
# Owner, 2026-10-08: "a controlled set of tickets to do an initial pass of the whole district ... then the tickets later for each building can refine
# your initial serviceable good draft model layer". Order: reconciliations, components, then the DISTRICT DRAFT PASS (T-2159 the 18th-20th block and the
# draft builder, T-2160 16th-18th, T-2161 20th-22nd, T-2162 the edges, T-2163 the grounds and the whole-district phone walk), then the per-building
# REFINEMENT tickets ("Build ..." retitled "Refine ..."), each depending on its block's draft. The draft pass is capped at five; it splits only in halves.
# Owner, 2026-10-11: "Move all the Glessner house refine tickets below 2352 and un comment them for the loop to pick them up put them above 2341". The Glessner group (T-2201, T-2207..T-2228, audit order) runs here one at a time: each later
# ticket waits in 8b on the one before it and takes this line when that PR merges (same house, owner 2026-10-10 "one at a time").
# Owner, 2026-10-14: "can you move the tickets up that are the building around Glessner, like build out from Glessner north and south, where we refine each building". Below the Glessner line, the two bake faults and the structures already in progress (owner, 2026-10-14: "Keep anything near the top of that prairie queue that is already a structure in progress, finish those and move on to the stuff nearest Glessner": 1638, 1619-1625, 1637), the refine work runs nearest-first by distance from 1800 Prairie, both sides of the street and both directions; a house's Refine before its Finish, back-lot service tickets after their side of the block, boundaries after those, edges and block checks last.
# Owner, 2026-11-05 re-rank: nearest Glessner first by street-front distance from 1800 Prairie. The houses reopened 2026-10-28 lead,
# ordered by distance (1816, 1824-1828, 1815, 1708-1712, 1823, 1827), then 1916-1936, then 1613-1619 and the 20th-22nd block in its
# existing order; T-2163 (the district grounds and walk, unblocked 2026-11-05: T-2983's pieces have all merged) goes before the verifies.
# Owner, 2026-10-28 (decision card "Reopen them below Pullman"): eight houses that had closed through split pieces without their image gate, reopened in place (T-3235).
T-3725 — 2123 Prairie's camera on the Armour photograph, the photo-match worked down and the image-gate sign-off (after the piece before it)
T-3801 — 2140 Prairie's cameras on the 1898 plate, the second Chicagology photograph, the stereograph and the 1928 Tribune, the photo-match worked down and the image-gate sign-off (after the piece before it)
T-1937 — Refine south-west service buildings and shared Rees coach house
T-3783 — 213, 215 and 217 East Twentieth's cameras on the four 2009 photographs, the photo-match worked down and the image-gate sign-off (after the piece before it)
T-1941 — Refine 2018 Calumet Wheeler-Kohn exterior
T-3936 — Refine the other Indiana Avenue 16th-18th Street drafts in place (sheet 20, Robinson 1886 plate 10, the Blue Book): 1601, 1615, 1619, 1637, 1641, 1703, 1713, 1727, 1735, 209 E. 16th, the ice-cream works and the alley buildings
T-3937 — Refine the Indiana Avenue 18th-20th Street drafts in place (sheet 27, the T-3151 census, the Blue Book): 1801-1839 and 1901-1931 and their alley buildings
T-3938 — Refine the Indiana Avenue 20th-22nd Street drafts in place (sheet 35, the T-3009 census, the Blue Book): 2007-2027, 2107-2119, the two liveries and the 2133 corner block, and their alley buildings
T-3941 — Calumet Avenue's background drafts, 18th to 22nd Street (the T-3008 and T-3018 frontages), refined in place from their sheets: the porches, canted bays, stone fronts and frame strips the draft left to the refining ticket, each house's draft tier lifted
T-3942 — The 16th, 18th, 20th and 21st Street background lots refined in place from their sheets and the directories: property-specific silhouettes, openings and materials, each house's draft tier lifted
T-1948 — Verify the completed 18th-20th Prairie streetscape
T-1947 — Verify the completed 16th-18th Prairie streetscape
T-1949 — Verify the completed 20th-22nd Prairie streetscape
# Glessner look research (owner, 2026-10-29), evidence only, up from 8b's foot.
T-3246 — Marble look target for Glessner: one photo-generated world beside our render, evidence only

# --- 7B. 1871 — PRE-FIRE CHICAGO AND THE GREAT FIRE (owner, 2026-11-19, thread "Build the 1871 Great Fire jaunt and streetscapes":
# ---     "you can add a chunk of tickets below the south through time and start working them in parallel"). One band for its own
# ---     agents, worked in parallel: streets and names, surfaces and walks, dense downtown, the fire, the landmarks, people and
# ---     vehicles, then the Great Fire jaunt. Two or more further 1871 jaunts are filed here once Kevin picks them.
# Owner, 2026-12-12 (same thread): leftovers from past work, worked in parallel, one thread per ticket: T-4161, T-4162 and T-4165 (all years), T-4166..T-4172 (1871). People leftovers went into T-3553.
# Kevin's 1871 walkthrough (owner, 2026-12-11): "identify anything that as an impartial observer looks off and not photographic
#   correct or looks badly animated or looks off, build that completist of tickets". T-4136..T-4150 and T-4469..T-4488 are complete.

# 1871 photographic follow-up · 2026-12-22 · evidence/1871-photo-review-2026-12-22/README.md
# 44 saved comparisons to refresh are listed in comparisons.md. Record individual findings in the match files.
# Lake signs T-4530 · depot vehicles T-4531 · Seminary trees and lot T-4533 · moving downtown view T-4534 · alarm register T-4535
# T-4537 covers downtown lighting. T-4315, T-4323 and T-4331 cover people. T-4529, T-4086 and T-4091 cover rooms. T-4009 covers phone memory.



T-4913 — Keep Light smoke connected to the 1871 chimney rims
T-4914 — Roll carriage wheels accurately across the start and end of bends
# --- 7C. WORLD’S FAIRS — separate terrain-first workstreams (owner, 2026-12-06).
# 1893 • [Handover and proposed tickets](1893-HANDOVER.md) · [Photo priorities](1893-PHOTO-REVIEW.md) · [215 sites](1893-PHOTO-SITES.csv).
#        Keep transport follow-ups under T-4407 in its existing queue position.
# 1933 • T-4454 ranks the remaining fairground and city work and links the photo register.
#        T-4390 covers ride crews, staff actions and seated figures. Both retain their queue positions.

# --- 7D. INTERIORS — 1871 first, then every year (owner, 2026-12-07).
# The general hold ended on 14 December. The original build tickets retain their evidence.
# [1871 interiors handover and proposed tickets](1871-INTERIORS-HANDOVER.md)
# T-4529 collects the photographic review. The active rows for Crosby's (T-4086), the bank
# and store (T-4091) and people in changing light (T-4323) keep their existing positions.
# BLOCKED-OWNER T-4075 (opened 2026-12-07, RENDERING) — Sign off the Lake Street commercial block
#     waits: The owner chose one fix round, then landmarks. Another Lake Street round awaits approval.

# --- 3. THE NAVIGATOR — the interface work from the owner's Navigator design doc (owner, 2026-10-16: "then we do all of this
# ---    interface work, follow that with the balance of buildings in 1904"). Filed into this band in dependency order.
# Order: the two card bugs from the review and the gold/silver/bronze grade colors, then E1 arrival, E2 the Navigator shell, the string table, E3 HUD, E4 Jaunts, E5 the
# building dossier (summary record, Glessner pilot, Inspect), E6 Confidence view, E7 Move, E9 Map/Jump/Settings with Researcher
# mode, sound and the field log (owner rulings 2026-10-16), E8 Guide and Tour, then the E10 content gates. Each ticket names what
# it waits on under "Depends on"; take the next workable one while a dependency is open. Spec: chicago-tickets
# evidence/navigator-mk2-2026-10-16/DESIGN.md. NAV-1006 (student playtest, T-2670) is held in band 8F.
# Owner, 2026-10-20: sound off by default; the gaze tag to the right nav under the address, smaller, fading by default (T-2941, T-2942, one PR).
# Owner, 2026-11-05 re-rank: band 3 moves below the balance of Prairie Avenue ("finish prairie Ave first"); T-3043 came up from 8b's foot.
# --- 3B. STAGE 1 — CLASSROOM DATABASE ON FIREBASE (owner, 2026-11-26, decision card "File which Stage 1 tickets now?": "All five
# ---     Stage 1 tickets"; plan "Server, cloud GPU and engine plan"). The data policy first, then cloud save, class codes, shared
# ---     routes, follow and classmates; each waits on the one it builds on. Worked interactively in thread "Plan server, cloud GPU and engine path".
# --- Launch page and launch access (owner, 2026-11-27, in the Stage 2 thread).
# --- Stage 2, GPU streaming (owner, 2026-11-27, decision card "File the Stage 2 GPU streaming tickets now?": "File the 3 Stage 2 tickets").

# --- 4. 1835 — the 1835 town's open work, one band for its own agent (owner, 2026-11-05: "keep the rest of the tickets in sections where
# ---    they can be worked by separate agents later").
# The picture-match redos parked at 8b's foot since 2026-10-22 come up here, with the seating remainder and the brick ticket, so
# nothing workable is left under the blocked band (owner, 2026-11-05: "make sure we are not leaving things at the bottom").
# T-3341 covers 1812's brick too; it is here because the 1835 brick library is its source.
# Owner, 2026-11-12, thread "Consolidate ticket queue": Mark Beaubien is one of all the 1835 people given days, as 1812 and 1904 were, not his own tickets (T-2673..T-2675 folded in).

# Camera experiments, 1835 dev only. Independent tasks can run in parallel. T-4524 remains on owner hold in 8b.

# --- 5. 1812 — the 1812 scene's open work, one band for its own agent (owner, 2026-11-05).
# Owner, 2026-10-13, thread "1812 structures": build every documented 1812 structure. T-2484 came down from the foot of band 7.
# Owner, 2026-11-07, thread "Research and place 1812 people": "maybe you should do a multi agent research sweep to identify and place and fill in any possible people, and do reconstructions for the balance in 1812 since we dont have many". T-3461 cards first; T-3462..T-3467 place each group.

# --- 8C. PORTABLE HUMANS — Blender is canonical; browser/three.js first, Unreal is a later consumer
# Owner, 2026-12-15, people audit. File all 46, consolidate overlap, queue in recommended order and start in parallel.
# PEOPLE-REALISM.md maps the work and prerequisites. T-3553 retains H23. Reuse the completed portable human work.
# Start together • Mac hardware, crowd stride, foot diagnostics and references
T-4287 — People H01 — Establish a reproducible high-end baseline
T-4288 — People H02 — Build a reference and review set
# High-end settings, streaming and the first portrait pair
# Measure cost, check provenance and build reference motions
T-4325 — People H40 — Reduce animation stalls on busy streets
T-4326 — People H41 — Audit draw calls, mesh levels and memory
# Faces, speech and hair
T-4799 — Check the forehead band and hairline on Mac Metal and finish remaining defects
T-4801 — Verify the backlit rim and far eye on the build server and Mac
T-4725 — People H12 follow-up: at 3 m upper lids cover 40-50% of the eye, no catchlight, iris reads as a slot
T-4726 — People H12 follow-up: check all nine gaze targets at 1 m and 3 m, tear line, shaded pupils, moving catchlights
# Body, hands, costume materials and transitions
T-4306 — People H20 — Improve shoulders, wrists and weight-bearing joints
T-4727 — People H22 follow-up: nick at John Glessner's armhole and a ragged shoulder outline when he turns
T-4728 — People H22 follow-up: Mary's apron strap frill corner stands out past her shoulder from the front
T-4729 — People H22 follow-up: 1812 crossbelts ragged at the shoulder and ending square at the waist and back
T-4730 — People H22 follow-up: confirm Kate's bib-to-skirt join, her strap ends, and John's tie on pictures
T-4731 — People H22 follow-up: add bow ties, ascots, wing and turned-down collars and diagonal tie stripes
T-4732 — People H24 follow-up: pinstripes jog at the lapel notch; new sleeve seam sits a little low
T-4733 — People H24 follow-up: two-reviewer swatch test under moving light and slow-pan flicker on a real GPU
T-4734 — People H24 follow-up: low-poly boots and shoes, dust greying black boots and silk hat, narrow silk rule
# Handoffs, lighting, regression tests and the Prairie encounter
T-4329 — People H44 — Automate visual and motion regression checks
T-4330 — People H45 — Prove one complete street encounter
# Extend the approved approach to the wider cast
T-4743 — People H23 follow-up: Frances Glessner keeps her standing front silhouette when seated
T-4744 — People H23 follow-up: Peck's heel line and white strap sliver; small nicks at the 1812 private's heel
T-4745 — People H23 follow-up: Potawatomi woman's calico shirt still through her blanket in the fit-layer test
T-4746 — People H23 follow-up: re-review the six catalogue roles beside dated plates, front, side, back and seated
T-4747 — People H23 follow-up: Potawatomi breechcloth and leggings, sleeve trim, 1835 women's garments (P10)
T-4748 — People H23 follow-up: desktop and phone before/after pairs in the real scenes, and phone memory
T-4749 — People H23 follow-up: 1812 battle: other warriors unpainted; signal and magazine cannons have no gun
T-4735 — People H26 follow-up: recheck seat contact, stirrups, reins and the side-saddle habit on riders in motion
T-4736 — People H26 follow-up: brougham from inside: corners, lining and clear glass
T-4737 — People H26 follow-up: riders are never drawn mounting or dismounting
T-4738 — People H26 follow-up: Matrix4.fromArray error in the brougham passenger shot's log
T-4739 — People H26 follow-up: the 1904 ridden horse floats above the road
# Terrain, tasks, distant movement and interactions
T-4320 — People H35 — Anticipate other people and transport
# Temporal quality and performance under load
# Groups, weather and final certification
T-4740 — People H37 follow-up: look-alike walkers in a pack and an overlapping couple on 1871 State Street
T-4742 — People H37 follow-up: 60 s reviews of children at play, queue being served, 1835/1871 door talk and parties
T-4331 — People H46 — Roll out and certify all four scenes

# --- 8D. PERIOD CARRIAGES AND WAGONS — the Glessner carriage ride first (owner, 2026-11-09), then the photographic vehicles (epic T-2791)
# T-2795 and T-2801 closed with the waiting Glessner team (#1908).

# --- 8E. PERIOD HORSES AND GEAR — the photographic horse and its trot, then riding (epic T-2798)

# --- 8. UNREAL DELIVERY — LOCAL / QUALIFIED UNREAL ONLY, NOT WORKABLE BY THE REMOTE WEB WORKER (programme T-1356)
# Commented holds, never claimable. Unblock only when every dependency AND a capable executor are proven.
# HOLD T-1472 — on-demand latest-validated Mac build/release; qualified Mac + release access.
# HOLD T-1473 — sinking buildings/terrain contact; qualified Unreal + matched web/source views.
# HOLD T-1358 — after T-1357 and current Unreal/GPU capability receipt.
# HOLD T-1360 — after T-0252, T-1357, T-1358; Unreal visual/collision receipt required.
# HOLD T-1474 — flora corridor; after shared exports/import and placement, Unreal visual/performance proof.
# HOLD T-1475 — map/search/place inspection; runtime provenance and Unreal input/route validation.
# HOLD T-1359 — streaming corruption; affected Mac/Unreal/browser access, after native priorities.
# HOLD T-1361 — after T-1358/T-1359, approved licensed build runner, GPU host, budget and credentials.
# HOLD T-3907 — Stage 3 engine, owner-approved 2026-11-30; local Mac/Unreal only (renderers/unreal/web_slice), worked from the Unreal thread.
# HOLD T-3908 — Stage 3 engine, owner-approved 2026-11-30; local Mac/Unreal only (renderers/unreal/web_slice), worked from the Unreal thread.
# HOLD T-3910 — Stage 3 engine, owner-approved 2026-11-30; local Mac/Unreal only (renderers/unreal/web_slice), worked from the Unreal thread.
# HOLD T-3911 — Stage 3 engine, owner-approved 2026-11-30; local Mac/Unreal only (renderers/unreal/web_slice), worked from the Unreal thread.

# --- 8F. PLAYTESTS — HELD (owner, 2026-10-19: "Let's put all of those playtest tickets in a common band below unreal and hold
# ---     them for now"). Commented holds, never claimable; a run does not prepare their materials until the owner lifts the hold.
# HOLD T-2670 — Student playtest (NAV-1006): 6-8 students aged 14-16, three tasks (find a house, learn who lived there, tell
#     Attested from Reconstructed), 80 % unaided. Needs the owner to arrange the students; T-2663 (tour) and T-2637 (Glessner
#     pilot) have merged, so the task cards and observer sheet can be prepared once the hold is lifted.

# --- 8b. BLOCKED AND WAITING — every ticket that is not workable and not finished
# Commented on purpose: visible to the owner, never claimable. `ticket.mjs block` writes these lines and `check`
# refuses a blocked ticket that is missing from this band (T-1518, T-1541).
# BLOCKED-OWNER T-3957 (opened 2026-11-30, PIPELINE) — Sign and notarize the Mac preview with the owner's Apple Developer ID, so a downloaded app opens with a normal double-c…
#     waits: The owner's Apple Developer Program membership and Developer ID certificate (his Apple ID)
# BLOCKED-TECH T-3958 (opened 2026-11-30, PIPELINE) — A Windows PC build of the Unreal preview: Google Cloud Windows build VM, cooked Win64 package, zipped and uploaded besi…
#     waits: Unreal on Windows: the owner's Epic account linked to GitHub (EpicGames org invite) or his Epic launcher sign-in on the build VM; Mac/Unreal thread
# BLOCKED-TECH T-4666 (opened 2026-12-27, PIPELINE) — Unreal navigation, second slice: compass and inset map, route travel and pace, year and time, confidence view
#     waits: Unreal on the owner's Mac only (UE 5.8.2, renderers/unreal/web_slice); worked from the Unreal thread, not by the remote web worker

# --- EPICS — owner promotion before implementation.
T-4668 — Smooth branch and leaf transitions on Chicago trees and offer optional desktop high detail while retaining mobile models
T-4669 — Downtown Chicago of 1893 in Unreal: export the whole scene as 200 m tiles and import it, counted against the web
T-4670 — The 1933 Century of Progress in Unreal: export the whole fair as 200 m tiles and import it, counted against the web
T-4676 — The 1893 World's Fair in Unreal: export the whole fairgrounds and Midway as 200 m tiles and import them, counted against the web
T-4875 — Voice more people in every era and start two-part answers in under a second
T-4884 — 1933 photo comparisons at Shedd, Havoline and Sinclair, refine lantern, crown and garden ledges
T-4885 — 1933 fair foregrounds, clear registered landmark views and refine the photographed café and rail display
T-4886 — 1933 arrivals and shoreline, check the viaduct and dry approaches against the photographic audit
T-4894 — 1933 National Poultry Council, place the two reconstructed exhibition sheds from the local Newberry photo fit
T-4895 — 1871 interiors — finish the material pass across all fourteen landmarks and verify the walkable rooms
T-4899 — Furniture P0 F01 — Fix the review cameras and source comparisons
T-4900 — Furniture P0 F02 — Repair the Windsor and Meeks chair geometry
T-4901 — Furniture P0 F03 — Keep appliance identity and dimensions through fallback
T-4902 — Furniture P0 F04 — Establish performance and loading budgets
T-4903 — Furniture P1 F05 — Make wood, upholstery and enamel respond to light
T-4904 — Furniture P1 F06 — Light and furnish two rooms at human scale
T-4905 — Furniture P1 F07 — Help visitors find a piece by everyday language
T-4906 — Furniture P1 F08 — Compare, inspect and record a decision
T-4907 — Furniture P1 F09 — Return from an object to its exact place
T-4908 — Furniture P2 F10 — Give repeated rooms individual identities
T-4909 — Furniture P2 F11 — Reuse existing models and extend earlier plans
T-4910 — Furniture P2 F12 — Build a source-led acquisition and rejection process
T-4911 — Furniture P2 F13 — Validate the complete visit
T-4918 — Give Charles Nelson's 1904 story a natural recorded voice in Talk
T-4919 — 1893 downtown — check the last four addresses at South Water, Michigan, Madison and Van Buren
T-4920 — 1893 Prairie Avenue — review the remaining 1904 exteriors and fill verified gaps after the Pullman estates
