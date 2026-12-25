# Step 9: Start a run

**Goal:** the run is on, the pots are calibrated, irrigation is on, and day 1 begins with the next light-on.

## Start the run

1. Cockpit, card **Next step**: it says **Ready** and "Start new run." (step 8). Hints below it (InfluxDB, calibration) don't block the start.
2. **Event bus:** it is on after installation (Cockpit, top row: **live**). Leave it on. If it is off, turn it on before the next light-on.
3. **Setup**, card **Run**: press **Start new run**. The dialog asks for:
   - **Run ID**: 3 to 40 characters (letters, digits, `.`, `-` and `_`), for example `2027-01`. It must be new.
   - **Start date**: the dialog suggests it; leave it as it is. The line below names the next P0 ("Day 1 starts with the next P0 …").
   - **Start type**: **Seedling** or **Cutting**.
   - **Start stage**: **init**, **early**, **grow** or **stretch** (default init).
   - **Slots**: tick the slots that take part. The dialog shows their plant data.
4. Press **Start run** and confirm "Start run … in stage init?" with **OK**.

<img src="../images/install-start-run-light.png" alt="The dialog Start new run with run ID, start date, start stage and slot 01" width="400">

Until the next light-on the run is on **day 0**: the Cockpit header shows day **0** "· day 1 starts at …". cropRED records from the start, and day 1 begins with the next P0.

## Calibrate each slot, before day 1

Calibration tells cropRED how much water the pot holds, so it can show moisture and dryback in percent. What the numbers mean: [Dryback](../dryback.md). The fields can only be used for a slot in the run; they look grey before the start. In **Setup → Slot 01** (and each other slot in the run), group **Calibration**. You need a scale that weighs a full pot. The name "sacrifice pot" is historical: you weigh the plant's own pot, counted without the plant. To enter a value, tap it, type the number, press Enter and close the dialog (✕).

1. **Sacrifice pot (base):** the weight of the pot's substrate at its base moisture, in g (weighing 1).
2. **Base moisture:** how moist that substrate is on a scale where 100 % is field capacity, in %.
3. **Sacrifice pot (FC):** the same pot weighed at field capacity, when water starts to run out at the bottom, in g (weighing 2).
4. Press **Calculate**. **WHC calculated** shows the result, and the field **WHC factor** takes it over. cropRED uses it only after SET.
5. Press **SET**. This applies the calibration to the running run.

<img src="../images/install-calibration-light.png" alt="The group Calibration of slot 01 with weights, WHC calculated and the buttons Calculate and SET" width="320">

Without the second weighing: enter **Sacrifice pot (base)**, **Base moisture** and the **WHC factor** directly, then press **SET** (**not yet tested**). You can calibrate again later; each SET is logged.

On the test system, Calculate and SET were pressed with made-up values (4000 g, 55 %, 6000 g). Weighing a real pot was not part of that test (**not yet tested**).

## Switch on irrigation

For each slot in the run: Cockpit, section **Irrigation & drain**, card **Control · Slot 01** (02, 03, 04): tap **Irrigation** to switch it on (it switches at once, without a question), before day 1 starts. Until you do, cropRED does not water that slot.

<img src="../images/install-irrigation-light.png" alt="The card Control · Slot 01 with Irrigation switched on" width="320">

**Done when:**

- After the next light-on, the Cockpit header shows day **1** and the plant phase **Init · day 1**; the Light switch in **Tent control** is on.
- In P1, the card **Pot 01** (section **Irrigation & drain**) counts the first shot under **Water commanded · term**, for example "30 + 0 + 0 = 30 ml" and "1 + 0 shots".

Watch the first days closely: cropRED is an assistant, not an autopilot.

To end the run: **Setup**, card of the slot, switch **in run** off and confirm "End slot 01? …" with **OK**. When the last slot leaves, the run ends.

## Photos (optional)

cropRED can take a still from the camera at grow times you set and store it on your network storage (NAS). It never stores pictures on the Home Assistant disk.

1. In Home Assistant: **Settings → System → Storage → Add network storage**. Usage **Media**, server = your NAS, protocol **NFS** (or **Samba**), the shared folder on your NAS, name for example `cropred`. It then appears as `/media/cropred`.
2. Bind the camera: **Binding**, card **Camera**, role **cam_still** (step 6).
3. **Setup**, card **Photos**: type `/media/cropred` into **Folder (network storage)** and press Enter. Press **Test**. The status line shows "Test ok · storage ok (nfs4 · … GB free), camera …". Otherwise it names the reason, for example "folder is not on network storage".
4. Up to 4 triggers: **Anchor** P0, P1 or P2 (minutes after the phase starts), **lights on** (minutes after lights on, through P0 to P2) or **before lights off** (minutes before lights off), **Offset** in minutes, **Repeat** every N minutes (once = 0). Default: P0 +10, P1 +0, P2 +90, 15 min before lights off.
5. Switch **Photos** to **On**.

Photos are taken only while a run is on, never in P3. Files: `/media/cropred/<run ID>/rd<run day>_fd<flower day>_<stage>-<day in stage>_<phase>_<minutes>.jpg`, for example `rd13_fd0_init-13_P2_90.jpg` (90 minutes into P2) or `rd40_fd9_stretch-5_P2_10preP3.jpg` (10 minutes before lights off). cropRED records each photo with its checksum in the database.

---

← [Step 8 Slots and pots](08-slots-and-pots.md)
