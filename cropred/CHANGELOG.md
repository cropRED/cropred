# Changelog

## 0.3.2

**Docs only.**

- **README:** new tagline "Grow Assistant on Home Assistant, for beginners and crop steering experts.", and the exhaust by temperature in the list at the top.
- **Pictures of the control cards** ([README](https://github.com/cropRED/cropred/blob/main/README.md), [Irrigation](https://github.com/cropRED/cropred/blob/main/docs/irrigation.md)): the Exhaust card is switched on and shows its program with target Temp and max °C, the Light card shows its program.

## 0.3.1

**Small fixes for 0.3.0.**

### Fixes

- **Start new run on small screens:** Cancel and Start run stay at the bottom of the dialog, and the entries scroll above them. Before, the button could sit half below the edge, and a tap on its lower half closed the dialog. A tap next to the dialog no longer closes it once you have changed an entry; Cancel and Escape still do.
- **Tent health on the phone:** the card is no longer cut off at the bottom; it grows with its content. On wide screens it keeps its height.
- **Links in the changelog** open the right page from the Changelog tab in Home Assistant. The links in the 0.3.0 entry below don't work there; [Module 4](https://github.com/cropRED/cropred/blob/main/docs/getting-started/hardware/04-dimmer.md) explains target Temp.
- **Install guide:** step 8 names the right number of start values (105). The number now comes from the build.
- **Update:** the add-on README says to restart Home Assistant once after an update, so new settings are loaded.

### Coming from 0.2.0

- Three helpers of 0.2.0 are no longer used: `input_select.cockpit_irr_range`, `input_select.cockpit_chart_span` and `input_select.cockpit_climate_span`. They show as unavailable and do no harm. You can delete them under **Settings → Devices & services → Entities**.

## 0.3.0

**The fan has learned to read the thermometer.** Highlights since 0.2.0:

- **Exhaust by temperature.** New target *Temp*: each step has a base level, and the fan never runs below it. When the canopy gets warmer than the step's max °C, the fan speeds up fast; once it cools, it comes down slowly, 1 % every 2 minutes. How it works, with an example: [Module 4](docs/getting-started/hardware/04-dimmer.md#target-temp-more-air-when-the-canopy-gets-warm).
- **Climate charts you choose.** Tap the lines you want in the two charts below Tent health: temperature and humidity at canopy, inflow, bottom and outflow, VPD, PPFD, Fan and T.max. Every climate line is smoothed (10-minute mean), like the canopy lines in 0.2.0.
- **The pot at a glance.** Dryback, water this term and drain in one row; the rest opens with ⓘ.
- **The grow day starts at the real lights-on.** If you move the light times during a run, the run day still turns at the next actual P0, live and in the records.

### Fixes

- **Phase summaries** (water and drain per phase and slot) stopped once a few phases had no moisture data, and the same database queries ran every minute without a result. They are written again, and the missing ones are filled in afterwards.
- **Daily balance after a light-time change:** when the light times were moved later, the grow day was longer than 24 hours and got no balance point. It gets one now.

### All changes

- **Exhaust program: new target Temp** – a base dimmer level per step plus an added level when the canopy gets warmer than the step's max °C. The added level rises fast towards its target while the canopy is above max °C and not getting cooler (up to **Rate up**, 5 %/min by default), and falls slowly while it is getting cooler or below max °C minus the hysteresis (**Rate down**, 1 % every **2 min** by default). Rising, steady or falling is judged by the average now against the average **3 min** ago, with a **deadband** of 0.1 °C. The Exhaust card shows the direction (↑ ↓ →). Set the base level (%) and max °C per step in the Exhaust card, the rest in Setup.
- **Cockpit, climate charts:** the two charts below Tent health are now free to choose. Each line is a chip: T (canopy, inflow, bottom, outflow), rH (the same four), VPD, PPFD, Fan and T.max. The upper chart starts with the canopy temperature, the lower one with the canopy humidity; both can be switched off. Axes follow the order of the chips, the title names the chosen lines, and each chart keeps its own range (24 h / 3 d / 7 d). The choice is stored in the browser. Lines whose role is not bound are greyed out.
- **Cockpit, Pot card:** three numbers in one row: **Dryback** in % of the span since the last drain, **Water this term** (shots as measured at the valve plus hand watering; "commanded" when no delivery is measured) and **Drain** (time of the first drain and the shots before it, or "not yet"). One small line below: ml to FC, last term's water, shots and drain. The bar and the big drain box are gone. More numbers (P1 · P2 · manual, last night's refill, forecast error, k, span, moisture) open with **ⓘ** over the card; ✕, a tap elsewhere in the card or Escape closes them. The card keeps its height in every state.
- **Cockpit, Control:** **Irrigation service** first, **Valve** right below, then Phase, Shots after drain and Hand watering; the − and + of both steppers line up. Pot size moved into the Pot card title; the substrate is shown in Setup only.
- **New sensors** `sensor.slot01_water_term_ml` … `sensor.slot04_water_term_ml`: the water of the term per slot, with shots, hand watering, drain and the last term as attributes.
- **Photos:** the reason "camera role cam_still not ready" names the role status in English (for example "inactive").
- **Docs:** "Tested with" now names the run of 25.12. with 0.2.0; the add-on's LICENSE.md links to the CLA in the repository root; pictures of the Cockpit, irrigation, dryback and the Control card renewed; the Cockpit pictures show the new climate charts, and the README has the Cockpit on a phone; [Module 4](docs/getting-started/hardware/04-dimmer.md) explains target Temp with an example.

## 0.2.0

**The first release for the community.** cropRED works and runs a real grow every day. Highlights since 0.1.14-beta (some came first in 0.1.15-beta):

- **One grow clock for everything.** Irrigation, the exhaust program, the new light program and photos all follow the phase timer (P0 to P3) on the same heartbeat, not the wall clock.
- **VPD target bands.** A day and a night band for every maturity stage, set in Setup; the Cockpit shows whether VPD is in its band, below or above, and draws the band behind the climate charts.
- **Photos at grow times.** Up to four photo triggers, each anchored to a phase, to lights on or before lights off, taken once or repeated; the stills are stored on your network storage. File names tell the grow time (run day, flower day, stage and its day, phase), and the database keeps a reference with checksum.
- **A new Cockpit.** Tent health first, calm (smoothed) charts with 24 h, 3 d or 7 d, camera with the maturity stage, water and tank, the slots, the settings rows and tent control.
- **Edit in place, fewer questions.** Setup values, climate targets, photo triggers and the tank level are edited right in the card; switches and most buttons act on tap. Deleting, starting a run, a slot leaving or joining the run, the event bus off and Binding still ask first.

### All changes

- **Cockpit:** **Tent health** is two rows high; the temperature and humidity charts are taller, the camera column grows with them.
- **Cockpit:** Temp and rH share a choice of 24 h, 3 d or 7 d; Below FC has its own for all slots. The chart row at the bottom (Temp/rH, VPD, Light, Tank) is gone; temperature, humidity and tank stay in their cards.
- **Cockpit:** Below FC draws the raw sensor smoothed and with a minimum axis span, so one ADC step no longer fills the chart; Temp, rH and VPD are smoothed the same way.
- **Cockpit:** switches in Tent control, slot Irrigation, Exhaust and Light act on tap; the tank level fill is stronger; exhaust dimmer and exhaust program move in 1 % steps (the range chips 3.5 days / 2 days are gone); the titles of the Control and Pot cards match the other cards.
- **Fewer questions** in the Cockpit, Setup, Grow Log and Debug: phase choice, hand watering log, exhaust mode and stage, set dimmer, apply, tank aeration, set level, calibration, substrate, maturity steps and daily aggregate act on tap. Deleting, starting a run, a slot leaving or joining the run, switching the event bus off and the Binding view still ask first. Holding a button never acts.
- **Light:** the dimmer slider moves in 1 % steps.
- **Photos:** camera stills at grow times you set (up to 4 triggers, each anchored to a phase, to lights on or before lights off, once or repeated, never in P3), stored on your network storage; cropred keeps a reference with checksum and the day in the maturity stage. File names tell the grow time, for example `rd13_fd0_init-13_P2_10preP3.jpg`. Tested with a real network storage.
- **Setup and the tank level are edited right in the card (no pop-up):** Settings, the slot cards (plant, pot, calibration), Climate targets, Photos and **Level now** in the Water card. Locked values (strain in a run, calibration of a slot that is not in the run) are greyed out. A value is saved when you leave the field or press Enter.
- **Grow Log:** "What" has four kinds: **tank**, **harvest**, **hypothesis** and **note** (preselected). Older entries keep their kind and show as note with the old kind behind it, for example "note · feeding"; they can still be deleted.
- **Batches:** pick the run from a list; it opens on the last finished run.
- **Docs: Get started** clicked through again on a fresh system: step 2 names the reload dialog after each card, step 4 the start values and the log errors to expect before the restart, step 9 ends with how to end a run; "Tested with" has the new versions.

## 0.1.15-beta

- **New Cockpit layout.** The start view now shows the state of the grow first: the header, then **Tent health** (canopy values, VPD in or out of its band, the zones, CO₂ and DLI of this and the last term) with 24-hour charts of temperature, humidity and VPD, the camera with the maturity stage, then water and tank, the slots, the settings rows and tent control; the long-term charts come last.
- **Docs: irrigation and dryback.** The README now walks through a grow day with the **Phase timer**, then irrigation (the **Shots** card and a slot) and the dryback, with pictures of a real run in dark and light. Two new pages go deeper, with worked examples: `docs/irrigation.md` and `docs/dryback.md`.
- **Light program.** The light dimmer now follows a program like the exhaust: up to four steps, each a phase (P0 to P2), minutes after the phase start and a dimmer value (10 to 100 %). In P3 the dimmer is 0 %. Changes take effect at the next minute, without Apply. The block **Warmup & default** in the **Light** card and its settings are gone; after the update the program starts with 20 % at lights-on and 50 % from 5 min later. Set your own values in the **Light** card; the slider and **Set** stay.
- **VPD target bands.** A new card **Climate targets** in Setup holds a VPD band for day and night for each maturity stage, with start values. New sensors give the band that applies now and whether the current VPD is inside it, below or above (`sensor.env_vpd_target_min_kpa`, `_max_kpa`, `_state`).
- **DLI of the last term.** New sensor `sensor.light_dli_last_term`: the DLI of the last finished term, kept until the next one ends.

## 0.1.14-beta

- **Next step** card: now really points to Get started, step 4; 0.1.13-beta still showed the old text.

## 0.1.13-beta

- **Docs: one way in.** The README gives the overview and leads to **Get started**: nine steps from a bare Home Assistant to your first run, each with a goal and a check at the end. The old installation guide, the hardware pages and the long add-on README are merged into it.
- **Your hardware:** step 5 shows the hardware of the reference grow device by device, with parts, wiring and ESPHome. It is one way to build it, not the only one: one pump per pot works without the valve module, and any sensor Home Assistant supports can take a role.
- **Screenshots** have their own page, dark and light.
- **Next step** card: points to Get started, step 4, instead of the old README step.

## 0.1.12-beta

- **README:** shorter, and dark by default. A picture of the cockpit header and the phase timer explains what you see; everything else in cropRED is timed from the phase timer. "How it works" is gone, the six steps cover it. The light-mode screenshots have their own page, and "Why cropRED exists" opens with a click.
- Nothing changed in the add-on itself.

## 0.1.11-beta

- **README:** a new overview at the top says in a few lines what cropRED does. The irrigation wording now matches what cropRED does: shots in phases until the pot drains, then maintenance shots, and the dryback of every pot is measured and shown.
- **Cockpit:** the views are now in the order Cockpit, Grow Log, Batches, Binding, Setup, Debug.
- **One switch size:** every on/off switch in the dashboard has the size of the switches in **Tent control**, also **Irrigation** and **Valve** in **Control · Slot** and **in run** in Setup.
- **Installation guide:** what to do when the Marketplace says **GitHub limit reached** (step 2); close the file list in the File editor before saving (step 4); the light times start at 00:00 and go forward with + (step 7); the new view order (step 4). Both "Tested with" tables list the exact versions of the last test.

## 0.1.10-beta

- **Installation, step by step.** A new guide in `docs/install/` takes you from a bare Home Assistant OS to the first shot in nine steps. Each step names its goal, lists what to click and ends with how you know it worked, with screenshots. It was clicked through on a fresh test system. Both READMEs link to it.
- **English everywhere you click.** The questions behind the **Irrigation** switch of a slot and the **Event bus** switch were still in German.
- **Start new run** on a first run asks you to calibrate each slot after the start, instead of saying that the calibration carries over from a previous run.
- **Calculate** in the calibration now says what it does: it fills **WHC calculated** and the field **WHC factor**; cropRED uses the value only after **SET**. Nothing changed in the calculation.
- **Tent control:** the hint below each card says where to tap: "tap the switch to ask, then switch · hold the switch to open the entity".
- **Binding:** the line "last:" of each role is now in English.
- The repository README shows the current **Start new run** dialog.

## 0.1.9-beta

- **Cockpit shows only what is bound.** Cards and rows for roles without a device are hidden; a bound device that is offline shows "n/a" with the reason. The exhaust program only offers targets whose role is bound.
- **Binding follows the Cockpit cards** (Water, Light, Exhaust, Climate, Camera, one card per slot). The Binding icon is now a plug (`mdi:connection`).
- **Exhaust dimmer.** The exhaust dimmer can be a `light` or a `fan` entity. The Exhaust card shows the actual value with a slider and **Set**, and each step of the exhaust program can set a dimmer value in %. The target "Regulated" is now called **Fan auto** (the fan regulates itself); the stored value is unchanged.
- **Tent control.** Channels of a power strip show up on their own card again after Home Assistant 2026.12.2 (the strip is now the parent device), in the order of the hardware.
- **Pump optional.** Without a bound central pump, the device bound as a slot's Valve counts as pump and valve: the delivered amount and the virtual tank are counted from it. With a bound pump nothing changes.
- **Fresh installations** set the adjustment of every actuator role in Binding (`on_off`, for the two dimmers `brightness_pct`). Before, it stayed on "none" and the Cockpit showed "n/a" for the lamp. An update never changes it. Changes to these adjustments now appear in the settings log like other settings.
- The Light & water card no longer shows the fixed hint "stops after 60 s" next to the pump.
- No more "Invalid state" lines in the log at each P0 before the first drain of a slot.
- Documentation: the repository README shows cropRED in six steps, with a comic. The add-on README explains the area `cropred` (only devices in it show up in Binding, power strip channels each on their own), the optional pump, how to create a substrate, the card **Next step**, and no longer asks for a restart after the first start.

## 0.1.8-beta

- New card **Next step** in the Cockpit while no run is active. It checks light times, roles, plant data, InfluxDB access and calibration in this order, and shows the first open point with the way there. When everything that the plants need is in place it shows **Ready: Start new run**.
- Without InfluxDB access the log no longer shows a `401` every few seconds. cropRED checks the access a minute after Node-RED starts and then every 5 minutes, and writes at most one hint every 10 minutes. The Cockpit card and the **Start new run** dialog show the hint. The run starts anyway; it is just not recorded.
- The **Start new run** dialog shows whether the event bus is on.
- The Cockpit shows the installed version under the logo instead of "version n/a".
- Start values for new installations suit a young plant: in P1 a 15 s shot every 30 minutes, in P2 a 10 s shot every 180 minutes. Existing installations keep their values.

## 0.1.7-beta

- Releases are now published as regular releases, so the repository page shows the current version as "Latest". The version name keeps "beta".
- The add-on itself is unchanged.

## 0.1.6-beta

- The repository README now shows in four steps how cropRED works: set your day, connect your hardware, start a run, watch it work.
- The add-on itself is unchanged.

## 0.1.5-beta

- On a fresh installation, the run description and the calibration anchor written on day 0 of the first run no longer carry run day 1.
- The last automatic shot before a slot leaves the run is now written to the database.

## 0.1.4-beta

- The InfluxDB user and password are now entered once in the add-on configuration (`influxdb_user`, `influxdb_password`; the password is hidden). No step in the Node-RED editor any more, and no `401` errors from InfluxDB after the first start once both are set. The password is handed to Node-RED as an environment variable; it is not written to any file or log. You still create the database and the user in InfluxDB yourself.
- Existing installations keep working: with empty options the add-on does not touch the credentials entered in the editor and only logs a hint.
- Restarting the add-on during P1 or P2 no longer fires an extra shot; the shot interval continues where it left off.

## 0.1.3-beta

Fixes from the first test of 0.1.2-beta installed from the repository URL.

- A run started after light-on no longer breaks the data chain on day 0. Before the first P0 of the run, shots, hand watering and calibration were not written, and the log showed a `TypeError` every minute. They are now written with the run ID and without a run day.
- Calibration (SET) on day 0 is now stored as a calibration anchor. Before, it was lost.
- `slot_start` on day 0 no longer carries a run day from before the run.
- Without a run, the grow day counter stays empty. Before, a fresh system showed a day count from the date Home Assistant was first started.
- Start values are set without restarting the add-on. The add-on waits until Home Assistant has loaded the helpers (up to 2 hours) and then sets them.
- The event bus is on after a fresh installation. An update never switches it on.
- Run IDs may contain a dot (for example `TEST-0.1.3`).
- If **Start new run** is refused outside the dialog (for example by a service call), Home Assistant shows the reason as a notification. Before, the script stopped without a message.
- No automatic shots before day 1 of a run; hand watering stays possible on day 0.
- A shot is counted only when the valve call is actually executed (role ok, or pending with a reachable device).
- The Grow log unlocks the current phase after each phase change.
- A debug node no longer writes to the log every minute.

## 0.1.2-beta

0.1.1-beta was built but not released: collecting the source archives failed. Build recipes now come from the GitHub mirror of Alpine aports.

- Everything listed under 0.1.1-beta.

## 0.1.1-beta

First public pre-release with a built image. 0.1.0-beta was tagged but never built: the add-on linter rejected `boot: auto` in `config.yaml`.

- Removed `boot: auto` from `config.yaml`: `auto` is the default. README step 4: turn on **Start on boot** if it is off.
- Each release carries `SOURCES-<version>.tar.gz`: the source code of the GPL and LGPL packages in the image (build recipes and patches from Alpine aports at the commit each package was built from, and the source archives, checked by sha512). THIRD-PARTY-NOTICES points to it.
- README and add-on store: wording for the public beta; installation through the repository URL (not yet tested).
- Everything listed under 0.1.0-beta.

## 0.1.0-beta

First public pre-release. From this version on, the repository is public and Home Assistant installs the add-on from the repository URL with a ready-built image.

- The add-on image is built by GitHub Actions right after each release and pulled by Home Assistant (`image:` in `config.yaml`). One fixed image per version, no `latest`.
- Image labels name only cropRED: author, license `PolyForm-Noncommercial-1.0.0` plus the additional permissions in `LICENSE.md`, links to this repository. The labels the base image sets about its own authors and project are overwritten.
- THIRD-PARTY-NOTICES: new section on the GPL and LGPL packages of Alpine Linux in the base image, with their versions, where to find their source code, and that we send it on request.
- README: status is now public beta (an assistant, not an autopilot); crop steering named in the description.

Also in this version (prepared as 0.0.4-probe, never released):

- Add-on starts with Home Assistant (`boot: auto`); before, "Start on boot" was off after installation.
- Removed `ingress_panel` from `config.yaml`: it is not a Supervisor option and had no effect. README step 4: turn on **Show in sidebar** on the add-on page.
- README step 5: the cropRED dashboard gets the cropRED logo in the sidebar (`icon: cropred:logo`).
- README step 2: the Marketplace asks to confirm the risk the first time it is opened.
- Calibration is done after **Start new run**, before day 1 (README step 10; hint in the Start new run dialog).
- The add-on is called **cropRED flows** in the sidebar (`panel_title`), so it is not mixed up with the cropRED dashboard.
- Phase timer: P0 duration, P1 duration and P2 shot-free end change in 15-minute steps (the step comes from the helper).
- Time bars (header and Phase timer): a short section keeps its place; its label shows only if it fits, and the times below never overlap (light on is always shown).
- A run's plant description written on day 0 carries the phase of that time and no run day.
- Start values for the settings: at the first start after Home Assistant has loaded the package, the add-on sets each settings helper with a start value once (list from the settings catalogue, column `startwert`). Values the user changed are never overwritten; helpers added in later versions get their start value then. An existing installation is left unchanged.
- Start value for the hand watering amount: 100 ml per slot (34 helpers with a start value). The amount is now part of the settings snapshot and change log.
- README step 11: switch on **Irrigation** for each slot in the run before day 1; until then cropRED does not water.
- README (repository and add-on): new section **Your responsibility** (cropRED is not legal advice; you are responsible for complying with the laws that apply to you, in particular on growing cannabis). The same sentence in German at the end of the German summary in `LICENSE.md` §8.
- Repository README: screenshots of Cockpit, Setup and Grow log, and the Cockpit on a phone, each in light and dark mode side by side.
- Repository README: a short summary at the top and the story "Why cropRED exists" below the screenshots (it says "free for home growers and clubs": cropRED is source available, not open source).

## 0.0.4-probe

- Add-on starts with Home Assistant (`boot: auto`); before, "Start on boot" was off after installation.
- Removed `ingress_panel` from `config.yaml`: it is not a Supervisor option and had no effect. README step 4: turn on **Show in sidebar** on the add-on page.
- README step 5: the cropRED dashboard gets the cropRED logo in the sidebar (`icon: cropred:logo`).
- README step 2: the Marketplace asks to confirm the risk the first time it is opened.
- Calibration is done after **Start new run**, before day 1 (README step 10; hint in the Start new run dialog).
- The add-on is called **cropRED flows** in the sidebar (`panel_title`), so it is not mixed up with the cropRED dashboard.
- Phase timer: P0 duration, P1 duration and P2 shot-free end change in 15-minute steps (the step comes from the helper).
- Time bars (header and Phase timer): a short section keeps its place; its label shows only if it fits, and the times below never overlap (light on is always shown).
- A run's plant description written on day 0 carries the phase of that time and no run day.
- Start values for the settings: at the first start after Home Assistant has loaded the package, the add-on sets each settings helper with a start value once (list from the settings catalogue, column `startwert`). Values the user changed are never overwritten; helpers added in later versions get their start value then. An existing installation is left unchanged.
- Start value for the hand watering amount: 100 ml per slot (34 helpers with a start value). The amount is now part of the settings snapshot and change log.
- README step 11: switch on **Irrigation** for each slot in the run before day 1; until then cropRED does not water.
- README (repository and add-on): new section **Your responsibility** (cropRED is not legal advice; you are responsible for complying with the laws that apply to you, in particular on growing cannabis). The same sentence in German at the end of the German summary in `LICENSE.md` §8.
- Repository README: screenshots of Cockpit, Setup and Grow log, and the Cockpit on a phone, each in light and dark mode side by side.
- Repository README: a short summary at the top and the story "Why cropRED exists" below the screenshots (it says "free for home growers and clubs": cropRED is source available, not open source).

## 0.0.3-probe

- Cockpit charts use only plotly-graph-card; apexcharts-card is no longer needed (Marketplace step updated).
- Cockpit in a new order: header, Phase timer / Shots / Tank, Light / Exhaust / Climate / Maturity, charts, Tent control, Irrigation & drain, slots.
- Phase timer shows the rows in phase order and splits P2 into "P2" and "no shots"; a shots bar shows the planned amounts per phase.
- "Below FC" per slot shows the raw sensor line on a second axis.
- Run start (decision 0012): the start date is the date of the first UTC midnight after the next P0. Until that P0 the run is on day 0 (header and Grow Log show "Day 0 · day 1 starts at …"); data is written from the start, evaluated from day 1.
- Slot events (shots, hand watering, drain) are written only for slots in the run; day 0 events only after the run was switched on.
- README: Phase timer is its own card in the Cockpit; step 9 follows decision 0012.

## 0.0.2-probe

- Add-on: Konfiguration nutzt `app_config` statt der veralteten Zuordnung `addon_config` (Supervisor ab 2026.07.1), die Warnung beim Installieren entfällt.
- Add-on erscheint ab Werk in der Seitenleiste.
- Logos und Icon-Set (Tab-Symbol, Kopfkarte) werden beim Start nach `/config/www/cropred/` geschrieben. Beim ersten Mal Home Assistant neu starten.
- `package.json` liegt nicht mehr im Add-on-Ordner.
- Fixes from the first test system run: the Grow Log and the Write tab no longer read the phase history from the `homeassistent` database (decision 0010); the header card shows "no run" instead of "DAY 1 ended" before the first run; the timeline text under the cockpit no longer shows garbled characters; the start date of a run is the grow day it starts on.
- Removed two unused MQTT broker config nodes; the build still replaces the InfluxDB address.
- README: removed the fixed limitations (Grow Log error, "DAY 1 ended", garbled characters, fixed device names), listed the tested versions and the step "set the light times before Start new run".

## 0.0.1-probe

- Erste Testversion: Node-RED mit den cropRED-Flows, Helfer und Skripte als Paket, Dashboard. Nur für ein Testsystem.
