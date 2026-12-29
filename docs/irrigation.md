# Irrigation

cropRED waters in shots, timed by the phases of the grow day. It does not aim at a moisture target. It waters until the pot drains, and the drain says when the pot is full.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/shots-dark.png">
  <img src="images/shots-light.png" alt="The Cockpit of a real run on 19.11. at 08:20: the header, and below it the row Phase timer, Shots, Exhaust and Light, with the numbers 1 to 5 on the Shots card" width="900">
</picture>

The **Shots** card sets when and how much: interval and shot length for P1 and P2, for all slots. Below it, what happened in the pot of slot 01 that day:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/irrigation-dark.png">
  <img src="images/irrigation-light.png" alt="The Cockpit of a real run on 19.11. at 08:20: the header, and below it Control · Slot 01, Pot 01 with Dryback, Water this term and Drain, and the chart Below FC over 24 h, with the numbers 1 to 5" width="900">
</picture>

Both pictures show a real run on 19.11. at 08:20, the second one slot 01 with the 3.5 days before; the header on top shows the same moment. The numbers are explained in the [README](../README.md); the phases, the P2 shots and hand watering are described below.

## The grow day

A grow day runs from one lights-on to the next. You set the light times and the phase lengths in the **Phase timer** card ([Get started, step 7](getting-started/07-phase-timer-and-watering.md)).

| Phase | Watering |
|---|---|
| **P0** | lights on, no shots yet |
| **P1** | a shot at a fixed interval, until the pot drains |
| **P2** | smaller shots at a longer interval; no shots in the shot-free time before lights-off |
| **P3** | lights off, no shots; the pot dries back |

## P1: saturate to drain

- **Shots:** each shot runs the valve for the **Shot length**. The ml of one shot come from your drippers: drippers × flow per dripper × seconds ÷ 60. With 4 drippers at 30 ml/min a 50 s shot gives 100 ml.
- **First drain:** a sensor in the saucer sees the water that runs out of the pot. The first drain of the term ends P1 for that pot: no more P1 shots. If it comes only in P2, the refill counts up to that drain.

- **Shots after drain:** if you want run-off, set **Shots after drain** in the **Control** card. The pot then gets that many extra P1 shots after its first drain.
- **No drain in P1:** if P1 ends before the pot drains, the night has no refill value. In the table below the night after one without drain needed 840 ml instead of 700.

Shot length sets how much water one shot gives, the interval how often a shot comes. Together they decide how much water reaches the pot per hour of P1, and so how early in P1 it drains.

## P2: keep it moist

P2 shots come at a longer interval and are usually smaller. There is no drain check in P2. The last P2 shot comes before the **shot-free end**, so the pot can start to dry before lights-off.

## Per slot

The **Control** card of each slot has:

- **Irrigation service:** on or off for this slot. A slot in the run gets no shots while it is off.
- **Valve:** opens or closes the slot's valve directly (only shown when a valve is bound).
- **Phase:** the slot follows the global phase (**P1 & P2**), or waters only in **P1** or only in **P2**.

- **Shots after drain:** see above.
- **Hand watering:** log the water you gave by hand (**Log**). It does not open the valve; the ml count for the term.

## In numbers (slot 01, November)

| Term ending | Shots P1 / P2 | Water (commanded) | First drain | Notes |
|---|---|---|---|---|
| 15.11. | 10 / 0 | 1,000 ml | after 7 shots | **Shots after drain** set to 3: 700 ml to the drain, 300 ml after it |
| 16.11. | 4 / 5 | 600 ml | none | P1 ended without a drain |
| 17.11. | 8 / 4 | 960 ml | in P2, after the first P2 shot | refill 840 ml (8 × 100 + 40) after the night without drain |
| 19.11. | 7 / 4 | 860 ml | P1 + 1 h 17 | 7 × 100 ml to the drain, 4 × 40 ml in P2 |

The same nights from the side of the pot: [Dryback](dryback.md).

---

← [README](../README.md) · [Dryback](dryback.md) →
