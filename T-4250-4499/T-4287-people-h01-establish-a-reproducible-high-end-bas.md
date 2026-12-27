---
id: T-4287
title: People H01 — Establish a reproducible high-end baseline
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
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

## H01 · Establish a reproducible high-end baseline

P0 · Performance · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — Independent start. May start in parallel.

**Baseline** — Software rendering cannot certify desktop performance. Use real hardware counters and vsync traces with the full town rendered. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_frame_costs.mjs#L1-L32). Recheck current dev. Reuse [T-3553](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Pin build, power, refresh, browser, drawing buffer, governor and camera. Record cold and warm 1904 approaches, then four era routes at normal vsync. Keep pass isolation separate. Use the existing T-4174 Ultra switch for a paired Full versus Ultra comparison. Test 3840×2160 at 60 Hz and 2560×1440 at 120 Hz where supported. Proposed p95 / p99 interval targets are 17.5 / 25 ms and 9 / 12.5 ms respectively. Record actual buffer and refresh. A CPU-rendered run cannot provide this sign-off.

**Start in** [measure_people_ready.mjs](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/measure_people_ready.mjs).

**Acceptance**

- [ ] Three 60 s traces per route and target device include frame intervals, people counts by tier, residency, stalls and clock alignment. Identify software renderers and reject their speed results.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## First pass · 2026-12-15 · dev 6b51c2c1a9

The owner’s Mac handoff bundle contains Mac-tools/people-frames.mjs and its README. This runner counts successful town scene submissions at normal browser pacing and records route, resolution, actor detail and stalls. Synthetic browser checks passed. Run Full first on clean dev, then pair Ultra on eligible hardware. Record a separate presentation trace. No Mac timings or release verdict yet.

**Released 2026-12-15** (claim of Codex people audit — Mac harness 12/15/2026, 9:53:06 AM CT): First pass delivered for the Mac handoff. See the findings above and use the supplied Chicago-4D-People bundle. Remaining checks need hardware, visual review or integration. No code changes have shipped.

**Released 2026-12-15** (claim of run 12/15/2026, 9:57:05 AM CT, by Mac hardware testing): M5 Max on AC, Metal Chromium 153, dev 6b51c2c1a9, 2560x1440 at 120 Hz fixed. Accepted 26 one-minute traces with no missing graphics assets. Full / existing Ultra warm submissions per second across three repeats each were Prairie 46.58 / 38.88, Lake 64.12 / 47.29, Fort 22.80 / 27.31 and Court House 19.75 / 17.05. All missed the proposed p95 and p99 thresholds. Prairie stalls up to 1.54 s Full and 1.31 s Ultra. Separate browser trace windows showed 57.75 / 55.11 presents per second. Timing varies with other work. A lighter Prairie Full control reached 60.55. Local People-Mac/HANDOFF.md, routes.csv, measurements.csv, presentation/intervals.csv and stalls.csv. Keep open for idle-machine repeats, stall attribution and 4K60 on a supported display.

## Metal follow-up · 15 December 2026

[PR #2978](https://github.com/kevinrhaas/chicago/pull/2978) at 05960244a,
integrated as 96dcbbb5b. Metal on M5 Max, 48 GiB, macOS 26.6.2, AC,
internal 120 Hz, Chromium 153.0.8010.12, 1280 × 720 at 2×, fixed Full.
Three 60 s warm passes per route and mode plus one first Prairie entry per
mode. The recorder rejected three initial Court House passes missing the
room atlas. All three replacements used the verified published atlas.
Full p95/p99 submission intervals in ms were 25.1/27.2 on Prairie,
15.6/16.8 on Lake at Canal, 44.8/50.6 at the Fort and 71/126.6 at
the Court House fire. Separate 15 s Full compositor traces averaged
63.66, 77.14, 33.37 and 19.22 displayed frames/s respectively.

No route met the proposed 1440p120 thresholds. Background loads varied
between runs. Repeat under matched idle conditions and on a 4K60 display.
The local People-Next folder holds routes.csv, measurements.csv, stalls.csv,
presentation/intervals.csv, profiles.html and the original traces.

## H01 review · 2026-12-16

The M5 Max Metal run for [#2978](https://github.com/kevinrhaas/chicago/pull/2978) recorded 26 one-minute samples on four routes with matched Full and Ultra settings. Full p95 / p99 submission intervals were 25.1 / 27.2 ms on Prairie and 71.0 / 126.6 ms at the fire. No route met the proposed 1440p120 targets.

**Remaining work**

Repeat on quiet hardware against updated dev, with a separate presentation trace and a supported 4K60 display. Supply one baseline to H05, H40, H41 and H42.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h01--t-4287) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H01 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

**Fails.** One 60 s pass per route, 2560×1440 buffer at 120 Hz, fixed pacing. Submission interval p95 / p99 in ms, Full then Ultra: Prairie 17.0 / 25.0, 24.8 / 25.1; Lake at Canal 16.7 / 17.6, 16.8 / 17.6; Fort 50.0 / 58.3, 56.7 / 66.7; 1871 fire at the Court House 50.0 / 66.6, 50.0 / 58.4. No route meets 9 / 12.5. Only one pass each, since the target is missed by a wide margin.

Open: needs faster frames (code), then three passes per route, a quiet machine and a 4K60 display.

## H01 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, Metal, headed Chromium 159, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27).

**Fails. No route meets 9 / 12.5 ms, and nothing has moved since 24 December.** One 60 s pass per route and setting on the 120 Hz built-in screen, 2560×1440 buffer, other heavy work on the Mac held back. Frame interval p95 / p99 in ms:

| Route | Full | Ultra | 24 December, Full |
|---|---|---|---|
| Prairie 1904 | 17.2 / 25.0 | 17.1 / 25.0 | 17.0 / 25.0 |
| Lake at Canal 1835 | 16.7 / 17.5 | 16.8 / 17.5 | 16.7 / 17.6 |
| Fort 1812 | 50.0 / 58.4 | 58.3 / 66.7 | 50.0 / 58.3 |
| After-fire Court House route 1871 | 50.1 / 66.8 | 50.1 / 66.6 | 50.0 / 66.6 |

A first pass on an external 100 Hz screen also failed on every route. It is kept apart in the evidence, because 9 ms cannot be recorded at 100 Hz. Only one pass each, since the target is missed by a wide margin.

Open: needs code, the Fort and 1871 first. 3840×2160 at 60 Hz needs a 4K display; this Mac has none.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:30:38 AM CT): Mac check done 2026-12-27: results in the note; none passes everything it asks for
