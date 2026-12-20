---
id: T-4414
title: 1893 rail runs with riders and drivers: Intramural, Alley L, Terminal trains, cable cars, Moving Sidewalk
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-18
closed: 2026-12-18
pr: 3041
claimed_by: run 12/18/2026, 11:06:50 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-19T01:31:11Z
claimed_run: null
claimed_at: 2026-12-18T17:06:51.690Z
decision: null
decision_answer: null
---

1893 rail runs with riders and drivers: Intramural, Alley L, Terminal trains, cable cars, Moving Sidewalk.

Kevin 2026-12-18 17:00Z (thread "Assess what 1893 is still missing"), picking groups from the assessment (https://claude.ai/artifact/3omrQmjGwrDK6FaD2MQ43t): "work on all these", then "you can start some of that in parallel". His standing focus: the fairgrounds and the surrounding area first, downtown last. His rule for every year: "everything you could board or drive you should be able to do both", and where there is a crew, ride with the crew or take the controls (T-3557 machinery: transport-interactions.js, transit-ride.js, boat-pilot.js; launch pattern in launch-circuit-1893.js, T-4407).

His words: "Nothing moves. Terminal Station has 35 tracks and no trains. The Alley L and the Intramural railway both ran that day, but their cars are parked and empty. The cable cars, launches and gondolas sit still too." Kevin earlier (13:27Z): "Looks like a train but not moving"; (13:38Z): "The moving sidewalk is not moving you should be able to board it". The boats (launches, gondolas, Viking, Columbus) stay in T-4407.

**Acceptance**

- Intramural Railway trains run the loop between its stations on the day's timetable (intramural-train-1893.js is static geometry today), carrying riders; board at any station and ride; take the motorman's controls and hand back.
- The South Side Alley L runs into the fair terminal on its structure; IC express and suburban trains arrive and leave Terminal Station's tracks from 3 July (fair-calendar-1893.js), with passengers on the platforms.
- Cable cars on Cottage Grove and the other approach lines run where the 1893 scene draws them.
- The Moving Sidewalk on the long pier moves and can be ridden (ride only: no controls existed).
- Each with a gate test (service runs, riders board and alight, nothing passes through another) and desktop and phone before/after pictures.


## Result (PR #3041, 2026-12-18)

What runs now:
- **Intramural Railway**: 8 trains round the loop stopping at every station, riders on the benches and a motorman in each cab. You can board anywhere, ride, take the controls and hand them back.
- **Alley L**: a train on each Annex track runs in, stands and backs out, with riders at the open windows. You can ride or drive it.
- **Terminal Station**: 8 IC trains come and go, coach sets stand at the platforms, passengers wait. You can ride or drive. They show on days from 3 July by the fair calendar, so they need PR #3031.
- **Moving Sidewalk**: the benches run the pier loop with riders. You can ride it, stepping off anywhere.
- **Cable cars**: the 1893 fair scene draws none (no Cottage Grove line), so these are the downtown scene's State Street and Wabash Avenue trains. They run with a gripman and riders, and you can ride or drive.

Gate step tools/test_fair_rail_runs_1893.mjs checks that each service runs, that the visitor boards, rides, drives and hands back, and that no train passes through another. Liberty L-1893-rail-runs-4414.

Before (left) and after (right), desktop then phone:

**Intramural: riding a seat**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/intra-seat-d.png?raw=true" width="960" alt="Intramural: riding a seat, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/intra-seat-m.png?raw=true" width="480" alt="Intramural: riding a seat, phone">

**Intramural: a train on the loop**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/intra-run-d.png?raw=true" width="960" alt="Intramural: a train on the loop, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/intra-run-m.png?raw=true" width="480" alt="Intramural: a train on the loop, phone">

**Alley L at the fair terminal**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/alley-d.png?raw=true" width="960" alt="Alley L at the fair terminal, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/alley-m.png?raw=true" width="480" alt="Alley L at the fair terminal, phone">

**Moving Sidewalk running with riders**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/walkway-d.png?raw=true" width="960" alt="Moving Sidewalk running with riders, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/walkway-m.png?raw=true" width="480" alt="Moving Sidewalk running with riders, phone">

**Moving Sidewalk: riding a bench**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/walkway-seat-d.png?raw=true" width="960" alt="Moving Sidewalk: riding a bench, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/walkway-seat-m.png?raw=true" width="480" alt="Moving Sidewalk: riding a bench, phone">

**Terminal Station: IC trains at the platforms**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/terminal-d.png?raw=true" width="960" alt="Terminal Station: IC trains at the platforms, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/terminal-m.png?raw=true" width="480" alt="Terminal Station: IC trains at the platforms, phone">

**Riding an IC train out of the Terminal**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/ic-ride-d.png?raw=true" width="960" alt="Riding an IC train out of the Terminal, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/ic-ride-m.png?raw=true" width="480" alt="Riding an IC train out of the Terminal, phone">

**Downtown: on a State Street grip car**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/cable-seat-d.png?raw=true" width="960" alt="Downtown: on a State Street grip car, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/cable-seat-m.png?raw=true" width="480" alt="Downtown: on a State Street grip car, phone">

**Downtown: a State Street cable train**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/cable-run-d.png?raw=true" width="960" alt="Downtown: a State Street cable train, desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/75f29d3b6ba17130ceadcf71a1485db7b1a1af80/evidence/T-4414/cable-run-m.png?raw=true" width="480" alt="Downtown: a State Street cable train, phone">


## Riders step off and on (PR #3051, 2026-12-19)

Kevin, 2026-12-18, "Go for it". At every Intramural stop the platform-side gates slide open, riders rise and step out nearest-gate first, those waiting step in, and the train waits till all are aboard. Nobody is made or taken away: those who get off wait on the platform for a later train. The platform's track-edge rail is opened. Liberty L-1893-intramural-riders-4414. Not done: the Alley L, IC and cable-car termini (riders come from and go into the fair crowd, T-4415).

Before / after (Midway platform):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2fb79f557baca5180af4e588d26dd650cd5cd15a/evidence/T-4414/riders/pb.png?raw=true" width="480" alt="before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/2fb79f557baca5180af4e588d26dd650cd5cd15a/evidence/T-4414/riders/pa.png?raw=true" width="480" alt="after">

Stepping off, stepping on:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2fb79f557baca5180af4e588d26dd650cd5cd15a/evidence/T-4414/riders/off.png?raw=true" width="480" alt="stepping off"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/2fb79f557baca5180af4e588d26dd650cd5cd15a/evidence/T-4414/riders/on.png?raw=true" width="480" alt="stepping on">

Phone, before / after / stepping off:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2fb79f557baca5180af4e588d26dd650cd5cd15a/evidence/T-4414/riders/pbm.png?raw=true" width="240" alt="phone before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/2fb79f557baca5180af4e588d26dd650cd5cd15a/evidence/T-4414/riders/pam.png?raw=true" width="240" alt="phone after"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/2fb79f557baca5180af4e588d26dd650cd5cd15a/evidence/T-4414/riders/offm.png?raw=true" width="240" alt="phone off">

## Riders at the other lines, and riders come and go (PR #3057, 2026-12-19)

Kevin, 2026-12-19, "Keep going" (twice). Alley L riders use the coach end doors at the Annex terminal, Illinois Central passengers the end platforms and steps at the Terminal Station, cable car riders the knee space and running board on the curb side. Riders who get off now walk away: down 19 of the 22 Intramural station stairs, to the Alley L concourse and the IC perron, and across to the sidewalk at 21 of 32 cable corners; visitors come up the same ways to ride. Nobody joins or leaves while the end of that walk is in view. Liberties L-1893-termini-riders-4414, L-1893-riders-come-and-go-4414.

Before / after, visitors come up the 62nd Street stairs:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/097a74079dbdd47fd867a2607775a895573ff3e0/evidence/T-4414/comego/sub.jpg?raw=true" width="480" alt="before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/097a74079dbdd47fd867a2607775a895573ff3e0/evidence/T-4414/comego/sua.jpg?raw=true" width="480" alt="after"> 

Before / after, cable car riders cross to the sidewalk:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/097a74079dbdd47fd867a2607775a895573ff3e0/evidence/T-4414/comego/cfb.jpg?raw=true" width="480" alt="before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/097a74079dbdd47fd867a2607775a895573ff3e0/evidence/T-4414/comego/cfa.jpg?raw=true" width="480" alt="after"> 

Before / after, Alley L riders step out at the Annex terminal:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/60ce2d5a6a69313d7fff598a6f40e9328f882fbe/evidence/T-4414/termini/afb.png?raw=true" width="480" alt="before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/60ce2d5a6a69313d7fff598a6f40e9328f882fbe/evidence/T-4414/termini/afa.png?raw=true" width="480" alt="after"> 

Phone, before / after, riders come down the Midway stairs:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/097a74079dbdd47fd867a2607775a895573ff3e0/evidence/T-4414/comego/sdbm.jpg?raw=true" width="240" alt="phone before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/097a74079dbdd47fd867a2607775a895573ff3e0/evidence/T-4414/comego/sdam.jpg?raw=true" width="240" alt="phone after"> 

## Every stop has riders coming and going (PR #3062, 2026-12-19)

Kevin, 2026-12-19, "Keep going". All 22 Intramural stops now have a way down: the walk to Chicago Junction's stair no longer zig-zags through those waiting, and Administration's far platform goes over the footbridge to the perron's stair. Cable car walks are drawn on Wabash north of Randolph, Michigan and State below Van Buren, so 28 of 32 corners have a way to the sidewalk; the 4 on cross streets (no walks drawn) keep their riders waiting in the street.

Before / after, the State cars' corner on Wabash north of Randolph:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/603227563b00e94603f26a30b02223c0b06192b7/evidence/T-4414/ways/wcb.jpg?raw=true" width="480" alt="before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/603227563b00e94603f26a30b02223c0b06192b7/evidence/T-4414/ways/wca.jpg?raw=true" width="480" alt="after"> 

Before / after, Wabash Avenue's west side north of Randolph:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/603227563b00e94603f26a30b02223c0b06192b7/evidence/T-4414/ways/wnb.jpg?raw=true" width="480" alt="before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/603227563b00e94603f26a30b02223c0b06192b7/evidence/T-4414/ways/wna.jpg?raw=true" width="480" alt="after"> 

Phone, before / after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/603227563b00e94603f26a30b02223c0b06192b7/evidence/T-4414/ways/wcbm.jpg?raw=true" width="240" alt="phone before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/603227563b00e94603f26a30b02223c0b06192b7/evidence/T-4414/ways/wcam.jpg?raw=true" width="240" alt="phone after"> 

## Sidewalks on the cable cars' cross streets (PR #3068, 2026-12-19)

Kevin, 2026-12-19, "Keep going". The Madison, Randolph and Lake Street legs the cable cars turn along get sidewalks up to the building fronts, stopping where the north-south walks take the corner. All 32 cable corners now have riders stepping to and from the sidewalk.

Before / after, State cars at Madison:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2a6f2ee9d5befa413e8cd0c1f6e7e3c2b1d2fde4/evidence/T-4414/cross/mdb.jpg?raw=true" width="480" alt="before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/2a6f2ee9d5befa413e8cd0c1f6e7e3c2b1d2fde4/evidence/T-4414/cross/mda.jpg?raw=true" width="480" alt="after"> 

Phone, before / after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2a6f2ee9d5befa413e8cd0c1f6e7e3c2b1d2fde4/evidence/T-4414/cross/mdbm.jpg?raw=true" width="240" alt="phone before"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/2a6f2ee9d5befa413e8cd0c1f6e7e3c2b1d2fde4/evidence/T-4414/cross/mdam.jpg?raw=true" width="240" alt="phone after"> 

### Part 7: Cottage Grove cable cars (PR 3080), 2026-12-20

This covers the acceptance item "cable cars on Cottage Grove ... where the 1893 scene draws them". The scene draws Cottage Grove Avenue from 56th to 67th Street along the Midway's west end, and it was bare.

- Two cable tracks now run the length of the drawn avenue.
- Four green trains (a grip car and two trailers) run each way. They call at every cross street and at the Midway's Cottage Grove entrance, 20 stops in all.
- Northbound riders at the Midway walk round the ticket booths and in at the gate, and people come out to ride.
- You can board, ride, or take the grip and hand it back.

Source: the 1893 Rand McNally guide, pp. 44–45, 238 and 306. Liberty L-1893-cottage-grove-cable-4414.

Before and after, the Midway's Cottage Grove entrance from the air:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-g18ls8/evidence/T-4414/cottage/air-before.jpg?raw=true" width="640"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-g18ls8/evidence/T-4414/cottage/air-after.jpg?raw=true" width="640">

Before and after, Cottage Grove at 62nd Street:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-g18ls8/evidence/T-4414/cottage/street-before.jpg?raw=true" width="640"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-g18ls8/evidence/T-4414/cottage/street-after.jpg?raw=true" width="640">

A train at the Midway entrance, riding, and holding the grip:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-g18ls8/evidence/T-4414/cottage/midway-gate.jpg?raw=true" width="640"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-g18ls8/evidence/T-4414/cottage/ride.jpg?raw=true" width="640"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/claude/project-thread-g18ls8/evidence/T-4414/cottage/grip.jpg?raw=true" width="640">
