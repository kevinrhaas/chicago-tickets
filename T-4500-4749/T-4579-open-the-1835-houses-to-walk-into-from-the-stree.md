---
id: T-4579
title: Open the 1835 houses to walk into from the street and furnish them with drawn 1835 pieces
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-24
pr: 3264
claimed_by: run 12/24/2026, 12:47:20 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T03:26:17Z
claimed_run: null
claimed_at: 2026-12-24T18:47:21.357Z
decision: null
decision_answer: null
---

Kevin, 2026-12-24 18:18Z (thread "Assess Tripo and AI 3D for higher fidelity"): "Keep at it and work 10
streams in parallel"; on the card "Run these ten furniture streams in parallel, each with its own ticket?"
he chose **"Run all ten"** (one ticket per stream, own thread and PR). This is stream 7, the 1835 pieces,
which first needs the 1835 houses opened to walk into: today only 1871 and 1904 rooms can be entered from
the street (`main.js` `landmarkInteriors`). Brief: project files `ai3d-pilot-2026-12-17/ten-streams/BRIEF.md`.

**Scope.**
- Open the 1835 town's buildings to walk into from the street the way T-4440 opened 1904's Prairie
  houses: each building's rooms planned on the worker from its drawn outside
  (`interiors/exteriors/1835.json`, `interiors/lib/early.mjs` / `compound.mjs`, T-4099/T-4108) with the
  1835 room library, placed where `buildings.js` draws its model, prepared on approach, entered by its
  street door, furnished and dressed from the period kit.
- Draw the 1835 furniture kinds the 1835 rooms place that are still procedural (models.json kinds),
  museum photograph first, AI-drawn reference marked reconstructed otherwise; TRELLIS.2 on the L4;
  wired as `<kind>_d1835` pieces, hosted on the media host, never in the site.
- Phones and the Light tier keep the procedural pieces. AGENTS.md's 1835 / Indigenous-history
  constraint applies.

**Acceptance.**
- On a computer at 1835, walking to a house's front door prepares it; Interact opens the door; the
  visitor walks in, through its rooms and up its stair, and out again; no page error.
- `?interiors=0` leaves 1835 as before; 1871 and 1904 entries unchanged (their tests pass).
- The 1835 rooms seen inside hold drawn 1835 pieces where one exists; new pieces sized true, seats
  facing the room (`test_interiors_models.mjs`).
- Site stays inside its 798 MB budget; source index inside its budget.
- Before/after pictures (desktop and phone) in the PR and the completion note.

## Completion (2026-12-25, PR #3264)

Every 1835 building with a street door can be walked into on a computer and a phone (747 plan): rooms
planned from the drawn outside, placed on the model, furnished from the 1835 kit. Buildings of several
parts are held and cut part by part; two fixes found on the way (dark rooms in plans with parts, yard
ground drawn over floors). Eleven 1835 pieces draw a 3D model on computers: the Art Institute's Windsor
side chair (1952.922, replacing the drawn Windsor) and ten drawn pieces (barrel, writing table, kitchen
dresser, high stool, trestle table, settle, sideboard, plain table, water pail, wood box). Phones keep the
procedural pieces. Liberty L-1835-walk-in-4579.

**Walking in, before / after** (Washington at Dearborn, desktop)

<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/walkin-before-street-desktop.jpg" width="49%"> <img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/walkin-after-street-open-desktop.jpg" width="49%">

<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/walkin-after-entry-desktop.jpg" width="49%"> <img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/walkin-after-parlor-desktop.jpg" width="49%">

**The pieces, before (procedural) / after**

<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/compare-kitchen.jpg" width="100%">
<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/compare-sitting-room.jpg" width="100%">
<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/compare-tavern-dining.jpg" width="100%">

**Phone (390x780)**

<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/walkin-before-street-mobile.jpg" width="24%"> <img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/walkin-after-street-open-mobile.jpg" width="24%"> <img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/walkin-after-parlor-mobile.jpg" width="24%"> <img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/c063e343525987e38396c63f044b0d18a448553f/evidence/T-4579/pieces-after-kitchen-mobile.jpg" width="24%">

**Leftovers (no follow-up tickets):** the Met chest of drawers (34.100.10) ran out of GPU memory on the
L4 and stays procedural; people are not drawn indoors in 1835; the house-doors layer's dark doorway shows
while an entry is held; stove, scales and shop counter pieces not drawn.
