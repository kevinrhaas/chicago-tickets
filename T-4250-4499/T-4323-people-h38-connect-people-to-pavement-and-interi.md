---
id: T-4323
title: People H38 — Connect people to pavement and interiors
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-25
pr: 3261
claimed_by: run 12/24/2026, 2:05:10 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T14:38:02Z
claimed_run: null
claimed_at: 2026-12-24T20:05:11.323Z
decision: null
decision_answer: null
---

## H38 · Connect people to pavement and interiors

P1 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4291, T-4297, T-4309. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-4030](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-4000-4249/T-4030-people-horses-and-wagons-catch-lamp-window-and-f.md).

**Work** — Check sun, sky, lamp, window and fire exposure on moving skin and cloth. Improve foot contact shadows, hat occlusion and indirect colour. Match actor and crowd lighting at transitions.

**Start in** [figure-light.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/figure-light.js).

**Acceptance**

- [ ] A continuous route from sun through shade into lamp light preserves eyes, skin hue, dark folds and a grounded shoe. No detached shadow, lit underside or abrupt shadow cutoff in matched views.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H38 review · 2026-12-16

Dev [#2726](https://github.com/kevinrhaas/chicago/pull/2726) and [#2928](https://github.com/kevinrhaas/chicago/pull/2928) add figure lighting and correct night glow. test_figure_light.mjs passes 4,112 checks. T-4393 adjusts shoe motion without changing lighting. T-4393 is a separate candidate at this review.

**Remaining work**

Capture one matched sun to shade to lamp route including window and fire exposure. Check eye and skin colour, dark folds, shoe contact shadows, hat occlusion, indirect light and actor to crowd transitions.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h38--t-4323) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H38 progress · 2026-12-21

Merged into dev as #3124 (squash 07ca4fad). Partly met; the claim is released.

- **Done and gated:** people now take the sun's shade at every distance they are drawn, out to the 240 m shadow box. Before, a built figure took shade only within 30 m, so a walker lit up at 30 m in a shaded street, and the crowd's bodies, cards and loads never took it. Hair cards, brows, headcloths, hats and spectacles never took shade at any distance, and a hat kept casting a shadow to 140 m after its body stopped. New `figure-shade.js`, called from humans.js and crowd.js. Gated by `tools/test_figure_shade_h38.mjs` (9,327 checks; fails on old dev).
- **Memory:** no new bytes or programs (taking shade is a uniform). Extra shadow-map reads on far and crowd figures; device frame time not measured.
- **Still open:** matched views in motion; a hardware look for speckled shadow on hair cards and hat crowns, which now take shade; contact shadows past 30 m and for the crowd; the fire-night mismatch (crowd.js `CROWD_GLOW` lights crowd figures but not built ones, so a person changes brightness at the hand-over); the evidence README; prerequisites T-4291, T-4297, T-4309.

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:34 PM CT): H38 progress merged as #3124; visual and device review remain

## Photographic review · 22 December 2026

For the 1871 interior leg, follow the same person from the street through Palmer’s entrance into the exchange and up to the stair landing. Record the threshold in both directions on phone and desktop. Check shoes on the first riser, hat shadows and skin and coat exposure against the adjacent floor and wall. [#3175](https://github.com/kevinrhaas/chicago/pull/3175) covered furniture and stair shadows. Moving figures stay here. Reuse the matched views for T-4529.

## 1871 review · 22 December 2026

For the outdoor leg of the Palmer route above, follow the same walker on a sunlit pavement, under an awning and beside a lit window. Repeat at dusk. Use a separate dated fire view to check exposure. Compare face and hat shading, dark fabric, foot shadows and light changes when crowd detail switches. Match camera, roster and exposure within each pair. Use the [T-4486 street circuit](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/docs/RESEARCH/T-4486/README.md) as the control for the sun and street surface. Leave planted-foot geometry to T-4315.

[Citywide review](../evidence/1871-photo-review-2026-12-22/README.md)

## H38 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3207. On the 1871 fire night, whole street figures now take the same fire glow as crowd figures (new figure-glow.js shared by crowd.js and humans.js), so a walker no longer darkens by up to 68% when the crowd hands them to a whole figure inside 28 m and brightens again past 40 m. Days and other nights are unchanged. Gated by test_figure_glow_h38. No memory added.

Still open: contact shadows past 30 m and for the crowd (needs a new far contact-shadow element, a look decision that adds draws); goods carried by whole walkers still miss the glow; near teams and horses against their far cards; views in motion, the hair and hat hardware look and the photographic Palmer and 1871 routes.

**Released 2026-12-24** (claim of run 12/23/2026, 10:50:10 PM CT): H38 fire glow merged into dev as #3207; far contact shadows and views remain

## H38 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

`qa_figure_light_t4030.mjs` ran clean on Metal for an 1835 night and the 1871 fire. The night light added no draws, and frame time with it on and off was 12.1 / 12.6 ms and 39.6 / 40.7 ms. No whole figure was in either view, so this does not cover hair, hats or hand-overs.

Open: far contact shadows need a look decision and code; the sun-to-lamp and Palmer routes need a person and a phone.

## Result (PR #3261, 2026-12-25)

Every person drawn now stands on the ground: one instanced layer (one draw) lays a contact shade at each person's feet (in shade, by lamplight, indoors) and, where the body casts nothing into the sun's map (past 30 m, the crowd, phones' figures), a soft shadow of its own on sunlit ground. It draws past the roads' and walks' own depth offsets, which had swallowed it on a 1904 front walk.

Fixed street, desktop, late afternoon (before | after): people past 30 m get their shadows.
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ea3e4a206ed20d8324bfd365c9b794e8afa4fc6d/evidence/T-4323/dl.png?raw=true" width=640>

Desktop, noon, feet at 10 m:
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ea3e4a206ed20d8324bfd365c9b794e8afa4fc6d/evidence/T-4323/dn.png?raw=true" width=480>

Phone, late afternoon:
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ea3e4a206ed20d8324bfd365c9b794e8afa4fc6d/evidence/T-4323/pl.png?raw=true" width=480>

1904 town on a phone, midday, the person's own shade on the sidewalk:
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ea3e4a206ed20d8324bfd365c9b794e8afa4fc6d/evidence/T-4323/pw.png?raw=true" width=480>

Leftovers: one shade per person (not one per shoe); under a full skirt only the halo shows; far shadows thin to dashes; the Moon's shadow too dim to picture.
