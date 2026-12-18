# cropRED add-on 0.1.11-beta

Full step-by-step guide: https://github.com/cropRED/cropred/blob/main/docs/install/README.md

**Status: public beta.** cropRED runs a real grow every day, but it is new to other setups. It is an assistant, not an autopilot: watch what it does, especially in the first days after you bind your pumps, valves and lamps, and don't trust it blindly. If a cropRED installation already exists (`packages/cropred_*.yaml`), the add-on refuses to start.

Everything below was tried on a fresh test system (15 December 2026, cropRED 0.1.10-beta). What was not tried is marked **not yet tested**.

## Tested with

| What | Version |
|---|---|
| Home Assistant OS / Core / Supervisor | 18.4 / 2026.12.1 / 2026.12.2 |
| InfluxDB app (1.x) | 6.0.1 |
| Integration "Node-RED Companion" | 5.2.0 |
| Cards | button-card 7.1.1, vertical-stack-in-card 1.1.4, lovelace-multiline-text-input-card 1.0.10, custom-card-features 4.11.3, card-mod 4.2.1, plotly-graph-card 4.0.2 |
| File editor app (to edit `configuration.yaml`) | 6.3.1 |

## Installation

1. **InfluxDB.** Install and start the InfluxDB add-on. In its web interface create the database `cropred` and a user with **READ and WRITE** on it. This build does not create either.
2. **Marketplace (not HACS).** HACS is replaced by the built-in Marketplace. The first time you open it, it asks you to confirm the risk ("Before you install from the Marketplace"): tick **I understand the risks and agree** and press **Continue**. Install the integration **Node-RED Companion** and the cards **button-card**, **vertical-stack-in-card**, **lovelace-multiline-text-input-card**, **custom-card-features**, **card-mod** and **plotly-graph-card** (all charts in the Cockpit). Then add the integration **Node-RED** under **Settings → Devices & services**.
3. **The add-on.** In Home Assistant open **Settings → Apps → Install app**, then **⋮ → Repositories**, and add `https://github.com/cropRED/cropred` (**Add**). Install **cropRED**, open its **Configuration** tab, enter the InfluxDB **user** and **password** from step 1 (`influxdb_user`, `influxdb_password`, see step 7), and start it. Home Assistant downloads a ready-built image for your system (amd64 or aarch64); nothing is built on your machine.
4. The add-on writes `packages/cropred.yaml`, `dashboards/growbox.yaml` and the logos in `www/cropred/` into the Home Assistant configuration. They take effect with the restart in step 6; no restart is needed now. On the add-on page, turn on **Show in sidebar** ("Show a shortcut to this app in the sidebar") to open the Node-RED editor from the sidebar (entry **cropRED flows**; the dashboard is **cropRED**); it is off after installation. Turn on **Start on boot** if it is off.
5. In `configuration.yaml` add (extend existing blocks, do not create them twice):

   ```yaml
   homeassistant:
     packages: !include_dir_named packages

   lovelace:
     dashboards:
       growbox-dashboard:
         mode: yaml
         filename: dashboards/growbox.yaml
         title: cropRED
         icon: cropred:logo
         show_in_sidebar: true
         require_admin: false
   ```

6. Check the configuration and restart Home Assistant. Shortly after Home Assistant is back, the add-on sets **start values** for the settings once (phase lengths, shots, drippers, pump dead time, PPFD, exhaust program, tank aeration interval, daily aggregate, hand watering amount 100 ml, and on a fresh installation the adjustment of each actuator role in Binding (on_off, for dimmers brightness_pct); the add-on log shows "Startwert gesetzt: …"). Change them in the Cockpit (Phase timer, Shots, Water) and under **Setup → Settings**; a value you changed is never overwritten. Light times, switches, calibration and plant data have no start value. The shot values are set for a young plant (stages init and early): in P1 a 15 s shot every 30 minutes, in P2 a 10 s shot every 180 minutes, with 4 drippers at 30 ml/min about 170 ml a day for an 18-hour light day. Raise them as the plant grows. The values for lamp (PPFD), drippers and pump dead time come from the reference system: adjust them to your devices.
7. **InfluxDB access.** Before the first start (or later, then restart the add-on), open the cropRED add-on page, tab **Configuration**, and enter the InfluxDB **user** and **password** from step 1 (`influxdb_user`, `influxdb_password`). Nothing to do in the Node-RED editor. The password is passed to Node-RED as an environment variable and is not written to any file or log.
8. **Area `cropred` and Binding.** Create the area **cropred** and assign your devices to it. **Only devices in this area show up in Binding**, sensors as well as switches. The area belongs to each device and is not passed on to sub-devices: on a power strip, assign every channel to the area on its own. Out of the box no role is bound: in the dashboard, under **Binding**, choose the entity for each role. Actuators only become active after **Confirm**. A central pump is optional: if each slot has its own pump, bind it as the slot's **Valve** and leave **Pump** unbound. cropRED then counts the water from that device alone. A pump per slot should switch itself off after a safe time in the device: if Home Assistant or the add-on restarts in the middle of a shot, cropRED cannot switch it off until the next shot.
9. Until a run starts, the Cockpit shows the card **Next step**: it names what is still missing and says **Ready** when you can start. Before **Start new run**, set the light times in the Cockpit, card **Phase timer** (**Light on · P0** and **Light off · P3**, then **Apply**). Without light times the start is refused. Day 1 starts with the next P0 after the start; until then the run is on day 0. The event bus is on after installation; leave it on.
10. Set the plant data for each slot (strain, pot, substrate) in **Setup**. To choose a substrate, first create it in **Setup → Substrates** (a name of a–z, 0–9 and _, plus its composition, then **Save**); it is stored in InfluxDB, so the InfluxDB access from step 7 must work. The strain is locked while the slot is in a run.
11. **Start new run** (Setup). Calibrate the slots after the start, before day 1 (Setup, slot card, group Calibration): the calibration fields and Calculate / SET can only be used for a slot in the run.
12. Switch on Irrigation for each slot in the run (Cockpit, slot card) before day 1 starts. Until you do, cropRED does not water.

## Known limitations

- At the first start the log shows cache and connection errors until Home Assistant is connected (about 5 seconds), and `401` errors from InfluxDB until the InfluxDB user and password are set in the add-on configuration (step 7).
- Helpers and dashboard come from an existing installation: start values of device-related settings (PPFD, drippers, pump dead time) are those of the reference system.
- File storage: folder `context/` in the persistent add-on folder.
- An update replaces `flows.json` (backup `flows.json.<old version>.bak`), the package and the dashboard.

## Your responsibility

cropRED is not legal advice. You are responsible for complying with the laws that apply to you, in particular the laws on growing cannabis.

## License

See `LICENSE.md`. The list of third-party components (`THIRD-PARTY-NOTICES`) is in the built image at `/opt/cropred/THIRD-PARTY-NOTICES` and accompanies every release.
