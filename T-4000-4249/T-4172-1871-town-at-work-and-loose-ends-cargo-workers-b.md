---
id: T-4172
title: 1871 town at work and loose ends: cargo, workers, ball crowd, readables, crib, room tone, time stream, ship detail, life stories for everyone
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-13
pr: 2882
claimed_by: run 12/12/2026, 10:05:08 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T16:52:59Z
claimed_run: null
claimed_at: 2026-12-12T16:05:09.150Z
decision: null
decision_answer: null
---

1871 town at work and loose ends: cargo, workers, ball crowd, readables, crib, room tone, time stream, ship detail, life stories for everyone.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **L9** River cargo carried as crates or boards, never sacks or barrels; distant haulers carry nothing (source: PR 2607)
- **L10** Elevators, packing houses and track gangs have no workers; nobody's walk to work crosses a bridge (source: PR 2710)
- **W12** Ball grounds have no game-day crowd (source: PR 2515)
- **L14** Readable documents: the notebook doesn't record a read; wall sheets on burning buildings don't burn (source: PR 2715)
- **L15** Water crib: keeper's fire-night work, crib light seen from shore, fire-twisted railings (source: T-3887)
- **L16** Indoors: no room tone by kind (no recorded source) (source: PR 2838)
- **L17** Time stream: 1812, 1835 and 1871 show only curated captions (1904 has 213 sourced events) (source: PR 2735)
- **L18** Life stories only for 1871 men; none for women, children, other years; crowd extras have no person id, so no tales or asks (source: Life-stories plan, PR 2874)
- **L19** Ships take their detail at boot (a Settings change needs a reload); near hull shadow during the fade (source: PR 2673)
- **L20** The crib keeper's role card still opens as a modal on walk-up (source: PR 2571)

## Notes

L18 voices cost ElevenLabs credits: keep to the life-stories plan Kevin approved on 2026-12-10, and every story tells the person's own record. People stay drawn on the people rigs, never from boxes. L16 needs a recorded source per room kind.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Completion (2026-12-12, PR #2882)

Each item was re-checked on today's dev first. Before = today's dev, after = PR #2882, same pose.

- **W12, ball crowd: done.** On the 16 home dates of 1871 the grounds fill from 2 p.m., the stands first. 29 Sept starts at 3:05 before about 7,000 (SABR). The other crowds are reconstructed (L-1871-ball-crowd-4172).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c44989e7eb1bb6b25d56c21d192960607e9feae3/evidence/T-4172/ball.png?raw=true" width="900">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c44989e7eb1bb6b25d56c21d192960607e9feae3/evidence/T-4172/ballup.png?raw=true" width="900">

- **L10, workers: done.** There are hands at the ten drawn elevators and the slaughter house, section gangs on the track by the freight houses, and walks to work over the river bridges. The elevator hands pass the town people test, but my still from above Munger & Armour's caught only one figure there, so the track gang is the picture.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c44989e7eb1bb6b25d56c21d192960607e9feae3/evidence/T-4172/track.png?raw=true" width="900">

- **L9, cargo: done.** River freight is sacks, barrels and cases by each hand's id, and distant hauliers carry their load out and walk back empty. My stills caught the hands between loads, so this is shown by tools/test_human_tasks.mjs, not a picture.
- **L14, readables: done.** Sheets brown, blacken and go with their burning building, and drop out of Interact; boards and posts char. Recording a read was already on dev (T-4118 Log book, "Things you read"). The picture is the Merchants' Insurance board at 1:22 a.m., brightened.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c44989e7eb1bb6b25d56c21d192960607e9feae3/evidence/T-4172/notice.png?raw=true" width="900">

- **L15, crib: done.** The lamp shows from shore at night. On the fire night brands fall on the deck and the keeper sweeps them into the lake. The tunnel railings twist once the fire reaches them.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c44989e7eb1bb6b25d56c21d192960607e9feae3/evidence/T-4172/cribzoom.png?raw=true" width="900">

- **L16, room tone: done.** Three CC0 recordings: a clock, a stove (kitchens, and parlours in the cold months) and stable horses. Each plays only in its room. They are hosted and verified. Sound only, so there is no picture.
- **L17, time stream: done.** The 1812, 1835 and 1871 pools have 293, 293 and 257 sourced events (were 36, 36 and 44), checked by tools/check_timestream.py.
- **L18, life stories: done for 1904, text only.** 312 of 442 people now tell their own record; 1871 women and children were already done by PR 2874. Nothing was voiced and no credits were spent.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c44989e7eb1bb6b25d56c21d192960607e9feae3/evidence/T-4172/story.png?raw=true" width="900">

- **L19, ships: shadow done.** The near hull's shadow fades with the hull.
- **L20, crib keeper card: done.** Walking up opens it beside the walk; it is not modal and closes when you walk on.

**Left as is (no new tickets):**
- L18: crowd extras still have no person id. Their figures are never handed over, so there is nothing to hang tales on without a new person model.
- L18: 1812 and 1835 records are too thin for their own story, so those people still tell a town story. 1904 stories stay plain until 1904's voiced segment library, which needs credits.
- L19: a Detail change still needs a reload for ships, because rebuilding 250 hull templates mid-walk would be a visible hitch.
