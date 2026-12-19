---
id: T-4175
title: 1871 places the story campaigns need: Pinkerton's agency office, Union Rolling Mill, abstract offices, Lull & Holmes planing mill, Relief and Aid Society
state: review
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-19
pr: 3077
claimed_by: run 12/18/2026, 11:30:31 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-19T18:38:38Z
claimed_run: null
claimed_at: 2026-12-18T17:30:32.589Z
decision: null
decision_answer: null
---

1871 places the story campaigns need: Pinkerton's agency office, Union Rolling Mill, abstract offices, Lull & Holmes planing mill, Relief and Aid Society.

Filed on the owner's word, 2026-12-12 (thread "Develop five 1871 trek story concepts"), by decision card: "Add the five missing 1871 places to the model now?" → "File one grouped ticket". Earlier the same day: "if you know of others in history that should be there that aren't let's add them to the story and 1871 buildings". The story campaigns in [The Great Fire: story concepts](https://claude.ai/artifact/2vtFXDyRuhsyXB244u2sf9) use each place below.

## Items

- **P1 Pinkerton's National Detective Agency office.** Not in the model (no landmark, no front). The agency's early records burned in 1871 (Library of Congress). Edwards 1871 lists "Pinkerton Allan, Pinkerton's Nat. Detective Agency" with W. Monroe 554 (likely his house, p. 719); find the office address in the classified section or Andreas before placing it.
- **P2 Union Rolling Mill Co.** Not in the model. Bessemer steel works on the South Branch, "the only facility west of Cleveland where steel is made by the Bessemer method" (greatchicagofire.org timeline, 28 July 1871). Edwards: supt. Thomas Robinson, "Ashland av. cor. ..." (p. 762). Find the works' site (Andreas vol. 3 or a bird's-eye view) and build it as works, converter house and stacks.
- **P3 The three abstract firms.** They already stand as directory fronts: Chase Bros. & Co., 48 LaSalle; Jones & Sellers, 70 Washington; Shortall & Hoard, 10 Clark (data/context/1871/directory_fronts.json / occupancy.json). Make sure each front's sign and card say what they were (abstracts of title, conveyancers) and that the card notes how their books were saved in the fire. No new buildings unless a picture shows one.
- **P4 Lull & Holmes planing mill, Canal Street.** The Saturday night fire of 7 October started here (Andreas pp. 705-706, already cited in data/fire/1871.json). Check whether a mill stands on its lot; if not, add it, and burnt for the fire and after-fire years.
- **P5 Chicago Relief and Aid Society offices after the fire.** Edwards names O. C. Gibbs as secretary (p. 353). Find where the society worked after 9 October 1871 (Andreas; the society's 1874 report) and add it for the after-fire roam.
- **P6 Players on the field on game days.** Kevin, 2026-12-12: "the ballpark there are now ballgame crowds and a ballgame?" T-4172 (PR 2882) fills the White Stockings' grounds with the crowd on the 16 home dates of 1871 (data/humans/ball_games_1871.json), but nobody plays. Add both nines on the field during the game hours: White Stockings and the visitors in 1871 uniforms, pitching underhand from the pitcher's position with no mound (1871 Base-Ball Guide, see the T-3888 notes), batting, fielding, running, and the umpire. Innings loop at a plausible pace; the crowd reacts to hits. Build on the people rigs, never from primitives. Needs PR 2882 merged first.

## Notes

Build from pictures where they exist (Andreas, CHM, Newberry, bird's-eye views). Where none is found, build at the reconstructed tier with a liberty, or write why it stays as is. Re-check each item on today's dev before starting.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Completion — P6 ball players (2026-12-18, PR #3039)

On the White Stockings' sixteen home game days, from 14:30, both nines walk out from the gate and play. The pitching is underhand from the box, with no mound. There is a striker with a bat, fielding, throws, catches, runners, an umpire who calls, and spectators who cheer the hits, with the innings looping. Everyone is on the people rigs. The club uniforms come from the 1870-71 papers. The liberty is L-1871-ball-players-4175.

Before (dev) and after, 29 Sep 1871 vs Boston, 15:30:

![before](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-kxa6a4/evidence/T-4175-p6/pitch-desktop-before.jpg)
![after](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-kxa6a4/evidence/T-4175-p6/pitch-desktop-after.jpg)
![the swing](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-kxa6a4/evidence/T-4175-p6/swing-desktop-after.jpg)
![walking in](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-kxa6a4/evidence/T-4175-p6/walk-in-desktop-after.jpg)

Phone, before and after:

<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-kxa6a4/evidence/T-4175-p6/pitch-mobile-before.jpg" width="240"> <img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-kxa6a4/evidence/T-4175-p6/pitch-mobile-after.jpg" width="240">

Leftovers (no tickets):
- The players are unnamed.
- No lettering on the shirts.
- No sounds.
- The waiting side stands by its bench.
- The crowd-layer spectators stay still; eight staged ones cheer.

The story-doc stand-ins from the thread were not part of this.

## Completion — P7 ball game, round two (2026-12-19, PR #3039)

Kevin, 2026-12-18 asked for five things: "the players are unnamed • the uniforms have no lettering • there are no game sounds • the waiting side stands still • the spectators don't react yet". All five are done:

- Every player and the umpire is named, with position and batting place, from that day's box score (Retrosheet 1871 game logs).
- The clubs' breast lettering is drawn: Boston's red "Boston" in German text, the Mutuals' M, Kekionga's K, Rockford's F.C., Cleveland's FC, and the spring White Stockings' C.
- You hear the bat, the catches, the umpire's "You're out" and the cheer, later the farther you stand. The four recordings are CC0 and hosted.
- The waiting side sits on its bench, talks, and rises to cheer, and the next striker swings on deck.
- The stand claps and cheers, and the far crowd rises on its toes at a hit.

Names, before and after:

![before](https://github.com/kevinrhaas/chicago-evidence/blob/2a70ab580214e27b220637479644644cca141ea7/evidence/T-4175-p7/cards-desktop-before.jpg?raw=true)
![after](https://github.com/kevinrhaas/chicago-evidence/blob/2a70ab580214e27b220637479644644cca141ea7/evidence/T-4175-p7/cards-desktop-after.jpg?raw=true)

Lettering, before and after:

![before](https://github.com/kevinrhaas/chicago-evidence/blob/2a70ab580214e27b220637479644644cca141ea7/evidence/T-4175-p7/letters-desktop-before.jpg?raw=true)
![after](https://github.com/kevinrhaas/chicago-evidence/blob/2a70ab580214e27b220637479644644cca141ea7/evidence/T-4175-p7/letters-desktop-after.jpg?raw=true)

The bench, before and after:

![before](https://github.com/kevinrhaas/chicago-evidence/blob/2a70ab580214e27b220637479644644cca141ea7/evidence/T-4175-p7/bench-desktop-before.jpg?raw=true)
![after](https://github.com/kevinrhaas/chicago-evidence/blob/2a70ab580214e27b220637479644644cca141ea7/evidence/T-4175-p7/bench-desktop-after.jpg?raw=true)

Leftovers (no tickets):
- A runner's bat is not left on the ground.
- No score is kept or shown.
- No sound of the ball on the ground.
- Cleveland's shield behind its monogram is not drawn.

## Completion — P8 ball game, round three (2026-12-19, PR #3066)

Kevin, 2026-12-19: "Keep going", on the four leftovers of round two. All four are done:

- The scoreboard keeps that day's real score, inning by inning through the afternoon, from Retrosheet's 1871 line scores.
- A striker flings his bat down when he runs, and the next man in picks it up. Men on the bench keep their bats on the ground beside them.
- You hear the ball bounce on the turf, and a bat when it's dropped. Two new CC0 recordings, both hosted.
- Cleveland's "FC" sits inside a plain shield, which is reconstructed.

The scoreboard, before and after (29 Sep 1871, 16:00):

![before](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/board-desktop-before.jpg)
![after](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/board-desktop-after.jpg)

On a phone:

![after](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/board-mobile-after.jpg)

The bats by the plate, before and after:

![before](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/bats-desktop-before.jpg)
![after](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/bats-desktop-after.jpg)

The bench, before and after:

![before](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/bench-bats-desktop-before.jpg)
![after](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/bench-bats-desktop-after.jpg)

Cleveland, before and after (8 May 1871):

![before](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/shield-desktop-before.jpg)
![after](https://github.com/kevinrhaas/chicago-evidence/raw/72fcb9ac639a1130d9c910670cfd1f9cb6448761/evidence/T-4175-p8/shield-desktop-after.jpg)

Leftovers (no tickets):
- No crowd sound between plays.
- The board has no column for the total runs.

## Completion — P9 ball game, round four (2026-12-19, PR #3077)

Kevin, 2026-12-19: "Keep going", on round three's two leftovers. Both are done:

- Between the plays you hear the stands talking across the field. The sound fades as you walk away from the grounds.
- The scoreboard has a tenth frame headed R, showing the total runs so far. It is reconstructed, like the rest of the board.

The scoreboard, before and after (29 Sep 1871, 16:00):

![before](https://github.com/kevinrhaas/chicago-evidence/raw/d280ee1d309bc777f528873d28e5c80c464b2bb9/evidence/T-4175-p9/board-desktop-before.jpg)
![after](https://github.com/kevinrhaas/chicago-evidence/raw/d280ee1d309bc777f528873d28e5c80c464b2bb9/evidence/T-4175-p9/board-desktop-after.jpg)

On a phone, before and after:

![before](https://github.com/kevinrhaas/chicago-evidence/raw/d280ee1d309bc777f528873d28e5c80c464b2bb9/evidence/T-4175-p9/board-mobile-before.jpg)
![after](https://github.com/kevinrhaas/chicago-evidence/raw/d280ee1d309bc777f528873d28e5c80c464b2bb9/evidence/T-4175-p9/board-mobile-after.jpg)

Leftover (no ticket): the plays and their order come from the script, not from a box score.
