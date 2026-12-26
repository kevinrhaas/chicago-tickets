---
id: T-4599
title: Draw the 1871 churches' altars, pulpit, altar rail, font and organ case in place of plain blocks
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3297
claimed_by: run 12/24/2026, 5:05:06 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-26T01:47:35Z
claimed_run: null
claimed_at: 2026-12-24T23:05:07.337Z
decision: null
decision_answer: null
---

Kevin, 2026-12-24 22:56Z (thread "Furnish 1871 churches, schools and halls"): "Keep going", after T-4580's
pieces were handed to the merge thread. On the card "Pick what this furniture stream keeps going on next" he
chose **"Church altars, organ and font"** (23:03Z): St. Michael's altars, pulpit, rail and font and the
Second Presbyterian organ get drawn pieces in place of plain blocks; one ticket, one PR.

**Scope.** The two 1871 churches' fittings that `interiors/lib/church-decor.mjs` draws from boxes and
cylinders (T-4092) are drawn on computers from pieces of the period-furniture collection, each made from an
AI-drawn reference (marked reconstructed, never evidence; no picture claims to show either church) by
TRELLIS.2 on our L4:
- St. Michael's: the high altar with its reredos, the two side altars, the pulpit on its column, the altar
  rail and the font;
- the Second Presbyterian Church: the organ case either side of the great window.
The altars stay without figures, every niche empty (L-1871-church-naves-interiors-4092). The altar steps,
platforms, galleries, columns, vault and glass stay as they are. Phones and the Light tier keep today's
blocks unchanged.

**Acceptance:**
- On a computer each fitting above is its drawn piece, in the place and at the size the blocks had, and the
  blocks it replaces are not drawn under it.
- On a phone, and with `?generated=0`, the rooms draw exactly as before.
- No altar, niche or pulpit carries a figure.
- Interiors tests and the gate green; before and after pictures of St. Michael's sanctuary, aisles, pulpit
  and vestibule and of the Second Presbyterian organ gallery.

**Completion note (2026-12-25, PR #3297).** On computers St. Michael's high altar and reredos, its two side
altars, its pulpit, its altar rail and its font, and the two towers of the Second Presbyterian Church's
organ case, are drawn from six 3D pieces made from AI-drawn references (marked reconstructed, liberty
L-1871-church-fittings-4599) in place of the plain blocks. Each stands where its blocks stood and at their
size; the organ towers stand 2.13 m out from the wall and hold the visitor off. Every niche is empty: no
altar or pulpit carries a figure. Dev has since given the blocks a detailed altar and a pulpit with a stair and a
sounding board (PR 3243): the drawn pulpit is the tub on its stem, and the blocks' stair, back board and
sounding board stay around it. The pictures are taken on that dev. Phones, the Light tier and `?generated=0` keep the blocks exactly as
before. The GLBs are hosted on R2 after the merge. Before on the left, after on the right:

![St. Michael's high altar from the nave](https://github.com/kevinrhaas/chicago-evidence/blob/8373ddaa6f7d8cb8683fe5183e2ccd7395298175/evidence/T-4599/a1.png?raw=true)

![St. Michael's high altar close up](https://github.com/kevinrhaas/chicago-evidence/blob/8373ddaa6f7d8cb8683fe5183e2ccd7395298175/evidence/T-4599/a2.png?raw=true)

![St. Michael's side altar](https://github.com/kevinrhaas/chicago-evidence/blob/8373ddaa6f7d8cb8683fe5183e2ccd7395298175/evidence/T-4599/a3.png?raw=true)

![St. Michael's pulpit](https://github.com/kevinrhaas/chicago-evidence/blob/8373ddaa6f7d8cb8683fe5183e2ccd7395298175/evidence/T-4599/p1.png?raw=true)

![St. Michael's font](https://github.com/kevinrhaas/chicago-evidence/blob/8373ddaa6f7d8cb8683fe5183e2ccd7395298175/evidence/T-4599/f1.png?raw=true)

![St. Michael's altar rail](https://github.com/kevinrhaas/chicago-evidence/blob/8373ddaa6f7d8cb8683fe5183e2ccd7395298175/evidence/T-4599/r1.png?raw=true)

![Second Presbyterian organ from the gallery](https://github.com/kevinrhaas/chicago-evidence/blob/8373ddaa6f7d8cb8683fe5183e2ccd7395298175/evidence/T-4599/o1.png?raw=true)

![Second Presbyterian organ from the floor](https://github.com/kevinrhaas/chicago-evidence/blob/8373ddaa6f7d8cb8683fe5183e2ccd7395298175/evidence/T-4599/o2.png?raw=true)

Leftovers, no tickets filed: the organ case came out near black beside the walnut gallery; the drawn
pulpit's tub is stretched a quarter wider than its reference and is browner than the stair beside it; the
drawn pieces' backs are guessed. The pieces show on the dev preview only
after the furniture-host run that follows the merge.
