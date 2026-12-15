# Step 5: Hardware in the area cropred

**Goal:** every device cropRED should use is in Home Assistant and in the area `cropred`.

cropRED uses anything Home Assistant can bring in: smart plugs and power strips (for example Shelly) for light, pump or valves and exhaust, dimmers, sensors for temperature and humidity (for example an ESP board with ESPHome), soil moisture and drain sensors, a camera. cropRED never talks to a device directly; it only uses the entities Home Assistant has.

## What cropRED needs

Each device takes a **role** in step 6. You only bind the roles you have; what you don't bind doesn't show up in the Cockpit.

| Part | Role | Entity type | Needed? |
|---|---|---|---|
| Light | Light on/off | switch or light | **yes**, to start a run |
| Light | Light dimmer | light (brightness) | optional |
| Light | Light power | sensor (W) | optional |
| Water, per pot | Valve | switch, light or valve | **yes**, one for each pot in the run. A pump per pot also works here (step 6). |
| Water, per pot | Moisture sensor | sensor | recommended: without it there is no dryback and no moisture value |
| Water, per pot | Drain sensor | sensor or binary_sensor | recommended: without it no drain is detected |
| Water | Pump (one for all pots) | switch or light | optional |
| Water | Tank aeration | switch or light | optional |
| Climate | Canopy, bottom, inflow, outflow: temperature and humidity; CO2 | sensor | optional |
| Climate | Humidifier | switch or light | optional |
| Exhaust | Exhaust on/off, Exhaust direct, Exhaust high | switch or light | optional |
| Exhaust | Exhaust dimmer | light or fan | optional |
| Exhaust | Exhaust power | sensor (W) | optional |
| Camera | Still image, Live image | camera | optional |

cropRED has four pots (slots 01 to 04); use as many as you have.

**Moisture and drain sensors** must give a raw number, as a capacitive sensor on an analog input does:

- The moisture value rises as the pot dries.
- A drain counts when the drain sensor reads **40 or more** on a scale of 0 to 1024. This threshold is fixed in this version.

The reference grow uses capacitive sensors read as raw values. Other sensor types are **not yet tested**.

ESPHome examples from the reference grow: coming soon.

## Put the devices in the area

1. Create the area: **Settings → Areas, labels & zones**, press **Add → Create area**, enter the name **cropred** and press **Create**.
2. For each device, open it under **Settings → Devices & services → Devices**, edit it and choose the area **cropred** (**not yet tested**: the test system has no real devices).
3. **Power strips:** Home Assistant often shows each channel of a strip as its own device. The area of the strip is not passed on to its channels: assign every channel to `cropred` on its own (seen on the reference grow, **not yet tested** on the test system).
4. **Entities without a device** (for example a template switch or a helper): set the area on the entity itself. Open **Settings → Devices & services → Entities**, search for the entity and open it, press the gear icon (**Settings**), choose **Area** `cropred` and press **Update**.

   <img src="../images/install-area-entity-light.png" alt="Settings of an entity with the area cropred" width="360">

Only entities in this area show up in Binding, sensors as well as switches.

**Done when:** in step 6, the selection list of a role offers your device. If a device is missing there, check its area first.

[Overview](README.md) · Back: [Step 4](04-install-cropred.md) · Next: [Step 6 Binding](06-binding.md)
