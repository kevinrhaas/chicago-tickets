---
id: T-4504
title: People review: check eleven merged people changes by eye and on devices
state: open
epic: RENDERING
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-21
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

People review: check eleven merged people changes by eye and on devices.

On Kevin's decision (2026-12-22, "Yes, close them"), these six people tickets were closed once their code was merged into dev. Each still needs the check listed here, which a cloud run could not do. Their own ticket files keep the full progress notes.

- **H05, T-4291 (#3101), Ultra people budget on strong desktops:** A/B on a real strong desktop at the same camera, roster and time; the memory plateau after switching back; matched before/after views in motion. The PEOPLE_ULTRA numbers are a first setting to calibrate from that run.
  - **Mac check, 2026-12-24:** Partly done. Same camera path and time, 60 s at Full then Ultra, p95 in ms: Prairie 17.0 / 24.8, Lake 16.7 / 16.8, Fort 50.0 / 56.7, 1871 fire 50.0 / 50.0. Switching back frees Ultra's 154.8 MB of targets on every route. Geometries did not return to the starting count (Fort 2,141 → 3,675 → 3,450), but the town was still loading, so a leak is neither shown nor ruled out. Left: a settled memory run and views in motion.
  - **Mac check, 2026-12-27** ([evidence](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27)): p95 in ms at Full then Ultra, 120 Hz: Prairie 17.2 / 17.1, Lake 16.7 / 16.8, Fort 50.0 / 58.3, 1871 after the fire 50.1 / 50.1. Switching back again freed the 154.8 MB of targets. Left: a settled memory run and views in motion.
- **H18, T-4304 (#3087), fewer repeated faces in a street:** matched before/after views in motion in a browser or on hardware (T-4288's review set); re-measure boot bytes with the 11.6 KB table. Whether to widen faces across reference pools is a depiction decision for Kevin.
  - **Mac check, 2026-12-24:** Boot bytes re-measured with `measure_boot_bytes.mjs` against a local published copy of dev 40cb762c6, all 24 cells (four years, phone and desktop, three detail levels). First-visit download in MB, lowest to highest cell, with the committed `boot-bytes.js` (26 November) in brackets: 1812 19.2 to 19.9 (18.7 to 19.3), 1835 41.4 to 46.0 (17.3 to 20.7), 1871 45.6 to 49.4 (17.8 to 18.5), 1904 64.6 to 88.6 (59.6 to 84.6). The growth is everything added since then; the face table is only 11.6 KB of it. The committed table is therefore out of date for 1835 and 1871, so the first-visit arrival forecast there starts far too low; `--write` refreshes it (a code PR, not made here). Left: views in motion and Kevin's decision on widening faces.
- **H19, T-4305 (#3098), likeness provenance gate:** confirm the 25 open texture rights and the McKinlock and Walker scene ages (held for H02, T-4288); store the evidence report in chicago-evidence; community review.
  - **Mac check, 2026-12-24:** Not done: these are rights, age and community reviews, not browser checks.
- **H27, T-4312 (#3099), reference motion library:** Kevin decides capture or licensing of clips for the six profiles; then compare loaded walk, pivot, reach and sit/stand, with before/after views in motion.
  - **Mac check, 2026-12-24:** Not done: waits on Kevin's choice to capture or license clips.
- **H33, T-4318 (#3126), walkers keep their look through hand-overs:** on a GPU, review card and shoe silhouette changes, the knot, the far arm's carrying pose, contact during reversal and the dithered fade; a before/after video of a walker approaching in 1871; whether an anonymous walker's face now reads differently.
  - **Mac check, 2026-12-24:** Not passed. In 1871 on the deployed dev site few near walkers become whole figures at all (0.3 against 14.3 coarse inside 20 m, seconds 20 to 40 after the fire at Clark and Washington), so most hand-overs could not be reviewed. The finding is on H07, T-4293. Left: that fix, then a person's review of the approach video.
  - **Correction, 2026-12-27:** the 0.3 whole walkers above was a counting mistake (see T-4293). About 16 of 41 people inside 20 m are whole, so hand-overs can be reviewed in 1871 now. Left: a person watches the approach.
- **H42, T-4327 (#3122), shared detail stager:** real GPU frame times, vsync, display target and facial cadence on device with the full town (needs H01, T-4287, and H40 traces; record `api.motionGuard`); look at the upscaling label on a device.
  - **Mac check, 2026-12-24:** Partly done. Real frame times are on H01, T-4287. `api.motionGuard` read not upscaled on all four routes at fixed pacing, and its label said High sharpness, matching the full 2560×1440 buffer. Left: adaptive pacing under load, facial cadence, and the label when it does upscale.

**Added 2026-12-26.** On Kevin's decision (2026-12-26, "Yes"), five more people tickets were closed once their code was merged into dev, and what they had left is listed here. Seven others he agreed to were not closed: an independent picture review the same day found faults or could not judge them, and they are being worked (T-4297, T-4298, T-4308, T-4309, T-4311, T-4322, T-4329).

- **H07, T-4293 (#3104, #3200, #3232), people ready before the camera arrives:** re-run the 1871 fire walk at Clark and Washington in a Mac browser and count near walkers drawn whole at the requested detail (11% to about 45% in the Node model only; the ticket asked 99% inside 20 m on the warm 1904 walk). This also opens the H33 approach video above. Then: real speech timing and the timeout path in the world, memory held on a phone and a desktop, a weak PC, views in motion.
  - Leftover: `probe_roam_people_1871.mjs` reported 0 whole figures because it did not count street walkers; confirm before trusting it.
  - **Mac check, 2026-12-27** ([evidence](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27)): Not passed. 39% of people inside 20 m whole at the requested detail in seconds 20 to 40, against 99% asked and about 45% modelled. Prairie missed only in the first 5 s of one run. The probe's count of street walkers is confirmed working. Left: more of 1871's near walkers whole (code), and the speech, phone, weak PC and motion checks.
- **H13, T-4299 (#3168), eyes, lids, head and shoulders together:** a person watches a two-person talk, a passing visitor and a standing group for 30 s each, with before and after footage; then a phone and the lower detail levels. Repeat after the H12 eye fixes (T-4298) land, since the numbers predate them.
- **H17, T-4303 (#3166), hair in motion and under hats:** a person watches turns and gusts before and after, with GPU pixel coverage and density; build cost of the hair room on a phone.
  - Leftovers: changing Ultra or the detail level still swaps hair in one frame (by H05's design); neck movement against the collar; hair crossing the hat band is reported, not prevented.
- **H28, T-4313 (#3114, #3201), clean foot landing and release:** slow replay of straight and corner walks in a real browser and on a phone (`node tools/qa_human_landing.mjs --out DIR` writes the replay links), with matched before and after clips.
  - Leftover: only the 90 degree corner is gated; gentle bends and winding paths are partly weighed.
- **H34, T-4319 (#3089, #3213, #3248), far people move smoothly:** the 4K pan and follow on real hardware with footage (`REAL_GPU=1` on `tools/qa_crowd_pan_follow.mjs`).
  - Leftovers: far seated people still stand on phones and weak computers (about 1 MiB to fix); drivers seated by a clip; dark patches through a long skirt's lap on the seated middle body.
  - **Mac check, 2026-12-27** ([evidence](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27)): the pan and follow ran on Metal at 3840×2160: no freeze, flip, jump or missing load. Left: a person watches it move, on a 4K display if there is one.

**Acceptance:** each check above is done on a real browser or device, with its result written under that line here, and any defect it finds filed as its own ticket.

Mac check on a MacBook Pro M5 Max, Metal, dev 40cb762c6: [evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24). Findings went onto the tickets that own them (T-4292, T-4293, T-4308, T-4325, T-4329), so no new ticket was filed. Stays open.

## Added 2026-12-26 from chicago#3363

- **T-4301:** listen and watch several speakers in each year; `?lips=loudness` shows the old jaw.
- **T-4315:** walk behind people coming down Kimball's stoop and a plank edge; the framing of the 1812 runner stop.
- **T-4321:** watch 1638 Prairie's callers go in and out by the porch door, and doorways in motion generally.
- **T-4306, T-4325:** kneeling and seated people close to; people's frame time at the Fort on the Mac and a phone.
  - **Mac check, 2026-12-27** ([evidence](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27)): people's time at the Fort on the Mac is 14.8 ms p95 against 3 (T-4325). Left: a phone, and kneeling and seated people close to.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:30:48 AM CT): Mac check done 2026-12-27: results in the note; none passes everything it asks for
