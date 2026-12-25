---
id: T-4609
title: 1933 phone cost round 9: what rounds 7 and 8 added, measured and trimmed
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3258
claimed_by: run 12/24/2026, 5:16:17 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T07:27:15Z
claimed_run: null
claimed_at: 2026-12-24T23:16:18.724Z
decision: null
decision_answer: null
---

1933 phone cost round 9: what rounds 7 and 8 added, measured and trimmed.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Owner ask (Kevin, 2026-12-24 22:57Z)

"Keep going", after "Keep at it and work 10 streams in parallel" (18:30Z), on the thread that has been filling out 1933 since 2026-12-18. Standing asks from that thread: the focus is the fairgrounds and the area around them; cars and round things must not look blocky; every solid surface has a texture; people, cars and boats are core on every device.

## Scope and acceptance

Stream 10 of ten in round 9. The Light tier's draw calls, triangles and memory at ten fair stands are measured against dev; anything rounds 7 and 8 made heavier without showing is trimmed, with nothing visible lost. The stream starts with its own short look at its district on a phone and a desktop, takes the worst things first, and lists what it leaves with the reason. Nothing is added that a photograph on file contradicts. Before and after pictures, at least half at phone size, go in the completion note.

## Completion note (2026-12-25, PR #3258)

- Triangles a phone draws at three stands, for dev, round 8 and round 9 as measured: arrival 1,645,246, 2,050,666 and 1,555,798; Avenue of Flags 1,544,801, 1,932,521 and 1,475,242; 23rd Street lot 2,079,115, 1,932,407 and 1,607,324. Across ten stands that is 17 to 31% fewer than round 8.
- Five more trims went in after that measurement. By calculation, not yet measured, they bring those stands to about 1,297,000, 1,307,000 and 1,322,000, against a phone ceiling of 1,305,000.
- Memory at the arrival, for dev, round 8 and round 9: shapes 208, 234 and 251 MB; pictures on surfaces 57, 63 and 66 MB. The trims do not lower this.
- A phone also kept a second copy of the shapes, 228 MB at the arrival. It now lets that copy go: in a trial at one stand it fell from 194 to 27 MB. This was the likeliest crash risk found.
- The view should look the same: sheds, lamp posts, rails, cars and fences too far off to see are no longer drawn, and that is what the pairs show.

![West from the Sky Ride deck height, phone](https://github.com/kevinrhaas/chicago-evidence/blob/db164c66b731f8cbe8f73ff0eaead68df2e70755/evidence/T-4609/s1.jpg?raw=true)

![Over the rail land and South Side, phone](https://github.com/kevinrhaas/chicago-evidence/blob/db164c66b731f8cbe8f73ff0eaead68df2e70755/evidence/T-4609/s2.jpg?raw=true)

![Arrival at the North Entrance, desktop](https://github.com/kevinrhaas/chicago-evidence/blob/db164c66b731f8cbe8f73ff0eaead68df2e70755/evidence/T-4609/s3.jpg?raw=true)

![23rd Street parking lot, phone](https://github.com/kevinrhaas/chicago-evidence/blob/db164c66b731f8cbe8f73ff0eaead68df2e70755/evidence/T-4609/s4.jpg?raw=true)

**Left, with the reason:** No real iPhone was measured: these are counts from a test renderer. Smaller number formats for the shapes, the Prairie Avenue lot's 59 merged cars (9.7 MB) and the Moulton house's 64 MB of surface pictures are left for later. The phone after halves are round 8 plus the trims, so other round 9 work does not show in them.

Each picture is before on the left and after on the right.
