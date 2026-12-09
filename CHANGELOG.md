# Changelog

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
