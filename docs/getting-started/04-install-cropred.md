# Step 4: Install cropRED

**Goal:** the cropRED app runs, the dashboard **cropRED** is in the sidebar, and the start values for the settings are set.

1. Open **Settings → Apps → Install app**, then **⋮** (top right) **→ Repositories**. Press **Add**, enter `https://github.com/cropRED/cropred` as URL and press **Add**. The list now shows cropRED. Go back to the app store.
2. Search for **cropRED**, open it and press **Install**. Home Assistant downloads a ready-built image for your system (amd64 or aarch64); nothing is built on your machine.
3. Open the tab **Configuration** of the cropRED app and enter the InfluxDB user and password from step 3 in `influxdb_user` and `influxdb_password`. Press **Save** at the bottom. The password goes to Node-RED as an environment variable and is not written to any file or log. Nothing to do in the Node-RED editor.
4. Back on the tab **Info**, turn on **Show in sidebar**: the entry **cropRED flows** opens the Node-RED editor. (The dashboard comes with item 7 below and is called **cropRED**.) **Start on boot** is on already; leave it on. Press **Start**.
5. The app writes `packages/cropred.yaml`, `dashboards/growbox.yaml` and the logos in `www/cropred/` into your Home Assistant configuration. They take effect with the restart in item 7 below.
6. Add a few lines to `configuration.yaml`. If you have no editor for it yet, install the app **File editor** (**Settings → Apps → Install app**, search for it, **Install**, **Start**, **Open Web UI**). In the File editor, press the folder icon at the top left and choose `configuration.yaml`. Paste these lines at the end of the file. If a block `homeassistant:` or `lovelace:` already exists, add the lines to it instead of creating it a second time.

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

   The green check mark at the top right means the file is valid YAML. Close the file list, then save the file with the red disk icon at the top.

   <img src="../images/install-configuration-yaml-light.png" alt="configuration.yaml in the File editor with the cropRED lines at the end" width="600">

7. Open **Settings → Tools**, tab **YAML**. Press **Check configuration**; it should say "Configuration will not prevent Home Assistant from starting!". Then press **Restart**, choose **Restart Home Assistant** and confirm with **Restart**. Only this one restart is needed.
8. Shortly after Home Assistant is back, the app sets the **start values** once. The tab **Log** of the cropRED app shows "Startwert gesetzt: …" for each value and then "Start values: 105 helper(s) handled, 105 of 105 done.". They cover phase lengths, shots, drippers, pump dead time, PPFD, light program (20 % at lights-on, 50 % from 5 min later), exhaust program, VPD target bands for each stage, photo triggers, tank aeration, daily aggregate and hand watering (100 ml), and how each switch role is switched (on/off, dimmers in %). A value you change later is never overwritten. Light times, switches, calibration and plant data have no start value.

At the first start the app log shows cache and connection errors until Home Assistant is connected (about 5 seconds). Until the restart in item 7 it also shows, every minute, errors like "Entity could not be found in cache" and "could not find entity": the helpers of cropRED exist only after that restart. It shows `401` errors from InfluxDB until the user and password from step 3 are set.

**Done when:**

- The sidebar shows **cropRED** (the dashboard) and **cropRED flows** (the editor).
- The dashboard **cropRED** has its views as icons at the top: Cockpit (cR), Grow Log, Batches, Binding (plug), Setup (gear) and Debug. Point at an icon to see its name.
- The Cockpit shows the version under the logo, for example "v0.2.0".
- The card **Next step** asks you to "Set the light times." That is the first open point; roles and plant data follow in steps 6 to 8.
- A few minutes after the start, the point **InfluxDB** in the bottom row of **Next step** is green. If the card says "cropRED cannot read InfluxDB (no access).", check user and password (item 3) and restart the app.

From now on, until a run starts, the Cockpit shows the card **Next step**. It names what is still missing and says **Ready** when you can start. If you're unsure where you are, look there.

If the card says "The cropRED helpers are not loaded yet.", the `packages` line in `configuration.yaml` is missing or Home Assistant was not restarted.

---

← [Step 3 InfluxDB](03-influxdb.md) · [Step 5 Your hardware](05-your-hardware.md) →
