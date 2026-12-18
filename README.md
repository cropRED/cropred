# cropRED

**Grow tent automation for Home Assistant.**

- **Irrigation in crop steering phases:** shots until the pot drains, then maintenance shots; dryback is measured and shown for every pot.
- **Your own hardware:** bind your plugs, valves, pumps, lamps and sensors from Home Assistant.
- **No cloud, no subscription.** All data stays with you.
- **The whole life cycle**, from seed or cutting to harvest and the dry weight in the jar.
- **A full grow diary**, so every run becomes the recipe (SOP) for the next one.

**Grow time, not clock time.** Day 1 of a run starts with the first lights-on. Every day follows the well-known crop steering phases:

- **P0** lights on, no irrigation yet
- **P1** shots until the pot drains (field capacity)
- **P2** maintenance shots, with a shot-free end before lights-off
- **P3** lights off, no irrigation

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

**Status: public beta.** cropRED runs a real grow every day, but it is new to other setups. It is an assistant, not an autopilot: watch what it does, especially in the first days after you bind your pumps, valves and lamps, and don't trust it blindly. Installation, step by step: [docs/install/README.md](docs/install/README.md); requirements and limits: [cropred/README.md](cropred/README.md).

## cropRED in six steps

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/cropred-workflow-dark.svg">
  <img src="docs/images/cropred-workflow-light.svg" alt="cropRED in six steps: install, bind, set up, start a run, grow, harvest and beyond" width="900">
</picture>

1. **Install.** Add the InfluxDB add-on and create a database and a user. Then add the cropRED repository and install the add-on. One Home Assistant restart.
2. **Bind.** Put your devices in the area `cropred` – only devices in this area show up in Binding, sensors as well as switches. In **Binding**, pick a device for each role you have: lamp, pump, a valve per slot, sensors. Switches need a **Confirm**. What you don't bind doesn't show up.
3. **Set up.** Light times, plant data per slot (strain, pot, substrate). The **Next step** card tells you what's missing. When it says **Ready**, you are.
4. **Start a run.** **Start new run**, pick the slots, calibrate the pots and switch on **Irrigation** for each slot. Day 1 starts with the next lights-on.
5. **Grow.** From seedling or cutting through init, early and grow, then the flip to 12/12: stretch, bulking, ripening. You move the stage with one tap. cropRED waters in phases, measures the dryback and logs every shot, drain and day.
6. **Harvest and beyond.** Harvest slot by slot, weigh wet and dry, keep notes per batch while it dries. The run stays as data, and the next one starts smarter.

The full installation, step by step: [docs/install/README.md](docs/install/README.md).

## How it works

**1. Set your day.** Tell cropRED when the light goes on and off, and it plans the watering phases of the day around it.

<img src="docs/images/how-day-light.png" alt="Phase timer with light on, light off and the day bar, light mode" width="400"> <img src="docs/images/how-day-dark.png" alt="Phase timer with light on, light off and the day bar, dark mode" width="400">

**2. Connect your hardware.** Pick which switch is the valve, the pump or the lamp; a new one does nothing until you press Confirm.

<img src="docs/images/how-hardware-dark.png" alt="A valve role in Binding: new device chosen, waiting for Confirm" width="700">

**3. Start a run.** Name the run, choose the start stage and the pots that take part; day 1 begins with the next light-on.

<img src="docs/images/install-start-run-light.png" alt="The dialog Start new run with run ID, start date, start stage and one pot" width="400">

**4. Watch it work.** cropRED waters in phases, measures how far each pot dries back and writes down every shot, every drain and every grow day.

<img src="docs/images/cockpit-mobile-light.png" alt="Cockpit on a phone, light mode" width="260"> <img src="docs/images/cockpit-mobile-dark.png" alt="Cockpit on a phone, dark mode" width="260">

The same dashboard runs on your phone.

## Screenshots

Light and dark mode side by side.

**Cockpit**: the whole tent at a glance: phases, shots, water, light, exhaust, climate, charts, devices and the slots.

<img src="docs/images/cockpit-light.png" alt="Cockpit, light mode" width="400"> <img src="docs/images/cockpit-dark.png" alt="Cockpit, dark mode" width="400">

**Binding**: one card per part of the tent; choose a device for each role, Confirm for switches.

<img src="docs/images/binding-light.png" alt="Binding, light mode" width="400"> <img src="docs/images/binding-dark.png" alt="Binding, dark mode" width="400">

**Setup**: run, substrates, plant data, pot and calibration per slot, settings.

<img src="docs/images/setup-light.png" alt="Setup, light mode" width="400"> <img src="docs/images/setup-dark.png" alt="Setup, dark mode" width="400">

**Grow log**: maturity stages, grow calendar, the day's entries and notes.

<img src="docs/images/growlog-light.png" alt="Grow log, light mode" width="400"> <img src="docs/images/growlog-dark.png" alt="Grow log, dark mode" width="400">

## Why cropRED exists

It started with a lamp and no timer.

I could have bought one for a few euros. But I already had Home Assistant and Node-RED, so I thought: why buy a timer when I can build one as a flow? Light on, light off. Done.

Then the next thought came, as it always does: if the flow can switch the lamp, it can switch the water too.

That's where it got interesting. My first grows had taught me the classic lesson. I watered too much, fungus gnats moved in, and I never really knew when the pot needed water. Fixed times and fixed amounts didn't solve that. The plant doesn't care what time it is. It cares how wet the pot is. So cropRED needed a feedback loop: measure, water, watch what happens, learn.

Two cheap capacitive sensors, dipped in epoxy, one in the pot and one in the saucer below. A garden drip pump, four little valves for a few euros each, a homemade dimmer for the lamp. Month by month the timer flow grew into something bigger. The crop, run by Node-RED: cropRED.

Today the lights burn at night, the pots get water in phases until they drain, cropRED measures how far they dry back, and the tent runs on its own for weeks while I'm away. cropRED isn't an autopilot. It's an assistant that never forgets, writes everything down and makes every run a little better than the last.

It's free for home growers and clubs, it's yours, and it runs on the hardware you already have.

## Requirements and installation

The full installation, step by step, with requirements and tested versions: [docs/install/README.md](docs/install/README.md). The short version of the steps and the known limitations are in [cropred/README.md](cropred/README.md). In short: Home Assistant OS without an earlier cropRED installation, its own empty InfluxDB 1.x add-on, plus the integration "Node-RED Companion" and a few dashboard cards from the Marketplace.

## Pipeline

This repository is generated by a pipeline. Manual changes will be overwritten by the next export.

## Your responsibility

cropRED is not legal advice. You are responsible for complying with the laws that apply to you, in particular the laws on growing cannabis.

## License

cropRED is source available, not open source. It is free for private and other noncommercial use, including noncommercial cultivation associations (Anbauvereinigungen under the German KCanG). Commercial use needs a written agreement with the licensor. See [LICENSE.md](LICENSE.md); contributions are covered by the [CLA](CLA.md). Third-party components are listed in `THIRD-PARTY-NOTICES`, which is part of every release.

Contact: cropred@mailbox.org
