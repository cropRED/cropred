# cropRED

**Grow Assistant on Home Assistant, for beginners and crop steering experts.**

- **Irrigation in crop steering phases:** shots until the pot drains, then maintenance shots; dryback is measured and shown for every pot.
- **Exhaust by temperature:** a base level per phase, and more air when the canopy gets warmer than you set.
- **Your own hardware:** bind your plugs, valves or one pump per pot, lamps and any sensor Home Assistant supports.
- **No cloud, no subscription.** All data stays with you.
- **The whole life cycle**, from seed or cutting to harvest and the dry weight in the jar.
- **A full grow diary**, so every run becomes the recipe (SOP) for the next one.

**Grow time, not clock time.** Day 1 of a run starts with the first lights-on, and every day runs through the crop steering phases P0 to P3, set in the Phase timer:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/phase-timer-dark.png">
  <img src="docs/images/phase-timer-light.png" alt="The Phase timer card of a real run with the numbers 1 to 5: today's phases as a bar, lights-on at 20:30, P0 and P1 90 min each, a shot-free end of 180 min and lights-off at 08:30" width="560">
</picture>

1. **The grow day:** P0 to P3, here lights-on 20:30 to lights-off 08:30, then dark until the next lights-on.
2. **Light on · P0:** the light comes on, no irrigation yet.
3. **P0 and P1 duration:** then P1, shots until the pot drains (field capacity).
4. **P2 shot-free end:** P2 gives maintenance shots and stops this long before lights-off, here at 05:30.
5. **Light off · P3:** dark, no irrigation. Everything else in cropRED is timed from these.

The header on top of the Cockpit shows the same grow day at any time (*Day 128 @P2+8h49*); every picture below shows it above the cards, at the same moment.

**Events in grow time.** The exhaust follows a small program: up to four steps per day, each at a phase plus minutes, for example 30 % at P0, or 30 % and more air when the canopy gets warmer than 27 °C. The light dimmer follows the same kind of program, from lights-on (P0) to P2, for example 20 % at P0 and 50 % five minutes later; while the light is off (P3) the dimmer is 0 %.

**Irrigation: water by the pot, not by the clock.** In P1 cropRED gives a shot at a fixed interval until the pot drains; the first drain ends P1 for that pot, so every pot takes what it needs. P2 gives smaller shots that keep the pot moist, and in P3 the pot dries back in the dark.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/shots-dark.png">
  <img src="docs/images/shots-light.png" alt="The Cockpit of a real run on 19.11. at 08:20: the header, and below it the row Phase timer, Shots, Exhaust and Light, with the numbers 1 to 5 on the Shots card" width="900">
</picture>

1. **Water per day:** the most one slot can get in P1 and P2, here 800 + 160 = 960 ml.
2. **P1 interval:** one shot every 12 min, at most 8 shots in P1.
3. **P1 shot length:** 50 s, about 100 ml per slot from its drippers.
4. **P2 interval:** one shot every 90 min up to the shot-free end, here 4 shots.
5. **P2 shot length:** 20 s, about 40 ml.

The first drain stops P1 earlier: on this day slot 01 drained after 7 shots. What happened in the pot:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/irrigation-dark.png">
  <img src="docs/images/irrigation-light.png" alt="The Cockpit of a real run on 19.11. at 08:20: the header, and below it Control · Slot 01, Pot 01 with Dryback, Water this term and Drain, and the chart Below FC over 24 h, with the numbers 1 to 5" width="900">
</picture>

1. **Phase per slot:** a slot follows the global phase, or waters only in P1 or only in P2.
2. **Shots after drain:** extra P1 shots after the first drain, for run-off.
3. **P1 shots:** one blue mark per shot, P2 shots in violet; the bands behind are P0 to P3.
4. **Drain:** the first drain of the term, here at 23:19 after 7 shots, 1 h 17 after P1 began. P1 is over for this pot.
5. **Water this term:** what reached the pot: the shots as measured at the valve plus any hand watering, here 794 ml from 11 shots. That is less than the 860 ml commanded (7 × 100 + 4 × 40), because each shot loses the 3 s the pump needs before water arrives.

[More about irrigation →](docs/irrigation.md)

