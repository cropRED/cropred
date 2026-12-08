# cropRED add-on, test build 0.0.2-probe

**Install on a test system only:** a fresh Home Assistant OS, its own empty InfluxDB, no real devices, no backup of a running installation. If a cropRED installation already exists (`packages/cropred_*.yaml`), the add-on refuses to start.

Everything below was tried once on a fresh test system (7 December 2026). What was not tried is marked **not yet tested**.

## Tested with

| What | Version |
|---|---|
| Home Assistant OS / Core / Supervisor | 18.4 / 2026.12.0 / 2026.12.0 |
| InfluxDB add-on (1.x) | 6.0.1 |
| Integration "Node-RED Companion" and the dashboard cards | the versions the Marketplace offered on that day (they differ from earlier notes, for example button-card 7.1.1 and lovelace-multiline-text-input-card 1.0.9); the exact versions were not recorded for every card |
| Card apexcharts-card | 2.2.3 (manual, see below) |

## Installation

1. **InfluxDB.** Install and start the InfluxDB add-on. In its web interface create the database `cropred` and a user with **READ and WRITE** on it. This build does not create either.
2. **Marketplace (not HACS).** HACS is replaced by the built-in Marketplace. Install the integration **Node-RED Companion** and the cards **button-card**, **vertical-stack-in-card**, **lovelace-multiline-text-input-card**, **custom-card-features** and **card-mod**. Then add the integration **Node-RED** under **Settings → Devices & services**.
3. **apexcharts-card (temporary).** The card is archived (4 December 2026) and not available in the Marketplace. For now, install it by hand: download the release file, put it at `/config/www/community/apexcharts-card/apexcharts-card.js` and add the resource `/local/community/apexcharts-card/apexcharts-card.js` as type **JavaScript module**. It is going to be replaced.
4. **The add-on.**
   - Through a repository URL: **not yet available.**
   - Locally: copy the folder `cropred` to `/local_apps/cropred` on the test system (Samba or Terminal & SSH). In `config.yaml` **delete the line `image:`** (otherwise the Supervisor tries to pull an image that does not exist and fails with `401`). Open the add-on store, **⋮ → Check for updates**, and install **cropRED** under **Local apps** (the local build took about 30 seconds). Start the add-on.
5. The add-on writes `packages/cropred.yaml`, `dashboards/growbox.yaml` and the logos in `www/cropred/` into the Home Assistant configuration. **After the first start, restart Home Assistant once** so that `www/cropred` (logos and icon set) is served.
6. In `configuration.yaml` add (extend existing blocks, do not create them twice):

   ```yaml
   homeassistant:
     packages: !include_dir_named packages

   lovelace:
     dashboards:
       growbox-dashboard:
         mode: yaml
         filename: dashboards/growbox.yaml
         title: cropRED
         show_in_sidebar: true
         require_admin: false
   ```

7. Check the configuration, restart Home Assistant, then restart the add-on.
8. Open the Node-RED editor from the cropRED add-on. In the configuration node **cropred** (type influxdb) enter the InfluxDB user and password and **deploy**. Never write credentials into files.
9. Create the area **cropred** and assign devices or dummies to it. Out of the box no role is bound: in the dashboard, under Binding, choose the entity for each role. Actuators only become active after **Confirm**.
10. Before **Start new run**, set the light times in the Cockpit under **Tent control → Phase timer** (**Light on · P0** and **Light off · P3**, then **Apply**). Without light times the start is refused (the start date is the grow day, which depends on the light times).

## Known limitations

- At the first start the log shows cache and connection errors until Home Assistant is connected (about 5 seconds), and `401` errors from InfluxDB until the credentials are entered.
- Helpers and dashboard come from an existing installation: start values do not necessarily fit.
- The version display under the logo shows "n/a".
- File storage: folder `context/` in the persistent add-on folder.
- An update replaces `flows.json` (backup `flows.json.<old version>.bak`), the package and the dashboard.

## License

See `LICENSE.md`. The list of third-party components (`THIRD-PARTY-NOTICES`) is in the built image at `/opt/cropred/THIRD-PARTY-NOTICES` and accompanies every release.
