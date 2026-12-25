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
T-4009 — Bring the 1871 downtown natural phone memory walk below 900 MiB on the public-facilities build
# Owner, 2026-12-12 (thread "List unfinished leftovers from past work": "file all these tickets ... put them in queue and start working them in parallel"): T-4163, T-4164, the speed and memory leftovers.


# --- 9. LOOP IMPROVEMENTS — operations: the loop's own tooling (lap, claims, merge, gates, tickets). Owner, 2026-10-20: right under
T-4390 — Animate 1933 fair ride attendants and lagoon crews at work
T-4504 — People review: check six merged people changes by eye and on devices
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
T-4292 — People H06 — Keep multiple nearby faces sharp
T-4293 — People H07 — Prepare a person before the camera arrives
T-4294 — People H08 — Prove a close-up head and outfit together
# Measure cost, check provenance and build reference motions
T-4325 — People H40 — Reduce animation stalls on busy streets
T-4326 — People H41 — Audit draw calls, mesh levels and memory
# Faces, speech and hair
T-4295 — People H09 — Fit head shape in profile and expression
T-4296 — People H10 — Raise usable face texture resolution
T-4297 — People H11 — Make skin respond to light as skin
T-4298 — People H12 — Seat and light the eyes correctly
T-4301 — People H15 — Drive lips from timed sounds
T-4302 — People H16 — Rebuild hairlines, moustaches and sideburns
# Body, hands, costume materials and transitions
T-4306 — People H20 — Improve shoulders, wrists and weight-bearing joints
T-4308 — People H22 — Correct collars, cuffs, ties and apron edges
T-4309 — People H24 — Differentiate wool, cotton, silk, felt and leather
T-4313 — People H28 — Fix confirmed landing and release errors
# Handoffs, lighting, regression tests and the Prairie encounter
T-4323 — People H38 — Connect people to pavement and interiors
T-4329 — People H44 — Automate visual and motion regression checks
T-4330 — People H45 — Prove one complete street encounter
# Extend the approved approach to the wider cast
T-4299 — People H13 — Move eyes, lids, head and shoulders together
T-4303 — People H17 — Preserve hair under motion and hats
T-3553 — Finish people's clothing: no breakthrough in motion, better collars and seats, the six-role wardrobe reviewed beside period photographs, coat tails that sway
T-4311 — People H26 — Fit seated riders and passengers
# Terrain, tasks, distant movement and interactions
T-4315 — People H30 — Plant feet independently on real ground
T-4317 — People H32 — Connect work, idle and locomotion
T-4319 — People H34 — Smooth distant poses and card movement
T-4320 — People H35 — Anticipate other people and transport
T-4321 — People H36 — Stage entrances and exits continuously
# Temporal quality and performance under load
# Groups, weather and final certification
T-4322 — People H37 — Make groups respond to one another
T-4328 — People H43 — Add weather and wear by material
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
# BLOCKED-TECH T-1407 (opened 2026-09-19, META) — The crews of the vessels in port and the harbour-works gang seated, once a committed source gives a schooner her comp…
#     waits: a committed source giving an 1830s Great Lakes schooner her complement, and the Chief Engineer's 1835 harbour-works report. Neither is in the corpus.
# BLOCKED-OWNER T-3957 (opened 2026-11-30, PIPELINE) — Sign and notarize the Mac preview with the owner's Apple Developer ID, so a downloaded app opens with a normal double-c…
#     waits: The owner's Apple Developer Program membership and Developer ID certificate (his Apple ID)
# BLOCKED-TECH T-3958 (opened 2026-11-30, PIPELINE) — A Windows PC build of the Unreal preview: Google Cloud Windows build VM, cooked Win64 package, zipped and uploaded besi…
#     waits: Unreal on Windows: the owner's Epic account linked to GitHub (EpicGames org invite) or his Epic launcher sign-in on the build VM; Mac/Unreal thread
T-4407 — 1893 transport — finish Moving Sidewalk transfers and fare, steamship deck access and rider checks
T-4454 — Audit the 1933 fairgrounds and surrounding Chicago against period photographs and rank the remaining gaps
T-4530 — 1871: Keep Lake Street shop signs clear of upper windows on phones
T-4531 — 1871: Replace boxy cabs and the omnibus outside Great Central Depot
T-4533 — 1871: Break up repeated tree crowns and soften the Seminary lot edge
T-4534 — 1871: Check for visible detail changes on a continuous walk from State and Madison to the river

