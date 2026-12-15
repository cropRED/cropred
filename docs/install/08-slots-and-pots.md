# Step 8: Slots and pots

**Goal:** each pot you will use has a strain, a pot size and a substrate.

cropRED has four slots, one per pot. You only fill in the slots you use. Everything is in the view **Setup** (the gear icon at the top). To change a value, tap it: a small dialog opens; type the new value, press Enter and close the dialog (✕).

<img src="../images/install-setup-before-run-light.png" alt="Setup before the first run: the card Run with Start new run, and the card Substrates" width="600">

## Create a substrate

1. **Setup → Substrates**: enter a name (a–z, 0–9 and _, with at least one letter, for example `lightmix_v2`) and its composition, then press **Save**. When InfluxDB has stored it, the card says "saved:" with the name and lists the substrate below.
2. A saved substrate does not change. If the mix changes, save it under a new name.

The substrate is stored in InfluxDB, so the InfluxDB access from step 4 must work.

## Fill in each slot

For each slot you use, in **Setup → Slot 01** (02, 03, 04):

1. **Plant: Strain** is the one field you need. On a fresh system its dialog may show `unknown`: select it and type over it. **Breeder**, **Category**, **Flowering weeks**, **Photo** or **Auto** and **Charge** are optional. The strain is locked once the slot is in a run.
2. **Pot: Pot volume** in litres, **Drippers** (number of drippers in this pot; start value 4) and **Substrate**: tap **not specified ▾**, pick the substrate you created and confirm "Use … for slot 01?" with **OK**.
3. Leave **Calibration** for now. You calibrate after **Start new run**, before day 1 (step 9).

Pot volume and substrate are the basis of the field capacity calculation. You can add them later, but the card **Next step** reminds you of them.

**Done when:** the Cockpit card **Next step** says **Ready** and "Start new run." If it still asks for something, it names what and where. A note about calibration is fine at this point.

<img src="../images/install-next-step-ready-light.png" alt="Cockpit with the card Next step: Ready, Start new run" width="600">

[Overview](README.md) · Back: [Step 7](07-phase-timer-and-watering.md) · Next: [Step 9 Start a run](09-start-a-run.md)
