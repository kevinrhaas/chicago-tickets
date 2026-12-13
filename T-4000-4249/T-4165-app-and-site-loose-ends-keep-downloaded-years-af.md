---
id: T-4165
title: App and site loose ends: keep downloaded years after a reload, 1835 roof card, screen readers, jaunt flights round trees, class roster, 1904 ride film, Places
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-12
pr: 2884
claimed_by: run 12/12/2026, 10:05:49 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T03:11:10Z
claimed_run: null
claimed_at: 2026-12-12T16:05:50.452Z
decision: answered
decision_answer: a
---

App and site loose ends: keep downloaded years after a reload, 1835 roof card, screen readers, jaunt flights round trees, class roster, 1904 ride film, Places.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **A1** A downloaded year is fetched again after a reload (1871 86 MB, 1904 151 MB) (source: Teen playtest, PR 2706)
- **A2** 1835 floating card for anonymous roofs still shows a model-provenance banner and "HOUSED HERE BY THE DEAL" (source: PR 2610)
- **A3** Accessibility: the 3D town and its name cards are not screen-readable; never tried with a real screen reader (source: T-3671)
- **A4** Jaunt flights pass through tree crowns, and go over towers, not around (source: PR 2320)
- **A5** Class roster scrolls sideways on a narrow Navigator (source: PR 2395)
- **A6** Public site: the 1904 ride has a poster but no film (source: Site sweep 7 Dec)
- **A7** Places: hosted private import and the live cross-project staff view (wait on your go-ahead to spend) (source: PRs 2691, 2693)

## Notes

A1 first: it is the one every return visit feels. A7 spends money (hosted import, live staff view): do not build it until Kevin says to spend; ask him with `ticket.mjs ask` for that item only and carry on with the rest.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Decision needed

**Question:** A7 only: may I spend money to host the private Places import (a paid cloud CPU converter plus storage on a separate Firebase project on the pay-as-you-go plan, with a budget alert) and turn on the live cross-project staff view in Visitors? The rest of T-4165 goes ahead either way.

- (a) Not now: leave Places uploads off and waitlist-only; T-4165 records A7 as waiting on a spend
- (b) Yes: provision the hosted import and the live staff view with a small monthly budget cap

**Recommendation:** (a) Not now: leave Places uploads off and waitlist-only; T-4165 records A7 as waiting on a spend — Places is switched off on dev and prod with a waitlist; nobody is blocked, and hosting means a standing monthly bill and a second Firebase project to look after.

**Asked:** 2026-12-12. Answer on Manager's 4D Board, or set `decision: answered` and `decision_answer: <letter>` in this file.

## Completion (PR #2884, 12 December 2026)

Every item but A7 is built in [PR 2884](https://github.com/kevinrhaas/chicago/pull/2884) (dev preview half of A1: [chicago-dev#2](https://github.com/kevinrhaas/chicago-dev/pull/2)).

**A1** Unchanged files keep their cache tags across deploys (content-derived mtimes before the Pages upload), so a downloaded year answers 304 instead of coming down again; the loader shows what came from the device. Before (dev, reload counted as a download) and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a1-before.png?raw=true" width="360"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a1-after.png?raw=true" width="360">

**A2** 1835 anonymous roof card in visitor words:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a2-before.png?raw=true" width="360"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a2-after.png?raw=true" width="360">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a2-hh-before.png?raw=true" width="360"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a2-hh-after.png?raw=true" width="360">

**A3** Settings › Display › Describe the town: a description on the 3D view and one spoken line on coming to rest somewhere new.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a3-after.png?raw=true" width="340">

**A4** Flights see tree crowns and bank round a lone tower (paths from the test rig, old against new):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a4-tree.png?raw=true" width="600">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a4-tower.png?raw=true" width="600">

**A5** Class roster stacks on a narrow Navigator:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a5-before.png?raw=true" width="320"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a5-after.png?raw=true" width="320">

**A6** The rides page's 1904 film inside the Glessner brougham (14 s, cut from the app). Old poster, then a frame of the film:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a6-before.png?raw=true" width="360"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/ce8b487a7325f70bc2e8352f6874672ff9998c55/evidence/T-4165/a6-after.png?raw=true" width="360">

**A7** Not built: Kevin chose Not now on spending for hosted private imports (12 December).

**Leftovers (not ticketed):** no real screen reader has listened to A3 yet; the cache-tag fix reaches production only with a promote, and the first deploy after it still changes every tag once; the 1835 card's Built line still ends "(rule F-T)".
