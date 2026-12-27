---
id: T-4390
title: Animate 1933 fair ride attendants and lagoon crews at work
state: done
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-16
closed: 2026-12-26
pr: 3366
claimed_by: run 12/26/2026, 2:50:20 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-27T01:23:46Z
claimed_run: null
claimed_at: 2026-12-26T20:50:21.380Z
decision: null
decision_answer: null
group: T-4390,T-4654
---

Animate 1933 fair ride attendants and lagoon crews at work.

## Remaining work on July 1, 1933 · reviewed December 22

[December 23 handover and proposed tickets](../HANDOVER-1933.md) · [Surface checks](../evidence/T-4454-1933-surface-checks.csv) · [Transit frontages](../evidence/T-4454-1933-transit-frontages.csv)

[Fairground audit T-4454](T-4454-audit-the-1933-fairgrounds-and-surrounding-chica.md) covers the buildings and transport routes. This ticket covers the people. Reuse the common human models and keep the light attendance.

1. **Give staff their actual tasks.** In the [fair roster](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/renderers/web/js/fair-people-1933.js) 11 counter cleaners get sweeping, 11 sweepers get no task and 31 guides plus 33 sellers get inspection. Those are 86 assignments across the schedule. Check the cloth on the counter, broom at ground level, ticket handoff and dispatch signal through one complete cycle.
2. **Fit riders to the vehicles.** [Sky Ride passengers](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/renderers/web/js/sky-passengers-1933.js) and [Greyhound drivers](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/renderers/web/js/fair-buses-1933.js) still use vehicle geometry for people. Use shared faces, dress and seated movement. Check both decks, driver hands on the wheel and a clear view for the rider.
3. **Recheck the seated skirt after the shared clothing changes.** On the [Time-Fortune upper terrace](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/docs/RESEARCH/worlds-fairs/1933/TIME-FORTUNE.md#finding-a-seat), look from E 2031.20, N −3213.00 toward E 2034.70, N −3210.80. At camera height 2.36 m, target height 1.94 m and vertical field 48°, a knee shows through the printed skirt. Check the shared bench pose, standing transition and changes of detail.

**Retain existing work.** T-4425 added steering and rowing. T-4430 added shared chair and rickshaw attendants. Verify wheel, oar and handle contact underway and at stops. Older studies predate these changes. Keep the [Lido party limits](https://github.com/kevinrhaas/chicago/pull/3180) of 4, 8 and 14 people in Light, Balanced and Full.

**Acceptance.** Compare the counter, Flying Turns gate, both Sky Ride decks, bus driver, lagoon landing, chair turnaround and terrace from a moving visitor’s eye level. Save before and after clips in Full and Light. Confirm people keep their footing, grip, seat and clothing as vehicles move and detail changes. Recheck boarding and exit, and run the fair people, boat crew, roller chair, bus and Sky Ride tests.

**Released 2026-12-22** (claim of run 12/16/2026, 11:13:52 AM CT): Prior claim expired. The December 22 review separates merged 1933 work from the remaining checks. See the updated acceptance criteria above.

## Completed December 26 · [PR #3366](https://github.com/kevinrhaas/chicago/pull/3366)

- **Tasks.** Counter cleaners wipe, sellers hand food over, sweepers have brooms, ticket men tear tickets, guides point the way and the Flying Turns dispatcher stands on his platform and signals. All wear uniforms.
- **Vehicles.** Sky Ride passengers on both decks and Greyhound drivers near the visitor are the app's real figures. The driver sits in an open cab with both hands on the wheel.
- **Clothes.** No knee shows through a seated woman's skirt, and no hip through a bending man's trousers. Both have a test.
- **Checked.** Twelve places before and after, in Full and Light, 48 frames each. The Sky Ride was boarded at the upper deck, the detail changed while seated, and left at the other tower. The fair people, boat crew, roller chair, bus and Sky Ride tests pass.
- **Not checked.** A real phone or graphics card. A small gap still shows under the terrace waiter's raised arm; it was there before.

### Before and after

| | Before | After |
|---|---|---|
| Counter cleaner wipes with a cloth | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/wipe-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/wipe-after.jpg?raw=true" width=380> |
| Seller hands food across | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/counter-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/counter-after.jpg?raw=true" width=380> |
| Ticket seller in uniform | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/ticket-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/ticket-after.jpg?raw=true" width=380> |
| Sweeper has a broom | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/sweep-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/sweep-after.jpg?raw=true" width=380> |
| Flying Turns dispatcher on his platform | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/dispatch-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/dispatch-after.jpg?raw=true" width=380> |
| Greyhound driver in an open cab | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/driver-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/driver-after.jpg?raw=true" width=380> |
| Sky Ride, upper deck | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/skyup-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/skyup-after.jpg?raw=true" width=380> |
| Sky Ride, lower deck | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/skylow-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/skylow-after.jpg?raw=true" width=380> |
| Lagoon launch pilot | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/pilot-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/pilot-after.jpg?raw=true" width=380> |
| Roller chair pusher | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/chair-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/chair-after.jpg?raw=true" width=380> |
| Lido terrace, waiter in a white jacket | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/terrace-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/terrace-after.jpg?raw=true" width=380> |
| Table wiped down | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/table-before.jpg?raw=true" width=380> | <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7768d54ab2c1f60bea69d487d6ddf27857aceb4d/evidence/T-4390/table-after.jpg?raw=true" width=380> |
