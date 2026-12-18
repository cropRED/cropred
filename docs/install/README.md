# Install cropRED, step by step

This guide takes you from an empty machine to a running grow in nine steps. Each step starts with its goal, then lists what to do, and ends with how you know it worked. You don't need to know Node-RED.

The short version of the same steps is on the add-on page: [cropred/README.md](../../cropred/README.md).

## Before you start

- A machine for **Home Assistant OS**, 64-bit (amd64 or aarch64). cropRED is an app (add-on), so it needs Home Assistant OS.
- No earlier cropRED installation on it. If `packages/cropred_*.yaml` exists, the add-on refuses to start.
- Devices in your tent that Home Assistant can switch or read: a lamp, a valve or pump per pot, and ideally a moisture and a drain sensor per pot (step 5).
- For calibration: a scale that weighs a full pot (step 9).

## The nine steps

| Step | Goal |
|---|---|
| [1 Home Assistant OS](01-home-assistant-os.md) | Home Assistant OS runs and you can log in. |
| [2 Marketplace](02-marketplace.md) | The integration Node-RED Companion and six dashboard cards are installed. |
| [3 InfluxDB](03-influxdb.md) | A database `cropred` exists, with a user that may read and write it. |
| [4 cropRED](04-install-cropred.md) | The cropRED app runs, the dashboard **cropRED** is in the sidebar and the start values are set. |
| [5 Hardware](05-hardware.md) | Every device cropRED should use is in Home Assistant and in the area `cropred`. |
| [6 Binding](06-binding.md) | Each role you have points to a device, and every switch is confirmed. |
| [7 Phase timer and watering](07-phase-timer-and-watering.md) | cropRED knows your light day and how much to water in each phase. |
| [8 Slots and pots](08-slots-and-pots.md) | Each pot you use has a strain, a pot size and a substrate. |
| [9 Start a run](09-start-a-run.md) | The run is on, the pots are calibrated, and day 1 begins with the next light-on. |

From step 4 on, the Cockpit shows the card **Next step** until a run starts. It names what is still missing and says **Ready** when you can start. If you're unsure where you are, look there.

## Tested with

On 15 December 2026 every step was clicked through in a browser on a fresh test system, starting from a bare Home Assistant OS, with only this guide (cropRED 0.1.10-beta). The test system has no real devices: two test switches stood in for the lamp and the valve. Anything marked **not yet tested** has not been tried yet.

| What | Version |
|---|---|
| Home Assistant OS / Core / Supervisor | 18.4 / 2026.12.1 / 2026.12.2 |
| InfluxDB app (1.x) | 6.0.1 |
| Integration "Node-RED Companion" | 5.2.0 |
| Cards | button-card 7.1.1, vertical-stack-in-card 1.1.4, lovelace-multiline-text-input-card 1.0.10, custom-card-features 4.11.3, card-mod 4.2.1, plotly-graph-card 4.0.2 |
| File editor app (for step 4) | 6.3.1 |

**Status: public beta.** cropRED is an assistant, not an autopilot. Watch what it does, especially in the first days after you bind your pumps, valves and lamps.
