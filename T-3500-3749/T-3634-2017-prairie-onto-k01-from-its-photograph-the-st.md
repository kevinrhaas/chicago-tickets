---
id: T-3634
title: 2017 Prairie onto K01 from its photograph: the stone front, the mansard with gabled dormers and cresting, the gabled projecting bay, the columned porch with its balcony and balusters, the basement grilles
state: done
epic: SOUTH_TIME
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-1917
opened: 2026-11-17
closed: 2026-12-04
pr: 2677
claimed_by: run 12/4/2026, 10:18:10 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-04T21:52:52Z
claimed_run: null
claimed_at: 2026-12-04T16:18:10.714Z
decision: null
decision_answer: null
---

2017 Prairie onto K01 from its photograph: the stone front, the mansard with gabled dormers and cresting, the gabled projecting bay, the columned porch with its balcony and balusters, the basement grilles.

Piece 2 of 3 of **T-1917 — Refine 2017, 2021 High and 2027 Cobb-associated group**, split because the parent needed more than one run's demonstration to be done. The parent keeps the full ask and its links; this ticket owns one slice of it.

## SPLIT WHILE WORK STOOD ON THE PARENT

When T-1917 was split (2026-11-17T12:10:53.401Z), this was already on it. Read it before you claim this piece, and check the PR list for a branch that has already taken it:

