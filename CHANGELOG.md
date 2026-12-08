# Changelog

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