# --- EPICS — owner promotion before implementation.
T-4529 — 1871 interiors — compare rooms to period references and prioritize realism fixes
T-4586 — Draw the 1871 table oil lamp, gas wall bracket and hanging lamp from collection pieces
T-4571 — 1933 surfaces round 7: wall streaks, plaza crack lines, lit-glass patchwork, ballast, giant wood grain, flat roads
T-4572 — 1933 round shapes round 7: cars close up, IC coaches, Travel and Transport drum, Victory Monument, merry-go-round
T-4573 — 1933 South Side round 7: block interiors, alleys, front walks, storefronts, lit windows and street lamps, people
T-4574 — 1933 fair landmarks round 7: North Entrance pylons, Chrysler, Sky Ride bases, Central Station, Hall of Science court
T-4575 — 1933 fair life round 7: Midway bustle, vendors, 23rd St arrivals, lagoon boats, Midway lights at night, phone crowd
T-4589 — 1933 vehicles round 8: lot cars close up on phones, drivers and passengers as people, glazed windows
T-4590 — 1933 north approach round 8: North Entrance from the spawn, Central Station arcade, Grant Park trees, rail yards, viaducts
T-4591 — 1933 museums and courts round 8: Field, Shedd, Adler, Soldier Field, Hall of Science court, planting
T-4592 — 1933 Northerly Island round 8: Hollywood, Electrical group, Enchanted Island, island halls
T-4593 — 1933 Midway and villages round 8: show fronts, rides, Paris, Belgian Village, lit signs
T-4594 — 1933 south end and central halls round 8: Chrysler, General Motors, Travel and Transport, exhibit halls, pavilions
T-4595 — 1933 light and air round 8: dusk at 7:45, moonlit night, haze
T-4596 — 1933 South Side round 8: parkways, stoops, shop fronts, billboards, Light tier yards
T-4597 — 1933 fair life round 8: crowds as photographed, rolling chairs in use, sellers from the sources, phone crowd
T-4598 — 1933 water and shore round 8: lagoon banks, landings, reflections, Sky Ride, lake front
T-4577 — 1871 stables, lofts and works furnished with drawn pieces (stalls, feed boxes, carriage, racks, work tables, furnace)
T-4578 — 1871 house furniture drawn from the collection: beds, bureaus, washstands, tables, clock, range, sink
T-4580 — Draw the 1871 churches', court's and halls' pews, pulpit, benches and long tables
T-4599 — Draw the 1871 churches' altars, pulpit, altar rail, font and organ case in place of plain blocks
T-4581 — Draw period patterns on carpets, rugs, curtains, covers, coverlets, prints and shades
T-4583 — Furnish the Glessner house rooms: open its main first-floor rooms and place the wing chair and partners desk
T-4585 — Open the 1812 houses and fort quarters to walk into and furnish them with drawn 1812 pieces
T-4587 — 1871 shops and bars: drawn counters, back bar, show case, shelves, barber chair, scales (repeating bays for long runs)
T-4588 — 1904 Prairie Avenue house furniture leftovers: centre table, settee, rocker, hall stand, nursery pieces, failed retries
T-4600 — 1933 Midway villages round 9: Belgian Village and Moroccan Village on their Sanborn plots
T-4601 — 1933 Northerly Island halls round 9: Foods and Agriculture, Dairy, States, Federal, Horticulture
T-4602 — 1933 central mainland halls round 9: General Exhibits, Illinois Host House, Hall of Religion, American Radiator, Soldier Field
T-4603 — 1933 south end round 9: Home Planning, Johns-Manville, Air Show, Chrysler pool, rail exhibit trains
T-4604 — 1933 history group round 9: Fort Dearborn, the Lincoln group, Wigwam, Sinclair rock
T-4605 — 1933 lake shore and Sky Ride round 9: beach, sea wall, lake side of the island, towers, stations, rocket cars
T-4606 — 1933 walks and Go to round 9: every named walk passable, every stand facing a front
T-4607 — 1933 people round 9: the crowd reads as 1933, not 1900
T-4608 — 1933 planting and grounds round 9: beds, hedges, lawns, trees and seats across the fair
T-4609 — 1933 phone cost round 9: what rounds 7 and 8 added, measured and trimmed
T-4610 — 1933 Lake Shore Drive: the lakefront drive as it stood in 1933, north of the Field Museum and beside the fair
T-4611 — Shadows turn saturated blue on pale paving and near black on walls in 1893, 1933 and 1871
T-4612 — 1893 water is a flat sheet with no reflections, ripples or wakes, and the lawn meets it in a hard line
T-4613 — From the air in 1893 and 1871: flat slab roofs, palm-like trees, heavy haze and a patterned lake
T-4614 — People walk through the camera at start points and stops, and fade in as checkerboard figures
T-4615 — 1893 Court of Honor: Music Hall and Casino boxes, dark stone infill panels, the Manufactures south portal, annexes and the Terminal yard
T-4616 — 1893 south grounds: La Rábida, the Cliff Dwellers, Krupp, Shoe and Leather and the elevated terminal are placeholders
T-4617 — 1893 lagoons and north grounds: entrance canopies, Haiti, the west-row state buildings, the Fine Arts annexes and the lawn east of Government
T-4618 — 1893 Midway buildings: the Illinois Central viaduct, Venice and Murano, blank navy panels, Street in Cairo and the castle block
T-4619 — 1893 Midway rides and shows: the Ferris Wheel car, the Ice Railway, Buffalo Bill's arena, the balloon park and the empty lots
T-4620 — 1893: the fair stands in an empty plain, with Hyde Park, Woodlawn and the blocks beside the Midway as bare grass
T-4621 — 1893 surfaces: featureless plaza paving, flat doors and windows, stone that speckles close up
T-4622 — 1893 after dark: hall roofs glow as slabs, the illumination is thin and Midway fronts stay daylit
T-4623 — 1933 South Side landmarks: Quinn Chapel, Olivet Baptist, the Coliseum and Michael Reese wings are untextured
T-4624 — 1933 leftovers outside rounds 7 to 9: the west fence, the Italian and Edison banks, blank backs, the Leif Eriksen ring and the Florida house recess
T-4625 — 1871: the blocks west of the river near Jackson and Canal Streets are flat grey slabs
T-4626 — 1871 downtown fronts: barn-board streaks, windowless side walls, blurred wall signs and the Adams House
T-4627 — 1871: lawn inside the downtown blocks, and working-class streets that look freshly painted
T-4628 — 1871: the O'Leary cottage, barn and cows need proper models
T-4629 — 1871 landmarks: SS. Peter and Paul, the McCormick works, the rolling mill, the Great Central Depot, the old cemetery and the Tribune start point
T-4630 — 1871 river and lake front: the ball grounds, the river-mouth warehouse and dock wall, the Lake Park shore and the Sands
T-4631 — 1871 fire: daytime clouds in the night sky, a flat orange band from the air, ribbon smoke, walls that ignore the firelight and a clean burnt district
T-4632 — 1871 interiors: sunlit floors blown out to pure white, tilted door leaves and floating objects
T-4633 — 1893 Buffalo Bill's Wild West matched to its 1893 sources: Native performers, cast, acts and camp
T-4634 — 1933 motor row round 10: Chrysler pool, Travel and Transport dome, General Motors tower
T-4635 — 1933 museum campus and north end round 10: Shedd Aquarium, Field Museum, Adler, the bridges, the lunch rooms
T-4636 — 1933 life round 10: people in the village courts, at the beach, on the bridges and at the South Side landmarks' doors
T-4637 — 1933 checks and phone round 10: the red 1933 tests green and gated, Light under its triangle figure
T-4638 — 1933 after dark round 10: the villages, the fort, the trains, the shore and the drives at night