- claim — taken 1m ago, run 11/17/2026, 6:10:00 AM CT (https://github.com/kevinrhaas/polecat-platform/actions/runs/44079072792) — held by the run that split it

The run that split it (https://github.com/kevinrhaas/polecat-platform/actions/runs/44079072792) may be working one of the pieces now.

## Image gate stays on T-1917

T-1917 carries an `## Image gate` section. The last of these pieces to close is refused (`done`) until every building it names matches every one of its reference views, so a slice that leaves a difference open says so in the match record.

**Acceptance:** (state it before working — one demonstration, never weakened to pass)

**Released 2026-11-18** (claim of run 11/18/2026, 3:55:31 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44397638657): taken 52 min into a run after its lap of #2196 was overtaken by a lockless sibling (slice 1/8 shipped the same fix); scoped before building: the 2017 photo is not yet ingested (source record, rights baseline, camera solve) and the draft record must be rewritten as a full K01 spec (2021's T-3633 was 41 files), which with emit, bake, photo-match and the ~50 min gate does not fit the 95 min left — released untouched for a fresh run

**Released 2026-11-18** (claim of run 11/18/2026, 4:44:51 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44409897979): Built and on PR #2202 (resume: CI gate queued, nothing red): 2017 Prairie on K01 off its photograph, camera solved, match record differs. done is refused because T-3634 became T-1917's last open piece (T-3635 went to review) and so inherits the parent's image-gate sign-off for 2017 and 2021; 2017's open items need kit work (K08 gable lights and bargeboards, K10 crenellated cresting, carved dormer lunettes, ring-pierced porch parapet, a north stack on the flank's face, grilles on two lights in one K08 storey, a low area railing) and 2021's record is differs. Whoever takes this next: merge or confirm #2202, then do the sign-off

**Released 2026-11-19** (claim of run 11/19/2026, 12:43:14 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44458298526): slice 7/8 only lapped PR #2202 (merged dev, re-baked, re-derived, gated green locally; handed on with resume while CI queued); the image gate still has 8 differences open on house_2017_prairie, so done --pr is refused

**Released 2026-11-19** (claim of run 11/19/2026, 4:05:03 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44501074758): PR #2212 fixes two of 2017's open photograph differences (the crenellated crest along the mansard's curb, and grilles on the projection's two basement lights; the 'iron drawn twice' was the 0.1 m ring's legs lying on the 3rd and 5th bars). The sign-off still cannot close: 6 differences stay open on 2017 (dormer lunettes, gable bargeboards and dentil band, the gable's two attic lights — K08 cuts no light in a gable's face — the porch's ring-pierced parapet and ball finials, the north stack's place, the low area railing) and 7 on 2021's view, each needing kit work. Released untouched by any further claim; the next run takes the next kit gap

**Released 2026-11-20** (claim of run 11/20/2026, 2:12:31 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44699461008): PR #2251 cuts 2017's two gable attic lights (K08 coped gable now takes roof.gable.lights); gated green locally (check.sh 4/4, smoke desktop 1+3, mobile 1), handed on with resume while CI's smoke legs were still queued — the janitor or the next run merges it. done stays refused by the image gate: 5 differences open on 2017 (dormer lunettes, gable bargeboards and dentil band, porch ring-pierced parapet and finials, north stack's place, low area railing), and 2021's view needs photo_match re-run (its flora inputs moved) besides its own open items. Next run: confirm #2251 merged, then take the next kit gap

**Released 2026-11-20** (claim of run 11/20/2026, 11:23:05 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44780408119): lap of #2251 handed on with resume (gate queued on saturated runners); PR is a partial piece — 2017 still differs from its photograph, so the ticket returns to the queue as the PR body states

**Released 2026-11-21** (claim of run 11/21/2026, 7:33:12 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44908730438): PR #2280 dresses 2017's two dormers as the photograph's classical pediments (pilasters, frieze, level cornice, 45-degree rake) with a carved lunette in each tympanum (K10's dressed pediment now takes dress.lunette; stone-faced dormers lay their dress in the front's stone); gated green locally (check.sh whole by round-robin parts; 66 other K01 meshes byte-identical), merging on CI. done stays refused by T-1917's image gate: 4 differences open on 2017 (gable bargeboards and dentil band, porch ring-pierced parapet and finials, north stack's place, low area railing) and 2021's view still has its own open items. Next run: confirm #2280 merged, then take the next kit gap

**Released 2026-11-21** (claim of run 11/21/2026, 11:41:46 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44930744685): PR #2283 builds 2017's porch parapet as the photograph's coped band pierced with five rings under ball finials on plinths (K01 hood railing takes pierced/finials) and stands the north stack on the cornice astride the flank at the photograph's edge, top 12.5 m (K01 mansard deck lets a cornice stack break the curb, cresting stopping short); 107 K01-family meshes rebuilt byte-identical; check.sh parts green after re-deriving, smoke desktop 1 pass; merging on CI. done stays refused by T-1917's image gate: 2 differences open on 2017 (gable bargeboards, dentilled band and ventilator; low iron railing at the front's foot) and 2021's view has its own. Next run: confirm #2283 merged, then take the next kit gap

**Released 2026-11-22** (claim of run 11/21/2026, 10:30:44 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44984079196): PR #2292 builds 2017's gable as the photograph's: a dentilled foot cornice (shelf, 21 dentils, fillet), bargeboards under both rakes, a latticed ventilator in its peak, rakes at the print's 1.4 pitch to its 12.2 m apex (K08 coped gable takes foot_cornice/bargeboards/ventilator; 68 other K08 meshes byte-identical); handed on with resume while CI's gate was queued, nothing red. done stays refused by T-1917's image gate: 1 difference open on 2017 (the low iron area railing before the basement, which needs a K11 layout with iron both sides of the stoop on a line close before the house) and 2021's view has its own. Next run: confirm #2292 merged, then take the railing

**Released 2026-11-22** (claim of run 11/22/2026, 1:29:30 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/44997480270): slice 2/5 lapped PR #2292 onto dev twice (2120 and 2013 Prairie landed mid-run): re-hashed/re-derived, local check.sh 8/8 green, handed on with resume while CI's gate ran (0 red). done stays refused by T-1917's image gate: 1 difference open on 2017 (the low iron area railing) and 2021's view has its own. Next run: confirm #2292 merged, then take the railing

**Released 2026-11-22** (claim of run 11/22/2026, 10:38:41 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45043184859): slice 4/5 lapped PR #2292 onto dev after T-3726 (#2295) landed: manifest conflict cleared by merge_asset_registry (71 GLBs byte-identical), doors_1904 re-derived, local check.sh 8/8 green, mobile smoke 1 full pass; handed on with resume while CI's gate was queued (0 red). done stays refused by T-1917's image gate: 1 difference open on 2017 (the low iron area railing) and 2021's view has its own. Next run: confirm #2292 merged, then take the railing

**Released 2026-11-22** (claim of run 11/22/2026, 1:44:57 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45061778096): slice 1/5 lapped PR #2292 onto dev after T-3718 (#2294) landed: manifest conflict cleared by merge_asset_registry (71 GLBs byte-identical), doors_1904 re-derived, local check.sh 8/8 green, mobile smoke 1 PASS 95/0 (desktop 1 cut at the 590 s cap, 0 red); handed on with resume after two 540 s merge laps while CI's gate was queued (0 red). done stays refused by T-1917's image gate: 1 difference open on 2017 (the low iron area railing) and 2021's view has its own. Next run: confirm #2292 merged, then take the railing

**Released 2026-11-23** (claim of run 11/23/2026, 4:58:37 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45159804565): PR #2317 (finishing salvage draft #2304, closed: same branch) builds 2017's low iron area railing; 2017's photo-match view now MATCHES — its last difference closed. Lapped onto dev, check.sh 8/8 parts green locally; handed on with resume waiting on T-3732 (dev-wide boot payload red on smoke desktop 1-2). done --pr stays refused by T-1917's image gate: 2021 Prairie's view still differs. Next run: confirm #2317 merged, then take 2021's open items

**Released 2026-11-26** (claim of run 11/26/2026, 1:32:47 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45883446638): PR #2369 builds 2021 Prairie's turret finial (K08: a half round's cone now carries a finial on its apex; pale zinc collar, cone at pitch 2.8), the gable's apex finial, and the third stack on the south wing's ridge; gated green locally (check.sh 4/4 parts, mobile smoke 1 PASS; every other K01 mesh byte-identical), handed on with resume while CI's bake ran (0 red). done stays refused by T-1917's image gate: 5 differences open on 2021 (porch behind the arch, stoop running along the front, narrow ground light, wing's cut corner, picket fence). Next run: confirm #2369 merged, then take the next kit gap

**Released 2026-11-27** (claim of run 11/27/2026, 6:47:41 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/45998158093): PR #2393 builds 2021 Prairie's narrow principal-storey light between the porch and the broad window (K01 front_bays_by_storey now takes a read light on storey 0); gated locally (check.sh all parts green but 7/8's dev-wide T-3645 reading red, T-3789), smoke desktop 1 0 pageerrors; handed on with resume while CI's gate was queued. done stays refused by T-1917's image gate: 4 differences open on 2021 (porch behind the arch, stoop running along the front, wing's cut corner, picket fence). Next run: confirm #2393 merged, then take the next kit gap

**Released 2026-11-27** (claim of run 11/27/2026, 12:27:16 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46047820265): PR #2402 opens 2021 Prairie's street front (the boarded fence is gone) and builds the photograph's picket fence on the south lot line (K11 open front takes side_pickets); every other K01/K12/K13/K16 mesh byte-identical; local check.sh 8/8 parts green, smoke desktop 1 0 page errors; handed on with resume while CI's gate ran (0 red). done stays refused by T-1917's image gate: 4 differences open on 2021 (porch behind the arch, stoop running along the front, wing's cut corner, the side yard's fall toward the street under the pickets). Next run: confirm #2402 merged, then take the next kit gap

**Released 2026-11-28** (claim of run 11/28/2026, 6:01:20 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46139552324): PR #2440 (finishing salvage draft #2431, closed: same branch) builds 2021 Prairie's stoop as its photograph shows it: straight out of the arch, foot about 3.6 m before the front (was 4.8 m), cheeks falling in one straight rake to a 0.9 m foot block (K07 swept-straight); dev merged in, check.sh 8/8 parts green locally, smoke mobile 1 PASS 96/0, desktop 3 PASS 107/0; handed on with resume after two 540 s merge laps while CI's gate was queued (0 red). done stays refused by T-1917's image gate: 3 differences open on 2021 (porch behind the arch, the south wing's cut corner, the side yard's fall toward the street). Next run: confirm #2440 merged, then take the next kit gap

**Released 2026-11-29** (claim of run 11/29/2026, 9:50:47 AM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46279870464): PR #2496 opens 2021 Prairie's arched porch (K01 loggia behind a brick round door, a light in its back wall); match record marks it fixed. Handed on with resume while CI's gate was queued. done stays refused by T-1917's image gate: 2021 still has 2 open differences (the wing's cut SW corner, the side yard's fall) and 2017's record wants a photo_match rerun after a flora change

**Released 2026-11-30** (claim of run 11/30/2026, 4:59:25 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46525153267): PR #2579 builds 2021 Prairie's south wing's cut south-west corner (K01 rear_wings[].cut_corner: 1.0 x 1.8 m off the print through its camera, the photograph's light on the cut, the gable square over it); every other K01-family mesh re-stamped byte-identical; check.sh 8/8 parts green locally; handed on with resume because the smoke leg did not fit the run's clock. done stays refused by T-1917's image gate: 2021 still has 2 open differences (the side yard's fall toward the street; the floor-line courses at about 2.2, 5.9 and 9 m on the south flank and the wing, newly recorded). Next run: confirm #2579 merged, then take the next kit gap

**Released 2026-11-30** (claim of run 11/30/2026, 8:48:33 PM CT, by https://github.com/kevinrhaas/polecat-platform/actions/runs/46561879045): PR #2579 (2021 Prairie's south wing cuts its SW corner) lapped onto current dev: conflicts re-derived, K12/K13/K16 stamps refreshed (byte-identical), local check.sh parts green, smoke desktop stage 1 96/0; handed on with resume while CI's gate part 7/8 was still queued, nothing red. done stays refused by T-1917's image gate (2021's view still has open items). Next run: confirm #2579 merged, then take the next kit gap


## 2026-12-02 — 2021 Prairie masonry bands

[Chicago PR #2634](https://github.com/kevinrhaas/chicago/pull/2634) restores the south-flank courses at 2.2 and 6.0 m, returns the middle course around the wing's cut corner and restores the 9 m band on the cut and south faces. The shared wing kit preserves the old default and mitres the new returns. Both archived photograph comparisons were rendered again. The image gate accepts 2017 Prairie and leaves the 2021 Prairie yard open.

The focused K01 checks pass. Rebuilt 140 shared-kit assets, with byte changes limited to 2021 Prairie. The compressed web model rendered at two sizes in Chromium. [Repository gate](https://github.com/kevinrhaas/chicago/actions/runs/46977385047) and [published build and smoke](https://github.com/kevinrhaas/chicago/actions/runs/46974909775) track the branch validation.

The revised branch documents the model's existing floor levels as the basis for the reconstructed bands. The photograph is a visual cross-check. The source-rights gate passes without a baseline change. Both GLBs are byte-identical to the reviewed files and the published bundle built.

The remaining shape is the yard's grade. The photograph shows the first post top at about (1325, 1630) px, versus about y 1565 in the flat-grade render. Inverting the solved camera at s = 14.85 m and using the modeled post height of 0.88 m gives approximate foot heights relative to the house base:

| Photo x, y (px) | u (m) | Foot relative to datum (m) |
| --- | ---: | ---: |
| 1325, 1630 | 10.95 | -0.51 |
| 1495, 1608 | 7.46 | -0.34 |
| 1607, 1597 | 4.85 | -0.25 |
| 1811, 1580 | -0.72 | -0.09 |

The snow hides the feet, so the table is an inference conditional on fence height and alignment. The committed terrain along the same line is roughly 0.01 m above the house datum. The entrance check passes and the flagstones have 5.8 cm of clearance over that terrain. Keep the house, stoop and public walk tied together while grading the side strip and seating the pickets. Check the transition to the neighboring lot. Glessner already occupies all eight slots in the below-field pavement shader, so a yard cut needs its own supported terrain treatment or a shared capacity change with a Glessner regression check.

**Released 2026-12-02** (claim of Codex 12/2/2026, 3:08:58 PM CT): PR [#2634](https://github.com/kevinrhaas/chicago/pull/2634) has the finished masonry change and both comparisons. It is a draft with `resume` while the revised repository gate and desktop and mobile smoke await runners. Pick up that PR before changing the yard. T-1917's image gate still needs 2021 Prairie's yard grading.
