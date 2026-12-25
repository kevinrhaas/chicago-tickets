---
id: T-4588
title: 1904 Prairie Avenue house furniture leftovers: centre table, settee, rocker, hall stand, nursery pieces, failed retries
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3257
claimed_by: run 12/24/2026, 12:56:13 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T14:38:00Z
claimed_run: null
claimed_at: 2026-12-24T18:56:14.996Z
decision: null
decision_answer: null
---

Stream 6 of the ten furniture-collection streams. Kevin, thread "Assess Tripo and AI 3D for higher fidelity", 2026-12-24 18:18Z: "Keep at it and work 10 streams in parallel"; on the card "Run these ten furniture streams in parallel, each with its own ticket?" he chose **"Run all ten"** (one ticket per stream, its own thread and PR). This is that one ticket; no follow-up tickets.

**Scope:** the 1904 Prairie Avenue house rooms (rooms-1904.json, walkable since T-4440). The stream list named center_table, cook_stove, parlor_stove, rocking_chair, settee, office_desk, office_chair, standing_desk, hat_stand, looking_glass, tub, wood_box, sink_bench, the earlier failures (washstand, water_closet, wine_bin, umbrella_stand, spittoon) and 1904 loveseat, footstool, parlor_organ, high_chair, cradle. Most of these are not placed by any 1904 room today, so a drawn piece would never show. This ticket (a) retries the failed kinds the 1904 rooms do place (washstand, water_closet, wine_bin, umbrella_stand), and (b) adds the period pieces a Prairie Avenue house held to its rooms and draws them: centre table, settee/loveseat and footstool (parlor), hall stand (reception hall), rocking chair (sitting room, nursery), high chair and cradle (nursery). Office pieces, stoves (the houses are heated by furnace; the kitchen range is already drawn), glass and the rest are listed as leftovers with the reason. Museum photograph (public domain, about 1890-1904) first; otherwise an AI-drawn reference (reconstructed, not evidence, said in glb.source and glb.credit). TRELLIS.2 on our L4, polished, wired as 1904 models at true size, GLBs on the media host.

**Acceptance:** (1) each piece above has a 1904 GLB wired in interiors/furniture/models.json at its true size, or is a listed leftover with its reason; (2) pieces face the room and sit in their slots in real Prairie houses (before/after pictures from tools/shoot_house_interior_1904.mjs); (3) phones keep the procedural models; (4) site budget (798 MiB) and source index budget not exceeded; (5) liberty entry, changelog entry, interiors tests green; (6) one draft PR into dev, handed to the merge thread.

**Completion note (2026-12-25, PR #3267).** The 1904 Prairie Avenue rooms now place a round centre table,
a love seat and a footstool in the parlour, a settee in the library, a hat stand in the reception hall, a
rocking chair in the sitting room, and a high chair and a cradle in some nurseries (over the 66 planned
houses: 59 centre tables, 53 settees, 34 hat stands, 107 rockers, 36 footstools, 13 love seats, 2 cradles,
1 high chair). Nine pieces draw a 3D model on computers: centre table, footstool, hat stand, high chair,
rocking chair, settee, and the three that failed in T-4449: umbrella stand, washstand, water closet. All
are AI-drawn references, reconstructed, not evidence. Phones keep the plain models.

What failed the water closet before is found and fixed: the polished pieces carried no normals, so every
triangle was shaded flat. `tools/ai3d_pilot/polish_normals.py` writes smooth normals, and trims the pitcher
the washstand's drawing had on its top (the room sets its own). The round centre table stays bare of the
square table cover that hid it, with its books set within its own top.

Before (dev) on the left, after on the right, the same camera spot, Buckingham house (2036 Prairie):

![parlour: centre table and footstool](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/ct.png?raw=true)

![library: settee](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/se.png?raw=true)

![reception hall: hat stand](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/hs.png?raw=true)

![reception hall: umbrella stand](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/us.png?raw=true)

![sitting room: rocking chair](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/rk.png?raw=true)

![bedroom: washstand](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/ws.png?raw=true)

![bathroom: water closet](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/wc.png?raw=true)

Nursery of the George Glessner house (1706 Prairie): the cradle (plain model), the high chair behind it:

![nursery: cradle and high chair](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/nu.png?raw=true)

The nine models, and the phone (plain models, as before):

![the nine models](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/pc.png?raw=true)

![phone](https://github.com/kevinrhaas/chicago-evidence/blob/8091f1911cc010e03b92050921269aaefae356aa/evidence/T-4588/ph.png?raw=true)

Leftovers (no ticket filed): the love seat and the wine bin ran out of GPU memory in the shared batch (a
retry, run 51702295801, was still queued; they keep the plain models). The cradle's piece came out half
its length and keeps the plain model. Not made because no 1904 room shows them: cook and parlour stoves
(furnace-heated houses; the coal range is drawn), office desk, office chair, standing desk, tub, wood box,
sink bench, looking glass, spittoon, parlour organ. Still plain in 1904 and not on the stream's list:
kettle, coffee mill, washboard, carriage, stable bucket, plate rack, towel rail, potted plant. Every
generated piece made before this ticket is still shaded flat; the same tool would smooth them. The high
chair is drawn at 0.83 of its size because its slot is 0.42 m wide.

Second part, 2026-12-25 (PR #3301, after the ticket settled with #3257): our GPU failed the love seat
and the wine bin again, and Kevin chose to make both through fal ("Make both through fal"). The love
seat is now drawn: a tufted velvet piece on turned legs, its drawn fringe trimmed off where it came out
as ragged strands. Before (the plain love seat dev shows) and after, Buckingham house parlour:

![parlour: love seat, before and after](https://github.com/kevinrhaas/chicago-evidence/blob/a6b260fb3f14cd8d5778ebaf5e660d2358efc523/evidence/T-4588/lp.png?raw=true)

![the love seat from four sides](https://github.com/kevinrhaas/chicago-evidence/blob/a6b260fb3f14cd8d5778ebaf5e660d2358efc523/evidence/T-4588/lb.png?raw=true)

The wine bin's piece is not used: it came out as a nine-bottle rack a metre deep with pale guessed
sides, and the cellar's bin is a wall of bins 2 m wide and 0.5 m deep, so it keeps the plain model.
That and the cradle are the two pieces of this ticket still plain.