**Dryback: how much the pot gave back overnight.** The water from lights-on to the first drain refills what the pot lost since the last shot of the day before. cropRED counts it in ml, shows it in % of the pot's span and learns from it how to read the soil sensor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/dryback-dark.png">
  <img src="docs/images/dryback-light.png" alt="The same moment with the numbers 1 to 5 on the dryback: the curve below FC, the FC line, the raw sensor value, Dryback in the Pot card and its details button" width="900">
</picture>

1. **Below FC:** how many ml the pot is below field capacity, read from the soil sensor. It rises through the night and drops when the pot drains.
2. **FC:** field capacity, the point where the pot drains.
3. **sensor (raw):** the soil sensor's own value, on the right axis. It rises as the pot dries.
4. **Dryback:** here 21 % of the span since the last drain; the line below says 577 ml to FC.
5. **Details (ⓘ):** opens last night's values over the card: the refill to the first drain (700 ml, 25 % of this pot's 2,800 ml span), the forecast error (−22 ml), k (the ml per sensor step), the span and the moisture.

[More about dryback →](docs/dryback.md)

**Get started:** add your devices to Home Assistant, bind them in cropRED, enter strain, pot and substrate per slot, and start your run.

**Maturity stages.** You move the plant to the next stage with one tap; cropRED logs how long each stage took.

- **init:** germination, or rooting of a cutting
- **early:** building a healthy root zone
- **grow:** vegetative growth as big as you want it; the roots now take watering up to drain
- **stretch:** after the flip to 12/12, the first 2–3 weeks of flowering
- **bulking:** the buds fill out, about 3–4 weeks
- **ripening:** about 3–4 weeks until harvest

**After the harvest:** enter the wet weight per batch, and the dry weight after drying and curing. So every grow ends with numbers you can compare.

**Status: early adopter phase.** cropRED works and runs a real grow every day. It assists your grow, it doesn't replace a green thumb: not fire and forget. Keep an eye on your plants, especially in the first days after you bind pumps, valves and lamps.

## Get started

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/cropred-workflow-dark.svg">
  <img src="docs/images/cropred-workflow-light.svg" alt="cropRED in six steps: install, bind, set up, start a run, grow, harvest and beyond" width="900">
</picture>

From a bare Home Assistant to your first run, step by step – with the hardware of the reference grow.

### [→ Get started](docs/getting-started/README.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/cockpit-phone-dark.png">
  <img src="docs/images/cockpit-phone-light.png" alt="The Cockpit on a phone during a test run on 29.12.: the header, Tent health, the two climate charts with canopy temperature and canopy humidity over 24 h, and the maturity stages" width="260">
</picture>

The Cockpit on a phone: the two climate charts show the lines you tap.

[Screenshots of the dashboard →](docs/screenshots.md)

## About

<details><summary>Why cropRED exists</summary>

It started with a lamp and no timer.

I could have bought one for a few euros. But I already had Home Assistant and Node-RED, so I thought: why buy a timer when I can build one as a flow? Light on, light off. Done.

Then the next thought came, as it always does: if the flow can switch the lamp, it can switch the water too.

That's where it got interesting. My first grows had taught me the classic lesson. I watered too much, fungus gnats moved in, and I never really knew when the pot needed water. Fixed times and fixed amounts didn't solve that. The plant doesn't care what time it is. It cares how wet the pot is. So cropRED needed a feedback loop: measure, water, watch what happens, learn.

Two cheap capacitive sensors, dipped in epoxy, one in the pot and one in the saucer below. A garden drip pump, four little valves for a few euros each, a homemade dimmer for the lamp. Month by month the timer flow grew into something bigger. The crop, run by Node-RED: cropRED.

Today the lights burn at night, the pots get water in phases until they drain, cropRED measures how far they dry back, and the tent runs on its own for weeks while I'm away. cropRED isn't an autopilot. It's an assistant that never forgets, writes everything down and makes every run a little better than the last.

It's free for home growers and clubs, it's yours, and it runs on the hardware you already have.

</details>

**Licence:** free for home growers and noncommercial clubs (Anbauvereinigungen under the German KCanG); source available, not open source. Commercial use needs a written agreement. See [LICENSE.md](LICENSE.md) and the [CLA](CLA.md).

**Your responsibility:** cropRED is not legal advice. You follow the laws that apply to you, in particular the laws on growing cannabis.

<sub>This repository is generated by a pipeline; manual changes are overwritten. Contact: cropred@mailbox.org</sub>
