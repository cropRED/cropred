# Step 5: Your hardware

**Goal:** every device cropRED should use is in Home Assistant and in the area `cropred`.

cropRED uses anything Home Assistant can bring in: smart plugs and power strips (for example Shelly) for light, pump or valves and exhaust, dimmers, sensors for temperature and humidity (for example an ESP board with ESPHome), soil moisture and drain sensors, a camera. cropRED never talks to a device directly; it only uses the entities Home Assistant has.

> **Your hardware, your choice.** The reference grow is one way to build it, not the only one.
> - **No valve module needed:** give each pot its own pump and bind it as that slot's **Valve**; leave **Pump** unbound (step 6).
> - **Other sensors:** any sensor Home Assistant supports can take a role, as long as it gives the value the role expects (see the notes below the table).
> - Start small: light and one pot are enough for a first run; add the rest when you like.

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

- **Moisture sensors** must give a raw number, as a capacitive sensor on an analog input does. The value rises as the pot dries.
- **Drain sensors:** a drain counts when the sensor reads **40 or more**, as a raw value (0 to 1024) or in % (0 to 100, as in module 8 below). This threshold is fixed in this version.

The reference grow uses capacitive sensors; other sensor types should work the same way but are **not yet tested**.

## Device by device

The hardware of the reference grow, one page per device: parts, wiring, ESPHome, Home Assistant, cropRED, and a check at the end. Take the ones you need, in this order.

| Module | Goal |
|---|---|
| [1 Light on and off](hardware/01-light-on-off.md) | The lamp follows the grow day: on at lights-on, off at lights-off. |
| [2 Exhaust on and off](hardware/02-exhaust-on-off.md) (optional) | The exhaust fan gets a main switch, by hand. |
| [3 Temperature and humidity](hardware/03-climate.md) (optional) | cropRED knows the climate at the canopy, near the pots, and if you like at intake and exhaust. |
| [4 Dimmer for light and exhaust](hardware/04-dimmer.md) (optional) | cropRED sets the lamp and the fan in %, not just on and off. |
| [5 Water with a Gardena pump](hardware/05-pump.md) | cropRED switches the pump that brings water from the tank to the pots. |
| [6 Valves for up to four pots](hardware/06-valves.md) (optional) | One pump waters up to four pots, each with its own valve. |
| [7 Soil moisture sensor](hardware/07-soil-moisture.md) (recommended) | Each pot reports how wet its substrate is. |
| [8 Drain sensor](hardware/08-drain.md) (recommended) | cropRED notices when water runs out at the bottom of the pot. |
| [9 Camera](hardware/09-camera.md) (optional) | The Cockpit shows a picture of the tent. |

## ESPHome: the common head

The ESP modules (3, 4, 6, 7, 8) run [ESPHome](https://esphome.io). Every device file starts with the same head; only the name and the board change (`esp8266: board: d1_mini` for a D1 Mini, `esp32: board: esp32dev` for an ESP32). The modules show only what comes after it.

```yaml
esphome:
  name: soil-01
  friendly_name: Soil-01

esp8266:
  board: d1_mini

logger:

api:
  encryption:
    key: !secret soil_01_api_key

ota:
  - platform: esphome
    password: !secret soil_01_ota_password

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password

captive_portal:
```

Each `!secret` points to an entry in `secrets.yaml` of your ESPHome installation. Put your Wi-Fi name, password and keys there, never into the device file itself.

## Put the devices in the area

Every device goes into the area `cropred`. Only entities in this area show up in Binding, sensors as well as switches.

1. Create the area: **Settings → Areas, labels & zones**, press **Add → Create area**, enter the name **cropred** and press **Create**.
2. For each device, open it under **Settings → Devices & services → Devices**, edit it and choose the area **cropred** (**not yet tested**: the test system has no real devices).
3. **Power strips:** Home Assistant often shows each channel of a strip as its own device. The area of the strip is not passed on to its channels: assign every channel to `cropred` on its own (seen on the reference grow, **not yet tested** on the test system).
4. **Entities without a device** (for example a template switch or a helper): set the area on the entity itself. Open **Settings → Devices & services → Entities**, search for the entity and open it, press the gear icon (**Settings**), choose **Area** `cropred` and press **Update**.

   <img src="../images/install-area-entity-light.png" alt="Settings of an entity with the area cropred" width="360">

**Done when:** in step 6, the selection list of a role offers your device. If a device is missing there, check its area first.

---

← [Step 4 Install cropRED](04-install-cropred.md) · [Step 6 Binding](06-binding.md) →
