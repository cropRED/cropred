# cropRED

**Grow tent automation for Home Assistant.**

- **Irrigation in crop steering phases:** shots until the pot drains, then maintenance shots; dryback is measured and shown for every pot.
- **Your own hardware:** bind your plugs, valves or one pump per pot, lamps and any sensor Home Assistant supports.
- **No cloud, no subscription.** All data stays with you.
- **The whole life cycle**, from seed or cutting to harvest and the dry weight in the jar.
- **A full grow diary**, so every run becomes the recipe (SOP) for the next one.

**Grow time, not clock time.** Day 1 of a run starts with the first lights-on. Every day follows the well-known crop steering phases:

- **P0** lights on, no irrigation yet
- **P1** shots until the pot drains (field capacity)
- **P2** maintenance shots, with a shot-free end before lights-off
- **P3** lights off, no irrigation

<img src="docs/images/cockpit-header-dark.png" alt="The top of the Cockpit: header with logo, run, plant phase, today's phases and the event bus, and below it the Phase timer card, with the numbers 1 to 6" width="900">

1. **Logo and version:** which cropRED you are running.
2. **Run and grow day:** the name of the run, its day, the current phase and the time since it began, for example *Day 3 @P1+0h42*.
3. **Plant phase:** the maturity stage and how long the plant has been in it; below it, the days since the flip to 12/12.
4. **Today:** the grow day from lights-on to the next lights-on, with a mark for now.
5. **Event bus:** the main switch. Off stops the heartbeat, control and data logging.
6. **Phase timer:** lights-on and lights-off, the length of P0 and P1 and the shot-free end of P2. Everything else in cropRED is timed from these.

**Events in grow time.** The exhaust follows a small program: up to four steps per day, each at a phase plus minutes, for example 30 % at P0. The light starts with a warm-up level for a set time, then goes to its normal level.

**Get started:** add your devices to Home Assistant, bind them in cropRED, enter strain, pot and substrate per slot, and start your run.

**Maturity stages.** You move the plant to the next stage with one tap; cropRED logs how long each stage took.

- **init:** germination, or rooting of a cutting
- **early:** building a healthy root zone
- **grow:** vegetative growth as big as you want it; the roots now take watering up to drain
- **stretch:** after the flip to 12/12, the first 2–3 weeks of flowering
- **bulking:** the buds fill out, about 3–4 weeks
- **ripening:** about 3–4 weeks until harvest

**After the harvest:** enter the wet weight per batch, and the dry weight after drying and curing. So every grow ends with numbers you can compare.

**Status: public beta.** cropRED runs a real grow every day, but it is new to other setups. It is an assistant, not an autopilot: watch what it does, especially in the first days after you bind your pumps, valves and lamps, and don't trust it blindly.

## Get started

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/cropred-workflow-dark.svg">
  <img src="docs/images/cropred-workflow-light.svg" alt="cropRED in six steps: install, bind, set up, start a run, grow, harvest and beyond" width="900">
</picture>

From a bare Home Assistant to your first run, step by step – with the hardware of the reference grow.

### [→ Get started](docs/getting-started/README.md)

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
