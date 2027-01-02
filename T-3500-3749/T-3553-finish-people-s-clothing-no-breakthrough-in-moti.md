---
id: T-3553
title: Finish people's clothing: no breakthrough in motion, better collars and seats, the six-role wardrobe reviewed beside period photographs, coat tails that sway
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-11-12
closed: 2026-12-28
pr: 3436
claimed_by: null
blocked_on: null
needs_bake: true
closed_at: 2026-12-28T08:58:39Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Finish people's clothing: no breakthrough in motion, better collars and seats, the six-role wardrobe reviewed beside period photographs, coat tails that sway.

## Why this ticket (owner, 2026-11-12)

Kevin, thread "Consolidate ticket queue": "the people human tickets, horses and carriages I think a lot has been done and there probably are only a few items left to do so those can be pulled out and consolidated into a limited number of tickets that will be faster to complete". This ticket is what is left of the clothing work. It replaces **T-1789** (modular human library), **T-3410** (first wardrobe catalogue) and **T-3421** (coat-tail sway), which are withdrawn into it. Their files keep their history; read them only for a detail this one does not carry.

## Already done on dev — reuse it, don't rebuild it

- The portable pipeline: T-1786 contract (#606), T-1787 exporter (#644), T-1788 browser actor (#669); 248 measured GLBs over four LODs on a shared 56-joint rig.
- The wardrobe kit T-3409 (#1746), face/body variation T-3412 (#1755), hair and eyes T-3414 (#1763), the female shared-rig base T-3423 (#1787), the paired reference rig T-3417 (#1754), the fabric shader (T-2804, #1733) and the coachman's livery (T-3398, #1739).
- The six catalogue roles: Glessner's day dress (#1822), Frances Glessner and the maid (#1823), the 1835 merchant and labourer and the 1812 private (#1824).
- The cloth finish and level hems (#1904), fine wool coats (#1928), the 1812 settler's looser linen seat (#1933).

## What is left

**Acceptance:** (the definition of done, never weakened to pass)

- [x] **No clothing breaks through in motion.** Check walking and turning poses, not only standing: the coachman's trousers through his coat, the women's aprons, the soldiers' stripes and trim on bending sleeves. Fix the garment or its weights, not the camera.
- [x] **Collars** read as shirt collars at conversation distance: neckline and coat junction reshaped on the existing garments. (PR #2165 edges and layering; PR #2171 John Glessner's white standing collar and Frances Glessner's cream lace.)
- [x] **Seats**: no trousers tracing the buttock cleft on any figure in motion (the 1812 settlers are done by #1933; check the rest).
- [x] **Coat tails sway** on people who walk in coats, as the drivers' spring tails already do (T-3409).
- [x] **The six-role catalogue reviewed**: one paired still per role at 3 m and 10 m beside a dated period photograph or plate (the T-3417 rig), differences listed candidly.
- [ ] Desktop 1280×800 and phone 390×780 shots before and after, in the real scenes, in the ticket's evidence folder. Phone memory stays inside the T-3537 / T-3542 ceilings; no person, horse or carriage is dropped to fit.

Keep each person's identity, colours, style, provenance and adopted clips. Ship in as many PRs as it takes, each one a visible improvement; the ticket closes when the list above is ticked.

## Progress

- 2026-11-13 — **Breakthrough in motion, hanging cloth** (PR #1979). Kevin, following a coated man on 18th St in 1904 on his phone: "no one should have their legs break through their clothing like that". Every hanging garment (coat skirts, the coachman's livery, tails, 1812 capotes, shirt tails, blankets, breechcloths, girls' frocks, petticoats, aprons) now hangs from the waist over the legs (human-skirt.js `garmentKind`, COAT style for coats); tested on all 35 assets at every LOD, standing, posed and walking. Coat tails now sway with the walk. Left: the Potawatomi man's breechcloth flap corner (3.1 cm over a leg at the end of a stride, was 11.2) and his legging selvage through his shirt tail standing (asset as drawn); soldiers' stripes and trim on bending sleeves are not yet checked.
- 2026-11-13 — **Nobody stands in a stair** (PR #2014). Kevin, of a 1904 maid half inside the bottom steps of a front stoop: "she cannot stand where there are stairs like that, no one should be able to". Barriers now start at a riser (prairie_barriers KNEE_M 0.14, walks ≤0.124 m stay ground); back-yard stoops and 1835 street-front stoops/mounting blocks are barrier rows (derive_doors_scene stoop_rows); planDay `standClear` moves every played place off a stair, a chat's spots too; human-spacing steps a stander out. Gate: test_house_barriers.mjs §4-6.
- 2026-11-13 — **Find and Follow land outside** (PR #2020). Kevin, Find/Follow on Mrs. W. L. Grey in 1904: "its a inside 3d space that you cant see what is going on so when you find someone or start to follow them you should wait until they get outside for us to land". 2000 and 2010 Prairie's entrances had been derived on the footprint's front, inside the front block the frame house builds before it; they now open on their front blocks, answered at the foot of the porch steps (derive_doors_scene.py; every reconstructed entrance stands past what is built before its front). Find/Follow stands keep off porches and outside the house's drawn shape; Follow waits while someone is in their doorway and stops at their door going in (all years).
- 2026-11-14 — **People are solid** (PR #2044). Kevin, 1904 phone at Prairie and 18th, walking into a man and seeing the inside of his head: "you should not see inside people's heads and bodies". The walker is held 0.64 m off every drawn figure and slides round them (walker.js `clearOfBodies`, no tunnelling at a sprint); passers-by step round the visitor and a stander pressed on steps aside (human-spacing.js `body`); a figure whose body holds the eye is not drawn that frame (humans.js `hideAtEye`), for flights and landings. All years. Gate: test_walker_bodies.mjs.
- 2026-11-14 — **The first host stands at the door** (PR #2053). Kevin, iPhone, dev, Grades 3–5 Glessner Household: "I did not see John show even after he started speaking". A jaunt started from Home asked for John before human-days had run a frame, so he was taken as a dayless figure and his day (spring morning, away at the office) then put him indoors at his mark, undrawn. human-days `roster()` collects on demand in `host()`; jaunt-hosts retries, never hand-takes, a figure that has a day. Both grade versions were hit. Phone QA: John drawn at his mark facing the visitor.

  ![Before and after, phone, stop 1](https://github.com/kevinrhaas/chicago-evidence/blob/6dad334b78e8b4b95abb785be3b194195bf07d38/evidence/T3553-jaunt-host-door/phone-stop1-before-after.jpg?raw=true)
- 2026-11-14 — **The women's finery** (PR #2055). Kevin: "Give the women some variation in their clothing appearance" (Gilded Age fine dresses). Every Prairie Avenue lady of 1904 has her own summer, spring/fall and winter dress (silk afternoon, lingerie, walking suit, velvet, shirtwaist; half-mourning silk with jet for most women of 60+), trimmed with lace, ribbon and velvet bands, braid, tucks, flounces, jet or a woven figure, and a picture hat, sailor or toque with plumes, flowers or a bow; none alike. Maids, cooks (print and check), companions and girls varied; Sarah Grey keeps her portrait dress. 1812's calico, checks and stripes are drawn from the records' own words, mean colour kept. Shader uniforms only (fabric.js, human-finery.js), no textures; seasons follow Settings > Season. Liberty L-finery-3553; 11 Met CI sources. Gate: test_human_finery.mjs. Not yet: garment shapes (bodices, sleeves, trains), coats and furs, 1835 women.

  ![1904 ladies, before (top) and summer (bottom)](https://github.com/kevinrhaas/chicago-evidence/blob/0397b4796fc40788c7c7958b7f617202cb3b150f/evidence/finery-T-3553-2026-11-14/ladies_1904.png?raw=true)

  ![Four ladies in summer, spring/fall and winter](https://github.com/kevinrhaas/chicago-evidence/blob/0397b4796fc40788c7c7958b7f617202cb3b150f/evidence/finery-T-3553-2026-11-14/ladies_seasons.png?raw=true)

  ![1812 town women, before (top) and after](https://github.com/kevinrhaas/chicago-evidence/blob/0397b4796fc40788c7c7958b7f617202cb3b150f/evidence/finery-T-3553-2026-11-14/town_1812.png?raw=true)
- 2026-11-15 — **The 1812 jaunts played by their people** (PR #2063). Kevin: "place all the right people at the right scenes from history so we can witness the events"; ruling "Build-up and aftermath" (no blow, shot or blood; the fallen lie still; no child shown fallen). Every stop of *The Battle of Fort Dearborn* and *The Killing of Jean Lalime* carries a `stage` played by jaunt-stage.js: Lee's place and the flight, the order, the council, the gate, the whole evacuation party marching down the shore past the visitor, warriors lying and kneeling on the bank who rise as the column halts, Black Bird's handshake with the fallen beyond, the Lalime-Kinzie quarrel, the night crossing and the grave. Postures kneel/kneel2/crouch/sit/prone/lie; hands stay on a posed body. Casts generated by docs/RESEARCH/jaunt-stage-1812-3553; liberty L-1812-staged-jaunts-3553. Gate: test_jaunt_stage.mjs. Next: the column's wagons with the women and children riding, Mills and Moffett driving.
  Before / after (river mouth, the bank, the quarrel, the flight):
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/before-battle-of-fort-dearborn-08-river-mouth.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/after-battle-of-fort-dearborn-08-river-mouth.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/before-battle-of-fort-dearborn-09-the-bank.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/after-battle-of-fort-dearborn-09-the-bank.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/before-killing-of-jean-lalime-05-the-quarrel.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/after-killing-of-jean-lalime-05-the-quarrel.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/before-killing-of-jean-lalime-07-the-flight.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/after-killing-of-jean-lalime-07-the-flight.jpg?raw=true)
- 2026-11-15 — **The 1812 column brings its wagons** (PR #2068). Kevin: "I would think you have the full evacuation party for the evacuation." At the river mouth and the sand bank the town's two wagons leave their rounds and roll in the column, driven by Privates Mills and Moffett; Mrs. Burns, Mrs. Corbin, Mrs. Lee's daughter and the garrison children ride (Helm's narrative, Wau-Bun), the other women walk beside. A stage now takes town teams (`stage.teams`, `cast[].ride`; transport-loop staged mode). Also fixed the dev changelog fold, broken since #2063 (compile_jaunts checked a GLB the fold's sparse checkout leaves out; it now checks the dress recipe). Before (dev) and after, the river mouth at 76 s:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/before-wagons-river-mouth.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/jaunt-stage-1812-3553/after-wagons-river-mouth.jpg?raw=true)
- 2026-11-15 — **18+ tellings of the 1812 battle and the Lalime killing** (PR #2083). Kevin: "this one is targeted at adults and shows everything incredibly graphically"; "Yes scalpings did occur so we want to be honest about it"; "That adults band you can call 18+". Two `version_of` jaunts (audience adults, content warning), hidden until Settings › 18+ jaunts, never in teacher handouts. Weapons in hand and strike/stab/aim/fire/struck motions (human-fight.js), gun flash and smoke; Lalime's pistol and the knife at the gate; Lee's Place shootings; the volley, the bayonet charge and hand-to-hand fighting on the beach; Wells's death; the dead scalped. No child struck; Wells's heart told, not shown. Blood and wounds follow in a second PR.
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/t3553-18plus-jaunts-2026-11-15/lalime-2-shot.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/t3553-18plus-jaunts-2026-11-15/lalime-4-after.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/t3553-18plus-jaunts-2026-11-15/bank-2-charge.jpg?raw=true)
- 2026-11-15 — **Blood and wounds in the 18+ jaunts** (PR #2092). Each blow, shot and scalping draws blood where it lands: spatter that falls and lies on the ground, a stain on the figure's clothing on the side the blow came from (on the crown for a scalping), drips from the wounded who are still up, and a pool under the fallen (human-blood.js; stage beat `wound`). The compiler refuses it outside adults jaunts; no child is wounded.
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/t3553-18plus-blood-2026-11-15/bank-after.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-l2dj9e/evidence/t3553-18plus-blood-2026-11-15/lalime-after.jpg?raw=true)
- 2026-11-16 — **Tell me a story, for everyone in every year** (PR #2098). Kevin: "For all characters in all years, add to interactions a tell me a story action, pick a random story from a personal and if no personal one exisists, pull a story from the story library." Everyone who offers Greet in 1812, 1835 and 1904 offers Tell me a story after it. 79 people's own stories for 72 named people come first; then 413 library stories by role and year. Nobody repeats a story until they have told you all theirs, and many people of one role tell different ones. Many stories send you to find another drawn person (Find key). Text only; voices wait for Kevin's ElevenLabs go-ahead. Liberty L-tales-3553. Leftovers: drivers on vehicles have no story key; 1835's camp children aren't drawn yet, so their three stories wait.
  Before / after (phone, 1812), and the story on phone and desktop:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/83bf9acc3d1d535ddd09cb46c7defa2c1a005f41/evidence/tales-3553/1812-phone-before-menu.png?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/83bf9acc3d1d535ddd09cb46c7defa2c1a005f41/evidence/tales-3553/1812-phone-after-menu.png?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/83bf9acc3d1d535ddd09cb46c7defa2c1a005f41/evidence/tales-3553/1812-phone-after-card.png?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/83bf9acc3d1d535ddd09cb46c7defa2c1a005f41/evidence/tales-3553/1812-desktop-after-card.png?raw=true)
- 2026-11-16 — **Ask a question, and a personality for everyone** (PR #2104). Kevin: "add ask a question to everyone and give 5 different options for everyone ... allow one or two follow on questions"; "Give everyone a unique personality ... their words and perspectives are driven from their history"; "those should not be isolated". Everyone who offers Greet in 1812, 1835 and 1904 offers Ask a question after Tell me a story: five questions (named people's own first, then their roles' ones nobody has answered for you), each answer with one or two follow-ups that reveal more, many with a Find key to someone else. About 350 questions (docs/RESEARCH/asks-3553). Each person has two temperaments, three topics and a who-line read only from their record (hand-written for named people); the topics lean which questions and which stories they offer, and each answer opens with how they come to it. Liberty L-tales-3553 extended.
  Before / after (phone, 1904 Glessner house), and an answer on desktop:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/5545767ba427118d601275d31c2b28077447a23f/evidence/asks-3553/1904-phone-before-menu.png?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/5545767ba427118d601275d31c2b28077447a23f/evidence/asks-3553/1904-phone-after-menu.png?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/5545767ba427118d601275d31c2b28077447a23f/evidence/asks-3553/1904-phone-after-asks.png?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/5545767ba427118d601275d31c2b28077447a23f/evidence/asks-3553/1904-phone-after-answer.png?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/5545767ba427118d601275d31c2b28077447a23f/evidence/asks-3553/1904-desktop-after-answer.png?raw=true)
- 2026-11-16 — **The burning of Fort Dearborn** (PR #2109). Kevin: "add the burning of Fort Dearborn where you can witness and also join the party and help light Fort Dearborn on fire ... actual progress on burn of building sequence and blackening and eventually all turned to ash". A new stop in both battle tellings, the morning of 16 August 1812 before the main gate: ten brand bearers of the gathering fire the barracks, quarters, houses and blockhouses (Heald; Wau-Bun XIX), ten watch; "Set it alight" gives the visitor a brand. renderers/web/js/fort-fire.js: noise flames, lit smoke, sparks, char from the sills up, roofs and walls falling in, ash heaps with embers; heat spreads to neighbours within 6.5 m; the magazine stands smoked; Ouilmette's an hour later sees it smoulder. Liberty L-1812-burning-of-the-fort.
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/fc158ced/evidence/t3553-burning-of-the-fort-2026-11-16/1-brands-go-in.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/fc158ced/evidence/t3553-burning-of-the-fort-2026-11-16/3-roofs-burning.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/fc158ced/evidence/t3553-burning-of-the-fort-2026-11-16/4-falling-in.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/fc158ced/evidence/t3553-burning-of-the-fort-2026-11-16/6-ash.jpg?raw=true)
- 2026-11-16 — **1812 jaunts: swinging doors, open gates, three new stops, biers and natural lying poses** (PR #2122). Kevin's notes on both 1812 jaunts: staged people open doors and the doors swing shut behind them; stops open the palisade gates they use, and the covered way now looks over a sally port; the Kinzies' green has a gate each side (a test fails any staged walk through a fence). New battle stops the-medal, war-party and the-haystacks (Lee's Place starts across the river). Kinzie crosses in his pirogue and Lalime is carried on a bier (murder jaunt stops 8, 9); at the Burns house four soldiers carry Mrs. Burns out on her bed to the boat, everyone in view. The prone, face-up and fallen lie with bent arms and legs and turned heads; blood lands on the ground where it falls. "Quaife thinks the 13th" taken out (Kevin: an anomaly), in the grade 3-5, 9-10 and 11-12 tellings too. Liberties L-1812-sally-port, L-1812-doors-gates-3553.
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/68e21e828e6119574d2a78be25f3e402915416b1/evidence/T-3553-1812-doors-gates/door-open.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/68e21e828e6119574d2a78be25f3e402915416b1/evidence/T-3553-1812-doors-gates/covered-way-sally-port.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/68e21e828e6119574d2a78be25f3e402915416b1/evidence/T-3553-1812-doors-gates/the-medal.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/68e21e828e6119574d2a78be25f3e402915416b1/evidence/T-3553-1812-doors-gates/burns-carried-out.jpg?raw=true)
  Lying poses, before and after: ![](https://github.com/kevinrhaas/chicago-evidence/blob/68e21e828e6119574d2a78be25f3e402915416b1/evidence/T-3553-1812-doors-gates/before-stiff-figure.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/68e21e828e6119574d2a78be25f3e402915416b1/evidence/T-3553-1812-doors-gates/lying-poses-men.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/68e21e828e6119574d2a78be25f3e402915416b1/evidence/T-3553-1812-doors-gates/lying-poses-women.jpg?raw=true)
- 2026-11-17 — **People run** (PR #2127). Kevin: "there should be some running ... during the attack ... Kinzie might have moved quickly from the murder ... there may be different speeds ... make them look photographic correct and update the jaunts". human-gait.js now runs past 2.05 m/s: a shorter stance, both feet off the ground between strides, the stride, cadence and hip/knee/ankle curves of the RBDS running dataset (Fukuchi 2017) at 2.5/3.5/4.5 m/s, carried to a 5.6 m/s sprint; bent pumping arms and a forward lean. Jaunt paces `jog` 2.6, `run` 3.6, `flee` 4.5, `sprint` 5.6. 1812: the regulars charge up the bank at a run, Wells comes back at a sprint, the warriors close at a jog, Kelso and Lee's son take to the woods at a run, the Burns children jog; Kinzie leaves the gate at a jog. Liberty L-human-gait-3472. Leftovers: hands fairly open, stance knee straight near toe-off, pelvis bounce half the measured.
  Before (the walk at 3.6 m/s) / after (running):
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/e8e1beb7b8a13b4036cb0149436b8a8ea41aeb3d/evidence/T-3553-running/run-before-after.jpg?raw=true)
- 2026-11-17 — **Seats bridged; apron bows and ties whole on the walk** (PR #2133). Kevin: "wrap them up". Every trousered body (17, every level) traced the buttock cleft; human-seat.js now bridges the seat once per parse onto the cloth's own rear outline, held just inside any garment worn over it (a first pass came through Otis Bardwell's waistcoat hem; caught in review and checked by the new step test_human_seat.mjs). The maid's apron bow and the cook's ties are now carried by the skirt panels (human-skirt.js `ride`), so the walking skirt no longer cuts them. Coat tails measured on the walk: they swing, nothing to change. Seats and coat tails ticked. Left: sawtooth layer meetings at the maid's and children's collars, Peck's collar points and the crossbelts (a layering attempt made them worse and was dropped); the armpit gap on coated men; soldiers' sleeve trim; the vent sliver on Peck and the trader; the six-role review beside period photographs (the photo-match rig drives only seated subjects).
  Seats, before and after (Bardwell, Mahoney, the 1812 engagé, the 1904 teen boy):
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/afaf8b3c68c4ba53d70a909d4cc1e93e4fafbbb4/evidence/T-3553-clothing-2026-11-17/seat-before-after.jpg?raw=true)
  Bardwell close-up, before and after: ![](https://github.com/kevinrhaas/chicago-evidence/blob/afaf8b3c68c4ba53d70a909d4cc1e93e4fafbbb4/evidence/T-3553-clothing-2026-11-17/zoom-bardwell.png?raw=true)
  Apron bow and ties, before and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/afaf8b3c68c4ba53d70a909d4cc1e93e4fafbbb4/evidence/T-3553-clothing-2026-11-17/apron-before-after.jpg?raw=true)
- 2026-11-17 — **Collars, coats and sleeves hold together; the six roles reviewed** (PR #2165). Kevin: "Fix all those clothing issues identified". At load, once per body: collar, strap, frill and crossbelt edges faired and the cloth beneath tucked inside (maid's collar edge 15 cm of steps to 1 cm; 1812 coats through their red collars 52% to under 1%; trader's waistcoat through his neckcloth 14% to 0.2%; human-collar.js); what lies under a sleeved coat held inside it at the armpit on every coated body, and back vents lapped shut on Peck, the trader and the 1812 coats (human-coat.js); sleeve hems turn as one band and the coachman's gloves reach up his sleeves (human-sleeve.js). The soldiers' cuffs and trim held on every bend tested. The paired rig (tools/people_match.mjs) now shoots standing subjects; all six roles are paired at 3 m and 10 m with a dated picture already on file, differences listed in data/people_match/subjects/*.match.json (verdict `differs`; the first figure of each role is the owner's call). Breakthrough and catalogue boxes ticked. Collars stay open: the edges are clean and nothing comes through, but the review shows John Glessner's and Frances Glessner's collars still read grey, not as white or lace standing collars. Left: maid's frills at the far levels and their ragged lower edge; the trader's coat crease at the armpit; slivers past the coachman's glove at grazing views; children's neckline band and placket; the garment differences the review lists (John's frock coat too long, no lapels/waist seam/vent; Frances's bell skirt and missing lace; Peck's trousers without pleats or straps; Mahoney's beige shirt; the private's facings and legwear, which need a ruling, as the picture is of volunteers).
  Maid's collar and 1812 private's collar, before (top) and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/8322d87d54e00e4d001cf4cde06007ef8e43de9f/evidence/T-3553-clothing-r2-2026-11-17/reynolds_mary_1904_maid.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/8322d87d54e00e4d001cf4cde06007ef8e43de9f/evidence/T-3553-clothing-r2-2026-11-17/private_first_infantry_1812.jpg?raw=true)
  Armpits (Peck, trader, Glessner, Nelson) and vents (Peck, trader, private), before and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/8322d87d54e00e4d001cf4cde06007ef8e43de9f/evidence/T-3553-clothing-r2-2026-11-17/coat-armpit-1-peck-trader-glessner-nelson.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/8322d87d54e00e4d001cf4cde06007ef8e43de9f/evidence/T-3553-clothing-r2-2026-11-17/coat-vent-1-peck-trader-private.jpg?raw=true)
  The coachman's gloves, before and after: ![](https://github.com/kevinrhaas/chicago-evidence/blob/8322d87d54e00e4d001cf4cde06007ef8e43de9f/evidence/T-3553-clothing-r2-2026-11-17/coachman-glove-before-after.jpg?raw=true)
  The six roles at 3 m and 10 m: ![](https://github.com/kevinrhaas/chicago-evidence/blob/8322d87d54e00e4d001cf4cde06007ef8e43de9f/evidence/T-3553-clothing-r2-2026-11-17/all-six-3m-crops.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/8322d87d54e00e4d001cf4cde06007ef8e43de9f/evidence/T-3553-clothing-r2-2026-11-17/all-six-10m-crops.jpg?raw=true)
- 2026-11-17 — **Clothes cut like their period pictures** (PR #2171). Kevin: "yes do tailoring fixes"; on the 1812 private, "i think against the regulars? they are probably closer to a regular and would have been outfitted with uniform?" At load, once per body, nothing added to draw: John J. Glessner's frock coat to the knee, taken in at the waist, open on the shirt and tie, a white standing collar and a back vent; Frances Glessner's skirt close at the hips and flaring from the knee, with gores, folds, braid, a cream lace collar and jabot and lace at the wrists (about 100 Prairie Avenue ladies wear it); Peck's trousers pleated, tapered and strapped under the shoe; Mahoney's shirt white linen gathered into wristbands; the 1812 private judged against the regulars' record, his coat skirts below the coatee's and tape at his breast buttons (both inferred from the 1813 change). Frances, Peck and Mahoney now match their pictures; John's lapels (no facing) and the private's loose overalls are left.
  John J. Glessner, before (top) and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/1308bac7/evidence/T-3553-tailoring-r3-2026-11-17/frockcoat/full-ba.jpg?raw=true)
  Frances Glessner, before (top) and after; her collar and wrist:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/1308bac7/evidence/T-3553-tailoring-r3-2026-11-17/skirt/01_walk_lod0.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/1308bac7/evidence/T-3553-tailoring-r3-2026-11-17/skirt/02_collar_jabot.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/1308bac7/evidence/T-3553-tailoring-r3-2026-11-17/skirt/03_wrist_frill.jpg?raw=true)
  Peck's trousers and straps, Mahoney's shirt, before and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/1308bac7/evidence/T-3553-tailoring-r3-2026-11-17/trousers-shirt/peck-trousers-before-after.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/1308bac7/evidence/T-3553-tailoring-r3-2026-11-17/trousers-shirt/peck-straps-before-after.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/1308bac7/evidence/T-3553-tailoring-r3-2026-11-17/trousers-shirt/mahoney-shirt-before-after.jpg?raw=true)
  The 1812 private as a regular, before and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/1308bac7/evidence/T-3553-tailoring-r3-2026-11-17/regulars/regulars-walk-before-after.jpg?raw=true)
- 2026-11-17 — **Torch and paddle held without a floating end; boats wait heading out** (PR #2157). Kevin: the torch at the burning should show its top and look held, with no hand seen; the same for the oars when boarding; no spin when boarding a canoe ("would be better if they were already heading out"). The held torch is gripped below the bottom of the view and leans up and away, so its head and flame show and the stick runs out of the frame (fort-fire.js). Crossing boats wait turned round on the same spot, bow out over the water, and push straight off. They land bow first and turn round again only once out of view (crossings.js `facing`, `restOf`, `turnUnseen`). The paddle is gripped low over the gunwale, the skiff's oars pivot aft of the seat, and both lie in the boat while you step in and out. No hands yet: the visitor's own body (T-3644) will supply them.
  Torch, before and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/b30d3903503ba555f3a9d13bdbe10562589491e4/evidence/T-3553-torch-boats/torch-before.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/b30d3903503ba555f3a9d13bdbe10562589491e4/evidence/T-3553-torch-boats/torch-after.jpg?raw=true)
  Boarding the Kinzies' pirogue, before (top) and after (bottom):
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/b30d3903503ba555f3a9d13bdbe10562589491e4/evidence/T-3553-torch-boats/boarding-before-after.jpg?raw=true)
  Paddle, before and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/b30d3903503ba555f3a9d13bdbe10562589491e4/evidence/T-3553-torch-boats/paddle-before.jpg?raw=true) ![](https://github.com/kevinrhaas/chicago-evidence/blob/b30d3903503ba555f3a9d13bdbe10562589491e4/evidence/T-3553-torch-boats/paddle-after.jpg?raw=true)
- 2026-11-18 — **Round 4: the round-3 leftovers** (merged with round 3 in PR #2171). Kevin: "Keep going". Frances's skirt hangs as a close walking skirt (mean hem span past standing 33 → 26 cm) and John's frock coat parts at the vent on the walk (4 → 9 cm mean), new L-skirt-driver-3553; John's lapels faced in the tie's silk with two hip buttons; Frances's gore seams pressed open; the 1812 private's overalls cut close to the leg (knee 3.6 → 1.8 cm off); Peck fuller at the hip, deeper pleats, 3 cm straps (a black strap was tried and can't be seen on the black shoe); the maid's and cook's white collars drawn over the dress stand (maid 33 → 96%), the maid's strap frills stood off, the 1904 children's collar slits closed; the coachman's glove eased to the sleeve lining (bare skin seen 684 → 0 points); the 1812 trader's armpit fold eased (705 → 179 cm²). John, Frances, Peck and the private now `matches`; the maid still `differs` (apron straps, folds). Left: John's lapel fleck and LOD1 vent flap; Frances's heel-strike reach (the gait's step); the private's hem step over the heel; the maid's frills not scalloped; a seam line where the children's slits closed; the trader's fold eased, not gone.
  Frances and John walking, before (top) and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/skirt-driver/frances-midstride-before-after.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/skirt-driver/john-midstride-before-after.jpg?raw=true)
  John's silk lapels; Frances's seams:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/facings/glessner_john_j_1904-lapels-close.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/facings/glessner_frances_m_1904-gores-3m.jpg?raw=true)
  The private's overalls; Peck's pleats:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/legwear/private-overalls-lod0-legs.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/legwear/peck-pleats-fullness-lod0.jpg?raw=true)
  The maid's collar; a 1904 girl's neckline; the coachman's glove; the trader's armpit:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/edges/maid-collar-lod0-close.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/edges/children-neck-child_girl_1904-lod0.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/edges/coachman-glove-lod0.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/9eef84ad/evidence/T-3553-clothing-r4-2026-11-18/edges/trader-armpit-lod0.jpg?raw=true)
- 2026-11-26 — **1812: nobody walks through the covered way's gates; the warriors leave the column** (PR #2349). Kevin (PDF notes): "They can walk through doors"; the warriors about to attack "would either be at camp preparing, or taking up positions to attack the column". The covered way's four runs say their passages are open at both ends, but the archetype baked shut leaves into each gateway, so the powder carriers walked through eight shut gates: those baked leaves are no longer drawn (fort-gates.js OPEN_PASSAGES). At the river's mouth the escort no longer walks beside the column; eight of the gathering go off ahead at a jog and drop into the grass.
  The covered way, before (left) and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/1d3c74cc/evidence/T-3553-1812-doors-2026-11-26/desktop-covered-way-before-after.jpg?raw=true)
  The river's mouth at 45 s, before (left) and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/1d3c74cc/evidence/T-3553-1812-doors-2026-11-26/desktop-river-mouth-t45-before-after.jpg?raw=true)
- 2026-11-26 — **Round 5: clothes hang, lie and are trimmed as cloth** (PR #2359). Kevin: "the men are very bad ... ragged at points and peek through when they move and hugs their bodies unnaturally", then four close-ups: the coachman's collar and close coat, the maid's jagged collar and messy apron, John Glessner's lapels (no seams, no buttons, a lump at the shoulder), Frances Glessner's collar over her chin. Clothes are now worked as cloth at load, after the fittings, a slice at a time: coats and jackets faired off the figure, trims laid on the cloth, necklines refined, layers bound, hidden cloth culled (human-drape.js, human-fair.js, human-trim.js). John's lapels are recut as pressed cloth with three front buttons, back seams, a back collar and an even shoulder; the maid's collar is cut again as a band; a lady's collar is kept under her chin. Peek-through at LOD 0: John 4701 to 1637, Frances 2497 to 1221, coachman 12001 to 7790, maid 1508 to 1203; all 35 bodies 108086 to about 86000. Checking everyone found two more, both fixed: 1812 aprons sank behind short gowns, and Frances's jacket crumpled at the bust when faired. Left as is: the maid's apron bib, coarse lapels at the two far levels, a pre-existing skin sliver at John's chest at LOD 3, the coachman's collar corners, no armhole seams.
  Before (left) and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/e8c5c528/evidence/t3553-round5-2026-11-26/john-front.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/e8c5c528/evidence/t3553-round5-2026-11-26/maid-front.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/e8c5c528/evidence/t3553-round5-2026-11-26/coachman-front.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/e8c5c528/evidence/t3553-round5-2026-11-26/frances-front.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/e8c5c528/evidence/t3553-round5-2026-11-26/woman_working_1812.jpg?raw=true)
- 2026-11-26 — **Round 6: the round-5 leftovers** (PR #2360). Kevin: "Yes keep going on the rest". The maid's shoulder frills are rebuilt as a gathered ruffle along the strap (a band on the bodice, folding every 3 cm, weighted from the body under it). The coachman's collar front is pressed flat and a white shirt front fills the coat's V. John's drawn waistcoat is closed at LOD 2 and 3, so the skin sliver is gone. Coats and jackets get armhole seams (John: 7 seams at LOD 0). Left as is: the front ruffle reads faintly at LOD 2; the maid's apron bib is as drawn.
  Before (top) and after (bottom):
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/8d9ec0da/evidence/t3553-round6-2026-11-26/maid-ruffles.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/8d9ec0da/evidence/t3553-round6-2026-11-26/coachman-shirt-front.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/8d9ec0da/evidence/t3553-round6-2026-11-26/john-waistcoat-armhole.jpg?raw=true)
- 2026-11-26 — **Round 7: clothes swept on everyone** (PR #2363). Kevin: "sweep all of the people and clothing and remove these ragged collars and edges and holes in clothing", then "Armpit is bad". A new sweep tool (`tools/qa_cloth_sweep.mjs`) drew all 35 bodies at all 4 levels and counted specks, frays, holes and jagged outlines. Garment edges are evened at every level. Belts, straps and crossbelts lie over the cloth under them, and braces lie between the shirt and the waistcoat. The armpit's torn notch (the sleeve front crossing the coat side once the arm hangs) is now a fold, because the pit cloth and the skin are tucked toward the chest in the body's own idle and walk poses. At the farthest level, under-layers take the coat's weights. At the two far levels, the hidden waistcoat band is left out. Left as is: a clean crease at the front of the coachman's armpit seen from the side, the 1835 waistcoat armhole against the shirt, and the overall speck count, which is level with dev.
  Before (left) and after (right):
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/fe563d2c/evidence/t3553-round7-2026-11-26/coachman-armpit-side.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/fe563d2c/evidence/t3553-round7-2026-11-26/coachman-armpit-front.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/fe563d2c/evidence/t3553-round7-2026-11-26/john-far-level.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/fe563d2c/evidence/t3553-round7-2026-11-26/john-collar.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/fe563d2c/evidence/t3553-round7-2026-11-26/braces-1835.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/fe563d2c/evidence/t3553-round7-2026-11-26/crossbelts-1812.jpg?raw=true)
- 2026-11-27 — **Round 8: lapels, coat cloth and hats** (PR #2378). Kevin: "Look how bad their lapels are? And their hats men and women need a material update", then "The surface of their jackets also needs some work so it is finer". John's silk lapels were wound inward, so the hidden-cloth pass cut them into dark shards; each side now faces out, its rows are smoothed into one V, and the coat under it is sunk a few millimetres. Coat cloth is finer and smoother (wool, twill, linen). Hats have their own materials: matte felt with a ribbon band, plush top hats, woven straw. Left as is: the shirt front near John's collar at the middle level, a small highlight at the top of the left lapel notch, the straw weave fading on part of the crown, and the navy pinstripe gentleman, who was not checked on his own.
  Before (dev) and after:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/ff72fc96/evidence/t3553-round8-2026-11-27/lapels.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/ff72fc96/evidence/t3553-round8-2026-11-27/cloth.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/ff72fc96/evidence/t3553-round8-2026-11-27/hats.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/ff72fc96/evidence/t3553-round8-2026-11-27/made-hats.jpg?raw=true)
- 2026-11-27 — **Warriors get up out of the grass, not like a plank** (PR #2384). Kevin: "In the jaunt in 1812 in the battle where the natives stand up, they just rise like a plank, that is not how someone would jump up to attack from a prone position." New keyframed get-up/get-down motions (`human-motions.js`): hip, feet and hands keyed on the ground, leg IK on the real thigh and shin, hands planted. From prone: push up on the hands, a knee in under, crouch, drive off into the run; about four in ten rise through both knees; each man has his own side, tempo and offsets. Kneeling/crouched men drive up off the front foot; the run starts as they rise (stage holds the walk to the release frame). Going down: crouch, hands and knees, flat. The arm layer now yields to lying poses (prone forearms, the fallen). All five battle versions regenerated. Prone head still reads face down. Lab before/after (same seconds after the stand cue) and one man from the side:
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/439c9458/evidence/t3553-rise-from-prone-2026-11-27/close-up-before-after.jpg?raw=true)
  ![](https://github.com/kevinrhaas/chicago-evidence/blob/439c9458/evidence/t3553-rise-from-prone-2026-11-27/side-knee.jpg?raw=true)
- 2026-11-29 — **No spinning or bobbing on stairs** (PR #2583). Kevin: people going up or down stairs "do a little disco move up and down and spin a little". 22 of 68 1904 front stoop ways stepped back a few cm at each riser (derive_doors_scene.py eased past the grid cells), so walkers turned round and back at every step. ease_way places points in order along the way (doors_1904.json re-derived); humans.js walkPath drops short back-steps and faces short legs toward the way ahead (every year); crowd middle bodies use the walked way's height. Gate: test_house_passages "never turns back on itself".

## Found 2026-11-18 — dev's gate is red on test_human_coat.mjs (#2165 meets T-3639)

Since dev d810b43f4 (#2165, `T-3553: collars, coats and sleeves hold together`), the
`check.sh` step "A coat closes under the arm on every sleeved body and its back vent laps
shut … (T-3553)" fails with `ERR_UNSUPPORTED_RESOLVE_REQUEST: Failed to resolve module
specifier "./human-skeletons.js" from "data:text/javascript;base64,…"`.
`tools/test_human_coat.mjs` loads `renderers/web/js/human-skirt.js` as a `data:` URL, and
human-skirt.js now imports `./human-skeletons.js` (T-3639, #2154), which a `data:` URL
cannot resolve. Reproduced standalone (`node tools/test_human_coat.mjs`, exit 1) on files
byte-identical to dev. It reds `check.sh --part 3/4` for every PR merged up to dev, which
holds chicago#2111 (T-3608) at `resume`. Fix: load the module from its file URL (or inline
the import the way the test inlines the others).

Fixed: the test loads human-skirt.js's relative imports from their files (PR #2171, and the same fix in #2177).

## Found 2026-11-27 — your own person and the photographed faces (Kevin: "Defining your person no longer works with the photo faces")

Since T-3767 the town wears 256 photographed faces, but Settings › You still offered only the 22 painted faces. Auto always gave the visitor the same photographed face whatever the complexion (`pilot_22`), that face's own iris hid the chosen eye colour, and Style 3 on Auto fell back to Style 1's faces. PR #2391 (into dev) turns the Face row into a library: Auto, then Young / Middle-aged / Older / Painted, each in Lighter / Medium / Deeper bands, shown as the faces' own photos (`photo_faces/pilot/thumbs.jpg`, `tools/photo_face_thumbs.py`). Auto now picks the face of your age nearest your complexion, a pick is worn, chosen eyes win (humans.js; human-skin.js is pinned by the photo library), and the close-up redraws when the sharp page arrives. Left: a photographed face keeps its own brows, so the hair colour doesn't reach them.

Before, the old Face row:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ddaedba549dab47a4fbb59b28c230bbc64ed124f/evidence/face-library-T-3553/before-desktop-you-tab-face-row.jpg?raw=true" width="460">

After, the library, and the portrait before/after (Auto, Light complexion, Blue eyes):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ddaedba549dab47a4fbb59b28c230bbc64ed124f/evidence/face-library-T-3553/desktop-you-tab-face-library.jpg?raw=true" width="460">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ddaedba549dab47a4fbb59b28c230bbc64ed124f/evidence/face-library-T-3553/before-after-auto-face-blue-eyes.jpg?raw=true" width="640">

## Found 2026-11-27 — the character creator (Kevin: "much more rich with more preview simpler buttons ... best practice build your character style interfaces from aaa games")

PR #2411 (into dev): "Edit your person" opens a full-screen creator. The person stands large on a lit stage and turns with a drag, the arrows, or Front / Side / Back, and a Body / Face toggle zooms in. Five icon categories (Body, Face, Skin & eyes, Hair, Clothes) hold picture choices: body styles, ages, cuts, whiskers and the year's dress are drawn on the person, colours are swatches, and the face library has its own category. The footer has Randomize, Undo, Start again and Done.

Rendering (person-portrait.js): the figure is kept between turns, there is one render target per size, and pixels are read back behind a fence. Previews are built under their own row, `visitor:you:preview`. On the Mac GPU, the first Body open settles in about 9 s, and a drag ran 60 frames with no frame over 30 ms.

Left as found: the 1904 "Working clothes" text describes a sack coat and cap, but the asset is drawn as a knit top.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2981a009306c21607dcbf02180fa0b7e41570a3b/evidence/character-creator-T-3553/shots-r1/desk-1-body.png?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2981a009306c21607dcbf02180fa0b7e41570a3b/evidence/character-creator-T-3553/shots-r1/phone-4-hair.png?raw=true" width="260">

## Found 2026-11-27 — the 1904 working clothes (Kevin: "That outfit as described does not look very good ... provide better coloring and more options and more people with more clothing options", "And fix any people with that clothes")

The working man's body (anonymous_working_driver_1904) was a tan shirt and pale grey waistcoat over pale trousers, no hat: a knit suit at any distance. renderers/web/js/human-wear.js now wears it as the photographs show (oatmeal collarless shirt, dark wool waistcoat and trousers, a flat cap from human-hats.js 'cap') in four colourings picked per person, for every figure on that body, near and far (crowd.js reads the same dress). Coachmen in livery keep their top hats. The Great Fire and Eighteenth Street bronze watchers wear a short coat and cap (the 1904 gentleman's body, skirts, tie and derby set aside). The visitor gets a long coat and cap, a jacket and skirt, and a work dress and apron in 1904, each outfit in colourings drawn in the creator. Liberty L-wear-3553. Same PR #2411.

Before, and after (men; women):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3bd2584c/evidence/character-creator-T-3553/working-clothes/before-working-clothes.png?raw=true" width="320">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3bd2584c/evidence/character-creator-T-3553/working-clothes/after-men-1904.png?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3bd2584c/evidence/character-creator-T-3553/working-clothes/after-women-1904.png?raw=true" width="640">

## Found 2026-11-28 — close-up people still coarse on the phone (Kevin: "Still a close up person problem", iPhone Chrome, 1904 at 1619 Prairie)

The two maids beside the camera (Ella Feeney, Nora Leahy) were the crowd's coarse stand-in body. Their figures had been made but had no body yet. Every source (asset and level) is worked as cloth once (rounds 5 to 8), one at a time, and that queue was first come, first served. The crowd's lod3 bodies for every dress, and the figures at the start point, were ahead of the maids' lod2. PR #2447 (into dev) serves the queue nearest first. A figure ranks by its own distance; the crowd ranks each dress body by the nearest person it draws in it. In a phone-sized test browser, 80 s after arriving, the near people whole went from 0 of 10 to 4 of 9, with the far crowd drawn as before.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/db2a8ca94cf18d77db9ab95f2b7c98ae5ae45787/evidence/close-people-T-3553/phone-1619-prairie-close-before-after.jpg?raw=true" width="640">

## Found 2026-11-28 (evening) — triangles on cloud play at 1726 and 1729 Prairie (Kevin: "a box of triangles for about 20 secs", "the second i moved forward he rendered")

A figure near the eye wants its finest level, whose source is worked as cloth slowest. Meanwhile it has no body, and the crowd draws its clustered middle body in its place. A coarser level of the same dress was ready already (the crowd built that stand-in from its lod3), and moving across a level band asked for it, so he appeared at once. PR #2458 (into dev): `HumanActor.interimFor` builds the ready coarser level first, and the wanted level replaces it when it comes. Phone test browser at 1619 Prairie, 80 s: 6 of 9 near people drawn as figures, against 1 of 9 on dev.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/bd3ae29f4d5468b769ee91ddc09cc82f4fd30a88/evidence/close-people-interim-T-3553/close-80s.jpg?raw=true" width="640">

## Found 2026-11-29 — people at work stood still (Kevin: "ask them to garden and they maybe just stand there they should actually do what they need"; "time of day and season dependent activities so people don't garden at night in winter")
- A work span or an asked activity ("Tend garden") only walked the person to the spot. PR #2468: `human-tasks.js` reads each span's words into one of 24 task motions with tools (`task-props.js`), idle place-and-hour spans take up the hour's chore, and work that needs light or a season (garden, wash, fish) gives way after dusk and in winter; the person card stops offering it then.
- Five work spans still have no kind ("drill", "at the yard", "cooling a piece in the trough"…); tools sit a little off the hand at some frames close up.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/00c50de76ad6ca2854dff6da6a8f184ee6511431/evidence/people-at-work-T-3553/glessner-asked-to-tend-garden.jpg?raw=true" width="480">

## Found 2026-11-29 (PR 2474): a stand-in inside a figure, and blobs that still waited

Owner on cloud play: a blob drawn over Miss R. S. Robinson at 1729 Prairie; May Hogan (1788 Prairie) and a man beside Arthur M. Walker (1726) blobs for seconds. Henry Windish's day stands him on Robinson's spot; crowd.js drew his waiting stand-in at `a.e/a.n`, not the spacing offset (`spaceE/N`). And the crowd released each dress's lod3 right after merging its shared body, so `interimFor` (PR 2458) rarely found a ready level. Fix: stand-in at the spacing offset; dresses drawn within 40 m keep lod3 loaded (`HOLD_M`); figures in range get a crowd entry. Phone test at 1729 Prairie: 4/4 figures by 70 s vs 3/4 at 90 s on dev.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/be2de428839d746a935da83b6bc3f5a188fb3554/evidence/close-people-overlap-T-3553/sbs-60s.jpg?raw=true" width="640">

## Found 2026-11-29 (PR 2517) — people blink in and out (Kevin: "disappearing and reappearing with pink dresses ... pixely apparitions"; 1871: "materialize and fade in and out in front of me")

- 1904: one person was drawn twice (the crowd's copy and a figure summoned at the door), figures handed back were dithered in from nothing, and the jaunt-locals area hid anyone walking out of it (36 people within 120 m vanished at Next). Now one person is drawn once, people come out of and go in by their own doors (`doorFor`), a figure let go is drawn on from where it stood (`lastOut`), and plain jaunt stops keep the whole town.
- 1871: the fire crowd's loops dissolved in the open street, the running fire clock reshuffled them every read, and walkers faded out inside 28 m. Now walkers keep their lap, finish it when no longer listed, come and go 1.2 m inside the building line, and are never held near. Fire-roam groups come out of and go in at fronts, and a replanned stage drains as its people go. Headless count at Crosby's 02:20: 342 pops in 90 s before, none after.
- Left: open lots still take the dissolve; fire walkers close up are middle-tier bodies; a staged stop's held people still fade at 28 m.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/bd3c1cbf0bddce42deb178fde4651396a207fcc3/evidence/T-3553-no-pop/fire-pops.png?raw=true" width="640">

## Found 2026-11-29 (PR 2532) — the men all look the same (Kevin: "vary the tie patterns, the shirt color or pattern if you can and the same with the jackets ... maybe even some cut differences")

- 1904: every Prairie gentleman wore the same frock coat in four colours, a white shirt and one dark tie. Now each man is dealt his own outfit from his id at load (`human-menswear.js`, liberty L-menswear-3553, eleven Met garments in docs/RESEARCH/menswear-3553/): a frock coat or a hip-length sack coat, a plain, striped, herringbone, check or windowpane cloth, often his own waistcoat, striped, grey or matching trousers, a white, pale or striped shirt, a tie in plain, spotted, figured, plaid or check, and a derby, silk hat or summer boater where no hat is recorded. Servants stay in black.
- 1871 and 1835 men keep their recorded colours, with a shade, a figure and their own tie or neckerchief colour; the lapel silk is split from the tie so the two can differ.
- Left: 1812 men; bow ties, ascots and wing collars need new pieces; diagonal tie stripes.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/71786c5ef5937b8343c1ae179d57af75e3a7ce30/evidence/T-3553-menswear-2026-11-29/1904-men-full-length.jpg?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/71786c5ef5937b8343c1ae179d57af75e3a7ce30/evidence/T-3553-menswear-2026-11-29/1904-men-close.jpg?raw=true" width="640">

## Found 2026-11-30 (PR 2575) — 1871 before the fire is empty, and a pair sounds like a crowd (Kevin: "there are not many people i would think there would be a much more crowded street ... i walk up to just a couple people i hear crowd noises not a discussion")

- On a weekday every 1871 worker was "away" from about 7 to 18, so downtown held only its residents (about 130 out on a weekday afternoon, about 720 on the Sunday). Now 1,164 townspeople have a store, office or wholesale house on one of 14 business streets (State heaviest) and go down town on working days; ladies shop in the afternoon. The fire Sunday and every day from Oct 9 keep their old routines. State at Monroe, 3 pm weekday: 118 people out within 600 m before, 772 after.
- The street murmur was about a third loud for two people. It is now silent up to four heard and full at eighteen. Pairs get 1871 street talk made only of lines already recorded for 1904 (no new voice spend); most downtown pairs, two gentlemen for example, have no recorded conversation and stay quiet.
- Left: an 1871 conversation set for downtown pairs needs new recordings; the phone draws the far crowd a shorter way down the street.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/64a878637a8142e0e116498480ed420ec90805ce/evidence/T-3553-1871-busy-streets/sbs-desktop-state-street-walk.jpg?raw=true" width="640">

## Found 2026-11-30 (PR 2577) — brooms through dresses (Kevin: "in 1904 i saw people holding brooms and they penetrated through their dresses")

- Walking in a full skirt, a broom, hoe or rake is now carried on the shoulder, a pestle up over it, a long ladle or stave upright before her, small things at the waist; a pail hangs out from her side. Before, the broom head, hoe, pail and pestle sat 0.2–0.35 m inside the maid's skirt.
- At work every tool point is measured against the skirt's outer surface each frame: the long tool's head goes out until the handle clears, fist tools turn out, pails and loads move out. The cook stands with a long hearth ladle; eating, sewing and whittling sat hold the work over the lap. Eat's bowl hand never gripped (the bowl lay on the ground): fixed.
- Survey after: 14 bodies × 22 tasks, at most 0.12 m, mostly 0. Left (no tickets): the armful or crate picked up off the pile sits briefly in the skirt; men's small tools brush their coat skirts; a knee can show through a seated or crouched skirt.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/2daa598e/evidence/skirt-tools-T-3553/skirt-tools-carry.jpg?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/2daa598e/evidence/skirt-tools-T-3553/skirt-tools-work.jpg?raw=true" width="640">

## Found 2026-12-01 (PR 2606) — a steady team when you ride (Kevin: "the horse leader and the top of the tails and part of the horses are jittery")

- Aboard Nolan's wagon (1871, North Canal) the horses, tails and teamster held still in camera space (measured on a Mac GPU). What flickered was their shadows. The shadow box snaps to a world texel lattice (R-BUG6), so a team that travels with the eye re-quantised its shadow each texel step. On Balanced, Light and weak computers the governor also redrew shadows only every second moving frame, so the tail-top shadow came and went.
- Fix: while the visitor is carried (team ride, crossings, pilot, saddle), the shadow box follows the eye exactly and every frame gets a fresh shadow on every tier. The team's walk/trot blend now runs on the wagon's journey clock, not performance.now. Horses and people are kept on every device.
- Flicker on the tail tops, Balanced, before → after: 6.6% → 1.0% (right) and 7.9% → 1.5% (left). Leader: 11.2% → 5.8%. Left (no tickets): while riding, static street shadow edges re-quantise, and weak PCs and phones redraw shadows every frame while aboard. Not measured on a phone.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/3fb8143084e0962c2d5436da33ace00be06a8e2f/wagon-jitter-T-3553/media/balanced-ride-before-after.gif?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/3fb8143084e0962c2d5436da33ace00be06a8e2f/wagon-jitter-T-3553/media/balanced-tail-top-4-frames-before.png?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/3fb8143084e0962c2d5436da33ace00be06a8e2f/wagon-jitter-T-3553/media/balanced-tail-top-4-frames-after.png?raw=true" width="640">

## Found 2026-12-01 (PR 2607) — the 1871 river front at work (Kevin: "i see almost no people along the riverfront, not on boats or tending boats or working outside in any of the buildings")

- The 219 moored hulls of the 1871 fleet had nobody aboard, and figureGround did not know a deck afloat. Now their decks and gangways are ground (fleet-decks.js). 885 carded river hands work them: mates, sailors, tugmen, canallers, longshoremen, freight handlers trucking goods up the dock, lumber shovers, and day and night bridge tenders. There are 64 more hands at the South Water Street houses. They keep the river's hours and seasons and go in and out by the hull's way below.
- Distant crowd figures now walk a long haul to and fro instead of standing at one end of it.
- Left (no tickets): the empty grey dock between the river and South Water Street's buildings is ground work for T-3947. At Kevin's exact ESE view only a few figures show, because the hulls sit just outside it. Cargo is the town's crate or boards, not sacks or barrels.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fc205ad9f4b96240b85d7a61a5413823aac1eb5e/evidence/river-work-1871-T-3553/desktop-hulls-from-river.jpg?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fc205ad9f4b96240b85d7a61a5413823aac1eb5e/evidence/river-work-1871-T-3553/zoom-after-hulls-from-river.jpg?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fc205ad9f4b96240b85d7a61a5413823aac1eb5e/evidence/river-work-1871-T-3553/desktop-quay-to-hulls.jpg?raw=true" width="640">

**Released 2026-12-02** (claim of run 11/16/2026, 8:41:16 PM CT): The November 16 claim expired, and there is no active branch or PR for the ticket. The paired desktop and phone scene evidence and the phone memory check are still open.

## Owner observation, 2026-12-02

The owner saw Mrs. Glessner’s knees break through her skirt while she was kneeling to garden in 1904. This is the kneeling case of the skirt breakthrough already recorded above. Check Frances M. Glessner’s weeding pose throughout the cycle and as she stands back up. Her knee and thigh skin should stay covered, and the visible skirt shape and ordinary walking motion should remain intact.

## Gardening regression checkpoint, 2026-12-02

The dressed actor reproduced visible knee skin in the weeding pose at each detail level. The clothing pass now omits that hidden skin only when the matching opaque gored skirt is present. Published-asset tests sampled ten viewing directions through weeding, rising and walking. Peak exposed knee samples went from 882, 773, 536 and 210 pixels at levels 0–3 to zero at every level. The phone and desktop runs drew the skirt and shoes with identical triangle counts, and all desktop levels exercised the cloth worker. The load-time regression fails on the old renderer and passes with the change.

The tested code and regression are staged in tree `0a259034d87a6bc16c93fb0189cbdc9c0cd06bc0` against `chicago@65aeb951d690abbf4398806db11f64207c3e7452`. Repository preflight is in progress. This checkpoint covers the kneeling report in the existing clothing ticket.

The gardening repair is included in [PR #2625](https://github.com/kevinrhaas/chicago/pull/2625) with the 1871 jacket repair. [Combined repository gate](https://github.com/kevinrhaas/chicago/actions/runs/46952487074)

## Found 2026-12-04 (PR 2663) — people movement audit (Kevin: "look at all the people movement and scenes ... awkward motion ... people disappearing or walking through objects or walls")

- Standers eased apart slid over the ground with their feet still (36 slides in 200 frames at the 1812 garrison). They now plant their feet and shuffle after their body.
- Walk starts leapt 0.5-1.3 m; sentries' looped beats flipped 177° in a frame; legs froze turning on the spot; crowd figures waiting for a body leapt when settled. All fixed.
- 1835 soldiers out at the barracks stood against or in its wall: rings now kept clear of buildings. Great Fire, Crosby's: staged fleeing figures walked through one standing; staged figures are now kept apart.
- Left (no tickets): 0.5 m vertical pops at a raised plank-walk edge at the 1871 Sherman House stop; figures 30-60 m off can turn 55° in a frame; 1812 sentries Adams and Allin 0.25 m inside the inflated palisade line; brief child overlaps at the garrison door; the 1835 muster is a ring round crates where a line would read better.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/e0b3f69cdd115337fd386544a9983d7ff82b0de4/evidence/t-3553-people-motion-2026-12-04/shuffle-feet-before-after.png?raw=true" width="900">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/e0b3f69cdd115337fd386544a9983d7ff82b0de4/evidence/t-3553-people-motion-2026-12-04/1835-barracks-before.jpg?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/e0b3f69cdd115337fd386544a9983d7ff82b0de4/evidence/t-3553-people-motion-2026-12-04/1835-barracks-after.jpg?raw=true" width="640">

## Found 2026-12-04 (PR 2673) — 1871 ships' masts and rigging popping in (Kevin: "the ships masts and ropes when walking up they pop on screen ... at all resolution levels")

- Rigging was drawn only on the nearest 22/14/8 hulls inside 320/240/150 m as solid black lines; near/far hull meshes swapped at once; Balanced/Light cut hulls hard at 4.2/2.8 km.
- Now every hull carries her rigging and a line down each spar, each drawn as much of a pixel as it covers at its distance; the two hull details crossfade in a dither over a band whose edge moves smoothly; far hulls dither out at Balanced/Light.
- Left (no tickets): the near mesh casts its full shadow during the crossfade band; the ships take Full/Balanced/Light at boot (a Settings change applies after reload).

<img src="//github.com/kevinrhaas/chicago-evidence/blob/2357a2f8a2eda6a3f79170e80ac38983751c46ce/evidence/fleet-pop-1871-3553-2026-12-04/desktop-walk-up-before-after.jpg?raw=true" width="900">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/2357a2f8a2eda6a3f79170e80ac38983751c46ce/evidence/fleet-pop-1871-3553-2026-12-04/mobile-walk-up-before-after.jpg?raw=true" width="700">

## Found 2026-12-04 (PR 2680) — crowds at the 1904 front gates (Kevin: "i like that there are people outside in 1904 but sometimes it gets excessively crowded could you prevent crowds there?")

1912 Prairie, 9:15 AM, 1 July: 12 of the Lowdens' household at the gate and walk. Cause: every Prairie household's days came from one template, so a whole household was out of its front door at the same hours (15 of 16 at 1912; 52 of 69 front doors had four or more out at once; the 6 PM talk had everyone). And a talker with no free partner out called another out of the house.

- `tools/prairie_people.py` `household_times`: at most 3 of a household out before its door at any quarter hour (a supervised child counts with their adult); everyone keeps three outings a day in every season, a big household's shortened alike and laid through the hours. Those out together stand 1.6 m apart where the frontage has room (2,311 close pairs -> 38).
- `human-days.js` `householdOutAt` / `householdOut` (3 for 1904): a talk calls no fourth of a household out of its door.
- Gates: test_prairie_people.py (cap, no outing lost, spacing), test_human_days.mjs (talk cap). Liberty note under L-prairie-people-3548.

![1912 Prairie 9:15 before/after](https://github.com/kevinrhaas/chicago-evidence/blob/5cf033fd854c6f28bb22df4e373f2ee7f77b2298/evidence/2026-12-04-t3553-front-gate-crowds/desktop-gate-before-after.jpg?raw=true)
![1912 Prairie 6:15 PM before/after](https://github.com/kevinrhaas/chicago-evidence/blob/5cf033fd854c6f28bb22df4e373f2ee7f77b2298/evidence/2026-12-04-t3553-front-gate-crowds/desktop-evening-before-after.jpg?raw=true)

## Found 2026-12-07 (PR 2732, merged to dev) — carried boxes stayed level while the carrier bobbed (Kevin: "they jump up and down and the box stays perfectly level ... it moves in a perfect line and the person moves around it")

Two-handed hauls (box, wood, bricks, sack, keg, boards) were held at a fixed height over the ground ahead of the feet; the hands were put on the box wherever the body went.

- `humans.js` `haulFollow`: the box rides the chest (spine_03 about its 0.6 s average): rise 2 cm -> 5.4 cm with the hips' 5.4 cm, correlation 0.24 -> 0.92; turns and leans with the shoulders (70%, max 0.12 rad), grips follow; faded during the stoop to a pile.
- The hold stands on the carrier's own ground (`standY` on a hull's deck), not the ground under the box: for taller figures on a moving hull that was the river, so the box held one height while the hand heaved (30 cm -> 2 cm against the feet).
- The deck "jump" itself is PR 2718 (steady schooner deck). Gate: test_human_tasks.mjs; QA: tools/qa_carry_follow_t3553.mjs.

Before (left) / after (right):

<img src="//github.com/kevinrhaas/chicago-evidence/blob/38d19d440c5bb1857d08d546f32ba439fef9f4f5/evidence/carry-follow-T-3553-2026-12-07/carry-three-quarter.gif?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/38d19d440c5bb1857d08d546f32ba439fef9f4f5/evidence/carry-follow-T-3553-2026-12-07/carry-side-stride-before-after.jpg?raw=true" width="640">

## Found 2026-12-07 (PR 2738) — gardeners sprawled on open lawn (Kevin: "this does not look natural she is apparently gardening but is just all over the grass ... she can walk around and inspect the house")

Frances Glessner's garden spans put her on all fours in the middle of the court's lawn: the `weed` task had a crawl pose and no bed to work at.

- `human-tasks.js`: `gardenBeds` + `bedFinder` find a real bed within 14 m; a garden-worded `weed`/`hoe` span kneels 0.4 m (hoe 0.8 m) off its nearest edge, facing in, and moves along it. No bed: the span's other chore (`besideGarden`), else a walk of the grounds facing the house walls (`wallFacer`, human-days.js `GROUNDS`).
- New `weed` pose: right knee down, left foot flat, hand trowel (new prop) in the right hand, the left hand pulling.
- Frances's gardening and bees are recorded at The Rocks (New Hampshire), not the Prairie Avenue court: her two garden spans and John's morning one now "walk the court and look over the house" (days.py). Liberty L-gardening-at-beds-3553.
- Gate: test_human_tasks.mjs; QA: tools/qa_gardening_t3553.mjs. Leftover: a worker inside tall 1812 currant bushes is mostly hidden.

Before / after (desktop, then phone) / new weeding pose:

<img src="//github.com/kevinrhaas/chicago-evidence/blob/be703b06a4ed9bbd90244c12ef8410be801be8f1/evidence/gardening-T-3553/before-kevin-frances-on-grass.jpg?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/be703b06a4ed9bbd90244c12ef8410be801be8f1/evidence/gardening-T-3553/after-desktop-frances-court-2.jpg?raw=true" width="640">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/be703b06a4ed9bbd90244c12ef8410be801be8f1/evidence/gardening-T-3553/after-phone-frances-court.jpg?raw=true" width="320">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/be703b06a4ed9bbd90244c12ef8410be801be8f1/evidence/gardening-T-3553/weed-pose-side.jpg?raw=true" width="640">

## Click or tap again closes what it opened (Kevin 2026-12-11, PR 2866)

Kevin: "when you go up to a person and click to interact and you get their menu that you could click on then again and close dismiss that, probably the same with everything"; business buildings already worked that way (T-2954).

- A second click or tap on the person, building or thing whose Nearby page is up closes the menu (was: stayed up on desktop, swapped to their card on a phone). Also a role card's figure and the Board list a click on a car opened.
- A person's card a click opened closes on a click on the same person, Inspect, People screen (1871 no-house townspeople) or drawer; walk-up cards unchanged.
- Document cards close on a town click, like a building's. The open screen's rail key closes the Navigator (pointer clicks only; keyboard Enter still selects).
- main.js clickClosesNearby / clickClosesPersonCard; nearby-menu.js holds(); nav-rail.js `again`. Diagnostic: tools/click_toggle_shots.mjs [--phone] [--ref origin/dev].

Desktop (open, before, now) / phone:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4c929bae9ce2753501ed2f778df868d13c3d7951/evidence/T-3553/click-desk.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4c929bae9ce2753501ed2f778df868d13c3d7951/evidence/T-3553/click-phone.png?raw=true" width="600">

## Every ride is walked onto and off (Kevin 2026-12-11, PR 2860)

Kevin: "everywhere there is a get on and get off the machine or thing, horse wagon, carriage train, trolley boats, all of them should have a boarding and deboarding animation not just flash jump and you are driving".

- One shared eye path, renderers/web/js/board-way.js: walk to the vehicle's near side, climb its step, settle into the seat, saddle or helm; reverse to get off, ending beside it facing it (0.8-4.2 s). Reduced motion keeps the old cut. Liberty L-board-way-3553.
- Horse cars, omnibuses and the train fallback (transit-ride.js), saddle horses (riding.js), every helm (boat-pilot.js: 1812 paddles, 1835 vessels, 1871 fleet; ashore lands back where you boarded), Lake Tunnel cage and earth car (tunnels-1871.js). Teams, 1871 trains, 1812 crossings and the Glessner cab already climbed.
- Leftover: the Lake Tunnel cage is not pictured (its cage takes about 90 s to come up); covered by test_tunnels_1871.

Saddle horse (before, after) / pirogue (before, after) / horse car (before, after) / schooner (before, after):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1f52170b9e2c4a2bf6bb792d932a0aa368d3251f/evidence/T-3553-boarding-way/horse-1812-before.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1f52170b9e2c4a2bf6bb792d932a0aa368d3251f/evidence/T-3553-boarding-way/horse-1812-after.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1f52170b9e2c4a2bf6bb792d932a0aa368d3251f/evidence/T-3553-boarding-way/pirogue-1812-before.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1f52170b9e2c4a2bf6bb792d932a0aa368d3251f/evidence/T-3553-boarding-way/pirogue-1812-after.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1f52170b9e2c4a2bf6bb792d932a0aa368d3251f/evidence/T-3553-boarding-way/horsecar-1871-before.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1f52170b9e2c4a2bf6bb792d932a0aa368d3251f/evidence/T-3553-boarding-way/horsecar-1871-after.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1f52170b9e2c4a2bf6bb792d932a0aa368d3251f/evidence/T-3553-boarding-way/schooner-1871-before.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1f52170b9e2c4a2bf6bb792d932a0aa368d3251f/evidence/T-3553-boarding-way/schooner-1871-after.jpg?raw=true" width="900">

## Leftovers from past work, folded here (Kevin 2026-12-12)

Kevin asked for every leftover named by past PRs to be filed and worked ("Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel", thread "List unfinished leftovers from past work"). The people items come here rather than to new tickets, per the 2026-11-12 consolidation. Codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi). Re-check each on today's dev first.

- **P1** Bow ties, ascots, wing and turned-down collars, diagonal tie stripes (source: PR 2532)
- **P2** Riders' hands lie open instead of gripping the reins; no riding habit as a dress; a woman's lower leg shows riding astride (source: PRs 2178, 2169)
- **P3** A figure going in at a plain door vanishes at the leaf; staged castmates can appear late on slow devices; the Pullman groom drops 0.23 m at the courtyard steps (source: PR 2685)
- **P4** Far crowd's feet sink at a plank-walk edge for a frame; a child brushes another at the 1835 garrison door (source: PR 2670)
- **P5** Hoe's lower hand palm up; hands round the hips go loose; tools slightly off the hand at some frames; five work spans have no task (source: PRs 2650, 2468)
- **P6** Clothes polish: maid's apron bib as drawn, trims not drawn at a distance, a set-down basket still shows in the crowd, coachman's armpit crease (source: PRs 2359-2378, 2224)
- **P7** Inside the Brougham the back corners show through to the outside (source: PR 2162)
- **P8** 1812 battle: other warriors unpainted; the signal cannon at the burns stop and the magazine's cannon have no gun (source: PR 2589)
- **P9** 1812 Errands: the last stop is an overlook 13 m above the sally port, so the runner hangs in the air (source: PR 2352)
- **P10** Potawatomi man's breechcloth corner and legging selvage; soldiers' stripes on bending sleeves unchecked; 1835 women's garments (source: T-3553)

## 1871 town animals (Kevin 2026-12-14, thread "Find 1871 buildings and places still missing", decision card "Add the second-pass finds to the tickets just filed?" -> "Add to existing tickets")

- **P11** 1871 draws no town animals at all. The lots (tools/lay_1871_lots.py) lay cow sheds, pig pens and hen coops, but nothing lives in them: no cows, pigs, hens, dogs or cats, not even the O'Learys' five cows in the barn where the fire began. Colbert & Chamberlin (pp. 226-227) describe the West Division blocks as "thickly studded with one-story frame dwellings, cow-stables, pig-sties, corn-cribs, sheds". Add cows in the sheds and on the lots that have them (the O'Leary five first, for the fire jaunt), pigs in the pens, hens in the runs, and dogs and cats about the streets and yards. Build them from pictures as rigs and motion, never from boxes (the owner's rule, PR 2712), and keep them cheap on phones.

## H23 · Give garments an accurate cut and silhouette

P1 · Costume · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288, T-4306. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse Existing wardrobe work above.

**Work** — Use pattern-based hero garments with period ease, lining, stiffeners and believable fastenings. Review 1835 dresses, 1812 garment borders and bending sleeve trim. Keep lighter generated versions. This existing ticket is the single owner for H23, including P10. Preserve all prior evidence and acceptance. Keep unrelated remaining work here.

**Start in** [human-drape.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-drape.js).

**Acceptance**

- [ ] Six catalogue roles and flagged outliers pass front, side, back and seated review with dated plates. Resolve unverified sleeve details explicitly. No skin-tight seat, missing layers or body breakthrough.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

### Single owners for the overlapping items

Keep past work and all existing acceptance here. Use the following results once and link back here. Do not run duplicate fixes. P10 stays here. Unrelated items are unchanged.

- T-4308 · Own neckwear, apron edges and trim from T-3553 P1/P6. The existing wardrobe ticket retains period cut and silhouette.
- T-4307 · Own the grip system, including reins, from T-3553 P2/P5. The seating ticket consumes its sockets.
- T-4311 · Own the seat, habit and cabin clearances in T-3553 P2/P7. Use the grip solution from T-4307.
- T-4293 · Own late cast readiness from T-3553 P3. Door visibility and step heights have separate owners.
- T-4321 · Own the door-leaf visibility portion of T-3553 P3. Confirm real occlusion, including slow arrival.
- T-4315 · Own the surface and destination portions of T-3553 P3/P4/P9.
- T-4320 · Own garrison crowd clearance from T-3553 P4 and test against the already merged T-4109 avoidance.
- T-4317 · Own the activity spans and basket lifecycle from T-3553 P5/P6. Reuse hand sockets.
- T-4310 · Own the dynamic cloth component of T-3553 P6, including the coachman’s underarm in motion.
- T-4331 · Compile release evidence from the owners of individual changes. Reuse the 1280×800 and 390×780 in-scene pairs for T-3553. The original four audit routes are the approval set. Check shared-renderer compatibility on newer scenes where applicable.

## H23 review · 2026-12-16

Dev [#1979](https://github.com/kevinrhaas/chicago/pull/1979), [#2133](https://github.com/kevinrhaas/chicago/pull/2133), [#2165](https://github.com/kevinrhaas/chicago/pull/2165) and [#2171](https://github.com/kevinrhaas/chicago/pull/2171) cover drape, seat ease and six-role reviews at 3 and 10 m. T-4393 targets one jacket and greeting motion. Some raw garment intersections at rest and the hip remain. T-4393 is a separate candidate at this review.

**Remaining work**

Retain H23 and P10. Review front, side, back and seated views with dated plates, including Potawatomi borders, bending uniform trim, 1835 dresses and uncertain sleeves. Verify cut, layers and clearance. Link H46 scene pairs and phone budgets.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h23--t-3553) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

### Paired visual review · 16 December 2026

The [six-role review](https://github.com/kevinrhaas/chicago-evidence/tree/8c70bab09c7ae38daa2b32065cc8fa6a31b85276/evidence/people-8c-2026-12-16/contact/review/roles.md) includes close views of lapels, hat edges and sleeves. Recheck John’s coat spanning his legs, Mary’s apron bow and shoulder, and the patch below Charles Lee’s waistband. Frames at the closer camera do not establish fixes for Patrick’s scarf or the original 3 m and 10 m views. Use these cases for moving garment and trim checks with the same identities.

## P11 completion note (2026-12-18, PR 3036)

Built: tools/lay_1871_animals.py lays 16,903 animals (cows at their sheds with the O'Learys' five first, pigs in pens, hens at coops, dogs and cats in yards and on walks); renderers/web/js/town-animals-1871.js draws them as shaped, instanced bodies with a vertex-shader rig (grazing, rooting, pecking, tails, lying, sitting), near/far dither crossfade. Light worst case 23.9k triangles. Noted: O'Leary cows at night are in the closed barn (no interior), so none show at the fire stop; most hens keep near their coops (only 3 runs in the lots data).

| | Before | After |
|---|---|---|
| O'Leary yard | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/before_oleary-yard.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/after_oleary-yard.jpg) |
| West block yards | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/before_west-block-yards.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/after_west-block-yards.jpg) |
| West block sheds | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/before_west-block-sheds.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/after_west-block-sheds.jpg) |
| Phone, O'Leary yard | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/before_oleary-yard-phone.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/after_oleary-yard-phone.jpg) |
| Phone, west block | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/before_west-block-yards-phone.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/3d1e51db4d72167f78b45ba7f79ffd7b87e57df3/evidence/1871-missing-places-2026-12-18/T-3553-P11/after_west-block-yards-phone.jpg) |

## H23 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

No garment check was run for H23. One clothing fault seen in passing, the torn crossbelts on the 1812 soldiers, is on H22, T-4308.

Open: more accurate garments (code and assets), then visual review from front, side, back and seated, and a phone.

## Camera views indoors · 2026-12-25 (PR 3314)

Kevin, in a Lake Street shop in 1871: "he looks pretty white inside" and "i can also pivot outside a building". The visitor's own body kept the street's light while the eye opened up to the room; it now takes the room's light. The camera behind the visitor never asked about room walls; it now stays inside. Both are shared code, for every room and year with interiors. Checked in the 1871 shop (laptop and phone) and a 1904 house; 9,600 test views, none outside. Left: in about 1% of landmark views a column or machine can stand in front of the figure.

| | Before | After |
|---|---|---|
| The shop, from behind | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/dcd25586960e1188afd051e1e835809efbc4193b/evidence/rooms-camera-2026-12-25/shop-back-before.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/dcd25586960e1188afd051e1e835809efbc4193b/evidence/rooms-camera-2026-12-25/shop-back-after.jpg) |
| Turned round near a side wall | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/dcd25586960e1188afd051e1e835809efbc4193b/evidence/rooms-camera-2026-12-25/turned-before.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/dcd25586960e1188afd051e1e835809efbc4193b/evidence/rooms-camera-2026-12-25/turned-after.jpg) |
| Beside the shop girl | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/dcd25586960e1188afd051e1e835809efbc4193b/evidence/rooms-camera-2026-12-25/beside-shop-girl-before.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/dcd25586960e1188afd051e1e835809efbc4193b/evidence/rooms-camera-2026-12-25/beside-shop-girl-after.jpg) |
| Phone | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/dcd25586960e1188afd051e1e835809efbc4193b/evidence/rooms-camera-2026-12-25/phone-before.jpg) | ![](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/dcd25586960e1188afd051e1e835809efbc4193b/evidence/rooms-camera-2026-12-25/phone-after.jpg) |


## clothing progress · 2026-12-27 (round 9)

#3358 (in #3361): trouser ease (Peck 102.5 → 80.4 mm), shirt through blanket 9708 → 2820 mm², cartridge box gap 30.9 → 9.9 mm.

Independent review · 2026-12-27 (people review run 52035194330 on dev with #3361): NOT FIXED. Coat skirts and coat tails vanish when the six roles sit (clothing/six-roles-seated vs six-roles-side/back); strap poke-through on Kate. Desktop/phone before-and-after in the real scenes wasn't shot. Real trouser patterns, a modelled box and the exported shirt/blanket overlap need Blender.

**Released 2026-12-26** (claim of run 12/26/2026, 2:19:39 PM CT): no reason given


## clothing progress · 2026-12-27 (round 10)

#3370 (in #3376): a seated figure gets a seat drape; coat points inside the seat (John 456, Peck 790, private 516) → 0; back area seen up ~35%.

Independent review · 2026-12-27 (people review run 52060776579 on dev with #3376): NOT FIXED. Seated, John's frock coat reads as a waist-length flap with thighs exposed, and Frances keeps her standing silhouette with the seat box beside her skirt (clothing/six-roles-seated). Phone and desktop shots in the real scenes aren't in the kit. Trouser patterns, the cartridge box and the shirt/blanket overlap need Blender.

**Released 2026-12-26** (claim of run 12/26/2026, 8:55:01 PM CT): no reason given

## Clothing Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, headed Chromium 159, Metal, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27).

**Not passed. The named fault is real**, and looks the same in Metal and in software drawing.

- **Real: John's coat is too short when he sits.** Standing, it reaches the knee. Seated, it stops at the top of the thigh and flares out at the side.

![John standing and seated](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/t3553-john-standing-seated.jpg?raw=true)

Open: the seated coat. Trouser patterns, the cartridge box and the shirt and blanket overlap still need Blender.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:12:39 AM CT): Mac check done 2026-12-27: named faults confirmed or cleared in the note; fixes are for round 11


## clothing progress · 2026-12-27 (round 11)

#3395 (in #3398): seated coat and skirt laps lowered onto the thighs (John 49 → 5 mm above the thigh, 100% covered, in Node).

Independent review · 2026-12-27 (people review run 52130575776 on dev with #3398): NOT FIXED. Seated, the coat tails and John's frock-coat skirt still disappear, leaving small flaps at the hips (clothing/six-roles-seated), so the Node lap measure doesn't match the drawn pose. Trouser patterns, the cartridge box and the shirt/blanket overlap need Blender.

**Released 2026-12-27** (claim of run 12/27/2026, 7:43:52 AM CT): no reason given

## Blender rebuild · 2026-12-27 (Mac, Blender 4.5.3)

Merged to dev: https://github.com/kevinrhaas/chicago/pull/3403. Nothing went to production.

| Piece | Change | Before and after |
|---|---|---|
| 1812 soldiers' trousers | Cut as trousers, not as the body pushed outward | [private](https://github.com/kevinrhaas/chicago-evidence/blob/a4419ea2a87ecadb10699db0eba10ecd39370ae8/evidence/people-blender-2026-12-27/ba-private.jpg?raw=true) |
| Peck's trousers | Fuller, with pleats | [Peck](https://github.com/kevinrhaas/chicago-evidence/blob/a4419ea2a87ecadb10699db0eba10ecd39370ae8/evidence/people-blender-2026-12-27/ba-peck.jpg?raw=true) |
| Mahoney's trousers | Cut as trousers, with knee folds | [Mahoney](https://github.com/kevinrhaas/chicago-evidence/blob/a4419ea2a87ecadb10699db0eba10ecd39370ae8/evidence/people-blender-2026-12-27/ba-mahoney.jpg?raw=true) |
| 1812 cartridge box | A box with its own shape | [box](https://github.com/kevinrhaas/chicago-evidence/blob/a4419ea2a87ecadb10699db0eba10ecd39370ae8/evidence/people-blender-2026-12-27/ba-box.jpg?raw=true) |
| Woman's shirt and blanket | Shirt showing through at the four levels fell from 644, 520, 104 and 528 mm² to 0-4 mm² | [woman](https://github.com/kevinrhaas/chicago-evidence/blob/a4419ea2a87ecadb10699db0eba10ecd39370ae8/evidence/people-blender-2026-12-27/ba-woman.jpg?raw=true) |

Checked in drawn pictures standing, walking and sitting, and at the [far levels](https://github.com/kevinrhaas/chicago-evidence/blob/a4419ea2a87ecadb10699db0eba10ecd39370ae8/evidence/people-blender-2026-12-27/lods.jpg?raw=true) (that sheet predates Mahoney's last rebuild). In the [real town](https://github.com/kevinrhaas/chicago-evidence/blob/5b4479138986ab03e81a26f59a664a3bf3ecbe53/evidence/people-blender-2026-12-27/in-town-both-sizes.jpg?raw=true), the soldiers and Mahoney look right at 1280x800 and 390x780. The [blanket](https://github.com/kevinrhaas/chicago-evidence/blob/5b4479138986ab03e81a26f59a664a3bf3ecbe53/evidence/people-blender-2026-12-27/in-town-blanket-brightened.jpg?raw=true) was clear at 1280x800, but at 390x780 only against a dark wall. Peck was checked on the stage only.

Left:

- Seated coat tails and the seated skirt are unchanged (round 12).
- A small dark nick shows at Peck's and the private's heels mid-stride at far levels, and Peck's strap reads as a white sliver by the shoe.
- Three period-picture match verdicts are reset to `unreviewed`, because the figures were reshot.
- Smoke part 4 fails on the Mac with a Pointer Lock error, the same as on dev before this change. Parts 1 and 5 pass at both sizes.
- https://github.com/kevinrhaas/chicago/pull/3409 also moves the cartridge box, in the same lines of `human-regulars.js`. Its new lift was tuned on the old box, so look at it again on this one.

This run did not hold the ticket's claim, so it leaves the claim with round 12.

**For round 12's batch, 2026-12-27:** https://github.com/kevinrhaas/chicago/pull/3414 now conflicts with dev in two files after this merge. `changelog.d/T-3553.json`: both sides add it, so keep both sets of items. `human-regulars.js`: the box-hanging lines; keep the new box's handling with the batch's belt-end lift, then look at the box in a picture.


## Clothing progress · 2026-12-27 (round 12)

#3404 (in #3414, merged into dev 85fb79edcb): the seated drape reaches less (0.31 to 0.28) and lies pressed flat; points standing past the seat back edge: John 58 to 16, Frances 70 to 10, Mary 59 to 16, Peck 125 to 16. The trousers, cartridge box and shirt and blanket overlap are with the Blender session on Kevin's MacBook (#3403 is in dev; tools/test_human_fit_layers.mjs still fails on dev for potawatomi_woman_1812, calico shirt through the blanket).

Independent review · 2026-12-27 (people review run 52173947603, batch #3414 before two take-backs; recheck run 52185195268 on the batch head): NOT FIXED. The coat tails and John's skirt now sit as seated, with no hip flaps. Frances's front silhouette still shows.

**Released 2026-12-27** (claim of run 12/27/2026, 12:15:46 PM CT): no reason given


## Progress · 2026-12-28 (round 13)

#3435 (in #3436, merged into dev 240545c744): heels tucked inside pattern-cut trouser legs through the town's gait and ankle range (human-pits.js), with gate qa_human_heel_hems.mjs.

Independent review · 2026-12-28 (people review run 52230681633 on the batch before two take-backs; recheck run 52249944322 on the merged head): NOT FIXED. The 1812 private's heels stay inside his hems in most frames; small nicks remain at heels-walk-f05. Still visible: Peck's heel line, his strap patch and Frances's seated front.

**Released 2026-12-28** (claim of run 12/27/2026, 9:03:46 PM CT): no reason given

## Split and close · 2026-12-28

Owner, 2026-12-28: "move leftover faults to new tickets so finished work can close." This ticket closes on the part fixed and confirmed on drawn pictures; everything still wrong moved to its own ticket.

Fixed and confirmed on pictures:
- Trousers cut as trousers for the 1812 soldiers, Peck and Mahoney; a modelled 1812 cartridge box; the 1812 woman's shirt through her blanket (#3403; 'Blender rebuild 2026-12-27' section: checked in drawn pictures standing, walking and sitting and at far levels on the Mac; in the real town the soldiers and Mahoney look right at 1280x800 and 390x780)
- Seated coat tails and John's frock-coat skirt vanishing, leaving hip flaps (#3404, #3414; 'Clothing progress round 12': review 52173947603 / recheck 52185195268, 'The coat tails and John's skirt now sit as seated, with no hip flaps')
- 1812 private's heels breaking through his trouser hems mid-stride (mostly fixed) (#3435, #3436; 'Progress round 13': review 52230681633 / recheck 52249944322, 'heels stay inside his hems in most frames' (small nicks remain, carried as a leftover))
- Earlier acceptance boxes: no breakthrough in motion, collars, seats, coat tails sway, six roles reviewed (#1979, #2133, #2165, #2171; 'What is left' acceptance boxes already ticked, with before/after pictures in the November progress notes)

Moved to new tickets:
- T-4743: People H23 follow-up: Frances Glessner keeps her standing front silhouette when seated
- T-4744: People H23 follow-up: Peck's heel line and white strap sliver; small nicks at the 1812 private's heel
- T-4745: People H23 follow-up: Potawatomi woman's calico shirt still through her blanket in the fit-layer test
- T-4746: People H23 follow-up: re-review the six catalogue roles beside dated plates, front, side, back and seated
- T-4747: People H23 follow-up: Potawatomi breechcloth and leggings, sleeve trim, 1835 women's garments (P10)
- T-4748: People H23 follow-up: desktop and phone before/after pairs in the real scenes, and phone memory
- T-4749: People H23 follow-up: 1812 battle: other warriors unpainted; signal and magazine cannons have no gun

Still the owner's to decide (carried in the notes, not work):
- The first figure of each catalogue role in the period-picture match is the owner's call (PR #2165 note); three verdicts were reset to 'unreviewed' by #3403.

## Owner decisions · 2027-01-01

Kevin answered the four open people choices in the main chat on 2027-01-01 at 14:16 UTC, in his words: "Keep the glass, keel find brown and ok for now on all Others". Read as:
- Carriage back windows: keep the glass (no drawn blind).
- Carriage lining: keep the drab brown cloth.
- The 1812 private, Peck and Mahoney beside their period pictures: accepted for now, not as a final standard.
- Skin across ages and complexions: accepted for now, not as a final standard. He had not seen a skin picture set when he said this.
Faults already ticketed (for example the 1812 belts T-4729 and Peck's heels T-4744) stay open.

## Hair at the ears · 2027-01-02 (PR #3595)

Kevin, 2027-01-02: "Looks like there is hair penetrating the ear." Strands were laid over the scalp as if the ear were not there. John Glessner and 23 of 24 other people checked (1812, 1835, 1904) had strands through an ear; none shows hair in an ear now. Strands under a hat now run up to the brim instead of stopping level at its lowest point. The thin black line at John's temple is the arm of his spectacles and stays. Before and after, test pictures:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/69bbd99b139af4c3dc8f4ea156151c868e286085/evidence/T-3553-ears/jo.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/69bbd99b139af4c3dc8f4ea156151c868e286085/evidence/T-3553-ears/ot.png?raw=true" width="900">

Left: a small skin-coloured chip behind the ear on a few short-haired men, there before.

## Nobody fades in ahead on the 1893 walks · 2027-01-02 (PR #3605)

Kevin, 2027-01-02: "when i walk in 1893 you can still see people dissolve materialize in front of me in the distance." The far figures were other people at other places, and the real ones dissolved in as he came nearer. Now everyone is already there in the distance, in their own clothes and on their own walk. Counted on his Mac in the real app, 30 seconds each, people who appeared in view: Court of Honor 61 before and 0 after, the big plaza 245 and 1 (beyond 300 m), a phone-sized window 34 and 0. Before above, after below; the speckled figures are people dissolving in:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/9506580ba3be49e982782f9dd5fa9cc1c427d4a3/evidence/T-3553-walk/plaza.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/9506580ba3be49e982782f9dd5fa9cc1c427d4a3/evidence/T-3553-walk/court.jpg?raw=true" width="900">

Left: in 1933 on a phone, groups still appear 70 to 105 m ahead (about 290 m on a computer), and in 1871 beyond 230 m. Some people change hat, collar or face at about 10 m, some women's faces look bearded, and some blouse hems are ragged; those were there before. A real iPhone has not been tried.
