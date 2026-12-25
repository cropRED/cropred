# Step 7: Phase timer and watering

**Goal:** cropRED knows your light day and how much to water in each phase.

## The day in four phases

A grow day runs from one light-on to the next. cropRED splits it into four phases:

| Phase | What happens | Start value |
|---|---|---|
| **P0** | light on, no irrigation | 90 min |
| **P1** | saturate to drain: a shot at a fixed interval | 90 min, a 15 s shot every 30 min |
| **P2** | keep the pot moist with fewer shots, until the shot-free time before light-off | a 10 s shot every 180 min; the last 180 min before light-off are shot-free |
| **P3** | light off, dark, no irrigation; the pot dries back | until the next light-on |

How the shots, the drain and the phases work together: [Irrigation](../irrigation.md).

The shot values are set for a young plant (stages init and early). With 4 drippers at 30 ml/min that is about 170 ml a day for an 18-hour light day. Raise them as the plant grows.

## Set it up

<img src="../images/how-day-light.png" alt="Phase timer with light on, light off and the day bar" width="400">

1. **Light times.** Cockpit (the icon cR at the top), card **Phase timer**: set **Light on · P0** and **Light off · P3** with − and + (steps of 15 minutes). The times start at 00:00; use + to go forward (− does not go below 00:00). Without light times a run cannot start.
2. If you like, change **P0 duration**, **P1 duration** and **P2 shot-free end** in the same card. The card shows the time of the last shot of the day.
3. The card shows how many changes are pending ("3 pending · not active yet"). Press **Apply** (it acts at once, without a question). Nothing changes before Apply; **Reset** drops the pending changes.
4. **Shots.** Cockpit, card **Shots**: **Interval** and **Shot length**, once for P1 and once for P2. Under each shot length the card shows about how many ml one shot gives per pot. Press **Apply** (**not yet tested**: the test kept the start values).
5. **Your devices.** **Setup → Settings**: **Flow per dripper** (start value 30 ml/min), **Pump dead time** (3 s: the time from pump on to water at the dripper) and **PPFD at 100 %** (the light of your lamp at full power, in µmol/m²/s). These start values come from the reference grow: set them to your devices. Tap a value to change it (**not yet tested**: the test kept the start values).

**Done when:** the card **Next step** no longer says "Set the light times.", and the day bar of the **Phase timer** shows your light day.

---

← [Step 6 Binding](06-binding.md) · [Step 8 Slots and pots](08-slots-and-pots.md) →
