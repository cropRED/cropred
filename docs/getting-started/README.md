# Get started

Nine steps from a bare machine to a running grow, each with its goal and a check at the end; you don't need to know Node-RED.

1. [Home Assistant OS](01-home-assistant-os.md): Home Assistant OS runs and you can log in.
2. [Marketplace](02-marketplace.md): the integration Node-RED Companion and six dashboard cards are installed.
3. [InfluxDB](03-influxdb.md): a database `cropred` exists, with a user that may read and write it.
4. [Install cropRED](04-install-cropred.md): the cropRED app runs, the dashboard **cropRED** is in the sidebar and the start values are set.
5. [Your hardware](05-your-hardware.md): every device cropRED should use is in Home Assistant and in the area `cropred`, device by device with the hardware of the reference grow.
6. [Binding](06-binding.md): each role you have points to a device, and every switch is confirmed.
7. [Phase timer and watering](07-phase-timer-and-watering.md): cropRED knows your light day and how much to water in each phase.
8. [Slots and pots](08-slots-and-pots.md): each pot you use has a strain, a pot size and a substrate.
9. [Start a run](09-start-a-run.md): the run is on, the pots are calibrated, and day 1 begins with the next light-on.

## Tested with

On 23 December 2026 every step was clicked through in a browser on a fresh test system, starting from a bare Home Assistant OS, with only this guide (cropRED 0.1.15-beta). The test system has no real devices: test switches stood in for the lamp and the valve, a test light for the dimmer and two test sensors for canopy temperature and humidity. Anything marked **not yet tested** has not been tried yet.

| What | Version |
|---|---|
| Home Assistant OS / Core / Supervisor | 18.4 / 2026.12.1 / 2026.12.4 |
| InfluxDB app (1.x) | 6.0.1 |
| Integration "Node-RED Companion" | 5.2.1 |
| Cards | button-card 7.1.1, vertical-stack-in-card 1.1.4, lovelace-multiline-text-input-card 1.0.10, custom-card-features 4.11.3, card-mod 4.2.1, plotly-graph-card 4.0.2 |
| File editor app (for step 4) | 6.3.1 |
