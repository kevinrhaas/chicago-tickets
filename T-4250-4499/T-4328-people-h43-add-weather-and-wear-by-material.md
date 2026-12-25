---
id: T-4328
title: People H43 — Add weather and wear by material
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-24
pr: 3249
claimed_by: run 12/24/2026, 1:53:28 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T04:48:45Z
claimed_run: null
claimed_at: 2026-12-24T19:53:30.326Z
decision: null
decision_answer: null
---

## H43 · Add weather and wear by material

P2 · Look development · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4309, T-4323. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3856](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3856-1871-in-every-season-snow-on-its-streets-and-pla.md).

**Work** — Blend plausible dampness, dust, mud and wear by surface, garment construction and exposure. Match era, season and work. Keep variation deterministic and restrained.

**Start in** [fabric.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/fabric.js).

**Acceptance**

- [ ] Show one worker and one passerby through dry, wet and recovery states at 3 and 10 m. No wetness indoors without cause, repeated stain pattern, popping or lost material distinction.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H43 review · 2026-12-16

H43 can reuse PR [#2466](https://github.com/kevinrhaas/chicago/pull/2466)’s seasonal clothing and fabric.js weave, sheen and static wear. T-4393 changes sleeve shape only. No linked exposure and drying sequence was found. T-4393 is a separate candidate at this review.

**Remaining work**

After H24 and H38, model deterministic dampness, dust, mud and wear by material, weather and job. Film a worker and passerby dry, wet and recovering at 3 and 10 m. Check indoor causes, repeated stains, popping and material differences.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h43--t-4328) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H43 progress · 2026-12-22

Merged into dev as kevinrhaas/chicago#3167 (squash e96d931c). Each built figure now keeps damp, mud, dust and wear per garment, set by cloth, where it is worn, the person's work and the weather, so a felt hat sheds rain while a wool coat soaks and dries slowly, mud lasts on hems after the coat dries, and nobody indoors gets wet. Frame-rate independent (30/60/120 Hz agree), no popping, per-person stain noise (max mud correlation 0.25 over 400 people). New gated test test_garment_weather_h43 (79 checks). fabric.js and human-looks.js untouched.

Still open: filming one worker and one passerby at 3 and 10 m on a GPU, before/after views in motion, device memory and frame time. Crowd figures past about 28 m and drivers still take the town's single wetness, so a person handed between crowd and built figure in rain can change shade; shelter under awnings is not modelled.

**Released 2026-12-21** (claim of run 12/21/2026, 9:03:49 PM CT): H43 merged into dev as #3167; GPU views and crowd-figure wetness remain

## H43 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here.

Open: crowd-figure wetness needs code; the wet and dry film needs a person.

## H43 crowd figures · 2026-12-24

kevinrhaas/chicago#3249 (draft into dev): the crowd's middle bodies and cards now share each person's own garment weather with the figure built up close, so nobody changes shade at the hand-over (measured gap 81.1/255 before, 1.6/255 after). Coachmen's livery weathers; closed-carriage passengers stay dry. 1835, before / after, dry then rain:

Phone (390×780):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0228fac7c4c326d41bf03b5604200812870170bd/evidence/T-4328/p-zoom.png?raw=true" width=640>

Desktop (1280×800):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0228fac7c4c326d41bf03b5604200812870170bd/evidence/T-4328/d-zoom.png?raw=true" width=640>

Left over: awnings don't shelter, traffic-cards teams take no weather, phone GPU cost unmeasured, the middle bodies show damp as colour, not gloss.
