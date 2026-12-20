# Module 7: Soil moisture sensor

**Goal:** each pot reports how wet its substrate is, so cropRED can show the dryback and calibrate the pot.

## What you need

| Part | Price (AZ-Delivery, Dec 2026) | Note |
|---|---|---|
| Capacitive soil moisture sensor v1.2 | about €5 | one per pot; capacitive, so it does not corrode like the cheap two-prong probes |
| D1 Mini (ESP8266) | about €7 | one per sensor: the D1 Mini has only one analog input (A0, 3.2 V max) |
| 3 wires (or the cable that comes with the sensor) | | |
| Epoxy resin (two-component) and a cup | | to seal the sensor |
| 3D-printed case (optional, but it looks nicer) | | for example [Soil Moisture Sensor with D1 Mini Controller case](https://makerworld.com/en/models/481030) on MakerWorld (0.2 mm layers, 15 % infill, no supports; PETG or ABS, LED window in translucent filament) |
| USB power supply | | |

## Build

1. **Wiring:** sensor **VCC** to **3V3** of the D1 Mini, **GND** to **GND**, **AOUT** to **A0**.
   > ⚠️ **Use 3V3, never 5V.** 5 V on the sensor destroys the ESP.
2. **Seal the sensor.** Water from drip irrigation ends up on the sensor. Mix the epoxy in a cup, dip the sensor up to the electronics or slightly above (but keep the connector clean), pull it out, let it drip off and let it cure. After curing, check the raw values again (dry and in water): the coating shifts them a little.

   <img src="../../images/soil-epoxy.svg" alt="Sealing the sensor in four steps: mix the epoxy, dip up to the electronics, let it drip, let it cure" width="900">
3. **Optional: print the case** and snap sensor and D1 Mini in.
4. **Put the sensor in the pot** vertically, always at the same depth, so the pots can be compared.

## ESPHome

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

sensor:
  - platform: adc
    pin: A0
    raw: true            # cropRED works with the raw value (0–1024)
    name: "soil-01"
    update_interval: 60s
```

For the next pots: `soil-02`, `soil-03` and so on.

**Check the sensor before it goes into the pot:** in the air (dry) the raw value is about **650–690**, in a glass of water **below 50**. The drier the substrate, the higher the value.

## In Home Assistant

1. Settings → Devices & services: the device appears under **Discovered** → **Configure**.
2. Assign the device to the area **cropred**.

## In cropRED

In **Binding**, choose the sensor for the **Moisture sensor** of the slot (`slot01_moisture_adc` for Slot 01). Sensors need no Confirm.

## Done when

In **Binding** the **Moisture sensor** of the slot shows **ok**. During a run, the chart **Below FC (ml)** of the slot in the Cockpit shows the line **sensor (raw)**, and it rises as the pot dries.

---

← [Your hardware](../05-your-hardware.md)
